import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  BellOff,
  BellRing,
  CheckCheck,
  Clock,
  Eye,
  History,
  LogOut,
  Moon,
  Package,
  Sun,
} from 'lucide-react';
import type {
  ClientAccount,
  ClientNotification,
  GearItem,
  LangCode,
  NotificationKind,
} from '../types';
import {
  computeRentalCountdown,
  formatCountdownLabel,
  getClientActiveRentals,
  getClientRentalHistory,
} from '../utils/clientLogic';
import { formatCurrency, formatDate } from '../utils/gearLogic';
import { translate, translateCategory, translatePayment } from '../utils/i18n';
import { GearImage } from './GearImage';

type PortalTab = 'rentals' | 'notifications' | 'history';

interface ClientPortalProps {
  client: ClientAccount;
  gearList: GearItem[];
  notifications: ClientNotification[];
  lang: LangCode;
  isDark: boolean;
  previewByAdmin?: boolean;
  browserPerm: NotificationPermission | 'unsupported';
  onChangeLang: (lang: LangCode) => void;
  onToggleTheme: () => void;
  onEnableBrowserAlerts: () => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onExit: () => void;
}

const LANGS: LangCode[] = ['en', 'fr', 'ar'];

function notifKindStyle(kind: NotificationKind): { bg: string; color: string } {
  switch (kind) {
    case 'overdue':
      return { bg: 'var(--red-soft)', color: 'var(--red)' };
    case 'reminder':
      return { bg: 'var(--orange-soft)', color: 'var(--orange)' };
    case 'returned':
      return { bg: 'var(--green-soft)', color: 'var(--green)' };
    case 'checkout':
    case 'message':
    default:
      return { bg: 'var(--accent-soft)', color: 'var(--accent)' };
  }
}

function notifKindLabel(lang: LangCode, kind: NotificationKind): string {
  switch (kind) {
    case 'overdue':
      return translate(lang, 'notifKindOverdue');
    case 'reminder':
      return translate(lang, 'notifKindReminder');
    case 'returned':
      return translate(lang, 'notifKindReturned');
    case 'checkout':
      return translate(lang, 'notifKindCheckout');
    case 'message':
    default:
      return translate(lang, 'notifKindMessage');
  }
}

