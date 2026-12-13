
import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Inbox,
  Layers,
  Settings,
  Command,
  CircleDot,
  CheckCircle2,
  AlertCircle,
  ChevronDown
} from 'lucide-react';

type Issue = {
  id: string;
  title: string;
  description: string;
  status: 'Todo' | 'In Progress' | 'Done';
  priority: 'Urgent' | 'High' | 'Normal';
  assignee: string;
  createdAt: string;
  updatedAt: string;
};

const initial: Issue[] = [
  {
    id: 'DEMO-42',
    title: 'Improve issue list keyboard navigation',
    description: 'Improve keyboard navigation across issue rows.',
    status: 'In Progress',
    priority: 'High',
    assignee: 'Sanjay',
    createdAt: '2026-12-10T09:00:00.000Z',
    updatedAt: '2026-12-12T11:00:00.000Z'
  },
  {
    id: 'DEMO-41',
    title: 'Persist workspace preferences',
    description: 'Save user preferences across browser sessions.',
    status: 'Todo',
    priority: 'Normal',
    assignee: 'Unassigned',
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-10T10:00:00.000Z'
  },
  {
    id: 'DEMO-40',
    title: 'Add empty state for filtered results',
    description: 'Display a helpful message when no issues match.',
    status: 'Todo',
    priority: 'Urgent',
    assignee: 'Sanjay',
    createdAt: '2026-12-11T08:00:00.000Z',
    updatedAt: '2026-12-11T08:00:00.000Z'
  },
  {
    id: 'DEMO-39',
    title: 'Polish responsive sidebar behavior',
    description: 'Improve sidebar layout on smaller screens.',
    status: 'Done',
    priority: 'Normal',
    assignee: 'Unassigned',
    createdAt: '2026-12-09T08:00:00.000Z',
    updatedAt: '2026-12-11T08:00:00.000Z'
  }
];

function loadIssues(): Issue[] {
  try {
    const saved = localStorage.getItem('issue-desk-demo-v1');

    if (!saved) return initial;

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return initial;

    return parsed.map((issue: Partial<Issue>) => ({
      id: issue.id ?? `DEMO-${Date.now()}`,
      title: issue.title ?? 'Untitled issue',
      description: issue.description ?? '',
      status: issue.status ?? 'Todo',
      priority: issue.priority ?? 'Normal',
      assignee: issue.assignee ?? 'Unassigned',
      createdAt: issue.createdAt ?? new Date().toISOString(),
      updatedAt: issue.updatedAt ?? new Date().toISOString()
    }));
  } catch {
    return initial;
  }
}

