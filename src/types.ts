export type TicketStatus = 'Open' | 'In Progress' | 'Resolved';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TicketCategory = 'Hardware' | 'Software' | 'Network' | 'Account' | 'Other';

export interface TicketActivity {
  id: string;
  message: string;
  author: string;
  createdAt: string;
  kind: 'created' | 'status' | 'troubleshooting' | 'assignment' | 'resolution';
}

export interface Ticket {
  id: string;
  customer: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  agent: string;
  troubleshooting: string[];
  resolutionNote: string;
  activity?: TicketActivity[];
}