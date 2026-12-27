import {
  Bell,
  Copy,
  Eye,
  KeyRound,
  Pencil,
  Plus,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import type { ClientAccount, ClientNotification, GearItem, LangCode } from '../types';
import {
  computeRentalCountdown,
  findClientForRenter,
  formatCountdownLabel,
  getClientActiveRentals,
  getClientRentalHistory,
} from '../utils/clientLogic';
import { translate } from '../utils/i18n';

interface ClientsViewProps {
  clients: ClientAccount[];
  gearList: GearItem[];
  notifications: ClientNotification[];
  lang: LangCode;
  searchQuery: string;
  onAddClient: (prefill?: { name?: string; contact?: string }) => void;
  onEditClient: (client: ClientAccount) => void;
  onDeleteClient: (client: ClientAccount) => void;
  onPreviewPortal: (client: ClientAccount) => void;
  onCopyInvite: (client: ClientAccount) => void;
  onSendNotification: (client: ClientAccount, gearId?: string) => void;
}

export function ClientsView({
  clients,
  gearList,
  notifications,
  lang,
  searchQuery,
  onAddClient,
  onEditClient,
  onDeleteClient,
  onPreviewPortal,
  onCopyInvite,
  onSendNotification,
}: ClientsViewProps) {
  const q = searchQuery.trim().toLowerCase();
  const filteredClients = clients.filter((c) => {
    if (!q) return true;
    return [c.name, c.username, c.company, c.email, c.phone].some((field) =>
      field.toLowerCase().includes(q)
    );
  });

  // Identify active renters who do not yet have a matching client account
  const unlinkedRentersMap = new Map<string, { name: string; contact: string; count: number }>();
  for (const item of gearList) {
    if (item.status !== 'rented' || !item.currentRental) continue;
    const matched = findClientForRenter(
      clients,
      item.currentRental.renterName,
      item.currentRental.clientId
    );
    if (!matched) {
      const key = item.currentRental.renterName.trim().toLowerCase();
      if (!key) continue;
      const existing = unlinkedRentersMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        unlinkedRentersMap.set(key, {
          name: item.currentRental.renterName.trim(),
          contact: item.currentRental.renterContact.trim(),
          count: 1,
        });
      }
    }
  }
  const unlinkedRenters = Array.from(unlinkedRentersMap.values());
  const activeAccounts = clients.filter((c) => c.active).length;

  return (
    <div className="flex flex-col gap-4">
      {/* Compact Client Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div
          className="px-3.5 py-2.5 rounded-[8px] flex items-center justify-between gap-2"
          style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
        >
          <span className="text-[12px] text-[var(--text-secondary)]">
            {translate(lang, 'clientStatTotal')}
          </span>
          <strong className="text-[18px] font-bold text-[var(--text-primary)] tabular-nums">
            {clients.length}
          </strong>
        </div>
        <div
          className="px-3.5 py-2.5 rounded-[8px] flex items-center justify-between gap-2"
          style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
        >
          <span className="text-[12px] text-[var(--text-secondary)]">
            {translate(lang, 'clientStatActiveAccounts')}
          </span>
          <strong
            className="text-[18px] font-bold tabular-nums"
            style={{ color: 'var(--green)' }}
          >
            {activeAccounts}
          </strong>
        </div>
        <div
          className="px-3.5 py-2.5 rounded-[8px] flex items-center justify-between gap-2"
          style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
        >
          <span className="text-[12px] text-[var(--text-secondary)]">
            {translate(lang, 'clientStatUnlinked')}
          </span>
          <strong
            className="text-[18px] font-bold tabular-nums"
            style={{ color: unlinkedRenters.length > 0 ? 'var(--orange)' : 'var(--text-primary)' }}
          >
            {unlinkedRenters.length}
          </strong>
        </div>
      </div>

      {/* Unlinked active renters prompt */}
      {unlinkedRenters.length > 0 && (
        <div
          className="p-3.5 rounded-[10px] flex flex-col gap-2.5"
          style={{
            background: 'var(--accent-soft)',
            border: '0.5px solid var(--border)',
          }}
        >
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">
                {translate(lang, 'unlinkedRentersTitle')}
              </h3>
              <p className="text-[12px] text-[var(--text-secondary)]">
                {translate(lang, 'unlinkedRentersDesc')}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {unlinkedRenters.map((renter) => (
              <div
                key={renter.name}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-[8px]"
                style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
              >
                <div className="text-[12px]">
                  <span className="font-semibold text-[var(--text-primary)]">{renter.name}</span>
                  <span className="text-[var(--text-tertiary)] ms-1.5 tabular-nums">
                    ({renter.count} {translate(lang, 'clientCountActive')})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onAddClient({ name: renter.name, contact: renter.contact })}
                  className="h-6 px-2.5 rounded-[6px] text-[11.5px] font-medium text-white inline-flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-92 whitespace-nowrap shrink-0 focus-ring"
                  style={{ background: 'var(--accent)' }}
                >
                  <UserPlus className="w-3 h-3" strokeWidth={2} />
                  {translate(lang, 'createAccountBtn')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Header row with Add Client button */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12px] text-[var(--text-secondary)] tabular-nums">
          {filteredClients.length}{' '}
          {lang === 'en'
            ? filteredClients.length === 1
              ? 'client'
              : 'clients'
            : lang === 'fr'
            ? filteredClients.length === 1
              ? 'client'
              : 'clients'
            : translate(lang, 'navClients')}
        </span>
        <button
          type="button"
          onClick={() => onAddClient()}
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium text-white inline-flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-92 whitespace-nowrap shrink-0 focus-ring"
          style={{ background: 'var(--accent)' }}
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
          {translate(lang, 'addClientBtn')}
        </button>
      </div>

      {/* Empty State */}
      {filteredClients.length === 0 ? (
        <div
          className="py-14 px-6 rounded-[10px] text-center flex flex-col items-center gap-2.5"
          style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
        >
          <div
            className="w-12 h-12 rounded-[12px] grid place-items-center mb-1 text-[var(--text-tertiary)]"
            style={{ background: 'var(--bg-secondary)' }}
          >
            <Users className="w-6 h-6" strokeWidth={1.6} />
          </div>
          <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
            {translate(lang, 'noClientsTitle')}
          </h3>
          <p className="text-[12.5px] text-[var(--text-secondary)] max-w-[380px]">
            {translate(lang, 'noClientsDesc')}
          </p>
          <button
            type="button"
            onClick={() => onAddClient()}
            className="h-7 px-3.5 mt-1 rounded-[6px] text-[12.5px] font-medium text-white inline-flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-92 focus-ring whitespace-nowrap shrink-0"
            style={{ background: 'var(--accent)' }}
          >
            <UserPlus className="w-3.5 h-3.5" strokeWidth={2} />
            {translate(lang, 'addClientBtn')}
          </button>
        </div>
      ) : (
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}
        >
          {filteredClients.map((client) => {
            const activeRentals = getClientActiveRentals(gearList, client);
            const pastRentals = getClientRentalHistory(gearList, client);
            const clientNotifs = notifications.filter((n) => n.clientId === client.id);
            const unreadCount = clientNotifs.filter((n) => !n.read).length;

            // Find most urgent rental countdown
            const sortedUrgency = activeRentals
              .map((g) => ({ gear: g, cd: computeRentalCountdown(g.currentRental) }))
              .sort((a, b) => {
                const av = a.cd.daysRemaining ?? 9999;
                const bv = b.cd.daysRemaining ?? 9999;
                return av - bv;
              });
            const nextDue = sortedUrgency[0];

            const statusColor = client.active ? 'var(--green)' : 'var(--text-tertiary)';
            const statusBg = client.active ? 'var(--green-soft)' : 'var(--bg-secondary)';

            return (
              <div
                key={client.id}
                className="p-4 rounded-[10px] flex flex-col gap-3"
                style={{ background: 'var(--bg-elevated)', boxShadow: 'var(--shadow-sm)' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[14px] font-semibold text-[var(--text-primary)] truncate">
                        {client.name}
                      </h3>
                      <span
                        className="px-1.5 py-0.5 rounded-[5px] text-[10.5px] font-semibold shrink-0"
                        style={{ background: statusBg, color: statusColor }}
                      >
                        {client.active
                          ? translate(lang, 'clientActiveStatus')
                          : translate(lang, 'clientDisabledStatus')}
                      </span>
                    </div>
                    <div className="text-[11.5px] text-[var(--text-secondary)] truncate mt-0.5">
                      <span dir="ltr">@{client.username}</span>
                      {client.company ? ` · ${client.company}` : ''}
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onEditClient(client)}
                      title={translate(lang, 'editBtn')}
                      aria-label={`${translate(lang, 'editBtn')} ${client.name}`}
                      className="w-7 h-7 rounded-[6px] grid place-items-center text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer transition-colors focus-ring"
                    >
                      <Pencil className="w-3.5 h-3.5" strokeWidth={1.8} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteClient(client)}
                      title={translate(lang, 'deleteBtn')}
                      aria-label={`${translate(lang, 'deleteBtn')} ${client.name}`}
                      className="w-7 h-7 rounded-[6px] grid place-items-center hover:bg-[var(--red-soft)] cursor-pointer transition-colors focus-ring"
                      style={{ color: 'var(--red)' }}
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                    </button>
                  </div>
                </div>

                {/* Access code & contact info */}
                <div
                  className="px-2.5 py-2 rounded-[7px] text-[11.5px] flex flex-col gap-1"
                  style={{ background: 'var(--bg-secondary)' }}
                >
                  {client.accessCode && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                        <KeyRound className="w-3 h-3" strokeWidth={1.8} />
                        {translate(lang, 'clientAccessCodeLabel')}
                      </span>
                      <code
                        dir="ltr"
                        className="font-semibold text-[var(--text-primary)] tabular-nums"
                      >
                        {client.accessCode}
                      </code>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-[var(--text-secondary)]">
                    <span className="truncate" dir="ltr">
                      {client.email || client.phone || translate(lang, 'noContact')}
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {activeRentals.length} {translate(lang, 'clientCountActive')} ·{' '}
                      {pastRentals.length} {translate(lang, 'clientHistoryCount')}
                    </span>
                  </div>
                </div>

                {/* Next due countdown or unread badge */}
                <div className="flex items-center justify-between gap-2 text-[11.5px] min-h-[20px]">
                  {nextDue ? (
                    <span
                      className="truncate font-medium"
                      style={{
                        color:
                          nextDue.cd.urgency === 'overdue'
                            ? 'var(--red)'
                            : nextDue.cd.urgency === 'today' || nextDue.cd.urgency === 'soon'
                            ? 'var(--orange)'
                            : 'var(--text-secondary)',
                      }}
                    >
                      {nextDue.gear.name} · {formatCountdownLabel(nextDue.cd, lang)}
                    </span>
                  ) : (
                    <span className="text-[var(--text-tertiary)]">
                      {translate(lang, 'clientNoRentals')}
                    </span>
                  )}
                  {unreadCount > 0 && (
                    <span
                      className="px-1.5 py-0.5 rounded-[5px] text-[10.5px] font-semibold tabular-nums shrink-0"
                      style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {unreadCount} {translate(lang, 'clientUnreadLabel')}
                    </span>
                  )}
                </div>

                {/* Action buttons */}
                <div
                  className="flex items-center gap-1.5 pt-2.5 flex-wrap"
                  style={{ borderTop: '0.5px solid var(--border)' }}
                >
                  <button
                    type="button"
                    onClick={() => onPreviewPortal(client)}
                    className="h-7 px-2.5 rounded-[6px] text-[11.5px] font-medium text-white inline-flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-92 whitespace-nowrap shrink-0 focus-ring"
                    style={{ background: 'var(--accent)' }}
                  >
                    <Eye className="w-3.5 h-3.5" strokeWidth={1.8} />
                    {translate(lang, 'previewPortalBtn')}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSendNotification(client, nextDue?.gear.id)}
                    className="h-7 px-2.5 rounded-[6px] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] whitespace-nowrap shrink-0 focus-ring"
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Bell className="w-3.5 h-3.5" strokeWidth={1.8} />
                    {translate(lang, 'sendReminderBtn')}
                  </button>

                  <button
                    type="button"
                    onClick={() => onCopyInvite(client)}
                    className="h-7 px-2.5 rounded-[6px] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)] whitespace-nowrap shrink-0 focus-ring"
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.8} />
                    {translate(lang, 'copyInviteBtn')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