export function App() {
  const [issues, setIssues] = useState<Issue[]>(loadIssues);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('Inbox');
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      issues.filter(issue =>
        `${issue.id} ${issue.title} ${issue.description} ${issue.status} ${issue.priority} ${issue.assignee}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [issues, query]
  );

  const current =
    issues.find(issue => issue.id === selected) ?? issues[0] ?? null;

  function commit(next: Issue[]) {
    setIssues(next);

    try {
      localStorage.setItem(
        'issue-desk-demo-v1',
        JSON.stringify(next)
      );
    } catch {
      console.warn('Could not save issues to browser storage.');
    }
  }

  function createIssue() {
    if (!title.trim()) return;

    const now = new Date().toISOString();

    const nextNumber =
      Math.max(
        0,
        ...issues.map(issue =>
          Number(issue.id.split('-')[1]) || 0
        )
      ) + 1;

    const issue: Issue = {
      id: `DEMO-${nextNumber}`,
      title: title.trim(),
      description: '',
      status: 'Todo',
      priority: 'Normal',
      assignee: 'Unassigned',
      createdAt: now,
      updatedAt: now
    };

    commit([issue, ...issues]);
    setSelected(issue.id);
    setTitle('');
    setShowCreate(false);
  }

  function cycleStatus(issue: Issue) {
    const order: Issue['status'][] = [
      'Todo',
      'In Progress',
      'Done'
    ];

    const nextStatus =
      order[(order.indexOf(issue.status) + 1) % order.length];

    const now = new Date().toISOString();

    commit(
      issues.map(item =>
        item.id === issue.id
          ? {
            ...item,
            status: nextStatus,
            updatedAt: now
          }
          : item
      )
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="workspace">
          <span className="workspace-mark">◈</span>
          <span>Acme Workspace</span>
          <ChevronDown size={14} />
        </div>

        <div className="nav-section">
          <button
            className={`nav-item ${active === 'Inbox' ? 'active' : ''}`}
            onClick={() => setActive('Inbox')}
          >
            <Inbox size={16} />
            Inbox
          </button>

          <button
            className={`nav-item ${active === 'Projects' ? 'active' : ''}`}
            onClick={() => setActive('Projects')}
          >
            <Layers size={16} />
            Projects
          </button>
        </div>

        <div className="nav-label">YOUR WORK</div>

        <button
          className={`nav-item ${active === 'Issues' ? 'active' : ''}`}
          onClick={() => setActive('Issues')}
        >
          <CircleDot size={16} />
          Issues
          <span className="count">{issues.length}</span>
        </button>

        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => setActive('Settings')}
          >
            <Settings size={16} />
            Settings
          </button>

          <div className="profile">
            <div className="avatar">SK</div>
            <span>Sanjay · Builder</span>
            <ChevronDown size={14} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="crumb">
            Workspace <span>/</span> {active}
          </div>

          <div className="top-actions">
            <label className="search">
              <Search size={15} />

              <input
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Search issues…"
              />

              <kbd>⌘ F</kbd>
            </label>

            <button
              className="create-btn"
              onClick={() => setShowCreate(true)}
            >
              <Plus size={15} />
              Create issue
            </button>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">WORKSPACE</div>
              <h1>{active}</h1>
              <p className="muted">
                A focused issue desk prototype · sample data
              </p>
            </div>

            <button
              className="icon-button"
              title="Command palette (demo)"
            >
              <Command size={17} />
            </button>
          </div>

          <div className="toolbar">
            <span className="toolbar-title">
              <Inbox size={15} />
              All issues
              <span className="count">{visible.length}</span>
            </span>

            <span className="muted">Updated just now</span>
          </div>

          <div className="issue-list">
            {visible.map(issue => (
              <button
                className={`issue-row ${current?.id === issue.id ? 'selected' : ''
                  }`}
                key={issue.id}
                onClick={() => setSelected(issue.id)}
              >
                <span
                  className={`status-dot ${issue.status
                    .replace(' ', '-')
                    .toLowerCase()}`}
                >
                  {issue.status === 'Done' ? (
                    <CheckCircle2 size={14} />
                  ) : issue.status === 'In Progress' ? (
                    <AlertCircle size={14} />
                  ) : (
                    <CircleDot size={14} />
                  )}
                </span>

                <span className="issue-id">{issue.id}</span>

                <span className="issue-title">{issue.title}</span>

                <span
                  className={`priority ${issue.priority.toLowerCase()}`}
                >
                  {issue.priority}
                </span>

                <span className="status-pill">{issue.status}</span>
              </button>
            ))}

            {visible.length === 0 && (
              <div className="empty">
                <Search size={22} />
                <strong>No matching issues</strong>
                <span>Try another query or clear search.</span>
              </div>
            )}
          </div>

          {current && (
            <aside className="detail">
              <div className="detail-top">
                <span className="issue-id">{current.id}</span>

                <button
                  className="status-pill clickable"
                  onClick={() => cycleStatus(current)}
                >
                  {current.status} · cycle status
                </button>
              </div>

              <h2>{current.title}</h2>

              <p className="muted">
                {current.description || 'No description provided.'}
              </p>

              <div className="detail-meta">
                <div>
                  <span className="meta-label">Status</span>
                  <button
                    className="meta-value"
                    onClick={() => cycleStatus(current)}
                  >
                    {current.status}
                  </button>
                </div>

                <div>
                  <span className="meta-label">Priority</span>
                  <span className="meta-value">
                    {current.priority}
                  </span>
                </div>

                <div>
                  <span className="meta-label">Assignee</span>
                  <span className="meta-value">
                    {current.assignee}
                  </span>
                </div>

                <div>
                  <span className="meta-label">Last updated</span>
                  <span className="meta-value">
                    {new Date(current.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </aside>
          )}
        </section>
      </main>

      {showCreate && (
        <div
          className="modal-backdrop"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="modal"
            onClick={event => event.stopPropagation()}
          >
            <div className="modal-title">Create issue</div>

            <input
              autoFocus
              value={title}
              onChange={event => setTitle(event.target.value)}
              onKeyDown={event =>
                event.key === 'Enter' && createIssue()
              }
              placeholder="Issue title…"
            />

            <div className="modal-footer">
              <button
                className="secondary"
                onClick={() => {
                  setShowCreate(false);
                  setTitle('');
                }}
              >
                Cancel
              </button>

              <button
                className="create-btn"
                onClick={createIssue}
                disabled={!title.trim()}
              >
                <Plus size={15} />
                Create issue
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="prototype-note">
        Educational Clone Hackathon prototype · independent build ·
        not affiliated with Linear
      </div>
    </div>
  );
}
