export type LangCode = 'en' | 'fr' | 'ar';
export type ViewMode = 'inventory' | 'rentals' | 'history' | 'clients';
export type LayoutMode = 'grid' | 'list';
export type SortOption = 'updated' | 'name' | 'rate-desc' | 'status';
export type ThemePreference = 'light' | 'dark' | 'system';

export type GearStatus = 'available' | 'rented' | 'maintenance';
export type EffectiveGearStatus = GearStatus | 'overdue';
export type RentalUrgency = 'normal' | 'soon' | 'today' | 'overdue' | 'open';

export type GearCategory =
  | 'Cameras'
  | 'Lighting'
  | 'Lenses'
  | 'Audio'
  | 'Grip & Stands'
  | 'Monitors & Wireless'
  | 'Power & Batteries'
  | 'Accessories';

export type GearCondition = 'Excellent' | 'Good' | 'Fair' | 'Needs Repair';
export type PaymentStatus = 'Unpaid' | 'Deposit Paid' | 'Paid in Full';

export interface RentalRecord {
  clientId?: string;
  renterName: string;
  renterContact: string;
  rentedAt: string;
  dueDate: string;
  returnedAt?: string;
  agreedRate: number;
  paymentStatus: PaymentStatus | string;
  notes: string;
}

export interface ClientAccount {
  id: string;
  name: string;
  username: string;
  passHash: string;
  /** Optional access hint stored only for admin convenience when creating the account */
  accessCode?: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
  active: boolean;
  createdAt: number;
  updatedAt: number;
}

export type NotificationKind = 'reminder' | 'overdue' | 'checkout' | 'returned' | 'message';

export interface ClientNotification {
  id: string;
  clientId: string;
  gearId?: string;
  gearName?: string;
  title: string;
  body: string;
  kind: NotificationKind;
  read: boolean;
  createdAt: number;
  /** Used to deduplicate auto-generated daily reminders */
  dedupeKey?: string;
}

export interface RentalCountdown {
  daysRemaining: number | null;
  totalDays: number | null;
  progressPercent: number;
  urgency: RentalUrgency;
}

export type AppSession =
  | { role: 'admin' }
  | { role: 'client'; clientId: string; previewByAdmin?: boolean }
  | null;

export interface GearItem {
  id: string;
  name: string;
  category: GearCategory | string;
  brand: string;
  serial: string;
  dailyRate: number;
  replacementValue: number;
  condition: GearCondition | string;
  location: string;
  status: GearStatus;
  image: string;
  notes: string;
  currentRental: RentalRecord | null;
  rentalHistory: RentalRecord[];
  updatedAt: number;
}

export interface SupabaseGearRow {
  id: string;
  name: string;
  category: string;
  brand: string;
  serial: string;
  daily_rate: number;
  replacement_value: number;
  condition: string;
  location: string;
  status: string;
  image: string;
  notes: string;
  current_rental: RentalRecord | null;
  rental_history: RentalRecord[];
  updated_at: number;
}

export interface StudioStats {
  total: number;
  totalValue: number;
  available: number;
  rentedCount: number;
  overdueCount: number;
  maintenanceCount: number;
  dailyOut: number;
  historyCount: number;
  attentionCount: number;
  categoryCounts: Record<string, number>;
}

export interface HistoryEntry extends RentalRecord {
  gearId: string;
  gearName: string;
  category: string;
  active: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'success' | 'info' | 'warning';
}

export interface ConfirmState {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  destructive?: boolean;
  onConfirm: () => void | Promise<void>;
}
