/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Camera } from 'lucide-react';
import type {
  AppSession,
  ClientAccount,
  ClientNotification,
  ConfirmState,
  GearItem,
  GearStatus,
  LangCode,
  LayoutMode,
  NotificationKind,
  PaymentStatus,
  SortOption,
  ToastMessage,
  ViewMode,
} from './types';
import { AUTH_KEY, AUTH_PASS_HASH, sha256Hex } from './utils/crypto';
import {
  buildGearSummary,
  buildRentalHistoryEntries,
  computeStudioStats,
  createSampleData,
  filterAndSortGear,
  todayISO,
  uid,
  validateImportPayload,
} from './utils/gearLogic';
import {
  buildAutoReminders,
  buildClientShareUrl,
  clientUid,
  findClientForRenter,
  notifUid,
} from './utils/clientLogic';
import { translate, translateCategory } from './utils/i18n';
import {
  LANG_KEY,
  THEME_KEY,
  clearAllGearFromDB,
  compressImageFile,
  deleteGearFromDB,
  loadGearFromDB,
  saveAllGearToDB,
  uploadPhotoIfPossible,
  upsertGearToDB,
} from './services/storage';
import {
  fireBrowserNotification,
  getBrowserNotificationPermission,
  loadClients,
  loadNotifications,
  loadSession,
  requestBrowserNotificationPermission,
  saveClients,
  saveNotifications,
  saveSession,
} from './services/clientStorage';
import { AuthOverlay } from './components/AuthOverlay';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { SummaryStrip } from './components/SummaryStrip';
import { FilterBar } from './components/FilterBar';
import { GearGrid } from './components/GearGrid';
import { GearTable } from './components/GearTable';
import { ActiveRentalsView } from './components/ActiveRentalsView';
import { HistoryView } from './components/HistoryView';
import { ClientsView } from './components/ClientsView';
import { ClientPortal } from './components/ClientPortal';
import { ClientModal } from './components/ClientModal';
import { SendNotificationModal } from './components/SendNotificationModal';
import { InspectorPanel } from './components/InspectorPanel';
import { GearModal } from './components/GearModal';
import { RentModal } from './components/RentModal';
import { CommandPalette } from './components/CommandPalette';
import { ShortcutsModal } from './components/ShortcutsModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ToastContainer } from './components/ToastContainer';

function readInitialLang(): LangCode {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'fr' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function readInitialTheme(): 'light' | 'dark' | null {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function getSystemDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function readInitialPortalParams(): { mode: 'admin' | 'client'; username: string } {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('portal') === 'client') {
      return { mode: 'client', username: params.get('u') || '' };
    }
  } catch {
    // Ignore
  }
  return { mode: 'admin', username: '' };
}

function readInitialSession(): AppSession {
  const stored = loadSession();
  if (stored) return stored;
  try {
    if (localStorage.getItem(AUTH_KEY) === AUTH_PASS_HASH) {
      return { role: 'admin' };
    }
  } catch {
    // Ignore
  }
  return null;
}

