import { useMemo, useState } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, Bell, CheckCircle2, ChevronDown, CircleHelp, Clock3, Command, Filter, Headphones, LayoutDashboard, Plus, Search, Settings2, ShieldCheck, Ticket as TicketIcon, Users, Zap } from 'lucide-react';
import { sampleTickets } from './data/sampleTickets';
import type { Ticket, TicketStatus } from './types';

const statusClass: Record<TicketStatus, string> = {
  Open: 'open', 'In Progress': 'progress', Resolved: 'resolved',
};
const formatDate = (value: string) => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(value));

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    try {
      const saved = localStorage.getItem('supportdesk-tickets');
      return saved ? JSON.parse(saved) as Ticket[] : sampleTickets;
    } catch { return sampleTickets; }
  });
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [activeNav, setActiveNav] = useState('Overview');

  const persistTickets = (next: Ticket[]) => {
    setTickets(next);
    localStorage.setItem('supportdesk-tickets', JSON.stringify(next));
  };
  const counts = useMemo(() => ({
    total: tickets.length,
    open: tickets.filter(t => t.status === 'Open').length,
    progress: tickets.filter(t => t.status === 'In Progress').length,
    resolved: tickets.filter(t => t.status === 'Resolved').length,
  }), [tickets]);
  const filtered = useMemo(() => tickets.filter(ticket => {
    const matchesQuery = [ticket.id, ticket.customer, ticket.subject, ticket.category].join(' ').toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (statusFilter === 'All statuses' || ticket.status === statusFilter);
  }), [tickets, query, statusFilter]);

  const addTicket = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const now = new Date().toISOString();
    const ticket: Ticket = {
      id: `SD-${Math.max(1049, ...tickets.map(t => Number(t.id.replace('SD-', '')) + 1))}`,
      customer: String(data.get('customer')).trim(),
      subject: String(data.get('subject')).trim(),
      description: String(data.get('description')).trim(),
      category: String(data.get('category')) as Ticket['category'],
      priority: String(data.get('priority')) as Ticket['priority'],
      status: 'Open', createdAt: now, updatedAt: now, agent: 'Unassigned',
      troubleshooting: [], resolutionNote: '',
    };
    persistTickets([ticket, ...tickets]);
    setShowNewTicket(false);
  };

  const updateStatus = (id: string, status: TicketStatus) => persistTickets(tickets.map(t => t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t));

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Headphones size={21} /></div><span>support<span className="brand-light">desk</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <button className={`nav-item ${activeNav === 'Overview' ? 'active' : ''}`} onClick={() => setActiveNav('Overview')}><LayoutDashboard size={18} /> Overview</button>
        <button className={`nav-item ${activeNav === 'Tickets' ? 'active' : ''}`} onClick={() => setActiveNav('Tickets')}><TicketIcon size={18} /> Tickets <span className="nav-count">{tickets.length}</span></button>
        <button className="nav-item" onClick={() => setActiveNav('Customers')}><Users size={18} /> Customers</button>
        <div className="workspace-label tools-label">WORKSPACE TOOLS</div>
        <button className="nav-item" onClick={() => setActiveNav('Activity')}><Activity size={18} /> Activity log</button>
        <button className="nav-item" onClick={() => setActiveNav('Settings')}><Settings2 size={18} /> Settings</button>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><strong>Need a hand?</strong><p>Explore the help center for tips and guides.</p><button onClick={() => setActiveNav('Help')}>Visit help center <ArrowUpRight size={13}/></button></div>
          <div className="profile"><div className="avatar">AM</div><div className="profile-copy"><strong>Alex Morgan</strong><span>Support agent</span></div><ChevronDown size={16} /></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <strong>{activeNav}</strong></div><div className="top-actions"><div className="system-status"><span/> All systems operational</div><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">AM</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> TUESDAY, DECEMBER 8, 2026</div><h1>Good morning, Alex <span>✦</span></h1><p className="subheading">Here's what's happening with your support desk today.</p></div><button className="primary-button" onClick={() => setShowNewTicket(true)}><Plus size={17}/> Create ticket</button></div>

          <section className="metrics-grid">
            <Metric title="Total tickets" value={counts.total} change="Across all time" icon={<TicketIcon size={18}/>} tone="violet" />
            <Metric title="Open tickets" value={counts.open} change="Needs attention" icon={<Clock3 size={18}/>} tone="orange" />
            <Metric title="In progress" value={counts.progress} change="Being worked on" icon={<Zap size={18}/>} tone="blue" />
            <Metric title="Resolved" value={counts.resolved} change="Successfully closed" icon={<CheckCircle2 size={18}/>} tone="green" />
          </section>

          <section className="overview-grid">
            <div className="panel performance-panel"><div className="panel-heading"><div><h2>Ticket overview</h2><p>Current workload at a glance</p></div><button className="period-button">This week <ChevronDown size={14}/></button></div>
              <div className="chart-wrap"><div className="chart-y"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><div className="chart-main"><div className="chart-gridlines"><i/><i/><i/><i/><i/></div><div className="bars">{[['Mon',42,24],['Tue',62,31],['Wed',48,37],['Thu',76,42],['Fri',58,29],['Sat',34,18],['Sun',46,22]].map(([day,a,b])=><div className="bar-group" key={day}><div className="bar-pair"><i style={{height:`${a}%`}}/><i style={{height:`${b}%`}}/></div><span>{day}</span></div>)}</div></div></div>
              <div className="chart-legend"><span><i className="legend-violet"/> Tickets received</span><span><i className="legend-blue"/> Tickets resolved</span><small>Illustrative weekly activity</small></div>
            </div>
            <div className="panel status-panel"><div className="panel-heading"><div><h2>Ticket status</h2><p>Distribution by status</p></div><button className="more-button">•••</button></div>
              <div className="donut-area"><div className="donut" style={{background:`conic-gradient(#7966e8 0 ${counts.total ? counts.open/counts.total*100 : 0}%, #4d9be8 0 ${counts.total ? (counts.open+counts.progress)/counts.total*100 : 0}%, #48b58b 0 100%)`}}><div><strong>{counts.total}</strong><span>Total</span></div></div></div>
              <div className="status-legend"><StatusLine label="Open" value={counts.open} color="purple"/><StatusLine label="In progress" value={counts.progress} color="blue"/><StatusLine label="Resolved" value={counts.resolved} color="green"/></div>
            </div>
          </section>

          <section className="panel tickets-panel"><div className="panel-heading tickets-heading"><div><h2>Recent tickets</h2><p>Keep track of the latest customer requests</p></div><button className="text-button" onClick={() => setActiveNav('Tickets')}>View all tickets <ArrowUpRight size={14}/></button></div>
            <div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tickets, customers..." /></div><label className="filter-select"><Filter size={15}/><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>All statuses</option><option>Open</option><option>In Progress</option><option>Resolved</option></select><ChevronDown size={13}/></label></div>
            <div className="table-scroll"><table><thead><tr><th>Ticket</th><th>Customer</th><th>Category</th><th>Priority</th><th>Status</th><th>Created</th><th></th></tr></thead><tbody>
              {filtered.map(ticket=><tr key={ticket.id}><td><strong className="ticket-id">{ticket.id}</strong><span className="ticket-subject">{ticket.subject}</span></td><td><div className="customer-cell"><div className="customer-avatar">{ticket.customer.split(' ').map(x=>x[0]).slice(0,2).join('')}</div>{ticket.customer}</div></td><td><span className="category-pill">{ticket.category}</span></td><td><Priority value={ticket.priority}/></td><td><span className={`status-pill ${statusClass[ticket.status]}`}><i/>{ticket.status}</span></td><td className="date-cell">{formatDate(ticket.createdAt)}</td><td><select className="row-action" aria-label={`Update status for ${ticket.id}`} value={ticket.status} onChange={e=>updateStatus(ticket.id,e.target.value as TicketStatus)}><option>Open</option><option>In Progress</option><option>Resolved</option></select></td></tr>)}
              {filtered.length===0&&<tr><td colSpan={7} className="empty-state">No tickets match your search.</td></tr>}
            </tbody></table></div>
            <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{tickets.length}</strong> tickets</span><span>Updated just now <span className="live-dot"/></span></div>
          </section>
          <footer className="footer"><span>© 2026 SupportDesk. Built for better support.</span><span><ShieldCheck size={14}/> Your workspace is private</span></footer>
        </div>
      </main>
      {showNewTicket&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowNewTicket(false)}}><form className="ticket-modal" onSubmit={addTicket}><div className="modal-head"><div><span className="eyebrow">NEW REQUEST</span><h2>Create a support ticket</h2><p>Capture the customer's issue to get it moving.</p></div><button type="button" className="close-button" onClick={()=>setShowNewTicket(false)}>×</button></div><label>Customer name<input name="customer" placeholder="e.g. Taylor Reed" required maxLength={70}/></label><label>Issue title<input name="subject" placeholder="Briefly describe the issue" required maxLength={100}/></label><label>Description<textarea name="description" placeholder="What is the customer experiencing?" required rows={3} maxLength={600}/></label><div className="form-row"><label>Category<select name="category"><option>Software</option><option>Hardware</option><option>Network</option><option>Account</option><option>Other</option></select></label><label>Priority<select name="priority"><option>Medium</option><option>Low</option><option>High</option><option>Critical</option></select></label></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setShowNewTicket(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={16}/> Create ticket</button></div></form></div>}
    </div>
  );
}

function Metric({title,value,change,icon,tone}:{title:string;value:number;change:string;icon:React.ReactNode;tone:string}) {
  return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className={`metric-icon ${tone}`}>{icon}</div></div><div className="metric-value">{value.toString().padStart(2,'0')}</div><div className="metric-foot"><span className="metric-note">{change}</span><span className="metric-trend"><ArrowUpRight size={13}/></span></div></div>;
}
function StatusLine({label,value,color}:{label:string;value:number;color:string}) {return <div className="status-line"><span><i className={color}/>{label}</span><strong>{value}</strong></div>}
function Priority({value}:{value:Ticket['priority']}) {return <span className={`priority ${value.toLowerCase()}`}><i/>{value}</span>}
