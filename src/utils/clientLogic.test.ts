import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { ClientAccount, GearItem, RentalRecord } from '../types';
import { sha256Hex } from './crypto';
import {
  buildAutoReminders,
  buildClientShareUrl,
  computeRentalCountdown,
  doesRentalBelongToClient,
  findClientForRenter,
  formatCountdownLabel,
  generateAccessCode,
  getClientActiveRentals,
  getClientRentalHistory,
  normalizeUsername,
  verifyClientCredentials,
} from './clientLogic';

function makeClient(overrides: Partial<ClientAccount> = {}): ClientAccount {
  return {
    id: 'client_1',
    name: 'El Hachemi',
    username: 'el.hachemi',
    passHash: sha256Hex('TEST-1234'),
    accessCode: 'TEST-1234',
    email: 'el@studio.com',
    phone: '555-0100',
    company: 'Atlas Films',
    notes: '',
    active: true,
    createdAt: 1000,
    updatedAt: 1000,
    ...overrides,
  };
}

function makeGear(overrides: Partial<GearItem> = {}): GearItem {
  return {
    id: 'gear_1',
    name: 'Sony FE 12-24mm f/2.8 GM',
    category: 'Lenses',
    brand: 'Sony',
    serial: 'LEN-001',
    dailyRate: 85,
    replacementValue: 3000,
    condition: 'Excellent',
    location: 'Vault A',
    status: 'rented',
    image: '',
    notes: '',
    currentRental: {
      renterName: 'el hachemi',
      renterContact: '555-0100',
      rentedAt: '2026-12-25',
      dueDate: '2026-12-29',
      agreedRate: 85,
      paymentStatus: 'Unpaid',
      notes: '',
    },
    rentalHistory: [],
    updatedAt: 1000,
    ...overrides,
  };
}

describe('clientLogic', () => {
  it('normalizes usernames cleanly', () => {
    assert.equal(normalizeUsername('  El Hachemi!  '), 'el.hachemi');
    assert.equal(normalizeUsername('Alex   Rivera_99'), 'alex.rivera_99');
  });

  it('generates formatted 8-char access codes', () => {
    const code = generateAccessCode();
    assert.match(code, /^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  });

  it('verifies active client credentials and blocks disabled or wrong password', () => {
    const active = makeClient();
    const disabled = makeClient({ id: 'client_2', username: 'disabled.user', active: false });
    assert.equal(verifyClientCredentials([active, disabled], 'EL.HACHEMI', 'TEST-1234')?.id, 'client_1');
    assert.equal(verifyClientCredentials([active, disabled], 'el.hachemi', 'WRONG'), null);
    assert.equal(verifyClientCredentials([active, disabled], 'disabled.user', 'TEST-1234'), null);
  });

  it('matches rentals by clientId or case-insensitive renterName', () => {
    const client = makeClient();
    const byId: RentalRecord = {
      clientId: 'client_1',
      renterName: 'Different Display',
      renterContact: '',
      rentedAt: '2026-12-20',
      dueDate: '2026-12-22',
      agreedRate: 50,
      paymentStatus: 'Unpaid',
      notes: '',
    };
    const byName: RentalRecord = {
      ...byId,
      clientId: undefined,
      renterName: 'el hachemi / Studio',
    };
    const other: RentalRecord = {
      ...byId,
      clientId: undefined,
      renterName: 'Someone Else',
    };

    assert.equal(doesRentalBelongToClient(byId, client), true);
    assert.equal(doesRentalBelongToClient(byName, client), true);
    assert.equal(doesRentalBelongToClient(other, client), false);
    assert.equal(findClientForRenter([client], 'el hachemi')?.id, 'client_1');
  });

  it('filters active rentals and past history strictly for a client', () => {
    const client = makeClient();
    const gearMine = makeGear({
      rentalHistory: [
        {
          renterName: 'el hachemi',
          renterContact: '',
          rentedAt: '2026-11-01',
          dueDate: '2026-11-03',
          returnedAt: '2026-11-03',
          agreedRate: 85,
          paymentStatus: 'Paid in Full',
          notes: '',
        },
        {
          renterName: 'Other Renter',
          renterContact: '',
          rentedAt: '2026-10-01',
          dueDate: '2026-10-02',
          returnedAt: '2026-10-02',
          agreedRate: 85,
          paymentStatus: 'Paid in Full',
          notes: '',
        },
      ],
    });
    const gearOther = makeGear({
      id: 'gear_2',
      currentRental: {
        renterName: 'Another Person',
        renterContact: '',
        rentedAt: '2026-12-25',
        dueDate: '2026-12-28',
        agreedRate: 100,
        paymentStatus: 'Unpaid',
        notes: '',
      },
    });

    const active = getClientActiveRentals([gearMine, gearOther], client);
    const history = getClientRentalHistory([gearMine, gearOther], client);
    assert.equal(active.length, 1);
    assert.equal(active[0].id, 'gear_1');
    assert.equal(history.length, 1);
    assert.equal(history[0].renterName, 'el hachemi');
  });

  it('computes rental countdown urgency and localized labels accurately', () => {
    const base: RentalRecord = {
      renterName: 'el hachemi',
      renterContact: '',
      rentedAt: '2026-12-25',
      dueDate: '2026-12-29',
      agreedRate: 85,
      paymentStatus: 'Unpaid',
      notes: '',
    };

    const soon = computeRentalCountdown(base, '2026-12-27');
    assert.equal(soon.daysRemaining, 2);
    assert.equal(soon.progressPercent, 50);
    assert.equal(soon.urgency, 'soon');
    assert.equal(formatCountdownLabel(soon, 'en'), '2 days left');
    assert.equal(formatCountdownLabel(soon, 'fr'), '2 jours restants');
    assert.equal(formatCountdownLabel(soon, 'ar'), 'متبقي 2 أيام');

    const today = computeRentalCountdown(base, '2026-12-29');
    assert.equal(today.urgency, 'today');
    assert.equal(formatCountdownLabel(today, 'en'), 'Due today');

    const overdue = computeRentalCountdown(base, '2026-12-31');
    assert.equal(overdue.urgency, 'overdue');
    assert.equal(formatCountdownLabel(overdue, 'en'), '2 days overdue');

    const open = computeRentalCountdown({ ...base, dueDate: '' }, '2026-12-27');
    assert.equal(open.urgency, 'open');
  });

  it('generates auto reminders and deduplicates same-day alerts', () => {
    const client = makeClient();
    const gear = makeGear();
    const firstPass = buildAutoReminders([gear], [client], [], '2026-12-27', 5000);
    assert.equal(firstPass.length, 1);
    assert.equal(firstPass[0].kind, 'reminder');
    assert.equal(firstPass[0].clientId, 'client_1');

    const secondPass = buildAutoReminders([gear], [client], firstPass, '2026-12-27', 6000);
    assert.equal(secondPass.length, 0);

    const overduePass = buildAutoReminders([gear], [client], firstPass, '2026-12-30', 7000);
    assert.equal(overduePass.length, 1);
    assert.equal(overduePass[0].kind, 'overdue');
  });

  it('builds shareable client portal URLs', () => {
    assert.equal(
      buildClientShareUrl('https://studiovault.example.com/', 'el.hachemi'),
      'https://studiovault.example.com/?portal=client&u=el.hachemi'
    );
  });
});
