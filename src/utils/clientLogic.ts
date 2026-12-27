import type {
  ClientAccount,
  ClientNotification,
  GearItem,
  HistoryEntry,
  LangCode,
  RentalCountdown,
  RentalRecord,
} from '../types';
import { sha256Hex } from './crypto';
import { todayISO } from './gearLogic';

export function clientUid(): string {
  return 'client_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

export function notifUid(): string {
  return 'notif_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

export function normalizeUsername(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '.')
    .replace(/[^a-z0-9._-]/g, '');
}

export function generateAccessCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 8; i += 1) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out.slice(0, 4) + '-' + out.slice(4);
}

export function verifyClientCredentials(
  clients: ClientAccount[],
  username: string,
  password: string
): ClientAccount | null {
  const norm = username.trim().toLowerCase();
  if (!norm || !password) return null;
  const hash = sha256Hex(password);
  const found = clients.find(
    (c) => c.active && c.username.trim().toLowerCase() === norm && c.passHash === hash
  );
  return found ?? null;
}

export function doesRentalBelongToClient(rental: RentalRecord | null | undefined, client: ClientAccount): boolean {
  if (!rental) return false;
  if (rental.clientId && rental.clientId === client.id) return true;
  const rName = rental.renterName.trim().toLowerCase();
  const cName = client.name.trim().toLowerCase();
  const cUser = client.username.trim().toLowerCase();
  if (!rName) return false;
  return rName === cName || (cName.length >= 3 && rName.includes(cName)) || rName === cUser;
}

export function getClientActiveRentals(gearList: GearItem[], client: ClientAccount): GearItem[] {
  return gearList
    .filter((g) => g.status === 'rented' && doesRentalBelongToClient(g.currentRental, client))
    .sort((a, b) =>
      (a.currentRental?.dueDate || '9999').localeCompare(b.currentRental?.dueDate || '9999')
    );
}

export function getClientRentalHistory(gearList: GearItem[], client: ClientAccount): HistoryEntry[] {
  const entries: HistoryEntry[] = [];
  for (const item of gearList) {
    for (const h of item.rentalHistory || []) {
      if (doesRentalBelongToClient(h, client)) {
        entries.push({
          gearId: item.id,
          gearName: item.name,
          category: item.category,
          active: false,
          ...h,
        });
      }
    }
  }
  return entries.sort((a, b) => (b.returnedAt || b.rentedAt || '').localeCompare(a.returnedAt || a.rentedAt || ''));
}

export function computeRentalCountdown(
  rental: RentalRecord | null | undefined,
  today: string = todayISO()
): RentalCountdown {
  if (!rental || !rental.dueDate) {
    return {
      daysRemaining: null,
      totalDays: null,
      progressPercent: 0,
      urgency: 'open',
    };
  }

  const nowMs = new Date(today + 'T00:00:00').getTime();
  const dueMs = new Date(rental.dueDate + 'T00:00:00').getTime();
  const daysRemaining = Math.round((dueMs - nowMs) / 86400000);

  let totalDays: number | null = null;
  let progressPercent = 0;

  if (rental.rentedAt) {
    const startMs = new Date(rental.rentedAt + 'T00:00:00').getTime();
    const span = Math.round((dueMs - startMs) / 86400000);
    if (span > 0) {
      totalDays = span;
      const elapsed = Math.round((nowMs - startMs) / 86400000);
      progressPercent = Math.max(0, Math.min(100, Math.round((elapsed / span) * 100)));
    } else {
      totalDays = 1;
      progressPercent = daysRemaining <= 0 ? 100 : 0;
    }
  }

  let urgency: RentalCountdown['urgency'] = 'normal';
  if (daysRemaining < 0) urgency = 'overdue';
  else if (daysRemaining === 0) urgency = 'today';
  else if (daysRemaining <= 2) urgency = 'soon';

  return {
    daysRemaining,
    totalDays,
    progressPercent,
    urgency,
  };
}

