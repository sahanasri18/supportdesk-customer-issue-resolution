import type { Ticket } from '../types';

export function getTicketCounts(tickets: Ticket[]) {
  return {
    total: tickets.length,
    open: tickets.filter(ticket => ticket.status === 'Open').length,
    progress: tickets.filter(ticket => ticket.status === 'In Progress').length,
    resolved: tickets.filter(ticket => ticket.status === 'Resolved').length,
  };
}

export function buildTicketCsv(tickets: Ticket[]): string {
  const headers = ['Ticket ID', 'Customer', 'Subject', 'Description', 'Category', 'Priority', 'Status', 'Assigned Agent', 'Created At', 'Updated At', 'Resolution Note'];
  const quote = (value: string) => '"' + value.replaceAll('"', '""') + '"';
  const rows = tickets.map(ticket => [
    ticket.id, ticket.customer, ticket.subject, ticket.description, ticket.category,
    ticket.priority, ticket.status, ticket.agent, ticket.createdAt, ticket.updatedAt,
    ticket.resolutionNote,
  ].map(quote));
  return [headers.map(quote), ...rows].map(row => row.join(',')).join('\r\n');
}
