import { useEffect, useState, type FormEvent } from 'react';
import { X, RefreshCw, KeyRound } from 'lucide-react';
import type { ClientAccount, LangCode } from '../types';
import { generateAccessCode, normalizeUsername } from '../utils/clientLogic';
import { translate } from '../utils/i18n';

interface ClientModalProps {
  lang: LangCode;
  editingClient: ClientAccount | null;
  existingClients: ClientAccount[];
  prefill?: { name?: string; contact?: string } | null;
  onClose: () => void;
  onSave: (data: {
    id?: string;
    name: string;
    company: string;
    username: string;
    password: string;
    accessCode?: string;
    email: string;
    phone: string;
    notes: string;
    active: boolean;
  }) => void;
}

export function ClientModal({
  lang,
  editingClient,
  existingClients,
  prefill,
  onClose,
  onSave,
}: ClientModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [username, setUsername] = useState('');
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [active, setActive] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingClient) {
      setName(editingClient.name);
      setCompany(editingClient.company);
      setUsername(editingClient.username);
      setUsernameTouched(true);
      setPassword('');
      setEmail(editingClient.email);
      setPhone(editingClient.phone);
      setNotes(editingClient.notes);
      setActive(editingClient.active);
    } else {
      const initialName = prefill?.name || '';
      const contact = prefill?.contact || '';
      const looksEmail = contact.includes('@');
      setName(initialName);
      setCompany('');
      setUsername(initialName ? normalizeUsername(initialName) : '');
      setUsernameTouched(false);
      setPassword(generateAccessCode());
      setEmail(looksEmail ? contact : '');
      setPhone(!looksEmail ? contact : '');
      setNotes('');
      setActive(true);
    }
    setError('');
  }, [editingClient, prefill]);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!editingClient && !usernameTouched) {
      setUsername(normalizeUsername(value));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const normUser = normalizeUsername(username);
    if (!trimmedName || !normUser) {
      setError(translate(lang, 'authClientInvalid'));
      return;
    }
    const duplicate = existingClients.some(
      (c) => c.id !== editingClient?.id && c.username.trim().toLowerCase() === normUser
    );
    if (duplicate) {
      setError(`Username "@${normUser}" is already in use.`);
      return;
    }
    if (!editingClient && !password.trim()) {
      setError(translate(lang, 'clientPasswordLabel'));
      return;
    }

    onSave({
      id: editingClient?.id,
      name: trimmedName,
      company: company.trim(),
      username: normUser,
      password: password.trim(),
      accessCode: password.trim() || editingClient?.accessCode,
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      active,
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
        aria-labelledby="clientModalTitle"
        className="w-full max-w-[470px] max-h-[92dvh] rounded-[12px] flex flex-col overflow-hidden anim-pop"
        style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-lg)' }}
      >
        <div
          className="h-12 px-4.5 flex items-center justify-between shrink-0"
          style={{ borderBottom: '0.5px solid var(--border)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <KeyRound className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} strokeWidth={1.8} />
            <h2
              id="clientModalTitle"
              className="text-[15px] font-semibold text-[var(--text-primary)] truncate"
            >
              {editingClient ? translate(lang, 'editClientTitle') : translate(lang, 'addClientTitle')}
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
          <p className="text-[12px] text-[var(--text-secondary)]">
            {translate(lang, 'clientPortalReadyHint')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="clientName" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'clientNameLabel')}
              </label>
              <input
                id="clientName"
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder={translate(lang, 'clientNamePlaceholder')}
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="clientCompany" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'clientCompanyLabel')}
              </label>
              <input
                id="clientCompany"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={translate(lang, 'clientCompanyPlaceholder')}
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="clientUsername" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'clientUsernameLabel')}
              </label>
              <input
                id="clientUsername"
                type="text"
                required
                dir="ltr"
                value={username}
                onChange={(e) => {
                  setUsernameTouched(true);
                  setUsername(normalizeUsername(e.target.value));
                }}
                placeholder="alex.rivera"
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="clientPassword" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'clientPasswordLabel')}
                {!editingClient && ' *'}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="clientPassword"
                  type="text"
                  dir="ltr"
                  required={!editingClient}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={editingClient ? translate(lang, 'clientPasswordHint') : 'ABCD-1234'}
                  className="sv-input flex-1 min-w-0 h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none tabular-nums focus-ring"
                  style={inputStyle}
                />
                <button
                  type="button"
                  onClick={() => setPassword(generateAccessCode())}
                  title={translate(lang, 'clientGenerateCode')}
                  aria-label={translate(lang, 'clientGenerateCode')}
                  className="h-8 px-2 rounded-[6px] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] whitespace-nowrap shrink-0 focus-ring"
                  style={{
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span className="hidden sm:inline">{translate(lang, 'clientGenerateCode')}</span>
                </button>
              </div>
              {editingClient && (
                <span className="text-[10.5px] text-[var(--text-tertiary)]">
                  {translate(lang, 'clientPasswordHint')}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="clientEmail" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'clientEmailLabel')}
              </label>
              <input
                id="clientEmail"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@studio.com"
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="clientPhone" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'clientPhoneLabel')}
              </label>
              <input
                id="clientPhone"
                type="text"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555-0192"
                className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none tabular-nums focus-ring"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label htmlFor="clientNotes" className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                {translate(lang, 'clientNotesLabel')}
              </label>
              <textarea
                id="clientNotes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="sv-input py-1.5 px-2.5 rounded-[6px] text-[12.5px] outline-none resize-y focus-ring"
                style={inputStyle}
              />
            </div>

            <label className="sm:col-span-2 flex items-center gap-2 text-[12.5px] text-[var(--text-primary)] cursor-pointer select-none pt-0.5">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-4 h-4 accent-[var(--accent)] cursor-pointer"
              />
              <span>{translate(lang, 'clientActiveLabel')}</span>
            </label>
          </div>

          {error && (
            <div
              role="alert"
              className="text-[12px] py-1.5 px-2.5 rounded-[6px] text-center font-medium"
              style={{ background: 'var(--red-soft)', color: 'var(--red)' }}
            >
              {error}
            </div>
          )}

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
              {translate(lang, 'saveClientBtn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
