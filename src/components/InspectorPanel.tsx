import { X, Share2, Pencil, Trash2, Bell } from 'lucide-react';
import type { GearItem, LangCode } from '../types';
import {
  effectiveStatus,
  formatCurrency,
  formatDate,
  isOverdue,
} from '../utils/gearLogic';
import {
  translate,
  translateCategory,
  translateCondition,
  translatePayment,
} from '../utils/i18n';
import { GearImage } from './GearImage';
import { StatusBadge } from './StatusBadge';

interface InspectorPanelProps {
  item: GearItem;
  lang: LangCode;
  onClose: () => void;
  onRent: (id: string) => void;
  onReturn: (id: string) => void;
  onSetAvailable: (id: string) => void;
  onEdit: (id: string) => void;
  onCopySummary: (item: GearItem) => void;
  onDelete: (item: GearItem) => void;
  onSendReminder: (item: GearItem) => void;
}

export function InspectorPanel({
  item,
  lang,
  onClose,
  onRent,
  onReturn,
  onSetAvailable,
  onEdit,
  onCopySummary,
  onDelete,
  onSendReminder,
}: InspectorPanelProps) {
  const eff = effectiveStatus(item);
  const over = isOverdue(item);

  return (
    <aside
      aria-label={translate(lang, 'inspectorTitle')}
      className="
        anim-inspector flex flex-col shrink-0 backdrop-blur-xl
        border-s border-[var(--border)]
        fixed inset-y-0 end-0 z-55 w-full max-w-[380px] h-dvh
        lg:static lg:h-auto lg:w-[340px] lg:max-w-none
      "
      style={{ background: 'var(--panel-bg)' }}
    >
      <div
        className="h-11 px-3.5 flex items-center justify-between shrink-0"
        style={{ borderBottom: '0.5px solid var(--border)' }}
      >
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">
          {translate(lang, 'inspectorTitle')}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Inspector"
          className="w-7 h-7 rounded-[6px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer focus-ring"
        >
          <X className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-3.5 pb-20 flex flex-col gap-3.5">
        <div
          className="w-full h-[185px] rounded-[8px] overflow-hidden grid place-items-center shrink-0 gear-media-frame"
          style={{ boxShadow: 'var(--shadow-sm)' }}
        >
          <GearImage
            src={item.image}
            alt={item.name}
            fallbackLabel={translate(lang, 'noPhoto')}
            className="w-full h-full object-contain p-2.5"
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <StatusBadge status={eff} lang={lang} />
            <span className="text-[11px] text-[var(--text-tertiary)]">
              {translateCategory(lang, item.category)}
            </span>
          </div>
          <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--text-primary)] leading-snug">
            {item.name}
          </h2>
        </div>

        {item.status === 'rented' && item.currentRental && (
          <div
            className="px-3 py-2.5 rounded-[8px] text-[12px] flex flex-col gap-0.5"
            style={{ background: over ? 'var(--red-soft)' : 'var(--bg-secondary)' }}
          >
            <strong className="font-semibold text-[var(--text-primary)]">
              {translate(lang, 'rentedToPrefix')}: {item.currentRental.renterName}
            </strong>
            <span className="text-[var(--text-secondary)]">
              {item.currentRental.renterContact || translate(lang, 'noContact')}
            </span>
            <span className="text-[var(--text-secondary)] tabular-nums">
              {translate(lang, 'outPrefix')} {formatDate(item.currentRental.rentedAt, lang)} &rarr;{' '}
              {translate(lang, 'duePrefix')} {formatDate(item.currentRental.dueDate, lang)}
            </span>
            <span className="text-[var(--text-secondary)] tabular-nums">
              {formatCurrency(item.currentRental.agreedRate)}
              {translate(lang, 'perDayShort')} · {translatePayment(lang, item.currentRental.paymentStatus)}
            </span>
            {item.currentRental.notes && (
              <span className="text-[var(--text-secondary)] mt-1">{item.currentRental.notes}</span>
            )}
            <button
              type="button"
              onClick={() => onSendReminder(item)}
              className="mt-2 h-6 px-2.5 self-start rounded-[6px] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap focus-ring"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Bell className="w-3 h-3" strokeWidth={2} />
              {translate(lang, 'sendReminderBtn')}
            </button>
          </div>
        )}

        <div
          className="grid grid-cols-2 gap-x-3 gap-y-2.5 p-3 rounded-[8px]"
          style={{ background: 'var(--bg-secondary)' }}
        >
          <div className="text-[12.5px]">
            <span className="block text-[11px] text-[var(--text-secondary)]">
              {translate(lang, 'specBrand')}
            </span>
            <span className="text-[var(--text-primary)]">{item.brand || '—'}</span>
          </div>
          <div className="text-[12.5px]">
            <span className="block text-[11px] text-[var(--text-secondary)]">
              {translate(lang, 'specSerial')}
            </span>
            <span className="text-[var(--text-primary)] tabular-nums">{item.serial || '—'}</span>
          </div>
          <div className="text-[12.5px]">
            <span className="block text-[11px] text-[var(--text-secondary)]">
              {translate(lang, 'specRate')}
            </span>
            <span className="text-[var(--text-primary)] tabular-nums">
              {item.dailyRate
                ? `${formatCurrency(item.dailyRate)}${translate(lang, 'perDayShort')}`
                : '—'}
            </span>
          </div>
          <div className="text-[12.5px]">
            <span className="block text-[11px] text-[var(--text-secondary)]">
              {translate(lang, 'specValue')}
            </span>
            <span className="text-[var(--text-primary)] tabular-nums">
              {item.replacementValue ? formatCurrency(item.replacementValue) : '—'}
            </span>
          </div>
          <div className="text-[12.5px]">
            <span className="block text-[11px] text-[var(--text-secondary)]">
              {translate(lang, 'specCondition')}
            </span>
            <span className="text-[var(--text-primary)]">
              {translateCondition(lang, item.condition || 'Good')}
            </span>
          </div>
          <div className="text-[12.5px]">
            <span className="block text-[11px] text-[var(--text-secondary)]">
              {translate(lang, 'specLocation')}
            </span>
            <span className="text-[var(--text-primary)]">{item.location || '—'}</span>
          </div>
        </div>

        {item.notes && (
          <div className="text-[12.5px]">
            <span className="block text-[11px] text-[var(--text-secondary)] mb-0.5">
              {translate(lang, 'specNotes')}
            </span>
            <p className="text-[var(--text-primary)] leading-relaxed">{item.notes}</p>
          </div>
        )}

        <div>
          <div className="text-[11.5px] font-medium text-[var(--text-secondary)] mb-1.5">
            {translate(lang, 'pastHistoryHeading')}
          </div>
          {(item.rentalHistory || []).length > 0 ? (
            <div className="flex flex-col gap-1.5">
              {item.rentalHistory.map((h, i) => (
                <div
                  key={`${h.renterName}_${h.rentedAt}_${i}`}
                  className="px-2.5 py-2 rounded-[6px] flex justify-between gap-2 text-[12px]"
                  style={{ background: 'var(--bg-secondary)' }}
                >
                  <div className="min-w-0">
                    <strong className="font-semibold text-[var(--text-primary)] block truncate">
                      {h.renterName}
                    </strong>
                    {(h.notes || h.renterContact) && (
                      <div className="text-[11px] text-[var(--text-tertiary)] truncate">
                        {h.notes || h.renterContact}
                      </div>
                    )}
                  </div>
                  <div className="text-end shrink-0 tabular-nums">
                    <div className="text-[var(--text-primary)]">{formatDate(h.rentedAt, lang)}</div>
                    <div className="text-[11px] text-[var(--text-tertiary)]">
                      {translate(lang, 'backPrefix')} {formatDate(h.returnedAt, lang)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-[11.5px] text-[var(--text-tertiary)]">
              {translate(lang, 'noPastRentals')}
            </div>
          )}
        </div>
      </div>

      {/* Floating action bar */}
      <div
        className="absolute bottom-3.5 start-4 end-4 px-2.5 py-1.5 rounded-[10px] backdrop-blur-xl flex items-center justify-between gap-1.5"
        style={{ background: 'var(--panel-bg)', boxShadow: 'var(--shadow-md)' }}
      >
        {item.status === 'rented' ? (
          <button
            type="button"
            onClick={() => onReturn(item.id)}
            className="h-7 px-3 rounded-[6px] text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap focus-ring"
            style={{ background: 'var(--green-soft)', color: 'var(--green)' }}
          >
            {translate(lang, 'markReturnedBtn')}
          </button>
        ) : item.status === 'available' ? (
          <button
            type="button"
            onClick={() => onRent(item.id)}
            className="h-7 px-3 rounded-[6px] text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap focus-ring"
            style={{ background: 'var(--orange-soft)', color: 'var(--orange)' }}
          >
            {translate(lang, 'rentOutBtn')}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSetAvailable(item.id)}
            className="h-7 px-3 rounded-[6px] text-[12px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] whitespace-nowrap focus-ring"
            style={{
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {translate(lang, 'setAvailableBtn')}
          </button>
        )}

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => onCopySummary(item)}
            title={translate(lang, 'copySummary')}
            aria-label={translate(lang, 'copySummary')}
            className="w-7 h-7 rounded-[6px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-ring"
          >
            <Share2 className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => onEdit(item.id)}
            title={translate(lang, 'editBtn')}
            aria-label={`${translate(lang, 'editBtn')} ${item.name}`}
            className="w-7 h-7 rounded-[6px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-ring"
          >
            <Pencil className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(item)}
            title={translate(lang, 'deleteBtn')}
            aria-label={`${translate(lang, 'deleteBtn')} ${item.name}`}
            className="w-7 h-7 rounded-[6px] grid place-items-center hover:bg-[var(--red-soft)] cursor-pointer transition-colors focus-ring"
            style={{ color: 'var(--red)' }}
          >
            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </aside>
  );
}