export default function App() {
  const portalParams = useMemo(() => readInitialPortalParams(), []);
  const [lang, setLang] = useState<LangCode>(readInitialLang);
  const [themeOverride, setThemeOverride] = useState<'light' | 'dark' | null>(readInitialTheme);
  const [isSystemDark, setIsSystemDark] = useState<boolean>(getSystemDark);
  const [session, setSession] = useState<AppSession>(readInitialSession);

  const [clients, setClients] = useState<ClientAccount[]>(() => loadClients());
  const [notifications, setNotifications] = useState<ClientNotification[]>(() => loadNotifications());
  const [browserPerm, setBrowserPerm] = useState<NotificationPermission | 'unsupported'>(() =>
    getBrowserNotificationPermission()
  );

  const [gearList, setGearList] = useState<GearItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [currentView, setCurrentView] = useState<ViewMode>('inventory');
  const [currentCategory, setCurrentCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('updated');
  const [layout, setLayout] = useState<LayoutMode>('grid');

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [selectedGearId, setSelectedGearId] = useState<string | null>(null);

  const [gearModalState, setGearModalState] = useState<{ open: boolean; editingId: string | null }>({
    open: false,
    editingId: null,
  });
  const [clientModalState, setClientModalState] = useState<{
    open: boolean;
    editingClient: ClientAccount | null;
    prefill?: { name?: string; contact?: string } | null;
  }>({ open: false, editingClient: null, prefill: null });
  const [notifModalState, setNotifModalState] = useState<{
    open: boolean;
    client: ClientAccount | null;
    defaultGearId?: string;
  }>({ open: false, client: null });
  const [rentGearId, setRentGearId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isAuthenticated = session !== null;
  const isAdminSession = session?.role === 'admin';
  const activeClient = useMemo(
    () =>
      session?.role === 'client'
        ? clients.find((c) => c.id === session.clientId) || null
        : null,
    [session, clients]
  );

  const searchInputRef = useRef<HTMLInputElement>(null);
  const isDark = themeOverride ? themeOverride === 'dark' : isSystemDark;

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  // Sync HTML lang/dir attributes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  // Sync theme attribute & listen to OS preference
  useEffect(() => {
    if (themeOverride) {
      document.documentElement.setAttribute('data-theme', themeOverride);
      try {
        localStorage.setItem(THEME_KEY, themeOverride);
      } catch {
        // Ignore
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      try {
        localStorage.removeItem(THEME_KEY);
      } catch {
        // Ignore
      }
    }
  }, [themeOverride]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setIsSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Persist clients & notifications locally
  useEffect(() => {
    saveClients(clients);
  }, [clients]);

  useEffect(() => {
    saveNotifications(notifications);
  }, [notifications]);

  // Generate automatic daily time-left reminders whenever gear or clients update
  useEffect(() => {
    if (!gearList.length || !clients.length) return;
    setNotifications((prev) => {
      const generated = buildAutoReminders(gearList, clients, prev);
      if (generated.length === 0) return prev;
      // Fire live browser notifications only for the currently logged-in client
      if (session?.role === 'client' && !session.previewByAdmin) {
        generated
          .filter((n) => n.clientId === session.clientId)
          .forEach((n) => fireBrowserNotification(n.title, n.body));
      }
      return [...generated, ...prev];
    });
  }, [gearList, clients, session]);

  const refreshGear = useCallback(async (showLoading = false) => {
    if (showLoading) setLoading(true);
    try {
      const { items, syncError } = await loadGearFromDB();
      setGearList(items);
      if (syncError && isAdminSession) {
        showToast(translate(lang, 'toastSyncError'), 'warning');
      }
    } finally {
      if (showLoading) setLoading(false);
    }
  }, [lang, showToast, isAdminSession]);

  // Load inventory once unlocked (both admin & client portal read from gear store)
  useEffect(() => {
    if (isAuthenticated) {
      void refreshGear(true);
    }
  }, [isAuthenticated, refreshGear]);

  // Sync on tab refocus
  useEffect(() => {
    const onVis = () => {
      if (!document.hidden && isAuthenticated) {
        void refreshGear(false);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [isAuthenticated, refreshGear]);

  const handleToggleTheme = useCallback(() => {
    setThemeOverride((prev) => {
      const currentlyDark = prev ? prev === 'dark' : isSystemDark;
      return currentlyDark ? 'light' : 'dark';
    });
  }, [isSystemDark]);

  // Global keyboard shortcuts (Admin view only)
  useEffect(() => {
    if (!isAdminSession) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (e.key === 'Escape') {
        if (confirmState) setConfirmState(null);
        else if (cmdOpen) setCmdOpen(false);
        else if (shortcutsOpen) setShortcutsOpen(false);
        else if (notifModalState.open) setNotifModalState({ open: false, client: null });
        else if (clientModalState.open) setClientModalState({ open: false, editingClient: null });
        else if (gearModalState.open) setGearModalState({ open: false, editingId: null });
        else if (rentGearId) setRentGearId(null);
        else if (selectedGearId) setSelectedGearId(null);
        else if (mobileSidebarOpen) setMobileSidebarOpen(false);
        return;
      }

      if (meta && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (meta && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setGearModalState({ open: true, editingId: null });
      } else if (meta && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (meta && e.key === '/') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (meta && e.key === '1') {
        e.preventDefault();
        setLayout('grid');
      } else if (meta && e.key === '2') {
        e.preventDefault();
        setLayout('list');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isAdminSession,
    confirmState,
    cmdOpen,
    shortcutsOpen,
    notifModalState.open,
    clientModalState.open,
    gearModalState.open,
    rentGearId,
    selectedGearId,
    mobileSidebarOpen,
  ]);

  const stats = useMemo(() => computeStudioStats(gearList), [gearList]);

  const filteredGear = useMemo(
    () =>
      filterAndSortGear(gearList, {
        category: currentCategory,
        statusFilter,
        searchQuery,
        sortBy,
        lang,
      }),
    [gearList, currentCategory, statusFilter, searchQuery, sortBy, lang]
  );

  const activeRentals = useMemo(
    () => gearList.filter((g) => g.status === 'rented' && g.currentRental),
    [gearList]
  );

  const historyEntries = useMemo(() => buildRentalHistoryEntries(gearList), [gearList]);

  const selectedGear = useMemo(
    () => gearList.find((g) => g.id === selectedGearId) || null,
    [gearList, selectedGearId]
  );

  const editingGear = useMemo(
    () => (gearModalState.editingId ? gearList.find((g) => g.id === gearModalState.editingId) || null : null),
    [gearList, gearModalState.editingId]
  );

  const rentGearItem = useMemo(
    () => (rentGearId ? gearList.find((g) => g.id === rentGearId) || null : null),
    [gearList, rentGearId]
  );

  // Session Actions
  const handleUnlockAdmin = () => {
    try {
      localStorage.setItem(AUTH_KEY, AUTH_PASS_HASH);
    } catch {
      // Ignore
    }
    const next: AppSession = { role: 'admin' };
    saveSession(next);
    setSession(next);
  };

  const handleUnlockClient = (client: ClientAccount) => {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch {
      // Ignore
    }
    const next: AppSession = { role: 'client', clientId: client.id };
    saveSession(next);
    setSession(next);
  };

  const handlePreviewClientPortal = (client: ClientAccount) => {
    const next: AppSession = { role: 'client', clientId: client.id, previewByAdmin: true };
    saveSession(next);
    setSession(next);
  };

  const handleExitClientPortal = () => {
    if (session?.role === 'client' && session.previewByAdmin) {
      const next: AppSession = { role: 'admin' };
      saveSession(next);
      setSession(next);
      return;
    }
    handleLock();
  };

  const handleLock = () => {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch {
      // Ignore
    }
    saveSession(null);
    setSelectedGearId(null);
    setGearModalState({ open: false, editingId: null });
    setClientModalState({ open: false, editingClient: null });
    setNotifModalState({ open: false, client: null });
    setRentGearId(null);
    setCmdOpen(false);
    setShortcutsOpen(false);
    setSession(null);
  };

  // Client Management & Notifications Actions
  const handleSaveClient = (data: {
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
  }) => {
    const now = Date.now();
    if (data.id) {
      setClients((prev) =>
        prev.map((c) =>
          c.id === data.id
            ? {
                ...c,
                name: data.name,
                company: data.company,
                username: data.username,
                passHash: data.password ? sha256Hex(data.password) : c.passHash,
                accessCode: data.accessCode ?? c.accessCode,
                email: data.email,
                phone: data.phone,
                notes: data.notes,
                active: data.active,
                updatedAt: now,
              }
            : c
        )
      );
      showToast(translate(lang, 'toastClientSaved'));
    } else {
      const newClient: ClientAccount = {
        id: clientUid(),
        name: data.name,
        company: data.company,
        username: data.username,
        passHash: sha256Hex(data.password),
        accessCode: data.accessCode || data.password,
        email: data.email,
        phone: data.phone,
        notes: data.notes,
        active: data.active,
        createdAt: now,
        updatedAt: now,
      };
      setClients((prev) => [newClient, ...prev]);
      showToast(translate(lang, 'toastClientAdded'));
    }
    setClientModalState({ open: false, editingClient: null, prefill: null });
  };

  const handleDeleteClientRequest = (client: ClientAccount) => {
    setConfirmState({
      title: translate(lang, 'confirmDeleteClientTitle'),
      message: `${translate(lang, 'confirmDeleteClient')} (${client.name})`,
      confirmLabel: translate(lang, 'deleteBtn'),
      cancelLabel: translate(lang, 'cancelBtn'),
      destructive: true,
      onConfirm: () => {
        setClients((prev) => prev.filter((c) => c.id !== client.id));
        setNotifications((prev) => prev.filter((n) => n.clientId !== client.id));
        showToast(translate(lang, 'toastClientDeleted'));
      },
    });
  };

  const handleCopyClientInvite = (client: ClientAccount) => {
    const url = buildClientShareUrl(window.location.origin + window.location.pathname, client.username);
    const text = client.accessCode
      ? `${url}\nUsername: ${client.username}\nAccess Code: ${client.accessCode}`
      : url;
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast(translate(lang, 'toastInviteCopied'), 'info');
  };

  const handleSendNotification = (data: {
    clientId: string;
    gearId?: string;
    gearName?: string;
    kind: NotificationKind;
    title: string;
    body: string;
  }) => {
    const notif: ClientNotification = {
      id: notifUid(),
      clientId: data.clientId,
      gearId: data.gearId,
      gearName: data.gearName,
      kind: data.kind,
      title: data.title,
      body: data.body,
      read: false,
      createdAt: Date.now(),
    };
    setNotifications((prev) => [notif, ...prev]);
    const targetClient = clients.find((c) => c.id === data.clientId);
    showToast(`${translate(lang, 'toastNotifSent')} ${targetClient?.name || ''}`);
    setNotifModalState({ open: false, client: null });
  };

  const handleOpenReminderForGear = (item: GearItem) => {
    if (!item.currentRental) return;
    const matched = findClientForRenter(
      clients,
      item.currentRental.renterName,
      item.currentRental.clientId
    );
    if (matched) {
      setNotifModalState({ open: true, client: matched, defaultGearId: item.id });
    } else {
      showToast(translate(lang, 'toastNeedClientAccount'), 'info');
      setClientModalState({
        open: true,
        editingClient: null,
        prefill: {
          name: item.currentRental.renterName,
          contact: item.currentRental.renterContact,
        },
      });
    }
  };

  const handleEnableBrowserAlerts = async () => {
    const result = await requestBrowserNotificationPermission();
    setBrowserPerm(result);
    if (result === 'granted') {
      fireBrowserNotification('StudioVault', translate(lang, 'clientAlertsEnabled'));
    }
  };

  const handleMarkNotifRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllNotifsRead = () => {
    if (!activeClient) return;
    setNotifications((prev) =>
      prev.map((n) => (n.clientId === activeClient.id ? { ...n, read: true } : n))
    );
  };

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileSidebarOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleSelectView = (view: ViewMode) => {
    setCurrentView(view);
    setMobileSidebarOpen(false);
  };

  const handleSelectCategory = (cat: string) => {
    setCurrentCategory(cat);
    setCurrentView('inventory');
    setMobileSidebarOpen(false);
  };

  const handleSaveGear = async (data: {
    id?: string;
    name: string;
    category: string;
    status: GearStatus;
    brand: string;
    serial: string;
    dailyRate: number;
    replacementValue: number;
    condition: string;
    location: string;
    notes: string;
    image: string;
  }) => {
    const itemId = data.id || uid();
    let finalImage = data.image;
    if (finalImage.startsWith('data:image/')) {
      finalImage = await uploadPhotoIfPossible(finalImage, itemId);
    }

    let updatedList: GearItem[];
    let savedItem: GearItem;

    if (data.id) {
      const existing = gearList.find((g) => g.id === data.id);
      if (!existing) return;
      savedItem = {
        ...existing,
        name: data.name,
        category: data.category,
        status: data.status,
        brand: data.brand,
        serial: data.serial,
        dailyRate: data.dailyRate,
        replacementValue: data.replacementValue,
        condition: data.condition,
        location: data.location,
        notes: data.notes,
        image: finalImage,
        currentRental: data.status === 'rented' ? existing.currentRental : null,
        updatedAt: Date.now(),
      };
      updatedList = gearList.map((g) => (g.id === data.id ? savedItem : g));
      showToast(translate(lang, 'toastSaved'));
    } else {
      savedItem = {
        id: itemId,
        name: data.name,
        category: data.category,
        status: data.status,
        brand: data.brand,
        serial: data.serial,
        dailyRate: data.dailyRate,
        replacementValue: data.replacementValue,
        condition: data.condition,
        location: data.location,
        notes: data.notes,
        image: finalImage,
        currentRental: null,
        rentalHistory: [],
        updatedAt: Date.now(),
      };
      updatedList = [savedItem, ...gearList];
      showToast(translate(lang, 'toastAdded'));
    }

    setGearList(updatedList);
    setGearModalState({ open: false, editingId: null });
    const synced = await upsertGearToDB(updatedList, savedItem);
    if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
  };

  const handleConfirmRent = async (data: {
    gearId: string;
    clientId?: string;
    renterName: string;
    renterContact: string;
    rentedAt: string;
    dueDate: string;
    agreedRate: number;
    paymentStatus: PaymentStatus | string;
    notes: string;
  }) => {
    const target = gearList.find((g) => g.id === data.gearId);
    if (!target) return;
    const matchedClient = findClientForRenter(clients, data.renterName, data.clientId);
    const updatedItem: GearItem = {
      ...target,
      status: 'rented',
      currentRental: {
        clientId: data.clientId || matchedClient?.id,
        renterName: data.renterName,
        renterContact: data.renterContact,
        rentedAt: data.rentedAt,
        dueDate: data.dueDate,
        agreedRate: data.agreedRate,
        paymentStatus: data.paymentStatus,
        notes: data.notes,
      },
      updatedAt: Date.now(),
    };
    const updatedList = gearList.map((g) => (g.id === data.gearId ? updatedItem : g));
    setGearList(updatedList);
    setRentGearId(null);
    if (matchedClient) {
      setNotifications((prev) => [
        {
          id: notifUid(),
          clientId: matchedClient.id,
          gearId: target.id,
          gearName: target.name,
          kind: 'checkout',
          title: `Checked out: ${target.name}`,
          body: `${target.name} has been assigned to you (${data.rentedAt} → ${data.dueDate || 'open return'}).`,
          read: false,
          createdAt: Date.now(),
        },
        ...prev,
      ]);
    }
    showToast(`${translate(lang, 'toastCheckedOut')} ${data.renterName}`);
    const synced = await upsertGearToDB(updatedList, updatedItem);
    if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
  };

  const handleReturnGear = async (id: string) => {
    const target = gearList.find((g) => g.id === id);
    if (!target) return;
    const matchedClient = target.currentRental
      ? findClientForRenter(clients, target.currentRental.renterName, target.currentRental.clientId)
      : null;
    const nextHistory = target.currentRental
      ? [{ ...target.currentRental, returnedAt: todayISO() }, ...(target.rentalHistory || [])]
      : target.rentalHistory || [];
    const updatedItem: GearItem = {
      ...target,
      status: 'available',
      currentRental: null,
      rentalHistory: nextHistory,
      updatedAt: Date.now(),
    };
    const updatedList = gearList.map((g) => (g.id === id ? updatedItem : g));
    setGearList(updatedList);
    if (matchedClient) {
      setNotifications((prev) => [
        {
          id: notifUid(),
          clientId: matchedClient.id,
          gearId: target.id,
          gearName: target.name,
          kind: 'returned',
          title: `Returned: ${target.name}`,
          body: `Thank you for returning ${target.name} on ${todayISO()}.`,
          read: false,
          createdAt: Date.now(),
        },
        ...prev,
      ]);
    }
    showToast(`${target.name} — ${translate(lang, 'toastReturned')}`);
    const synced = await upsertGearToDB(updatedList, updatedItem);
    if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
  };

  const handleSetAvailable = async (id: string) => {
    const target = gearList.find((g) => g.id === id);
    if (!target) return;
    const updatedItem: GearItem = {
      ...target,
      status: 'available',
      updatedAt: Date.now(),
    };
    const updatedList = gearList.map((g) => (g.id === id ? updatedItem : g));
    setGearList(updatedList);
    showToast(`${target.name} — ${translate(lang, 'toastAvailable')}`);
    const synced = await upsertGearToDB(updatedList, updatedItem);
    if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
  };

  const handleDropImage = async (id: string, file: File) => {
    const target = gearList.find((g) => g.id === id);
    if (!target) return;
    try {
      const compressed = await compressImageFile(file);
      const imageUrl = await uploadPhotoIfPossible(compressed, id);
      const updatedItem: GearItem = { ...target, image: imageUrl, updatedAt: Date.now() };
      const updatedList = gearList.map((g) => (g.id === id ? updatedItem : g));
      setGearList(updatedList);
      showToast(`${translate(lang, 'toastPhotoUpdated')} ${target.name}`);
      const synced = await upsertGearToDB(updatedList, updatedItem);
      if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
    } catch {
      showToast(translate(lang, 'toastInvalidFile'), 'warning');
    }
  };

  const handleDeleteGearRequest = (item: GearItem) => {
    setConfirmState({
      title: translate(lang, 'confirmDeleteTitle'),
      message: `${translate(lang, 'confirmDelete')} (${item.name})`,
      confirmLabel: translate(lang, 'deleteBtn'),
      cancelLabel: translate(lang, 'cancelBtn'),
      destructive: true,
      onConfirm: async () => {
        const remaining = gearList.filter((g) => g.id !== item.id);
        setGearList(remaining);
        if (selectedGearId === item.id) setSelectedGearId(null);
        if (gearModalState.editingId === item.id) {
          setGearModalState({ open: false, editingId: null });
        }
        showToast(translate(lang, 'toastDeleted'));
        const synced = await deleteGearFromDB(remaining, item.id);
        if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
      },
    });
  };

  const handleCopySummary = (item: GearItem) => {
    const summary = buildGearSummary(item, lang);
    navigator.clipboard?.writeText(summary).catch(() => {});
    showToast(translate(lang, 'toastCopied'), 'info');
  };

  const handleLoadSamplesRequest = () => {
    const doAppend = async () => {
      const nextList = [...createSampleData(), ...gearList];
      setGearList(nextList);
      showToast(translate(lang, 'toastSamples'));
      const synced = await saveAllGearToDB(nextList);
      if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
    };
    if (gearList.length > 0) {
      setConfirmState({
        title: translate(lang, 'confirmSamplesTitle'),
        message: translate(lang, 'confirmSamples'),
        confirmLabel: translate(lang, 'confirmSamplesBtn'),
        cancelLabel: translate(lang, 'cancelBtn'),
        onConfirm: doAppend,
      });
    } else {
      void doAppend();
    }
  };

  const handleClearAllRequest = () => {
    if (gearList.length === 0) return;
    setConfirmState({
      title: translate(lang, 'confirmClearAllTitle'),
      message: translate(lang, 'confirmClearAll'),
      confirmLabel: translate(lang, 'confirmClearAllBtn'),
      cancelLabel: translate(lang, 'cancelBtn'),
      destructive: true,
      onConfirm: async () => {
        setSelectedGearId(null);
        setGearList([]);
        showToast(translate(lang, 'toastCleared'));
        const synced = await clearAllGearFromDB();
        if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
      },
    });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(gearList, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studiovault-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(translate(lang, 'toastExported'));
  };

  const handleImport = async (file: File) => {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const validated = validateImportPayload(parsed);
      if (!validated) throw new Error('Invalid');
      setGearList(validated);
      showToast(`${translate(lang, 'toastImported')}: ${validated.length}`);
      const synced = await saveAllGearToDB(validated);
      if (!synced) showToast(translate(lang, 'toastSyncError'), 'warning');
    } catch {
      showToast(translate(lang, 'toastInvalidFile'), 'warning');
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <AuthOverlay
          lang={lang}
          clients={clients}
          initialMode={portalParams.mode}
          initialUsername={portalParams.username}
          onChangeLang={setLang}
          onUnlockAdmin={handleUnlockAdmin}
          onUnlockClient={handleUnlockClient}
        />
        <ToastContainer toasts={toasts} />
      </>
    );
  }

  if (session?.role === 'client') {
    if (!activeClient) {
      return (
        <>
          <AuthOverlay
            lang={lang}
            clients={clients}
            initialMode="client"
            onChangeLang={setLang}
            onUnlockAdmin={handleUnlockAdmin}
            onUnlockClient={handleUnlockClient}
          />
          <ToastContainer toasts={toasts} />
        </>
      );
    }
    return (
      <>
        <ClientPortal
          client={activeClient}
          gearList={gearList}
          notifications={notifications}
          lang={lang}
          isDark={isDark}
          previewByAdmin={session.previewByAdmin}
          browserPerm={browserPerm}
          onChangeLang={setLang}
          onToggleTheme={handleToggleTheme}
          onEnableBrowserAlerts={handleEnableBrowserAlerts}
          onMarkRead={handleMarkNotifRead}
          onMarkAllRead={handleMarkAllNotifsRead}
          onExit={handleExitClientPortal}
        />
        <ToastContainer toasts={toasts} />
      </>
    );
  }

  const pageTitle =
    currentView === 'inventory'
      ? currentCategory === 'all'
        ? translate(lang, 'navAllGear')
        : translateCategory(lang, currentCategory)
      : currentView === 'rentals'
      ? translate(lang, 'navActiveRentals')
      : currentView === 'clients'
      ? translate(lang, 'navClients')
      : translate(lang, 'navHistory');

  const subtitle =
    currentView === 'inventory'
      ? `${filteredGear.length} ${
          filteredGear.length === 1 ? translate(lang, 'itemsSingular') : translate(lang, 'itemsPlural')
        }`
      : currentView === 'rentals'
      ? `${activeRentals.length} ${translate(lang, 'checkedOutCount')}`
      : currentView === 'clients'
      ? translate(lang, 'clientsSubtitle')
      : translate(lang, 'allCheckouts');

  return (
    <div
      className="min-h-dvh lg:p-4 flex items-stretch justify-center"
      style={{ background: 'var(--desktop-bg)' }}
    >
      <div
        className="w-full max-w-[1480px] min-h-dvh lg:h-[calc(100dvh-32px)] lg:min-h-0 lg:rounded-[10px] overflow-hidden flex"
        style={{
          background: 'var(--bg-primary)',
          boxShadow: 'var(--shadow-window)',
        }}
      >
        <Sidebar
          lang={lang}
          isDark={isDark}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          currentView={currentView}
          currentCategory={currentCategory}
          stats={stats}
          clientsCount={clients.length}
          onChangeLang={setLang}
          onToggleTheme={handleToggleTheme}
          onSelectView={handleSelectView}
          onSelectCategory={handleSelectCategory}
          onExport={handleExport}
          onImport={handleImport}
          onClearAll={handleClearAllRequest}
          onLock={handleLock}
          onOpenShortcuts={() => setShortcutsOpen(true)}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div className="flex-1 min-w-0 flex flex-col" style={{ background: 'var(--bg-primary)' }}>
          <TopBar
            lang={lang}
            pageTitle={pageTitle}
            subtitle={subtitle}
            searchQuery={searchQuery}
            layout={layout}
            searchInputRef={searchInputRef}
            onToggleSidebar={handleToggleSidebar}
            onSearchChange={setSearchQuery}
            onLayoutChange={setLayout}
            onOpenCmdPalette={() => setCmdOpen(true)}
            onAddGear={() => setGearModalState({ open: true, editingId: null })}
          />

          <div className="flex-1 flex min-h-0 overflow-hidden relative">
            <main className="flex-1 overflow-y-auto px-3 sm:px-5.5 pt-3 sm:pt-4.5 pb-9">
              {gearList.length > 0 && currentView !== 'clients' && (
                <SummaryStrip stats={stats} lang={lang} />
              )}

              {currentView === 'inventory' && gearList.length > 0 && (
                <FilterBar
                  lang={lang}
                  statusFilter={statusFilter}
                  sortBy={sortBy}
                  onStatusChange={setStatusFilter}
                  onSortChange={setSortBy}
                  onLoadSamples={handleLoadSamplesRequest}
                />
              )}

              {loading ? (
                <div
                  className="grid gap-3.5"
                  style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 1fr))' }}
                  aria-label="Loading gear"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-[270px] rounded-[8px] animate-pulse"
                      style={{ background: 'var(--bg-secondary)' }}
                    />
                  ))}
                </div>
              ) : currentView === 'inventory' ? (
                filteredGear.length === 0 ? (
                  <div className="py-16 px-6 text-center flex flex-col items-center gap-2.5">
                    <div
                      className="w-12 h-12 rounded-[12px] grid place-items-center mb-1 text-[var(--text-tertiary)]"
                      style={{ background: 'var(--bg-secondary)' }}
                    >
                      <Camera className="w-6 h-6" strokeWidth={1.6} />
                    </div>
                    <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                      {gearList.length === 0
                        ? translate(lang, 'emptyTitle')
                        : translate(lang, 'emptyNoMatch')}
                    </h3>
                    <p className="text-[12.5px] text-[var(--text-secondary)] max-w-[360px]">
                      {gearList.length === 0
                        ? translate(lang, 'emptyDesc')
                        : translate(lang, 'emptyNoMatchDesc')}
                    </p>
                    <div className="flex gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => setGearModalState({ open: true, editingId: null })}
                        className="h-7 px-3 rounded-[6px] text-[12.5px] font-medium text-white cursor-pointer transition-opacity hover:opacity-92 focus-ring"
                        style={{ background: 'var(--accent)' }}
                      >
                        {translate(lang, 'addGearBtn')}
                      </button>
                      {gearList.length === 0 ? (
                        <button
                          type="button"
                          onClick={handleLoadSamplesRequest}
                          className="h-7 px-3 rounded-[6px] text-[12.5px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] focus-ring"
                          style={{
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            boxShadow: 'var(--shadow-sm)',
                          }}
                        >
                          {translate(lang, 'loadSamples')}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setStatusFilter('all');
                            setCurrentCategory('all');
                          }}
                          className="h-7 px-3 rounded-[6px] text-[12.5px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] focus-ring"
                          style={{
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            boxShadow: 'var(--shadow-sm)',
                          }}
                        >
                          {translate(lang, 'clearFilters')}
                        </button>
                      )}
                    </div>
                  </div>
                ) : layout === 'grid' ? (
                  <GearGrid
                    items={filteredGear}
                    lang={lang}
                    selectedId={selectedGearId}
                    onSelect={setSelectedGearId}
                    onRent={setRentGearId}
                    onReturn={handleReturnGear}
                    onSetAvailable={handleSetAvailable}
                    onEdit={(id) => setGearModalState({ open: true, editingId: id })}
                    onDropImage={handleDropImage}
                  />
                ) : (
                  <GearTable
                    items={filteredGear}
                    lang={lang}
                    selectedId={selectedGearId}
                    onSelect={setSelectedGearId}
                    onRent={setRentGearId}
                    onReturn={handleReturnGear}
                    onSetAvailable={handleSetAvailable}
                    onEdit={(id) => setGearModalState({ open: true, editingId: id })}
                  />
                )
              ) : currentView === 'rentals' ? (
                <ActiveRentalsView
                  rentedItems={activeRentals}
                  lang={lang}
                  onSelect={setSelectedGearId}
                  onReturn={handleReturnGear}
                  onSendReminder={handleOpenReminderForGear}
                />
              ) : currentView === 'clients' ? (
                <ClientsView
                  clients={clients}
                  gearList={gearList}
                  notifications={notifications}
                  lang={lang}
                  searchQuery={searchQuery}
                  onAddClient={(prefill) =>
                    setClientModalState({ open: true, editingClient: null, prefill: prefill || null })
                  }
                  onEditClient={(client) =>
                    setClientModalState({ open: true, editingClient: client, prefill: null })
                  }
                  onDeleteClient={handleDeleteClientRequest}
                  onPreviewPortal={handlePreviewClientPortal}
                  onCopyInvite={handleCopyClientInvite}
                  onSendNotification={(client, defaultGearId) =>
                    setNotifModalState({ open: true, client, defaultGearId })
                  }
                />
              ) : (
                <HistoryView
                  entries={historyEntries}
                  lang={lang}
                  onSelectGear={setSelectedGearId}
                />
              )}
            </main>

            {selectedGear && (
              <InspectorPanel
                item={selectedGear}
                lang={lang}
                onClose={() => setSelectedGearId(null)}
                onRent={setRentGearId}
                onReturn={handleReturnGear}
                onSetAvailable={handleSetAvailable}
                onEdit={(id) => setGearModalState({ open: true, editingId: id })}
                onCopySummary={handleCopySummary}
                onDelete={handleDeleteGearRequest}
                onSendReminder={handleOpenReminderForGear}
              />
            )}
          </div>
        </div>
      </div>

      {gearModalState.open && (
        <GearModal
          lang={lang}
          editingItem={editingGear}
          defaultCategory={currentCategory}
          onClose={() => setGearModalState({ open: false, editingId: null })}
          onSave={handleSaveGear}
          onDelete={handleDeleteGearRequest}
        />
      )}

      {rentGearItem && (
        <RentModal
          item={rentGearItem}
          clients={clients}
          lang={lang}
          onClose={() => setRentGearId(null)}
          onConfirm={handleConfirmRent}
        />
      )}

      {clientModalState.open && (
        <ClientModal
          lang={lang}
          editingClient={clientModalState.editingClient}
          existingClients={clients}
          prefill={clientModalState.prefill}
          onClose={() => setClientModalState({ open: false, editingClient: null, prefill: null })}
          onSave={handleSaveClient}
        />
      )}

      {notifModalState.open && notifModalState.client && (
        <SendNotificationModal
          lang={lang}
          client={notifModalState.client}
          gearList={gearList}
          defaultGearId={notifModalState.defaultGearId}
          onClose={() => setNotifModalState({ open: false, client: null })}
          onSend={handleSendNotification}
        />
      )}

      {cmdOpen && (
        <CommandPalette
          gearList={gearList}
          lang={lang}
          onClose={() => setCmdOpen(false)}
          onAddGear={() => setGearModalState({ open: true, editingId: null })}
          onAddClient={() => {
            setCurrentView('clients');
            setClientModalState({ open: true, editingClient: null, prefill: null });
          }}
          onSwitchView={handleSelectView}
          onToggleTheme={handleToggleTheme}
          onChangeLang={setLang}
          onOpenShortcuts={() => setShortcutsOpen(true)}
          onInspectGear={(id) => {
            setCurrentView('inventory');
            setSelectedGearId(id);
          }}
        />
      )}

      {shortcutsOpen && <ShortcutsModal lang={lang} onClose={() => setShortcutsOpen(false)} />}

      {confirmState && (
        <ConfirmDialog state={confirmState} onCancel={() => setConfirmState(null)} />
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
}
