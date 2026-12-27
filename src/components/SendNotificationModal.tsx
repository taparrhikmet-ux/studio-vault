import { useEffect, useState, type FormEvent } from 'react';
import { X, Bell, Clock } from 'lucide-react';
import type { ClientAccount, GearItem, LangCode, NotificationKind } from '../types';
import {
  computeRentalCountdown,
  formatCountdownLabel,
  getClientActiveRentals,
} from '../utils/clientLogic';
import { translate } from '../utils/i18n';

interface SendNotificationModalProps {
  lang: LangCode;
  client: ClientAccount;
  gearList: GearItem[];
  defaultGearId?: string;
  onClose: () => void;
  onSend: (data: {
    clientId: string;
    gearId?: string;
    gearName?: string;
    kind: NotificationKind;
    title: string;
    body: string;
  }) => void;
}

export function SendNotificationModal({
  lang,
  client,
  gearList,
  defaultGearId,
  onClose,
  onSend,
}: SendNotificationModalProps) {
  const clientRentals = getClientActiveRentals(gearList, client);
  const [selectedGearId, setSelectedGearId] = useState(defaultGearId || clientRentals[0]?.id || '');
  const [kind, setKind] = useState<NotificationKind>('reminder');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    const initialGear = clientRentals.find((g) => g.id === (defaultGearId || clientRentals[0]?.id));
    if (initialGear && initialGear.currentRental) {
      const cd = computeRentalCountdown(initialGear.currentRental);
      const label = formatCountdownLabel(cd, lang);
      if (cd.urgency === 'overdue') setKind('overdue');
      else setKind('reminder');
      setTitle(
        lang === 'fr'
          ? `Rappel : ${initialGear.name}`
          : lang === 'ar'
          ? `تذكير: ${initialGear.name}`
          : `Reminder: ${initialGear.name}`
      );
      setBody(
        lang === 'fr'
          ? `${initialGear.name} — ${label} (retour prévu le ${initialGear.currentRental.dueDate || '—'}).`
          : lang === 'ar'
          ? `${initialGear.name} — ${label} (تاريخ الإرجاع: ${initialGear.currentRental.dueDate || '—'}).`
          : `${initialGear.name} — ${label} (due ${initialGear.currentRental.dueDate || '—'}).`
      );
    } else {
      setKind('message');
      setTitle('');
      setBody('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client.id, defaultGearId]);

  const handlePrefillTimeLeft = () => {
    const gear = clientRentals.find((g) => g.id === selectedGearId);
    if (!gear || !gear.currentRental) return;
    const cd = computeRentalCountdown(gear.currentRental);
    const label = formatCountdownLabel(cd, lang);
    setKind(cd.urgency === 'overdue' ? 'overdue' : 'reminder');
    setTitle(
      lang === 'fr'
        ? `Rappel : ${gear.name}`
        : lang === 'ar'
        ? `تذكير: ${gear.name}`
        : `Reminder: ${gear.name}`
    );
    setBody(
      lang === 'fr'
        ? `Temps restant pour ${gear.name} : ${label} (retour prévu le ${gear.currentRental.dueDate || '—'}). Merci de nous prévenir si vous avez besoin d'une prolongation.`
        : lang === 'ar'
        ? `الوقت المتبقي لـ ${gear.name}: ${label} (تاريخ الإرجاع: ${gear.currentRental.dueDate || '—'}). تواصل معنا إذا احتجت لتمديد المدة.`
        : `Time remaining for ${gear.name}: ${label} (due ${gear.currentRental.dueDate || '—'}). Let us know if you need an extension.`
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    if (!trimmedTitle || !trimmedBody) return;
    const gear = clientRentals.find((g) => g.id === selectedGearId);
    onSend({
      clientId: client.id,
      gearId: gear?.id,
      gearName: gear?.name,
      kind,
      title: trimmedTitle,
      body: trimmedBody,
    });
  };

  const inputStyle = {
    background: 'var(--bg-primary)',
    border: '0.5px solid var(--border-strong)',
    color: 'var(--text-primary)',
  };

  return (
    <div
      className="fixed inset-0 bg-black/35 grid place-items-center p-4 sm:p-5 z-60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sendNotifTitle"
        className="w-full max-w-[440px] max-h-[92dvh] rounded-[12px] flex flex-col overflow-hidden anim-pop"
        style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-lg)' }}
      >
        <div
          className="h-12 px-4.5 flex items-center justify-between shrink-0"
          style={{ borderBottom: '0.5px solid var(--border)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Bell className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} strokeWidth={1.8} />
            <h2
              id="sendNotifTitle"
              className="text-[15px] font-semibold text-[var(--text-primary)] truncate"
            >
              {translate(lang, 'sendNotifTitle')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-[6px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer focus-ring"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4.5 overflow-y-auto flex flex-col gap-3.5">
          <div
            className="px-3 py-2 rounded-[8px] flex items-center justify-between gap-2 text-[12px]"
            style={{ background: 'var(--bg-secondary)' }}
          >
            <div className="min-w-0">
              <span className="text-[var(--text-tertiary)] block text-[10.5px]">
                {translate(lang, 'notifToLabel')}
              </span>
              <strong className="font-semibold text-[var(--text-primary)] truncate block">
                {client.name}
                {client.company ? ` · ${client.company}` : ''}
              </strong>
            </div>
            <span className="text-[11px] text-[var(--text-secondary)] shrink-0" dir="ltr">
              @{client.username}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="notifKind" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'notifKindLabel')}
              </label>
              <select
                id="notifKind"
                value={kind}
                onChange={(e) => setKind(e.target.value as NotificationKind)}
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              >
                <option value="reminder">{translate(lang, 'notifKindReminder')}</option>
                <option value="overdue">{translate(lang, 'notifKindOverdue')}</option>
                <option value="message">{translate(lang, 'notifKindMessage')}</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="notifGear" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'notifGearOptional')}
              </label>
              <select
                id="notifGear"
                value={selectedGearId}
                onChange={(e) => setSelectedGearId(e.target.value)}
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              >
                <option value="">{translate(lang, 'allItemsGeneral')}</option>
                {clientRentals.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="notifTitle" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                  {translate(lang, 'notifTitleLabel')}
                </label>
                {selectedGearId && (
                  <button
                    type="button"
                    onClick={handlePrefillTimeLeft}
                    className="inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer hover:underline focus-ring whitespace-nowrap shrink-0"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Clock className="w-3 h-3" strokeWidth={2} />
                    {translate(lang, 'notifPrefillTime')}
                  </button>
                )}
              </div>
              <input
                id="notifTitle"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={translate(lang, 'notifTitlePlaceholder')}
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label htmlFor="notifBody" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'notifBodyLabel')}
              </label>
              <textarea
                id="notifBody"
                rows={3}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={translate(lang, 'notifBodyPlaceholder')}
                className="sv-input py-1.5 px-2.5 rounded-[6px] text-[12.5px] outline-none resize-y focus-ring"
                style={inputStyle}
              />
            </div>
          </div>

          <div
            className="flex items-center justify-end gap-2 pt-3"
            style={{ borderTop: '0.5px solid var(--border)' }}
          >
            <button
              type="button"
              onClick={onClose}
              className="h-7 px-3 rounded-[6px] text-[12.5px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] focus-ring whitespace-nowrap shrink-0"
              style={{
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              {translate(lang, 'cancelBtn')}
            </button>
            <button
              type="submit"
              className="h-7 px-3.5 rounded-[6px] text-[12.5px] font-medium text-white cursor-pointer transition-opacity hover:opacity-92 focus-ring whitespace-nowrap shrink-0"
              style={{ background: 'var(--accent)' }}
            >
              {translate(lang, 'notifSendBtn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
