import type { Ticket } from '../types';

const now = Date.now();
const hoursAgo = (hours: number) => new Date(now - hours * 60 * 60 * 1000).toISOString();

export const sampleTickets: Ticket[] = [
  {
    id: 'SD-1048', customer: 'Olivia Bennett', subject: 'Cannot connect to office Wi-Fi',
    description: 'Laptop detects the network but fails during authentication.',
    category: 'Network', priority: 'High', status: 'In Progress',
    createdAt: hoursAgo(5), updatedAt: hoursAgo(1), agent: 'Alex Morgan',
    troubleshooting: ['Confirmed the device can detect nearby networks', 'Asked customer to forget and rejoin the office network'],
    resolutionNote: '',
  },
  {
    id: 'SD-1047', customer: 'Noah Williams', subject: 'Invoice export is blank',
    description: 'The downloaded monthly invoice report contains no rows.',
    category: 'Software', priority: 'Medium', status: 'Open',
    createdAt: hoursAgo(9), updatedAt: hoursAgo(9), agent: 'Unassigned',
    troubleshooting: [], resolutionNote: '',
  },
  {
    id: 'SD-1046', customer: 'Ava Thompson', subject: 'Password reset link expired',
    description: 'The password reset link shows an expired message.',
    category: 'Account', priority: 'Low', status: 'Resolved',
    createdAt: hoursAgo(28), updatedAt: hoursAgo(20), agent: 'Jordan Lee',
    troubleshooting: ['Checked the account status', 'Issued a new reset link'],
    resolutionNote: 'A fresh reset link was sent and the customer confirmed successful sign-in.',
  },
  {
    id: 'SD-1045', customer: 'Ethan Parker', subject: 'External monitor is not detected',
    description: 'The second monitor is not detected after a system restart.',
    category: 'Hardware', priority: 'Critical', status: 'Open',
    createdAt: hoursAgo(2), updatedAt: hoursAgo(2), agent: 'Unassigned',
    troubleshooting: [], resolutionNote: '',
  },
  {
    id: 'SD-1044', customer: 'Mia Carter', subject: 'Application closes on launch',
    description: 'The desktop application closes immediately after opening.',
    category: 'Software', priority: 'Medium', status: 'Resolved',
    createdAt: hoursAgo(52), updatedAt: hoursAgo(40), agent: 'Alex Morgan',
    troubleshooting: ['Cleared the application cache', 'Reinstalled the latest stable version'],
    resolutionNote: 'The application launched normally after reinstalling.',
  },
];
