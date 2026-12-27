import { useEffect, useState, type FormEvent } from 'react';
import { Lock, UserCheck } from 'lucide-react';
import type { ClientAccount, LangCode } from '../types';
import { translate } from '../utils/i18n';
import { verifyCredentials } from '../utils/crypto';
import { verifyClientCredentials } from '../utils/clientLogic';

interface AuthOverlayProps {
  lang: LangCode;
  clients: ClientAccount[];
  initialMode?: 'admin' | 'client';
  initialUsername?: string;
  onChangeLang: (lang: LangCode) => void;
  onUnlockAdmin: () => void;
  onUnlockClient: (client: ClientAccount) => void;
}

const LANGS: LangCode[] = ['en', 'fr', 'ar'];

export function AuthOverlay({
  lang,
  clients,
  initialMode = 'admin',
  initialUsername = '',
  onChangeLang,
  onUnlockAdmin,
  onUnlockClient,
}: AuthOverlayProps) {
  const [mode, setMode] = useState<'admin' | 'client'>(initialMode);
  const [username, setUsername] = useState(
    initialMode === 'client' ? initialUsername : 'admin'
  );
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(initialMode);
    if (initialMode === 'client' && initialUsername) {
      setUsername(initialUsername);
    }
  }, [initialMode, initialUsername]);

  const switchMode = (next: 'admin' | 'client') => {
    setMode(next);
    setError('');
    setPassword('');
    setUsername(next === 'admin' ? 'admin' : initialUsername);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'admin') {
      if (verifyCredentials(username, password)) {
        setError('');
        onUnlockAdmin();
      } else {
        setError(translate(lang, 'authInvalid'));
      }
      return;
    }

    const matched = verifyClientCredentials(clients, username, password);
    if (matched) {
      setError('');
      onUnlockClient(matched);
    } else {
      setError(translate(lang, 'authClientInvalid'));
    }
  };

  return (
    <div
      className="min-h-dvh grid place-items-center p-5"
      style={{ background: 'var(--desktop-bg)' }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="authTitle"
        className="w-full max-w-[380px] p-6 rounded-[14px] backdrop-blur-2xl flex flex-col items-center text-center gap-2 anim-pop"
        style={{
          background: 'var(--panel-bg)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div className="w-full flex justify-end mb-1">
          <div
            className="inline-flex p-0.5 rounded-[6px]"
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
                  className="px-1.5 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase transition-colors cursor-pointer focus-ring"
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
        </div>

        <div
          className="w-[50px] h-[50px] rounded-[12px] grid place-items-center mb-1"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
          aria-hidden="true"
        >
          {mode === 'admin' ? (
            <Lock className="w-6 h-6" strokeWidth={1.8} />
          ) : (
            <UserCheck className="w-6 h-6" strokeWidth={1.8} />
          )}
        </div>

        <h1
          id="authTitle"
          className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]"
        >
          StudioVault
        </h1>
        <p className="text-[12.5px] text-[var(--text-secondary)] mb-1">
          {mode === 'admin'
            ? translate(lang, 'authSubtitle')
            : translate(lang, 'authClientSubtitle')}
        </p>

        {/* Role Switcher */}
        <div
          className="w-full grid grid-cols-2 p-0.5 rounded-[8px] mb-1.5"
          role="tablist"
          aria-label="Sign-in mode"
          style={{
            background: 'var(--bg-secondary)',
            border: '0.5px solid var(--border)',
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'admin'}
            onClick={() => switchMode('admin')}
            className="h-7 rounded-[6px] text-[12px] font-medium cursor-pointer transition-colors whitespace-nowrap focus-ring"
            style={{
              background: mode === 'admin' ? 'var(--bg-elevated)' : 'transparent',
              color: mode === 'admin' ? 'var(--text-primary)' : 'var(--text-secondary)',
              boxShadow: mode === 'admin' ? 'var(--shadow-sm)' : 'none',
            }}
          >
            {translate(lang, 'authModeAdmin')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'client'}
            onClick={() => switchMode('client')}
            className="h-7 rounded-[6px] text-[12px] font-medium cursor-pointer transition-colors whitespace-nowrap focus-ring"
            style={{
              background: mode === 'client' ? 'var(--bg-elevated)' : 'transparent',
              color: mode === 'client' ? 'var(--text-primary)' : 'var(--text-secondary)',
              boxShadow: mode === 'client' ? 'var(--shadow-sm)' : 'none',
            }}
          >
            {translate(lang, 'authModeClient')}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3 text-start">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="authUser"
              className="text-[11.5px] font-medium text-[var(--text-secondary)]"
            >
              {mode === 'admin'
                ? translate(lang, 'authUserLabel')
                : translate(lang, 'clientUsernameLabel').replace(' *', '')}
            </label>
            <input
              id="authUser"
              type="text"
              dir="ltr"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={mode === 'client' ? 'alex.rivera' : 'admin'}
              className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
              style={{
                background: 'var(--bg-primary)',
                border: '0.5px solid var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="authPass"
              className="text-[11.5px] font-medium text-[var(--text-secondary)]"
            >
              {mode === 'admin'
                ? translate(lang, 'authPassLabel')
                : translate(lang, 'clientAccessCodeLabel')}
            </label>
            <input
              id="authPass"
              type="password"
              dir="ltr"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                mode === 'admin'
                  ? translate(lang, 'authPassPlaceholder')
                  : 'ABCD-1234'
              }
              className="sv-input h-8 px-2.5 rounded-[6px] text-[12.5px] outline-none focus-ring"
              style={{
                background: 'var(--bg-primary)',
                border: '0.5px solid var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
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

          <button
            type="submit"
            className="h-[34px] w-full mt-0.5 rounded-[6px] text-[12.5px] font-medium text-white cursor-pointer transition-opacity hover:opacity-92 active:scale-[0.99] focus-ring"
            style={{ background: 'var(--accent)' }}
          >
            {mode === 'admin'
              ? translate(lang, 'authSignInBtn')
              : translate(lang, 'authClientSignInBtn')}
          </button>
        </form>
      </div>
    </div>
  );
}
