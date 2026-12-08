import { describe, expect, it } from 'vitest';
import type { Ticket } from '../types';
import { buildTicketCsv, getTicketCounts } from './ticketUtils';

const ticket = (overrides: Partial<Ticket> = {}): Ticket => ({
  id: 'SD-2001',
  customer: 'Taylor Reed',
  subject: 'Cannot sign in',
  description: 'Login fails after password reset.',
  category: 'Account',
  priority: 'High',
  status: 'Open',
  createdAt: '2026-12-08T10:00:00.000Z',
  updatedAt: '2026-12-08T10:00:00.000Z',
  agent: 'Unassigned',
  troubleshooting: [],
  resolutionNote: '',
  ...overrides,
});

describe('getTicketCounts', () => {
  it('counts tickets by status and includes the total', () => {
    const tickets = [
      ticket(),
      ticket({ id: 'SD-2002', status: 'In Progress' }),
      ticket({ id: 'SD-2003', status: 'Resolved' }),
      ticket({ id: 'SD-2004', status: 'Resolved' }),
    ];
    expect(getTicketCounts(tickets)).toEqual({ total: 4, open: 1, progress: 1, resolved: 2 });
  });

  it('returns zero counts for an empty list', () => {
    expect(getTicketCounts([])).toEqual({ total: 0, open: 0, progress: 0, resolved: 0 });
  });
});

describe('buildTicketCsv', () => {
  it('exports headers and ticket data', () => {
    const csv = buildTicketCsv([ticket()]);
    expect(csv).toContain('"Ticket ID","Customer","Subject"');
    expect(csv).toContain('"SD-2001","Taylor Reed","Cannot sign in"');
  });

  it('escapes commas, quotes, and line breaks safely', () => {
    const csv = buildTicketCsv([ticket({ subject: 'Login, "again"', description: 'Line one\nLine two' })]);
    expect(csv).toContain('"Login, ""again"""');
    expect(csv).toContain('"Line one\nLine two"');
  });
});
