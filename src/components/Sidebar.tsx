import type { ChangeEvent } from 'react';
import {
  LayoutGrid,
  Users,
  Clock,
  Sun,
  Moon,
  Upload,
  Download,
  Trash2,
  Lock,
  UserCheck,
} from 'lucide-react';
import type { LangCode, StudioStats, ViewMode } from '../types';
import { CATEGORIES } from '../data/categories';
import { translate, translateCategory } from '../utils/i18n';

interface SidebarProps {
  lang: LangCode;
  isDark: boolean;
  collapsed: boolean;
  mobileOpen: boolean;
  currentView: ViewMode;
  currentCategory: string;
  stats: StudioStats;
  clientsCount: number;
  onChangeLang: (lang: LangCode) => void;
  onToggleTheme: () => void;
  onSelectView: (view: ViewMode) => void;
  onSelectCategory: (cat: string) => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onClearAll: () => void;
  onLock: () => void;
  onOpenShortcuts: () => void;
  onCloseMobile: () => void;
}

const LANGS: LangCode[] = ['en', 'fr', 'ar'];

export function Sidebar({
  lang,
  isDark,
  collapsed,
  mobileOpen,
  currentView,
  currentCategory,
  stats,
  clientsCount,
  onChangeLang,
  onToggleTheme,
  onSelectView,
  onSelectCategory,
  onExport,
  onImport,
  onClearAll,
  onLock,
  onOpenShortcuts,
  onCloseMobile,
}: SidebarProps) {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImport(file);
    e.target.value = '';
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/35 z-38 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Sidebar Navigation"
        className={`
          flex flex-col shrink-0 backdrop-blur-xl transition-all duration-200
          border-e border-[var(--border)]
          fixed inset-y-0 start-0 z-40 w-[264px] h-dvh
          lg:static lg:h-auto lg:translate-x-0 lg:rtl:translate-x-0
          ${mobileOpen ? 'translate-x-0 shadow-[var(--shadow-lg)]' : '-translate-x-full rtl:translate-x-full lg:shadow-none'}
          ${collapsed ? 'lg:w-0 lg:overflow-hidden lg:border-e-0 lg:opacity-0 lg:pointer-events-none' : 'lg:w-[236px] lg:opacity-100'}
        `}
        style={{ background: 'var(--sidebar-bg)' }}
      >
        {/* Top bar with traffic lights, lang switch, theme toggle */}
        <div className="h-[50px] px-3.5 flex items-center justify-between shrink-0">
          <div className="traffic-lights hidden lg:flex items-center gap-2" aria-hidden="true">
            <span
              className="w-3 h-3 rounded-full grid place-items-center text-[9px] font-bold leading-none"
              style={{ background: '#FF5F57', boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.12)' }}
            >
              <span className="tl-glyph text-transparent">&times;</span>
            </span>
            <span
              className="w-3 h-3 rounded-full grid place-items-center text-[9px] font-bold leading-none"
              style={{ background: '#FEBC2E', boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.12)' }}
            >
              <span className="tl-glyph text-transparent">&minus;</span>
            </span>
            <span
              className="w-3 h-3 rounded-full grid place-items-center text-[9px] font-bold leading-none"
              style={{ background: '#28C840', boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.12)' }}
            >
              <span className="tl-glyph text-transparent">+</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 ms-auto lg:ms-0">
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
              className="w-7 h-7 rounded-[6px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer focus-ring"
            >
              {isDark ? <Sun className="w-[15px] h-[15px]" strokeWidth={1.8} /> : <Moon className="w-[15px] h-[15px]" strokeWidth={1.8} />}
            </button>
          </div>
        </div>

        {/* Scrollable nav & categories */}
        <div className="flex-1 overflow-y-auto px-2.5 pt-1.5 pb-4 flex flex-col gap-5">
          <div className="flex flex-col gap-0.5">
            <div className="text-[11px] font-semibold text-[var(--text-tertiary)] px-2.5 py-1 tracking-[0.02em]">
              {translate(lang, 'library')}
            </div>
            <nav className="flex flex-col gap-0.5" aria-label="Main Navigation">
              <button
                type="button"
                onClick={() => onSelectView('inventory')}
                aria-current={currentView === 'inventory' ? 'page' : undefined}
                className="flex items-center gap-2 h-[30px] px-2.5 rounded-[6px] text-[13px] text-start cursor-pointer transition-colors focus-ring hover:bg-[var(--surface-hover)]"
                style={{
                  background: currentView === 'inventory' ? 'var(--surface-active)' : undefined,
                  fontWeight: currentView === 'inventory' ? 500 : 400,
                  color: 'var(--text-primary)',
                }}
              >
                <LayoutGrid className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} strokeWidth={1.7} />
                <span className="truncate whitespace-nowrap">{translate(lang, 'navAllGear')}</span>
                <span className="ms-auto text-[11px] text-[var(--text-secondary)] tabular-nums">
                  {stats.total}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectView('rentals')}
                aria-current={currentView === 'rentals' ? 'page' : undefined}
                className="flex items-center gap-2 h-[30px] px-2.5 rounded-[6px] text-[13px] text-start cursor-pointer transition-colors focus-ring hover:bg-[var(--surface-hover)]"
                style={{
                  background: currentView === 'rentals' ? 'var(--surface-active)' : undefined,
                  fontWeight: currentView === 'rentals' ? 500 : 400,
                  color: 'var(--text-primary)',
                }}
              >
                <Users className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} strokeWidth={1.7} />
                <span className="truncate whitespace-nowrap">{translate(lang, 'navActiveRentals')}</span>
                <span
                  className="ms-auto text-[11px] font-semibold tabular-nums"
                  style={{ color: stats.rentedCount > 0 ? 'var(--orange)' : 'var(--text-secondary)' }}
                >
                  {stats.rentedCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectView('history')}
                aria-current={currentView === 'history' ? 'page' : undefined}
                className="flex items-center gap-2 h-[30px] px-2.5 rounded-[6px] text-[13px] text-start cursor-pointer transition-colors focus-ring hover:bg-[var(--surface-hover)]"
                style={{
                  background: currentView === 'history' ? 'var(--surface-active)' : undefined,
                  fontWeight: currentView === 'history' ? 500 : 400,
                  color: 'var(--text-primary)',
                }}
              >
                <Clock className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} strokeWidth={1.7} />
                <span className="truncate whitespace-nowrap">{translate(lang, 'navHistory')}</span>
                <span className="ms-auto text-[11px] text-[var(--text-secondary)] tabular-nums">
                  {stats.historyCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectView('clients')}
                aria-current={currentView === 'clients' ? 'page' : undefined}
                className="flex items-center gap-2 h-[30px] px-2.5 rounded-[6px] text-[13px] text-start cursor-pointer transition-colors focus-ring hover:bg-[var(--surface-hover)]"
                style={{
                  background: currentView === 'clients' ? 'var(--surface-active)' : undefined,
                  fontWeight: currentView === 'clients' ? 500 : 400,
                  color: 'var(--text-primary)',
                }}
              >
                <UserCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} strokeWidth={1.7} />
                <span className="truncate whitespace-nowrap">{translate(lang, 'navClients')}</span>
                <span className="ms-auto text-[11px] text-[var(--text-secondary)] tabular-nums">
                  {clientsCount}
                </span>
              </button>
            </nav>
          </div>

          <div className="flex flex-col gap-0.5">
            <div className="text-[11px] font-semibold text-[var(--text-tertiary)] px-2.5 py-1 tracking-[0.02em]">
              {translate(lang, 'categories')}
            </div>
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="flex items-center gap-2 h-[30px] px-2.5 rounded-[6px] text-[13px] text-start cursor-pointer transition-colors focus-ring hover:bg-[var(--surface-hover)]"
                style={{
                  background: currentView === 'inventory' && currentCategory === 'all' ? 'var(--surface-active)' : undefined,
                  fontWeight: currentView === 'inventory' && currentCategory === 'all' ? 500 : 400,
                  color: 'var(--text-primary)',
                }}
              >
                <span className="truncate whitespace-nowrap">{translate(lang, 'allCategories')}</span>
                <span className="ms-auto text-[11px] text-[var(--text-secondary)] tabular-nums">
                  {stats.total}
                </span>
              </button>

              {CATEGORIES.map((cat) => {
                const active = currentView === 'inventory' && currentCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="flex items-center gap-2 h-[30px] px-2.5 rounded-[6px] text-[13px] text-start cursor-pointer transition-colors focus-ring hover:bg-[var(--surface-hover)]"
                    style={{
                      background: active ? 'var(--surface-active)' : undefined,
                      fontWeight: active ? 500 : 400,
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="truncate whitespace-nowrap">{translateCategory(lang, cat)}</span>
                    <span className="ms-auto text-[11px] text-[var(--text-secondary)] tabular-nums">
                      {stats.categoryCounts[cat] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div
          className="p-2.5 flex items-center gap-0.5 shrink-0"
          style={{ borderTop: '0.5px solid var(--border)' }}
        >
          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-[6px] text-[11.5px] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-ring whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
            <span>{translate(lang, 'exportBtn')}</span>
          </button>

          <label className="inline-flex items-center gap-1 px-2 py-1.5 rounded-[6px] text-[11.5px] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-within:outline-2 focus-within:outline-[var(--accent)] whitespace-nowrap shrink-0">
            <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
            <span>{translate(lang, 'importBtn')}</span>
            <input
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={handleFileChange}
            />
          </label>

          <button
            type="button"
            onClick={onClearAll}
            title={translate(lang, 'clearAllTitle')}
            aria-label={translate(lang, 'clearAllTitle')}
            className="p-1.5 rounded-[6px] hover:bg-[var(--red-soft)] cursor-pointer transition-colors focus-ring shrink-0"
            style={{ color: 'var(--red)' }}
          >
            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onLock}
            title={translate(lang, 'lockAppTitle')}
            aria-label={translate(lang, 'lockAppTitle')}
            className="p-1.5 rounded-[6px] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-ring shrink-0"
          >
            <Lock className="w-3.5 h-3.5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenShortcuts}
            title={`${translate(lang, 'shortcutsTitleAttr')} (⌘/)`}
            aria-label={translate(lang, 'shortcutsTitleAttr')}
            className="ms-auto p-1 rounded-[6px] hover:bg-[var(--surface-hover)] cursor-pointer transition-colors focus-ring shrink-0"
          >
            <span className="kbd-cap">⌘/</span>
          </button>
        </div>
      </aside>
    </>
  );
}
