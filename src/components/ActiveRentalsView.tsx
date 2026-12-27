import { Bell } from 'lucide-react';
import type { GearItem, LangCode } from '../types';
import { formatCurrency, formatDate, isOverdue, overdueDays } from '../utils/gearLogic';
import { translate, translateCategory, translatePayment } from '../utils/i18n';
import { GearImage } from './GearImage';
import { StatusBadge } from './StatusBadge';

interface ActiveRentalsViewProps {
  rentedItems: GearItem[];
  lang: LangCode;
  onSelect: (id: string) => void;
  onReturn: (id: string) => void;
  onSendReminder: (item: GearItem) => void;
}

export function ActiveRentalsView({
  rentedItems,
  lang,
  onSelect,
  onReturn,
  onSendReminder,
}: ActiveRentalsViewProps) {
  const sorted = [...rentedItems].sort((a, b) =>
    (a.currentRental?.dueDate || '9999').localeCompare(b.currentRental?.dueDate || '9999')
  );

  if (sorted.length === 0) {
    return (
      <div className="py-16 px-6 text-center flex flex-col items-center gap-2">
        <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
          {translate(lang, 'noActiveRentals')}
        </h3>
        <p className="text-[12.5px] text-[var(--text-secondary)] max-w-[360px]">
          {translate(lang, 'noActiveRentalsDesc')}
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-[8px] overflow-x-auto"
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
            <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thRentedTo')}</th>
            <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thRentedDate')}</th>
            <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thDueDate')}</th>
            <th className="text-start py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thRatePayment')}</th>
            <th className="text-end py-2.5 px-3 whitespace-nowrap">{translate(lang, 'thActions')}</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((item) => {
            const r = item.currentRental!;
            const over = isOverdue(item);
            const days = overdueDays(r.dueDate);
            return (
              <tr
                key={item.id}
                onClick={() => onSelect(item.id)}
                className="cursor-pointer transition-colors hover:bg-[var(--surface-hover)]"
                style={{ borderBottom: '0.5px solid var(--border)' }}
              >
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-2.5 min-w-[200px]">
                    <div
                      className="w-9 h-9 rounded-[6px] overflow-hidden shrink-0 grid place-items-center"
                      style={{ background: 'var(--bg-secondary)' }}
                    >
                      <GearImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        compact
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">{item.name}</div>
                      <div className="text-[11px] text-[var(--text-tertiary)]">
                        {translateCategory(lang, item.category)}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="py-2.5 px-3">
                  <div className="font-semibold text-[var(--text-primary)]">{r.renterName}</div>
                  <div className="text-[11px] text-[var(--text-tertiary)]">
                    {r.renterContact || '—'}
                  </div>
                </td>

                <td className="py-2.5 px-3 tabular-nums whitespace-nowrap text-[var(--text-secondary)]">
                  {formatDate(r.rentedAt, lang)}
                </td>

                <td className="py-2.5 px-3 tabular-nums whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--text-primary)]">{formatDate(r.dueDate, lang)}</span>
                    {over && <StatusBadge status="overdue" lang={lang} labelOverride={`${days}d`} />}
                  </div>
                </td>

                <td className="py-2.5 px-3 whitespace-nowrap text-[var(--text-secondary)] tabular-nums">
                  {formatCurrency(r.agreedRate ?? item.dailyRate)}
                  {translate(lang, 'perDayShort')} · {translatePayment(lang, r.paymentStatus)}
                </td>

                <td
                  className="py-2.5 px-3 text-end whitespace-nowrap"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSendReminder(item)}
                      className="h-6 px-2 rounded-[6px] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-90 focus-ring whitespace-nowrap shrink-0"
                      style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <Bell className="w-3 h-3" strokeWidth={2} />
                      {translate(lang, 'sendReminderBtn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onReturn(item.id)}
                      className="h-6 px-2.5 rounded-[6px] text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-90 focus-ring whitespace-nowrap shrink-0"
                      style={{ background: 'var(--green-soft)', color: 'var(--green)' }}
                    >
                      {translate(lang, 'returnBtn')}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
