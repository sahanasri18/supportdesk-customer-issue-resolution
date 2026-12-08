import { useMemo, useState } from 'react';
import { Activity, ArrowUpRight, Bell, CheckCircle2, ChevronDown, CircleHelp, Clock3, Filter, Headphones, LayoutDashboard, Plus, Search, Settings2, ShieldCheck, Ticket as TicketIcon, Users, Zap, X, UserRound, MessageSquare, ClipboardList } from 'lucide-react';
import { sampleTickets } from './data/sampleTickets';
import type { Ticket, TicketActivity, TicketStatus } from './types';
import { buildTicketCsv, getTicketCounts } from './utils/ticketUtils';

const statusClass: Record<TicketStatus, string> = { Open: 'open', 'In Progress': 'progress', Resolved: 'resolved' };
const agents = ['Alex Morgan', 'Jordan Lee', 'Casey Rivera'];
const stamp = () => new Date().toISOString();
const makeActivity = (message: string, kind: TicketActivity['kind']): TicketActivity => ({ id: crypto.randomUUID(), message, kind, author: 'Alex Morgan', createdAt: stamp() });
const formatDate = (value: string) => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(value));

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    try {
      const saved = localStorage.getItem('supportdesk-tickets');
      const parsed = saved ? JSON.parse(saved) as Ticket[] : sampleTickets;
      return parsed.map(t => ({ ...t, activity: t.activity ?? [makeActivity('Ticket created', 'created')] }));
    } catch { return sampleTickets; }
  });
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [categoryFilter, setCategoryFilter] = useState('All categories');
  const [priorityFilter, setPriorityFilter] = useState('All priorities');
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [stepText, setStepText] = useState('');
  const [resolutionText, setResolutionText] = useState('');
  const [activeNav, setActiveNav] = useState('Overview');
  const [storageError, setStorageError] = useState('');

  const persistTickets = (next: Ticket[]) => {
    try {
      localStorage.setItem('supportdesk-tickets', JSON.stringify(next));
      setTickets(next);
      setStorageError('');
      return true;
    } catch {
      setStorageError('Changes could not be saved in this browser. Check available storage space or browser privacy settings, then try again.');
      return false;
    }
  };
  const counts = useMemo(() => getTicketCounts(tickets), [tickets]);
  const filtered = useMemo(() => tickets.filter(ticket => {
    const matchesQuery = [ticket.id, ticket.customer, ticket.subject, ticket.category].join(' ').toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'All statuses' || ticket.status === statusFilter;
    const matchesCategory = categoryFilter === 'All categories' || ticket.category === categoryFilter;
    const matchesPriority = priorityFilter === 'All priorities' || ticket.priority === priorityFilter;
    return matchesQuery && matchesStatus && matchesCategory && matchesPriority;
  }), [tickets, query, statusFilter, categoryFilter, priorityFilter]);
  const selected = tickets.find(t => t.id === selectedId) ?? null;

  const exportCsv = () => {
    const csv = buildTicketCsv(filtered);
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'supportdesk-tickets.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const addTicket = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const customer = String(data.get('customer') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const description = String(data.get('description') ?? '').trim();
    if (!customer || !subject || !description) {
      setStorageError('Customer name, issue title, and description cannot be blank.');
      return;
    }
    setStorageError('');
    const now = stamp();
    const ticket: Ticket = {
      id: `SD-${Math.max(1049, ...tickets.map(t => Number(t.id.replace('SD-', '')) + 1))}`,
      customer,
      subject,
      description,
      category: String(data.get('category')) as Ticket['category'],
      priority: String(data.get('priority')) as Ticket['priority'],
      status: 'Open', createdAt: now, updatedAt: now, agent: 'Unassigned',
      troubleshooting: [], resolutionNote: '',
      activity: [{ id: crypto.randomUUID(), message: 'Ticket created', kind: 'created', author: 'Alex Morgan', createdAt: now }],
    };
    if (persistTickets([ticket, ...tickets])) setShowNewTicket(false);
  };

  const resetDemoData = () => {
    if (!window.confirm('Reset all tickets to the original demo records? Your current browser data will be replaced.')) return;
    const demoTickets = sampleTickets.map(ticket => ({
      ...ticket,
      activity: [makeActivity('Demo ticket loaded', 'created')],
    }));
    persistTickets(demoTickets);
    setSelectedId(null);
    setQuery('');
    setStatusFilter('All statuses');
    setCategoryFilter('All categories');
    setPriorityFilter('All priorities');
  };

  const changeTicket = (id: string, patch: Partial<Ticket>, activity?: TicketActivity) => {
    persistTickets(tickets.map(t => t.id === id ? { ...t, ...patch, updatedAt: stamp(), activity: activity ? [...(t.activity ?? []), activity] : t.activity } : t));
  };
  const updateStatus = (ticket: Ticket, status: TicketStatus) => {
    if (ticket.status === status) return;
    changeTicket(ticket.id, { status }, makeActivity(`Status changed from ${ticket.status} to ${status}`, 'status'));
  };
  const addTroubleshooting = (ticket: Ticket) => {
    const text = stepText.trim();
    if (!text) return;
    changeTicket(ticket.id, { troubleshooting: [...ticket.troubleshooting, text] }, makeActivity(`Troubleshooting step added: ${text}`, 'troubleshooting'));
    setStepText('');
  };
  const assignAgent = (ticket: Ticket, agent: string) => {
    if (ticket.agent === agent) return;
    changeTicket(ticket.id, { agent }, makeActivity(`Assigned to ${agent}`, 'assignment'));
  };
  const saveResolution = (ticket: Ticket) => {
    const note = resolutionText.trim();
    if (!note) return;
    changeTicket(ticket.id, { resolutionNote: note, status: 'Resolved' }, makeActivity('Resolution note saved and ticket marked resolved', 'resolution'));
    setResolutionText('');
  };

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
          <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> SUPPORT OPERATIONS</div><h1>Good morning, Alex <span>✦</span></h1><p className="subheading">Here's what's happening with your support desk today.</p></div><button className="primary-button" onClick={() => setShowNewTicket(true)}><Plus size={17}/> Create ticket</button></div>
          <section className="metrics-grid">
            <Metric title="Total tickets" value={counts.total} change="Across all time" icon={<TicketIcon size={18}/>} tone="violet" />
            <Metric title="Open tickets" value={counts.open} change="Needs attention" icon={<Clock3 size={18}/>} tone="orange" />
            <Metric title="In progress" value={counts.progress} change="Being worked on" icon={<Zap size={18}/>} tone="blue" />
            <Metric title="Resolved" value={counts.resolved} change="Successfully closed" icon={<CheckCircle2 size={18}/>} tone="green" />
          </section>
          <section className="overview-grid">
            <div className="panel performance-panel"><div className="panel-heading"><div><h2>Ticket overview</h2><p>Current workload at a glance</p></div><span className="period-label">Live ticket totals</span></div>
              <div className="workload"><Workload label="Open" value={counts.open} total={counts.total} color="purple"/><Workload label="In progress" value={counts.progress} total={counts.total} color="blue"/><Workload label="Resolved" value={counts.resolved} total={counts.total} color="green"/></div>
              <p className="workload-note">Bars update automatically when ticket statuses change.</p>
            </div>
            <div className="panel status-panel"><div className="panel-heading"><div><h2>Ticket status</h2><p>Distribution by status</p></div></div>
              <div className="donut-area"><div className="donut" style={{background:`conic-gradient(#7966e8 0 ${counts.total ? counts.open/counts.total*100 : 0}%, #4d9be8 0 ${counts.total ? (counts.open+counts.progress)/counts.total*100 : 0}%, #48b58b 0 100%)`}}><div><strong>{counts.total}</strong><span>Total</span></div></div></div>
              <div className="status-legend"><StatusLine label="Open" value={counts.open} color="purple"/><StatusLine label="In progress" value={counts.progress} color="blue"/><StatusLine label="Resolved" value={counts.resolved} color="green"/></div>
            </div>
          </section>
          <section className="panel tickets-panel"><div className="panel-heading tickets-heading"><div><h2>Support tickets</h2><p>Open a ticket to add troubleshooting notes and track its resolution</p></div><div className="ticket-actions"><button className="reset-button" onClick={resetDemoData}>Reset demo data</button><button className="export-button" onClick={exportCsv} disabled={filtered.length===0}>Export CSV</button><button className="text-button" onClick={() => {setStatusFilter('All statuses');setCategoryFilter('All categories');setPriorityFilter('All priorities');setQuery('')}}>Clear filters</button></div></div>
            {storageError && <p className="storage-error" role="alert">{storageError}</p>}
            <div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tickets, customers..." /></div><div className="filter-group"><label className="filter-select"><Filter size={15}/><select aria-label="Filter by status" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>All statuses</option><option>Open</option><option>In Progress</option><option>Resolved</option></select><ChevronDown size={13}/></label><label className="filter-select compact-filter"><select aria-label="Filter by category" value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}><option>All categories</option><option>Hardware</option><option>Software</option><option>Network</option><option>Account</option><option>Other</option></select><ChevronDown size={13}/></label><label className="filter-select compact-filter"><select aria-label="Filter by priority" value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)}><option>All priorities</option><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select><ChevronDown size={13}/></label></div></div>
            <div className="table-scroll"><table><thead><tr><th>Ticket</th><th>Customer</th><th>Category</th><th>Priority</th><th>Assigned agent</th><th>Status</th><th>Created</th><th></th></tr></thead><tbody>
              {filtered.map(ticket=><tr key={ticket.id}><td><button className="ticket-open" onClick={()=>{setSelectedId(ticket.id);setResolutionText(ticket.resolutionNote)}}><strong className="ticket-id">{ticket.id}</strong><span className="ticket-subject">{ticket.subject}</span></button></td><td><div className="customer-cell"><div className="customer-avatar">{ticket.customer.split(' ').map(x=>x[0]).slice(0,2).join('')}</div>{ticket.customer}</div></td><td><span className="category-pill">{ticket.category}</span></td><td><Priority value={ticket.priority}/></td><td>{ticket.agent}</td><td><span className={`status-pill ${statusClass[ticket.status]}`}><i/>{ticket.status}</span></td><td className="date-cell">{formatDate(ticket.createdAt)}</td><td><button className="row-open" onClick={()=>{setSelectedId(ticket.id);setResolutionText(ticket.resolutionNote)}}>Details <ArrowUpRight size={12}/></button></td></tr>)}
              {filtered.length===0&&<tr><td colSpan={8} className="empty-state">No tickets match your search.</td></tr>}
            </tbody></table></div>
            <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{tickets.length}</strong> tickets</span><span>Saved in this browser <span className="live-dot"/></span></div>
          </section>
          <footer className="footer"><span>© 2026 SupportDesk. Built for better support.</span><span><ShieldCheck size={14}/> Demo data stays in this browser</span></footer>
        </div>
      </main>
      {showNewTicket&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowNewTicket(false)}}><form className="ticket-modal" role="dialog" aria-modal="true" aria-labelledby="new-ticket-title" onSubmit={addTicket}><div className="modal-head"><div><span className="eyebrow">NEW REQUEST</span><h2 id="new-ticket-title">Create a support ticket</h2><p>Capture the customer's issue to get it moving.</p></div><button type="button" className="close-button" onClick={()=>setShowNewTicket(false)}>×</button></div>{storageError && <p className="storage-error" role="alert">{storageError}</p>}<label>Customer name<input name="customer" placeholder="e.g. Taylor Reed" required maxLength={70}/></label><label>Issue title<input name="subject" placeholder="Briefly describe the issue" required maxLength={100}/></label><label>Description<textarea name="description" placeholder="What is the customer experiencing?" required rows={3} maxLength={600}/></label><div className="form-row"><label>Category<select name="category"><option>Software</option><option>Hardware</option><option>Network</option><option>Account</option><option>Other</option></select></label><label>Priority<select name="priority"><option>Medium</option><option>Low</option><option>High</option><option>Critical</option></select></label></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setShowNewTicket(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={16}/> Create ticket</button></div></form></div>}
      {selected&&<div className="modal-backdrop detail-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedId(null)}}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="ticket-detail-title"><div className="detail-head"><div><span className="eyebrow">{selected.id} · TICKET DETAILS</span><h2 id="ticket-detail-title">{selected.subject}</h2><p>Created {formatDate(selected.createdAt)} · Updated {formatDate(selected.updatedAt)}</p></div><button type="button" className="close-button" onClick={()=>setSelectedId(null)} aria-label="Close details"><X size={18}/></button></div>
        <div className="detail-summary"><div><span>Customer</span><strong>{selected.customer}</strong></div><div><span>Category</span><strong>{selected.category}</strong></div><div><span>Priority</span><strong><Priority value={selected.priority}/></strong></div><div><span>Status</span><strong><span className={`status-pill ${statusClass[selected.status]}`}>{selected.status}</span></strong></div></div>
        <div className="detail-description"><h3>Issue description</h3><p>{selected.description}</p></div>
        <div className="detail-columns"><div className="detail-section"><h3><UserRound size={15}/> Assignment</h3><label className="detail-label">Support agent<select value={selected.agent} onChange={e=>assignAgent(selected,e.target.value)}><option>Unassigned</option>{agents.map(agent=><option key={agent}>{agent}</option>)}</select></label><label className="detail-label">Ticket status<select value={selected.status} onChange={e=>updateStatus(selected,e.target.value as TicketStatus)}><option>Open</option><option>In Progress</option><option>Resolved</option></select></label></div>
          <div className="detail-section"><h3><ClipboardList size={15}/> Troubleshooting log</h3><form className="inline-add" onSubmit={e=>{e.preventDefault();addTroubleshooting(selected)}}><input value={stepText} onChange={e=>setStepText(e.target.value)} placeholder="Record a troubleshooting step..." maxLength={240}/><button type="submit" disabled={!stepText.trim()}><Plus size={15}/></button></form>{selected.troubleshooting.length? <ol className="step-list">{selected.troubleshooting.map((step,i)=><li key={i}><span>{i+1}</span>{step}</li>)}</ol>:<p className="muted-empty">No troubleshooting steps recorded yet.</p>}</div></div>
        <div className="detail-section resolution-section"><h3><CheckCircle2 size={15}/> Resolution note</h3><textarea value={resolutionText} onChange={e=>setResolutionText(e.target.value)} rows={3} maxLength={1000} placeholder="Document the fix, workaround, or final customer outcome..."/><div className="resolution-actions"><span>{selected.resolutionNote?'A resolution note is saved.':'Saving a note will mark this ticket resolved.'}</span><button type="button" className="primary-button" onClick={()=>saveResolution(selected)} disabled={!resolutionText.trim()}>Save resolution</button></div></div>
        <div className="detail-section activity-section"><h3><MessageSquare size={15}/> Activity timeline</h3><div className="timeline">{[...(selected.activity??[])].slice().reverse().map(item=><div className="timeline-item" key={item.id}><span className={`timeline-dot ${item.kind}`}/><div><strong>{item.message}</strong><p>{item.author} · {formatDate(item.createdAt)}</p></div></div>)}</div></div>
      </section></div>}
    </div>
  );
}

function Metric({title,value,change,icon,tone}:{title:string;value:number;change:string;icon:React.ReactNode;tone:string}) { return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className={`metric-icon ${tone}`}>{icon}</div></div><div className="metric-value">{value.toString().padStart(2,'0')}</div><div className="metric-foot"><span className="metric-note">{change}</span><span className="metric-trend"><ArrowUpRight size={13}/></span></div></div>; }
function StatusLine({label,value,color}:{label:string;value:number;color:string}) {return <div className="status-line"><span><i className={color}/>{label}</span><strong>{value}</strong></div>}
function Priority({value}:{value:Ticket['priority']}) {return <span className={`priority ${value.toLowerCase()}`}><i/>{value}</span>}
function Workload({label,value,total,color}:{label:string;value:number;total:number;color:string}) {return <div className="workload-row"><div><span>{label}</span><strong>{value}</strong></div><div className="workload-track"><i className={color} style={{width:`${total?value/total*100:0}%`}}/></div></div>}
