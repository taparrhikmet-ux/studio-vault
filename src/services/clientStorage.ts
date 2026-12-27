import type { AppSession, ClientAccount, ClientNotification } from '../types';

export const CLIENTS_KEY = 'studiovault_clients_v1';
export const NOTIFICATIONS_KEY = 'studiovault_notifications_v1';
export const SESSION_KEY = 'studiovault_session_v1';

export function loadClients(): ClientAccount[] {
  try {
    const raw = localStorage.getItem(CLIENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ClientAccount[]) : [];
  } catch {
    return [];
  }
}

export function saveClients(clients: ClientAccount[]): void {
  try {
    localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadNotifications(): ClientNotification[] {
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ClientNotification[]) : [];
  } catch {
    return [];
  }
}

export function saveNotifications(notifications: ClientNotification[]): void {
  try {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadSession(): AppSession {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AppSession;
    if (parsed && parsed.role === 'admin') return { role: 'admin' };
    if (parsed && parsed.role === 'client' && typeof parsed.clientId === 'string') {
      return {
        role: 'client',
        clientId: parsed.clientId,
        previewByAdmin: Boolean(parsed.previewByAdmin),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSession(session: AppSession): void {
  try {
    if (!session) {
      localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore
  }
}

export function getBrowserNotificationPermission(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  return window.Notification.permission;
}

export async function requestBrowserNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  try {
    return await window.Notification.requestPermission();
  } catch {
    return window.Notification.permission;
  }
}

export function fireBrowserNotification(title: string, body: string): void {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (window.Notification.permission !== 'granted') return;
  try {
    new window.Notification(title, {
      body,
      tag: title,
    });
  } catch {
    // Some mobile browsers require ServiceWorkerRegistration.showNotification
  }
}
