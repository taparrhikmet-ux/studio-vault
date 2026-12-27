import { useState, useEffect, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { ClientAccount, GearItem, LangCode, PaymentStatus } from '../types';
import { PAYMENT_STATUSES } from '../data/categories';
import { addDaysISO, formatCurrency, todayISO } from '../utils/gearLogic';
import { translate, translateCategory, translatePayment } from '../utils/i18n';
import { GearImage } from './GearImage';

interface RentModalProps {
  item: GearItem;
  clients: ClientAccount[];
  lang: LangCode;
  onClose: () => void;
  onConfirm: (data: {
    gearId: string;
    clientId?: string;
    renterName: string;
    renterContact: string;
    rentedAt: string;
    dueDate: string;
    agreedRate: number;
    paymentStatus: PaymentStatus | string;
    notes: string;
  }) => Promise<void>;
}

export function RentModal({ item, clients, lang, onClose, onConfirm }: RentModalProps) {
  const [selectedClientId, setSelectedClientId] = useState('');
  const [renterName, setRenterName] = useState('');
  const [renterContact, setRenterContact] = useState('');
  const [rentDate, setRentDate] = useState(todayISO());
  const [dueDate, setDueDate] = useState(addDaysISO(todayISO(), 2));
  const [agreedRate, setAgreedRate] = useState(item.dailyRate ? String(item.dailyRate) : '');
  const [paymentStatus, setPaymentStatus] = useState<string>('Unpaid');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setRentDate(todayISO());
    setDueDate(addDaysISO(todayISO(), 2));
    setAgreedRate(item.dailyRate ? String(item.dailyRate) : '');
  }, [item]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = renterName.trim();
    if (!trimmed || submitting) return;
    setSubmitting(true);
    try {
      await onConfirm({
        gearId: item.id,
        clientId: selectedClientId || undefined,
        renterName: trimmed,
        renterContact: renterContact.trim(),
        rentedAt: rentDate,
        dueDate,
        agreedRate: Number(agreedRate) || item.dailyRate || 0,
        paymentStatus,
        notes: notes.trim(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelectClient = (clientId: string) => {
    setSelectedClientId(clientId);
    const client = clients.find((c) => c.id === clientId);
    if (client) {
      setRenterName(client.company ? `${client.name} / ${client.company}` : client.name);
      setRenterContact(client.phone || client.email || '');
    }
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
        aria-labelledby="rentModalTitle"
        className="w-full max-w-[440px] max-h-[92dvh] rounded-[12px] flex flex-col overflow-hidden anim-pop"
        style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-lg)' }}
      >
        <div
          className="h-12 px-4.5 flex items-center justify-between shrink-0"
          style={{ borderBottom: '0.5px solid var(--border)' }}
        >
          <h2 id="rentModalTitle" className="text-[15px] font-semibold text-[var(--text-primary)]">
            {translate(lang, 'rentModalTitle')}
          </h2>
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
            className="flex items-center gap-2.5 p-2.5 rounded-[8px]"
            style={{ background: 'var(--bg-secondary)' }}
          >
            <div
              className="w-9 h-9 rounded-[6px] overflow-hidden shrink-0 grid place-items-center"
              style={{ background: 'var(--bg-primary)' }}
            >
              <GearImage src={item.image} alt={item.name} className="w-full h-full object-cover" compact />
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-[var(--text-primary)] truncate">{item.name}</div>
              <div className="text-[11px] text-[var(--text-tertiary)] tabular-nums">
                {translateCategory(lang, item.category)} ·{' '}
                {item.dailyRate
                  ? `${formatCurrency(item.dailyRate)}${translate(lang, 'perDayFull')}`
                  : translate(lang, 'noRate')}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {clients.length > 0 && (
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="rentClientSelect" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                  {translate(lang, 'selectClientOptional')}
                </label>
                <select
                  id="rentClientSelect"
                  value={selectedClientId}
                  onChange={(e) => handleSelectClient(e.target.value)}
                  className="sv-input h-7 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                  style={inputStyle}
                >
                  <option value="">{translate(lang, 'manualRenterOption')}</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                      {c.company ? ` (${c.company})` : ''} — @{c.username}
                    </option>
                  ))}
                </select>
                <span className="text-[10.5px] text-[var(--text-tertiary)]">
                  {translate(lang, 'createPortalHint')}
                </span>
              </div>
            )}

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label htmlFor="renterName" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'renterNameLabel')}
              </label>
              <input
                id="renterName"
                type="text"
                required
                value={renterName}
                onChange={(e) => setRenterName(e.target.value)}
                placeholder={translate(lang, 'renterNamePlaceholder')}
                className="sv-input h-7 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label htmlFor="renterContact" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'renterContactLabel')}
              </label>
              <input
                id="renterContact"
                type="text"
                value={renterContact}
                onChange={(e) => setRenterContact(e.target.value)}
                placeholder={translate(lang, 'renterContactPlaceholder')}
                className="sv-input h-7 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="rentDate" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'rentDateLabel')}
              </label>
              <input
                id="rentDate"
                type="date"
                required
                value={rentDate}
                onChange={(e) => setRentDate(e.target.value)}
                className="sv-input h-7 px-2.5 rounded-[6px] text-[12.5px] outline-none tabular-nums focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="rentDueDate" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'dueDateLabel')}
              </label>
              <input
                id="rentDueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="sv-input h-7 px-2.5 rounded-[6px] text-[12.5px] outline-none tabular-nums focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="rentAgreedRate" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'dailyRateLabel')}
              </label>
              <input
                id="rentAgreedRate"
                type="number"
                min="0"
                step="1"
                value={agreedRate}
                onChange={(e) => setAgreedRate(e.target.value)}
                className="sv-input h-7 px-2.5 rounded-[6px] text-[12.5px] outline-none tabular-nums focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="rentPaymentStatus" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'paymentStatusLabel')}
              </label>
              <select
                id="rentPaymentStatus"
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value)}
                className="sv-input h-7 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              >
                {PAYMENT_STATUSES.map((p) => (
                  <option key={p} value={p}>
                    {translatePayment(lang, p)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label htmlFor="rentNotes" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'rentNotesLabel')}
              </label>
              <textarea
                id="rentNotes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={translate(lang, 'rentNotesPlaceholder')}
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
              className="h-7 px-3 rounded-[6px] text-[12.5px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] focus-ring"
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
              disabled={submitting}
              className="h-7 px-3.5 rounded-[6px] text-[12.5px] font-medium text-white cursor-pointer transition-opacity hover:opacity-92 disabled:opacity-60 focus-ring"
              style={{ background: 'var(--accent)' }}
            >
              {translate(lang, 'confirmCheckoutBtn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
