'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// ─── Icons ────────────────────────────────────────────
const IconGrid    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>;
const IconSend    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const IconChart   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>;
const IconMail    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const IconEye     = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconClick   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>;
const IconArrow   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>;
const IconUpload  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>;
const IconSettings= () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const IconX       = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconStop    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>;
const IconCheck   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconAlert   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>;

// ─── Toasts Component ────────────────────────────────────────────
let toastIdCounter = 0;

export default function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [campaignName, setCampaignName] = useState('');
  const [subject, setSubject] = useState('');
  const [template, setTemplate] = useState('<p>Hi {{name}},</p>\n\n<p>Check out our latest update at <a href="https://atfro.com">Atfro</a>.</p>\n\n<p>Best,<br/>The Team</p>');
  const [status, setStatus] = useState('idle');
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [stats, setStats] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  
  // Modals
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [testEmail, setTestEmail] = useState('');
  const [isTesting, setIsTesting] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Abort Controller for sending
  const abortControllerRef = useRef(null);

  const logEndRef = useRef(null);
  const iframeRef = useRef(null);

  const addToast = (message, type = 'info', duration = 3000) => {
    const id = ++toastIdCounter;
    setToasts(prev => [...prev, { id, message, type, duration }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  };

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/campaigns/stats');
      const contentType = res.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        const data = await res.json();
        if (data.success) {
          setStats(data.stats);
          setLastUpdated(Date.now());
        }
      }
    } catch (err) {
      // Silent fail
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Update iframe whenever template changes
  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        // Provide a basic wrapper so it looks like an email
        const personalized = template.replace(/{{name}}/g, 'Friend');
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { font-family: sans-serif; padding: 1rem; color: #333; }
                a { color: #6366f1; text-decoration: none; }
                a:hover { text-decoration: underline; }
              </style>
            </head>
            <body>
              ${personalized}
            </body>
          </html>
        `);
        doc.close();
      }
    }
  }, [template, activeTab]); // re-run when switching tabs so iframe gets populated

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setStatus('parsing');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/parse-csv', { method: 'POST', body: formData });
      const contentType = res.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        const data = await res.json();
        if (data.success) {
          setContacts(data.contacts);
          setStatus('idle');
          addLog(`Loaded ${data.contacts.length} unique recipients from ${file.name}`, 'success');
          addToast(`Loaded ${data.contacts.length} recipients`, 'success');
        } else {
          addLog(`Parse error: ${data.error}`, 'error');
          addToast(`Parse error: ${data.error}`, 'error');
          setStatus('idle');
        }
      }
    } catch (err) {
      addLog(`Upload failed: ${err.message}`, 'error');
      addToast(`Upload failed: ${err.message}`, 'error');
      setStatus('idle');
    }
    // reset input
    e.target.value = '';
  };

  const handleSendTest = async () => {
    if (!testEmail || !testEmail.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    if (!subject.trim()) {
      addToast('Subject line is required.', 'error');
      return;
    }

    setIsTesting(true);
    try {
      const res = await fetch('/api/send-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: testEmail, subject, template }),
      });
      const data = await res.json();
      if (data.success) {
        addToast(`Test email sent to ${testEmail}`, 'success');
        setIsTestModalOpen(false);
      } else {
        addToast(`Failed to send test: ${data.error}`, 'error');
      }
    } catch (error) {
      addToast(`Error: ${error.message}`, 'error');
    } finally {
      setIsTesting(false);
    }
  };

  const handleSend = async () => {
    if (contacts.length === 0) {
      addToast('No recipients loaded. Upload a CSV first.', 'error');
      return;
    }
    if (!subject.trim()) {
      addToast('Subject line is required.', 'error');
      return;
    }
    
    abortControllerRef.current = new AbortController();
    
    setStatus('sending');
    setProgress({ current: 0, total: contacts.length });
    setActiveTab('campaigns');
    
    try {
      const res = await fetch('/api/send-bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacts, subject, template, campaignName }),
        signal: abortControllerRef.current.signal
      });
      
      if (!res.ok) { 
        addLog(`Server error: ${res.status}`, 'error'); 
        addToast(`Server error: ${res.status}`, 'error');
        setStatus('idle'); 
        return; 
      }
      
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split('\n').filter(Boolean);
        for (const line of lines) {
          if (!line.trim().startsWith('{')) continue;
          try {
            const data = JSON.parse(line);
            if (data.type === 'log') addLog(data.message, data.level?.toLowerCase() || 'info');
            if (data.type === 'progress') setProgress({ current: data.current, total: data.total });
            if (data.type === 'done') {
                setStatus('completed');
                addToast('Campaign completed successfully.', 'success');
                fetchStats();
            }
          } catch {}
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        addLog('Campaign aborted by user.', 'warning');
        addToast('Campaign aborted.', 'info');
      } else {
        addLog(`Critical error: ${err.message}`, 'error');
        addToast(`Critical error: ${err.message}`, 'error');
      }
      setStatus('idle');
    } finally {
        abortControllerRef.current = null;
    }
  };

  const handleAbort = () => {
      if (abortControllerRef.current) {
          abortControllerRef.current.abort();
      }
  };

  const addLog = (message, level = 'info') => {
    setLogs(prev => [...prev, { message, level, time: new Date().toLocaleTimeString('en-US', { hour12: false }) }]);
  };

  // Aggregate metrics
  const totalSent   = stats.reduce((a, c) => a + c.sent, 0);
  const totalOpens  = stats.reduce((a, c) => a + c.opened, 0);
  const totalClicks = stats.reduce((a, c) => a + c.clicked, 0);
  const openRate    = totalSent > 0 ? (totalOpens / totalSent * 100).toFixed(1) : '—';
  const pct = progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;

  const getRelativeTime = (timestamp) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 5) return 'just now';
    if (seconds < 60) return `${seconds}s ago`;
    return `${Math.floor(seconds / 60)}m ago`;
  };

  const navItems = [
    { id: 'overview',   label: 'Overview',   icon: <IconGrid /> },
    { id: 'campaigns',  label: 'Campaigns',  icon: <IconSend /> },
    { id: 'analytics',  label: 'Analytics',  icon: <IconChart /> },
  ];

  return (
    <div className="dashboard-layout">
      {/* ── Toasts ── */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type}`} style={{ '--duration': `${toast.duration}ms` }}>
            {toast.type === 'success' && <IconCheck />}
            {toast.type === 'error' && <IconAlert />}
            {toast.type === 'info' && <IconAlert />}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* ── Modals ── */}
      {isTestModalOpen && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setIsTestModalOpen(false) }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Send Test Email</h2>
              <button className="modal-close" onClick={() => setIsTestModalOpen(false)}>
                <IconX />
              </button>
            </div>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>Recipient Email Address</label>
              <input
                type="email"
                value={testEmail}
                onChange={e => setTestEmail(e.target.value)}
                className="input-field"
                placeholder="you@example.com"
                autoFocus
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setIsTestModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSendTest} disabled={isTesting}>
                {isTesting ? 'Sending...' : 'Send Test'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span>Sendr</span>
          <sub>Communications Platform</sub>
        </div>

        <div>
          <div className="nav-section-label">Navigation</div>
          {navItems.map(item => (
            <div
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              {item.label}
            </div>
          ))}
          <div className="nav-item" style={{ marginTop: '0.25rem', opacity: 0.5, cursor: 'default' }}>
            <IconSettings />
            Settings
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-status">
            <div className="status-dot" />
            System operational
          </div>
          <Link href="/" className="nav-item btn-ghost">
            <IconArrow />
            Back to Home
          </Link>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="main-content">

        {/* ── Overview ── */}
        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="page-header">
              <div>
                <h1 className="page-title">Overview</h1>
                <p className="page-subtitle">Your communication system at a glance.</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Updated {getRelativeTime(lastUpdated)}</span>
                <button className="btn btn-primary" onClick={() => setActiveTab('campaigns')}>
                    <IconSend /> New Campaign
                </button>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-card-icon" style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent)' }}>
                  <IconMail />
                </div>
                <div className="label">Total Sent</div>
                <div className="value">{totalSent.toLocaleString()}</div>
                <div className="trend">{stats.length} campaign{stats.length !== 1 ? 's' : ''} total</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-icon" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)' }}>
                  <IconEye />
                </div>
                <div className="label">Open Rate</div>
                <div className="value">{openRate}{openRate !== '—' ? '%' : ''}</div>
                <div className="trend">{totalOpens.toLocaleString()} unique opens</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-icon" style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--warning)' }}>
                  <IconClick />
                </div>
                <div className="label">Link Clicks</div>
                <div className="value">{totalClicks.toLocaleString()}</div>
                <div className="trend">Across all campaigns</div>
              </div>
            </div>

            <div className="content-grid">
              {/* Recent Campaigns */}
              <div className="glass-card">
                <div className="card-header">
                  <span className="card-title">Recent Campaigns</span>
                  <span className="card-action" onClick={() => setActiveTab('analytics')}>View all</span>
                </div>
                {stats.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon"><IconSend /></div>
                    <p>No campaigns yet. Launch your first one.</p>
                    <button className="btn btn-primary" onClick={() => setActiveTab('campaigns')}>
                      Get Started
                    </button>
                  </div>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Campaign</th>
                        <th>Sent</th>
                        <th>Opens</th>
                        <th>Clicks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.slice(0, 6).map((s, i) => (
                        <tr key={i} style={{ cursor: 'pointer' }} onClick={() => window.location.href = `/dashboard/campaign/${s.id}`}>
                          <td>
                            <div style={{ fontWeight: 500, color: 'var(--foreground)' }}>{s.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                              {new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                          </td>
                          <td>
                            <span className="badge badge-muted">{s.sent}</span>
                          </td>
                          <td>
                            <span className="badge badge-success">{s.opened}</span>
                          </td>
                          <td>
                            <span className="badge badge-accent">{s.clicked}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Status Panel */}
              <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="card-header">
                  <span className="card-title">Queue Status</span>
                  {status === 'sending' && <span className="badge badge-accent">Live</span>}
                  {status === 'completed' && <span className="badge badge-success">Done</span>}
                  {status === 'idle' && <span className="badge badge-muted">Idle</span>}
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.25rem' }}>
                  {status === 'sending' ? (
                    <>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                          <span>Processing...</span>
                          <span style={{ fontVariantNumeric: 'tabular-nums' }}>{pct}%</span>
                        </div>
                        <div className="progress-bar-track">
                          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                        {progress.current} of {progress.total} emails dispatched
                      </div>
                      <button className="btn btn-danger" style={{ alignSelf: 'center', marginTop: '1rem' }} onClick={handleAbort}>
                         <IconStop /> Abort Campaign
                      </button>
                    </>
                  ) : status === 'completed' ? (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✓</div>
                      <p style={{ color: 'var(--success)', fontWeight: 600 }}>Campaign Complete</p>
                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        {progress.total} emails sent successfully
                      </p>
                      <button className="btn btn-primary" style={{ marginTop: '1.25rem', width: '100%' }} onClick={() => { setStatus('idle'); setContacts([]); setLogs([]); setCampaignName(''); setSubject(''); setActiveTab('campaigns'); }}>
                        Start New Campaign
                      </button>
                    </div>
                  ) : (
                    <div className="empty-state" style={{ padding: '1rem' }}>
                      <div className="empty-icon"><IconMail /></div>
                      <p>No active dispatch in progress.</p>
                      <button className="btn btn-primary" style={{ marginTop: '0.5rem' }} onClick={() => setActiveTab('campaigns')}>
                        Initialize Campaign
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Campaigns ── */}
        {activeTab === 'campaigns' && (
          <div className="tab-content">
            <div className="page-header">
              <div>
                <h1 className="page-title">New Campaign</h1>
                <p className="page-subtitle">Configure and launch your next email distribution.</p>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-secondary" onClick={() => setIsTestModalOpen(true)} disabled={status === 'sending'}>
                   <IconMail /> Test Email
                </button>
                {contacts.length > 0 && (
                    <span className="badge badge-success" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
                    {contacts.length} recipients loaded
                    </span>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.25rem' }}>
              {/* Config Panel */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="glass-card">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <span className="card-title">Campaign Details</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div className="form-group">
                            <label>Campaign Name (Internal)</label>
                            <input
                                type="text"
                                value={campaignName}
                                onChange={e => setCampaignName(e.target.value)}
                                className="input-field"
                                placeholder="e.g. Q4 Newsletter"
                                disabled={status === 'sending'}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <label>Subject Line</label>
                                    <span style={{ fontSize: '0.7rem', color: subject.length > 50 ? 'var(--warning)' : 'var(--text-muted)' }}>{subject.length}/50</span>
                                </div>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={e => setSubject(e.target.value)}
                                    className="input-field"
                                    placeholder="Your compelling subject..."
                                    disabled={status === 'sending'}
                                />
                            </div>
                            <div className="form-group">
                                <label>Recipient List (CSV)</label>
                                <input
                                    type="file"
                                    accept=".csv"
                                    onChange={handleFileUpload}
                                    className="input-field"
                                    disabled={status === 'sending'}
                                    style={{ paddingTop: '0.5rem' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <span className="card-title">Email Template</span>
                    </div>
                    <div className="form-group">
                        <label>HTML Content · Use {'{{name}}'} for personalization</label>
                        <textarea
                            value={template}
                            onChange={e => setTemplate(e.target.value)}
                            className="input-field"
                            style={{ minHeight: '280px', fontFamily: "'SF Mono', 'Fira Code', monospace", fontSize: '0.8125rem', lineHeight: '1.6' }}
                            placeholder="<p>Hi {{name}},</p>"
                            disabled={status === 'sending'}
                        />
                    </div>
                </div>
                
                <button
                    onClick={handleSend}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
                    disabled={status === 'sending' || contacts.length === 0}
                >
                    <IconSend />
                    {status === 'sending' ? `Sending ${progress.current} / ${progress.total}...` : 'Execute Campaign'}
                </button>
              </div>

              {/* Live Preview and Log Panel */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                 <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '350px' }}>
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <span className="card-title">Live Preview</span>
                    </div>
                    <div className="preview-pane">
                        <iframe ref={iframeRef} className="preview-iframe" title="Email Preview" />
                    </div>
                 </div>

                 <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '300px' }}>
                    <div className="card-header">
                        <span className="card-title">Execution Log</span>
                        {logs.length > 0 && (
                            <span className="card-action" onClick={() => setLogs([])}>Clear</span>
                        )}
                    </div>

                    {status === 'sending' && (
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
                        <span>Dispatch Progress</span>
                        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{pct}%</span>
                        </div>
                        <div className="progress-bar-track">
                        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                    </div>
                    )}

                    <div style={{ flex: 1, overflowY: 'auto' }}>
                    {logs.length === 0 ? (
                        <div className="empty-state" style={{ padding: '2rem' }}>
                        <p>System idle. Awaiting command.</p>
                        </div>
                    ) : (
                        logs.map((log, i) => (
                        <div key={i} className={`log-entry log-${log.level}`}>
                            <span className="log-time">{log.time}</span>
                            <span>{log.message}</span>
                        </div>
                        ))
                    )}
                    <div ref={logEndRef} />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Analytics ── */}
        {activeTab === 'analytics' && (
          <div className="tab-content">
            <div className="page-header">
              <div>
                <h1 className="page-title">Analytics</h1>
                <p className="page-subtitle">Detailed breakdown of all past campaigns.</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Updated {getRelativeTime(lastUpdated)}</span>
                 <button className="btn btn-ghost" onClick={fetchStats}>
                   Refresh
                 </button>
              </div>
            </div>

            {stats.length === 0 ? (
              <div className="glass-card">
                <div className="empty-state" style={{ padding: '4rem' }}>
                  <div className="empty-icon"><IconChart /></div>
                  <p>No campaign data found. Launch a campaign to see results here.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
                  <div className="stat-card">
                    <div className="label">Total Campaigns</div>
                    <div className="value">{stats.length}</div>
                  </div>
                  <div className="stat-card">
                    <div className="label">Avg. Open Rate</div>
                    <div className="value" style={{ color: 'var(--success)' }}>{openRate}{openRate !== '—' ? '%' : ''}</div>
                  </div>
                  <div className="stat-card">
                    <div className="label">Total Interactions</div>
                    <div className="value" style={{ color: 'var(--warning)' }}>{(totalOpens + totalClicks).toLocaleString()}</div>
                  </div>
                </div>

                <div className="glass-card">
                  <div className="card-header">
                    <span className="card-title">Campaign Performance</span>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Campaign</th>
                          <th>Date</th>
                          <th>Sent</th>
                          <th>Opens</th>
                          <th>Open Rate</th>
                          <th>Clicks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.map((s, i) => {
                          const rate = s.sent > 0 ? (s.opened / s.sent * 100).toFixed(1) : '0.0';
                          return (
                            <tr key={i} style={{ cursor: 'pointer' }} onClick={() => window.location.href = `/dashboard/campaign/${s.id}`}>
                              <td style={{ fontWeight: 500, color: 'var(--foreground)' }}>{s.name}</td>
                              <td style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                                {new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                              </td>
                              <td><span className="badge badge-muted">{s.sent}</span></td>
                              <td><span className="badge badge-success">{s.opened}</span></td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                  <div className="progress-bar-track" style={{ width: '60px' }}>
                                    <div className="progress-bar-fill" style={{ width: `${Math.min(parseFloat(rate), 100)}%` }} />
                                  </div>
                                  <span style={{ fontSize: '0.8125rem', color: 'var(--success)', fontVariantNumeric: 'tabular-nums' }}>{rate}%</span>
                                </div>
                              </td>
                              <td><span className="badge badge-accent">{s.clicked}</span></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
