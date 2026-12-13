import { useMemo, useState } from 'react';
import { Search, Plus, Inbox, Layers, Settings, Command, CircleDot, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';

type Issue = { id: string; title: string; status: 'Todo' | 'In Progress' | 'Done'; priority: 'Urgent' | 'High' | 'Normal' };
const initial: Issue[] = [
  { id: 'DEMO-42', title: 'Improve issue list keyboard navigation', status: 'In Progress', priority: 'High' },
  { id: 'DEMO-41', title: 'Persist workspace preferences', status: 'Todo', priority: 'Normal' },
  { id: 'DEMO-40', title: 'Add empty state for filtered results', status: 'Todo', priority: 'Urgent' },
  { id: 'DEMO-39', title: 'Polish responsive sidebar behavior', status: 'Done', priority: 'Normal' },
];

export function App() {
  const [issues, setIssues] = useState<Issue[]>(() => {
    try { return JSON.parse(localStorage.getItem('issue-desk-demo-v1') || 'null') || initial; }
    catch { return initial; }
  });
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('Inbox');
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [selected, setSelected] = useState<string | null>(issues[0]?.id ?? null);

  const visible = useMemo(() => issues.filter(i =>
    `${i.id} ${i.title} ${i.status} ${i.priority}`.toLowerCase().includes(query.toLowerCase())
  ), [issues, query]);

  function commit(next: Issue[]) {
    setIssues(next);
    try { localStorage.setItem('issue-desk-demo-v1', JSON.stringify(next)); } catch { /* prototype fallback */ }
  }
  function createIssue() {
    if (!title.trim()) return;
    const issue: Issue = { id: `DEMO-${Math.max(0, ...issues.map(x => Number(x.id.split('-')[1]))) + 1}`, title: title.trim(), status: 'Todo', priority: 'Normal' };
    commit([issue, ...issues]); setSelected(issue.id); setTitle(''); setShowCreate(false);
  }
  function cycleStatus(issue: Issue) {
    const order: Issue['status'][] = ['Todo', 'In Progress', 'Done'];
    const nextStatus = order[(order.indexOf(issue.status) + 1) % order.length];
    commit(issues.map(x => x.id === issue.id ? { ...x, status: nextStatus } : x));
  }
  const current = issues.find(i => i.id === selected);

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="workspace"><span className="workspace-mark">◈</span><span>Acme Workspace</span><ChevronDown size={14}/></div>
      <div className="nav-section">
        <button className={`nav-item ${active === 'Inbox' ? 'active' : ''}`} onClick={() => setActive('Inbox')}><Inbox size={16}/> Inbox</button>
        <button className={`nav-item ${active === 'Projects' ? 'active' : ''}`} onClick={() => setActive('Projects')}><Layers size={16}/> Projects</button>
      </div>
      <div className="nav-label">YOUR WORK</div>
      <button className="nav-item active"><CircleDot size={16}/> Issues <span className="count">{issues.length}</span></button>
      <div className="sidebar-bottom"><button className="nav-item"><Settings size={16}/> Settings</button><div className="profile"><div className="avatar">SK</div><span>Sanjay · Builder</span><ChevronDown size={14}/></div></div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> {active}</div><div className="top-actions"><label className="search"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search issues…"/><kbd>⌘ F</kbd></label><button className="create-btn" onClick={() => setShowCreate(true)}><Plus size={15}/> Create issue</button></div></header>
      <section className="content">
        <div className="page-heading"><div><div className="eyebrow">WORKSPACE</div><h1>{active}</h1><p className="muted">A focused issue desk prototype · sample data</p></div><button className="icon-button" title="Command palette (demo)"><Command size={17}/></button></div>
        <div className="toolbar"><span className="toolbar-title"><Inbox size={15}/> All issues <span className="count">{visible.length}</span></span><span className="muted">Updated just now</span></div>
        <div className="issue-list">
          {visible.map(issue => <button className={`issue-row ${selected === issue.id ? 'selected' : ''}`} key={issue.id} onClick={() => setSelected(issue.id)}>
            <span className={`status-dot ${issue.status.replace(' ', '-').toLowerCase()}`}>{issue.status === 'Done' ? <CheckCircle2 size={14}/> : issue.status === 'In Progress' ? <AlertCircle size={14}/> : <CircleDot size={14}/>}</span>
            <span className="issue-id">{issue.id}</span><span className="issue-title">{issue.title}</span><span className={`priority ${issue.priority.toLowerCase()}`}>{issue.priority}</span><span className="status-pill">{issue.status}</span>
          </button>)}
          {visible.length === 0 && <div className="empty"><Search size={22}/><strong>No matching issues</strong><span>Try another query or clear search.</span></div>}
        </div>
        {current && <aside className="detail"><div className="detail-top"><span className="issue-id">{current.id}</span><button className="status-pill clickable" onClick={() => cycleStatus(current)}>{current.status} · cycle status</button></div><h2>{current.title}</h2><p className="muted">Prototype detail panel. Status changes persist in browser storage.</p><div className="detail-meta"><div><span className="meta-label">Status</span><button className="meta-value" onClick={() => cycleStatus(current)}>{current.status}</button></div><div><span className="meta-label">Priority</span><span className="meta-value">{current.priority}</span></div></div></aside>}
      </section>
    </main>
    {showCreate && <div className="modal-backdrop" onClick={() => setShowCreate(false)}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-title">Create issue</div><input autoFocus value={title} onChange={e => setTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && createIssue()} placeholder="Issue title…" /><div className="modal-footer"><button className="secondary" onClick={() => setShowCreate(false)}>Cancel</button><button className="create-btn" onClick={createIssue} disabled={!title.trim()}><Plus size={15}/> Create issue</button></div></div></div>}
    <div className="prototype-note">Educational Clone Hackathon prototype · independent build · not affiliated with Linear</div>
  </div>;
}
