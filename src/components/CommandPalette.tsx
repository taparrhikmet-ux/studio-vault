import { useState, useEffect, useMemo, useRef } from 'react';
import { Search } from 'lucide-react';
import type { GearItem, LangCode, ViewMode } from '../types';
import { effectiveStatus } from '../utils/gearLogic';
import { translate, translateCategory, translateStatus } from '../utils/i18n';

interface CommandPaletteProps {
  gearList: GearItem[];
  lang: LangCode;
  onClose: () => void;
  onAddGear: () => void;
  onAddClient: () => void;
  onSwitchView: (view: ViewMode) => void;
  onToggleTheme: () => void;
  onChangeLang: (lang: LangCode) => void;
  onOpenShortcuts: () => void;
  onInspectGear: (id: string) => void;
}

interface CommandItem {
  id: string;
  label: string;
  sub: string;
  run: () => void;
}

export function CommandPalette({
  gearList,
  lang,
  onClose,
  onAddGear,
  onAddClient,
  onSwitchView,
  onToggleTheme,
  onChangeLang,
  onOpenShortcuts,
  onInspectGear,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const q = query.trim().toLowerCase();
    const actions: CommandItem[] = [
      { id: 'cmd_add', label: translate(lang, 'cmdAdd'), sub: '⌘N', run: onAddGear },
      { id: 'cmd_add_client', label: translate(lang, 'cmdAddClient'), sub: translate(lang, 'navClients'), run: onAddClient },
      { id: 'cmd_all', label: translate(lang, 'navAllGear'), sub: translate(lang, 'library'), run: () => onSwitchView('inventory') },
      { id: 'cmd_rentals', label: translate(lang, 'navActiveRentals'), sub: translate(lang, 'library'), run: () => onSwitchView('rentals') },
      { id: 'cmd_history', label: translate(lang, 'navHistory'), sub: translate(lang, 'library'), run: () => onSwitchView('history') },
      { id: 'cmd_clients', label: translate(lang, 'navClients'), sub: translate(lang, 'library'), run: () => onSwitchView('clients') },
      { id: 'cmd_theme', label: translate(lang, 'cmdTheme'), sub: 'Appearance', run: onToggleTheme },
      { id: 'cmd_en', label: 'English (EN)', sub: 'Language', run: () => onChangeLang('en') },
      { id: 'cmd_fr', label: 'Français (FR)', sub: 'Langue', run: () => onChangeLang('fr') },
      { id: 'cmd_ar', label: 'العربية (AR)', sub: 'اللغة', run: () => onChangeLang('ar') },
      { id: 'cmd_shortcuts', label: translate(lang, 'cmdShortcuts'), sub: '⌘/', run: onOpenShortcuts },
    ];

    const gearMatches: CommandItem[] = gearList.map((g) => ({
      id: `gear_${g.id}`,
      label: g.name,
      sub: `${translateCategory(lang, g.category)} · ${translateStatus(lang, effectiveStatus(g))}${
        g.currentRental ? ` · ${g.currentRental.renterName}` : ''
      }`,
      run: () => onInspectGear(g.id),
    }));

    return [...actions, ...gearMatches]
      .filter((c) => !q || c.label.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q))
      .slice(0, 12);
  }, [query, gearList, lang, onAddGear, onAddClient, onSwitchView, onToggleTheme, onChangeLang, onOpenShortcuts, onInspectGear]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const execute = (item?: CommandItem) => {
    if (!item) return;
    onClose();
    item.run();
  };

  return (
    <div
      className="fixed inset-0 bg-black/35 flex items-start justify-center pt-[10vh] p-4 z-60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={translate(lang, 'scCmd')}
        className="w-full max-w-[540px] rounded-[12px] overflow-hidden backdrop-blur-2xl anim-pop"
        style={{ background: 'var(--panel-bg)', boxShadow: 'var(--shadow-lg)' }}
      >
        <div
          className="flex items-center gap-2.5 px-4 py-3"
          style={{ borderBottom: '0.5px solid var(--border)' }}
        >
          <Search className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" strokeWidth={2} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((prev) => (prev + 1) % Math.max(1, items.length));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((prev) => (prev - 1 + items.length) % Math.max(1, items.length));
              } else if (e.key === 'Enter' && items[activeIndex]) {
                e.preventDefault();
                execute(items[activeIndex]);
              }
            }}
            placeholder={translate(lang, 'cmdPlaceholder')}
            aria-label={translate(lang, 'cmdPlaceholder')}
            autoComplete="off"
            className="flex-1 bg-transparent outline-none text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
          />
          <span className="kbd-cap">Esc</span>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-1.5">
          {items.length > 0 ? (
            items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => execute(item)}
                  className="w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[6px] text-[13px] text-start cursor-pointer transition-colors"
                  style={{
                    background: active ? 'var(--accent)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--text-primary)',
                  }}
                >
                  <span className="truncate">{item.label}</span>
                  <span
                    className="text-[11px] shrink-0 whitespace-nowrap"
                    style={{ color: active ? 'rgba(255,255,255,0.82)' : 'var(--text-secondary)' }}
                  >
                    {item.sub}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="p-3 text-[12px] text-[var(--text-tertiary)] text-center">
              {translate(lang, 'cmdNoResults')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