function formatNotifTime(ts: number, lang: LangCode): string {
  try {
    const locale = lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-u-nu-latn' : 'en-US';
    return new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

export function ClientPortal({
  client,
  gearList,
  notifications,
  lang,
  isDark,
  previewByAdmin,
  browserPerm,
  onChangeLang,
  onToggleTheme,
  onEnableBrowserAlerts,
  onMarkRead,
  onMarkAllRead,
  onExit,
}: ClientPortalProps) {
  const [tab, setTab] = useState<PortalTab>('rentals');

  const activeRentals = useMemo(
    () => getClientActiveRentals(gearList, client),
    [gearList, client]
  );
  const pastHistory = useMemo(
    () => getClientRentalHistory(gearList, client),
    [gearList, client]
  );
  const myNotifs = useMemo(
    () =>
      notifications
        .filter((n) => n.clientId === client.id)
        .sort((a, b) => b.createdAt - a.createdAt),
    [notifications, client.id]
  );
  const unreadCount = useMemo(
    () => myNotifs.filter((n) => !n.read).length,
    [myNotifs]
  );

  const dueSoonOrOverdue = useMemo(
    () =>
      activeRentals.filter((g) => {
        const u = computeRentalCountdown(g.currentRental).urgency;
        return u === 'overdue' || u === 'today' || u === 'soon';
      }).length,
    [activeRentals]
  );

  const dailyTotal = useMemo(
    () =>
      activeRentals.reduce(
        (sum, g) => sum + Number(g.currentRental?.agreedRate ?? g.dailyRate ?? 0),
        0
      ),
    [activeRentals]
  );

  return (
    <div
      className="min-h-dvh lg:p-4 flex items-stretch justify-center"
      style={{ background: 'var(--desktop-bg)' }}
    >
      <div
        className="w-full max-w-[1160px] min-h-dvh lg:h-[calc(100dvh-32px)] lg:min-h-0 lg:rounded-[12px] overflow-hidden flex flex-col"
        style={{ background: 'var(--bg-primary)', boxShadow: 'var(--shadow-window)' }}
      >
        {/* Admin Preview Banner */}
        {previewByAdmin && (
          <div
            className="px-4 py-2 flex items-center justify-between gap-2 text-[12px] shrink-0"
            style={{ background: 'var(--accent)', color: '#FFFFFF' }}
          >
            <div className="flex items-center gap-2 min-w-0 font-medium">
              <Eye className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              <span className="truncate">
                {translate(lang, 'clientPreviewBanner')} — {client.name}
              </span>
            </div>
            <button
              type="button"
              onClick={onExit}
              className="h-6 px-2.5 rounded-[6px] text-[11.5px] font-semibold inline-flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-ring"
            >
              <ArrowLeft className="w-3 h-3 rtl:rotate-180" strokeWidth={2.2} />
              {translate(lang, 'clientBackToAdmin')}
            </button>
          </div>
        )}

        {/* Portal Header */}
        <header
          className="h-[58px] px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0 backdrop-blur-xl"
          style={{
            background: 'var(--panel-bg)',
            borderBottom: '0.5px solid var(--border)',
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-[8px] grid place-items-center shrink-0"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Package className="w-4 h-4" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[var(--text-tertiary)] leading-tight">
                StudioVault · {translate(lang, 'clientPortalTitle')}
              </div>
              <h1 className="text-[15px] font-semibold text-[var(--text-primary)] truncate leading-tight">
                {translate(lang, 'clientWelcomePrefix')} {client.name}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setTab('notifications')}
              aria-label={translate(lang, 'clientTabNotifications')}
              className="relative w-8 h-8 rounded-[7px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-ring"
            >
              <Bell className="w-4 h-4" strokeWidth={1.8} />
              {unreadCount > 0 && (
                <span
                  className="absolute -top-0.5 -end-0.5 min-w-[16px] h-[16px] px-1 rounded-full text-[9.5px] font-bold text-white grid place-items-center tabular-nums"
                  style={{ background: 'var(--red)' }}
                >
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Mobile compact lang select */}
            <select
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LangCode)}
              aria-label="Language"
              className="sm:hidden h-7 px-1.5 rounded-[6px] text-[10.5px] font-semibold uppercase outline-none cursor-pointer focus-ring"
              style={{
                background: 'var(--bg-secondary)',
                border: '0.5px solid var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              {LANGS.map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>

            {/* Lang Switcher */}
            <div
              className="hidden sm:inline-flex p-0.5 rounded-[6px]"
              role="group"
              aria-label="Language"
              style={{
                background: 'var(--bg-secondary)',
                border: '0.5px solid var(--border)',
              }}
            >
              {LANGS.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={active}
                    className="px-1.5 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase cursor-pointer transition-colors focus-ring"
                    style={{
                      background: active ? 'var(--bg-elevated)' : 'transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      boxShadow: active ? 'var(--shadow-sm)' : 'none',
                    }}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              title={translate(lang, 'cmdTheme')}
              aria-label={translate(lang, 'cmdTheme')}
              className="w-8 h-8 rounded-[7px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-ring"
            >
              {isDark ? (
                <Sun className="w-4 h-4" strokeWidth={1.8} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.8} />
              )}
            </button>

            {!previewByAdmin && (
              <button
                type="button"
                onClick={onExit}
                className="h-8 px-2.5 rounded-[7px] text-[12px] font-medium inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-ring"
              >
                <LogOut className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span className="hidden sm:inline">{translate(lang, 'clientSignOut')}</span>
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-5">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div
              className="p-3.5 rounded-[10px]"
              style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
            >
              <div className="text-[11.5px] text-[var(--text-secondary)]">
                {translate(lang, 'clientStatActive')}
              </div>
              <div className="text-[22px] font-bold text-[var(--text-primary)] tabular-nums mt-0.5">
                {activeRentals.length}
              </div>
            </div>
            <div
              className="p-3.5 rounded-[10px]"
              style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
            >
              <div className="text-[11.5px] text-[var(--text-secondary)]">
                {translate(lang, 'clientStatDueSoon')}
              </div>
              <div
                className="text-[22px] font-bold tabular-nums mt-0.5"
                style={{ color: dueSoonOrOverdue > 0 ? 'var(--orange)' : 'var(--text-primary)' }}
              >
                {dueSoonOrOverdue}
              </div>
            </div>
            <div
              className="p-3.5 rounded-[10px]"
              style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
            >
              <div className="text-[11.5px] text-[var(--text-secondary)]">
                {translate(lang, 'clientStatDaily')}
              </div>
              <div className="text-[22px] font-bold text-[var(--text-primary)] tabular-nums mt-0.5">
                <bdi>{formatCurrency(dailyTotal)}</bdi>
              </div>
            </div>
            <div
              className="p-3.5 rounded-[10px]"
              style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
            >
              <div className="text-[11.5px] text-[var(--text-secondary)]">
                {translate(lang, 'clientStatPast')}
              </div>
              <div className="text-[22px] font-bold text-[var(--text-primary)] tabular-nums mt-0.5">
                {pastHistory.length}
              </div>
            </div>
          </div>

          {/* Segmented Tabs + Browser Alert Control */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div
              className="inline-flex p-0.5 rounded-[8px] overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Client Portal Views"
              style={{
                background: 'var(--bg-secondary)',
                border: '0.5px solid var(--border)',
              }}
            >
              {(
                [
                  { id: 'rentals' as PortalTab, label: translate(lang, 'clientTabRentals'), count: activeRentals.length, icon: Package },
                  { id: 'notifications' as PortalTab, label: translate(lang, 'clientTabNotifications'), count: unreadCount, icon: Bell },
                  { id: 'history' as PortalTab, label: translate(lang, 'clientTabHistory'), count: pastHistory.length, icon: History },
                ] as const
              ).map(({ id, label, count, icon: Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setTab(id)}
                    className="h-7 px-3 rounded-[6px] text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-ring"
                    style={{
                      background: active ? 'var(--bg-elevated)' : 'transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      boxShadow: active ? 'var(--shadow-sm)' : 'none',
                    }}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    <span>{label}</span>
                    {count > 0 && (
                      <span
                        className="px-1.5 py-0.2 rounded-full text-[10px] font-bold tabular-nums"
                        style={{
                          background:
                            id === 'notifications' && unreadCount > 0
                              ? 'var(--red)'
                              : 'var(--bg-tertiary)',
                          color:
                            id === 'notifications' && unreadCount > 0
                              ? '#FFFFFF'
                              : 'var(--text-secondary)',
                        }}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {browserPerm !== 'unsupported' && (
              <button
                type="button"
                onClick={onEnableBrowserAlerts}
                disabled={browserPerm === 'granted' || browserPerm === 'denied'}
                className="h-7 px-3 rounded-[6px] text-[11.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-default transition-colors whitespace-nowrap shrink-0 focus-ring"
                style={{
                  background:
                    browserPerm === 'granted'
                      ? 'var(--green-soft)'
                      : browserPerm === 'denied'
                      ? 'var(--bg-secondary)'
                      : 'var(--accent-soft)',
                  color:
                    browserPerm === 'granted'
                      ? 'var(--green)'
                      : browserPerm === 'denied'
                      ? 'var(--text-tertiary)'
                      : 'var(--accent)',
                }}
              >
                {browserPerm === 'granted' ? (
                  <BellRing className="w-3.5 h-3.5" strokeWidth={2} />
                ) : browserPerm === 'denied' ? (
                  <BellOff className="w-3.5 h-3.5" strokeWidth={2} />
                ) : (
                  <Bell className="w-3.5 h-3.5" strokeWidth={2} />
                )}
                {browserPerm === 'granted'
                  ? translate(lang, 'clientAlertsEnabled')
                  : browserPerm === 'denied'
                  ? translate(lang, 'clientAlertsBlocked')
                  : translate(lang, 'clientEnableAlerts')}
              </button>
            )}
          </div>

          {/* Tab Content: Active Rentals */}
          {tab === 'rentals' && (
            activeRentals.length === 0 ? (
              <div
                className="py-14 px-6 rounded-[12px] text-center flex flex-col items-center gap-2"
                style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
              >
                <Package className="w-8 h-8 text-[var(--text-tertiary)] mb-1" strokeWidth={1.5} />
                <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
                  {translate(lang, 'clientNoRentals')}
                </h2>
                <p className="text-[12.5px] text-[var(--text-secondary)] max-w-[380px]">
                  {translate(lang, 'clientNoRentalsDesc')}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeRentals.map((item) => {
                  const r = item.currentRental!;
                  const cd = computeRentalCountdown(r);
                  const countdownLabel = formatCountdownLabel(cd, lang);

                  const barColor =
                    cd.urgency === 'overdue'
                      ? 'var(--red)'
                      : cd.urgency === 'today' || cd.urgency === 'soon'
                      ? 'var(--orange)'
                      : 'var(--accent)';
                  const badgeBg =
                    cd.urgency === 'overdue'
                      ? 'var(--red-soft)'
                      : cd.urgency === 'today' || cd.urgency === 'soon'
                      ? 'var(--orange-soft)'
                      : 'var(--accent-soft)';

                  return (
                    <article
                      key={item.id}
                      className="rounded-[12px] overflow-hidden flex flex-col"
                      style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
                    >
                      <div className="flex gap-3.5 p-4">
                        <div className="w-24 h-24 rounded-[8px] overflow-hidden shrink-0 gear-media-frame grid place-items-center">
                          <GearImage
                            src={item.image}
                            alt={item.name}
                            fallbackLabel={translate(lang, 'noPhoto')}
                            className="w-full h-full object-contain p-1.5"
                            compact
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col gap-1">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[11px] font-medium text-[var(--text-tertiary)]">
                              {translateCategory(lang, item.category)}
                            </span>
                            <span
                              className="px-2 py-0.5 rounded-[6px] text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 tabular-nums"
                              style={{ background: badgeBg, color: barColor }}
                            >
                              {cd.urgency === 'overdue' ? (
                                <AlertTriangle className="w-3 h-3" strokeWidth={2.2} />
                              ) : (
                                <Clock className="w-3 h-3" strokeWidth={2.2} />
                              )}
                              {countdownLabel}
                            </span>
                          </div>

                          <h2 className="text-[15px] font-semibold text-[var(--text-primary)] leading-snug">
                            {item.name}
                          </h2>
                          <div className="text-[12px] text-[var(--text-secondary)]">
                            {item.brand || '—'}
                            {item.serial ? ` · ${item.serial}` : ''}
                          </div>

                          <div className="mt-auto pt-1 text-[12px] font-semibold text-[var(--text-primary)] tabular-nums">
                            <bdi>{formatCurrency(r.agreedRate ?? item.dailyRate)}</bdi>
                            <span className="text-[var(--text-tertiary)] font-normal">
                              {translate(lang, 'perDayFull')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Countdown progress bar */}
                      <div
                        className="px-4 pb-3.5 pt-2.5 flex flex-col gap-2"
                        style={{ borderTop: '0.5px solid var(--border)' }}
                      >
                        {cd.daysRemaining !== null && (
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                              <span>{translate(lang, 'clientTimeRemaining')}</span>
                              <span className="tabular-nums font-medium">
                                {cd.progressPercent}% {translate(lang, 'clientElapsedLabel')}
                              </span>
                            </div>
                            <div
                              className="h-2 w-full rounded-full overflow-hidden"
                              style={{ background: 'var(--bg-secondary)' }}
                            >
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${Math.max(4, cd.progressPercent)}%`,
                                  background: barColor,
                                }}
                              />
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-3 gap-2 pt-1 text-[11.5px]">
                          <div>
                            <span className="block text-[var(--text-tertiary)] text-[10.5px]">
                              {translate(lang, 'clientRentedDateLabel')}
                            </span>
                            <span className="font-medium text-[var(--text-primary)] tabular-nums">
                              {formatDate(r.rentedAt, lang)}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[var(--text-tertiary)] text-[10.5px]">
                              {translate(lang, 'clientDueDateLabel')}
                            </span>
                            <span className="font-medium text-[var(--text-primary)] tabular-nums">
                              {formatDate(r.dueDate, lang)}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[var(--text-tertiary)] text-[10.5px]">
                              {translate(lang, 'clientPaymentLabel')}
                            </span>
                            <span className="font-medium text-[var(--text-primary)]">
                              {translatePayment(lang, r.paymentStatus)}
                            </span>
                          </div>
                        </div>

                        {(item.notes || r.notes) && (
                          <div
                            className="mt-1 px-2.5 py-2 rounded-[7px] text-[11.5px] text-[var(--text-secondary)]"
                            style={{ background: 'var(--bg-secondary)' }}
                          >
                            <span className="font-semibold text-[var(--text-primary)]">
                              {translate(lang, 'clientIncludedNotes')}:{' '}
                            </span>
                            {[item.notes, r.notes].filter(Boolean).join(' · ')}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )
          )}

          {/* Tab Content: Notifications */}
          {tab === 'notifications' && (
            <div className="flex flex-col gap-3">
              {myNotifs.length > 0 && unreadCount > 0 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="h-7 px-3 rounded-[6px] text-[11.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] whitespace-nowrap shrink-0 focus-ring"
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <CheckCheck className="w-3.5 h-3.5" strokeWidth={2} />
                    {translate(lang, 'clientMarkAllRead')}
                  </button>
                </div>
              )}

              {myNotifs.length === 0 ? (
                <div
                  className="py-14 px-6 rounded-[12px] text-center flex flex-col items-center gap-2"
                  style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
                >
                  <Bell className="w-8 h-8 text-[var(--text-tertiary)] mb-1" strokeWidth={1.5} />
                  <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
                    {translate(lang, 'clientNoNotifs')}
                  </h2>
                  <p className="text-[12.5px] text-[var(--text-secondary)] max-w-[380px]">
                    {translate(lang, 'clientNoNotifsDesc')}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {myNotifs.map((n) => {
                    const st = notifKindStyle(n.kind);
                    return (
                      <div
                        key={n.id}
                        className="p-4 rounded-[10px] flex items-start justify-between gap-3 transition-colors"
                        style={{
                          background: 'var(--bg-elevated)',
                          boxShadow: 'var(--shadow-sm)',
                          borderInlineStart: n.read ? undefined : `3px solid ${st.color}`,
                          opacity: n.read ? 0.78 : 1,
                        }}
                      >
                        <div className="min-w-0 flex-1 flex flex-col gap-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className="px-1.5 py-0.5 rounded-[5px] text-[10.5px] font-semibold shrink-0"
                              style={{ background: st.bg, color: st.color }}
                            >
                              {notifKindLabel(lang, n.kind)}
                            </span>
                            {n.gearName && (
                              <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                                {n.gearName}
                              </span>
                            )}
                            <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">
                              {formatNotifTime(n.createdAt, lang)}
                            </span>
                          </div>
                          <h3 className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                            {n.title}
                          </h3>
                          <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                            {n.body}
                          </p>
                        </div>

                        {!n.read && (
                          <button
                            type="button"
                            onClick={() => onMarkRead(n.id)}
                            className="h-6 px-2.5 rounded-[6px] text-[11px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] whitespace-nowrap shrink-0 focus-ring"
                            style={{
                              background: 'var(--bg-secondary)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {translate(lang, 'clientMarkRead')}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Tab Content: Past Rental History */}
          {tab === 'history' && (
            pastHistory.length === 0 ? (
              <div
                className="py-14 px-6 rounded-[12px] text-center flex flex-col items-center gap-2"
                style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
              >
                <History className="w-8 h-8 text-[var(--text-tertiary)] mb-1" strokeWidth={1.5} />
                <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
                  {translate(lang, 'noPastRentals')}
                </h2>
              </div>
            ) : (
              <div
                className="rounded-[10px] overflow-x-auto"
                style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
              >
                <table className="w-full border-collapse text-[12.5px]">
                  <thead>
                    <tr
                      className="text-[11px] font-semibold text-[var(--text-secondary)]"
                      style={{
                        background: 'var(--bg-secondary)',
                        borderBottom: '0.5px solid var(--border)',
                      }}
                    >
                      <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thGear')}</th>
                      <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thRentedDate')}</th>
                      <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thReturnedStatus')}</th>
                      <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thRatePayment')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pastHistory.map((h, i) => (
                      <tr
                        key={`${h.gearId}_${h.rentedAt}_${i}`}
                        style={{ borderBottom: '0.5px solid var(--border)' }}
                      >
                        <td className="py-2.5 px-3">
                          <div className="font-semibold text-[var(--text-primary)]">{h.gearName}</div>
                          <div className="text-[11px] text-[var(--text-tertiary)]">
                            {translateCategory(lang, h.category)}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 tabular-nums whitespace-nowrap text-[var(--text-secondary)]">
                          {formatDate(h.rentedAt, lang)}
                        </td>
                        <td className="py-2.5 px-3 tabular-nums whitespace-nowrap text-[var(--text-secondary)]">
                          {translate(lang, 'backPrefix')} {formatDate(h.returnedAt, lang)}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap tabular-nums text-[var(--text-secondary)]">
                          <bdi>{formatCurrency(h.agreedRate)}</bdi>
                          {translate(lang, 'perDayShort')} · {translatePayment(lang, h.paymentStatus)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </main>
      </div>
    </div>
  );
}