export function formatCountdownLabel(countdown: RentalCountdown, lang: LangCode): string {
  if (countdown.daysRemaining === null) {
    return lang === 'fr' ? 'Retour ouvert' : lang === 'ar' ? 'إرجاع مفتوح' : 'Open return';
  }
  const d = countdown.daysRemaining;
  if (d < 0) {
    const abs = Math.abs(d);
    if (lang === 'fr') return abs === 1 ? '1 jour de retard' : `${abs} jours de retard`;
    if (lang === 'ar') return abs === 1 ? 'متأخر يوم واحد' : `متأخر ${abs} أيام`;
    return abs === 1 ? '1 day overdue' : `${abs} days overdue`;
  }
  if (d === 0) {
    return lang === 'fr' ? 'À rendre aujourd’hui' : lang === 'ar' ? 'الإرجاع اليوم' : 'Due today';
  }
  if (d === 1) {
    return lang === 'fr' ? '1 jour restant' : lang === 'ar' ? 'متبقي يوم واحد' : '1 day left';
  }
  if (lang === 'fr') return `${d} jours restants`;
  if (lang === 'ar') return `متبقي ${d} أيام`;
  return `${d} days left`;
}

export function buildAutoReminders(
  gearList: GearItem[],
  clients: ClientAccount[],
  existing: ClientNotification[],
  today: string = todayISO(),
  nowTs: number = Date.now()
): ClientNotification[] {
  const existingKeys = new Set(existing.map((n) => n.dedupeKey).filter(Boolean));
  const created: ClientNotification[] = [];

  for (const client of clients) {
    if (!client.active) continue;
    const rentals = getClientActiveRentals(gearList, client);
    for (const item of rentals) {
      const r = item.currentRental;
      if (!r || !r.dueDate) continue;
      const countdown = computeRentalCountdown(r, today);
      if (countdown.urgency !== 'overdue' && countdown.urgency !== 'today' && countdown.urgency !== 'soon') {
        continue;
      }

      const dedupeKey = `auto_${client.id}_${item.id}_${countdown.urgency}_${today}`;
      if (existingKeys.has(dedupeKey)) continue;

      let title = '';
      let body = '';
      let kind: ClientNotification['kind'] = 'reminder';

      if (countdown.urgency === 'overdue') {
        kind = 'overdue';
        const abs = Math.abs(countdown.daysRemaining ?? 0);
        title = `Overdue: ${item.name}`;
        body = `This item was due ${r.dueDate} (${abs} ${abs === 1 ? 'day' : 'days'} overdue). Please contact the studio to arrange return.`;
      } else if (countdown.urgency === 'today') {
        title = `Due today: ${item.name}`;
        body = `Friendly reminder that ${item.name} is scheduled to return today (${r.dueDate}).`;
      } else {
        const left = countdown.daysRemaining ?? 0;
        title = `Return reminder: ${item.name}`;
        body = `You have ${left} ${left === 1 ? 'day' : 'days'} left before ${item.name} is due back on ${r.dueDate}.`;
      }

      created.push({
        id: notifUid(),
        clientId: client.id,
        gearId: item.id,
        gearName: item.name,
        title,
        body,
        kind,
        read: false,
        createdAt: nowTs,
        dedupeKey,
      });
      existingKeys.add(dedupeKey);
    }
  }

  return created;
}

export function buildClientShareUrl(baseUrl: string, username: string): string {
  try {
    const u = new URL(baseUrl);
    u.searchParams.set('portal', 'client');
    u.searchParams.set('u', username);
    return u.toString();
  } catch {
    return `?portal=client&u=${encodeURIComponent(username)}`;
  }
}

export function findClientForRenter(
  clients: ClientAccount[],
  renterName: string,
  clientId?: string
): ClientAccount | null {
  if (clientId) {
    const exact = clients.find((c) => c.id === clientId);
    if (exact) return exact;
  }
  const q = renterName.trim().toLowerCase();
  if (!q) return null;
  return (
    clients.find(
      (c) =>
        c.name.trim().toLowerCase() === q ||
        (c.name.trim().length >= 3 && q.includes(c.name.trim().toLowerCase())) ||
        c.username.trim().toLowerCase() === q
    ) ?? null
  );
}
