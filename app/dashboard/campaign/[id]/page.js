'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { PigeonLogo } from '@/components/Logo';

// Icons
const IconArrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>;
const IconDownload = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconPlay = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>;
const IconStop = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>;
const IconTrash = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>;

import { Suspense } from 'react';

export default function CampaignDetail() {
  return (
    <Suspense fallback={<div className="dashboard-layout"><main className="main-content">Loading...</main></div>}>
      <CampaignDetailContent />
    </Suspense>
  );
}

function CampaignDetailContent() {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const shouldExecute = searchParams.get('execute') === 'true';

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Execution State
  const [isExecuting, setIsExecuting] = useState(false);
  const [isAborted, setIsAborted] = useState(false);
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [liveStats, setLiveStats] = useState({ sent: 0, failed: 0, opened: 0, remaining: 0 });
  const abortControllerRef = useRef(null);
  const logEndRef = useRef(null);

  const fetchData = async () => {
    try {
      const res = await fetch(`/api/campaigns/${id}`);
      const json = await res.json();
      if (json.success) {
        setData(json.campaign);
        if (json.campaign.status === 'SENDING' || json.campaign.status === 'DRAFT') {
           // Set initial stats based on DB
           const s = json.campaign.recipients.filter(r => r.status === 'SENT').length;
           const f = json.campaign.recipients.filter(r => r.status === 'FAILED').length;
           const p = json.campaign.recipients.filter(r => r.status === 'PENDING').length;
           setLiveStats({ sent: s, failed: f, opened: 0, remaining: p });
           setProgress({ current: s + f, total: json.campaign.recipients.length });
           setIsExecuting(true); // Put in execution mode
        }
      } else {
        setError(json.error);
      }
    } catch (err) {
      setError('Failed to fetch campaign data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (message, level = 'info') => {
    setLogs(prev => [...prev, { message, level, time: new Date().toLocaleTimeString('en-US', { hour12: false }) }]);
  };

  const startStream = async () => {
    setIsAborted(false);
    abortControllerRef.current = new AbortController();
    
    try {
      const res = await fetch(`/api/campaigns/${id}/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
        signal: abortControllerRef.current.signal
      });
      
      if (!res.ok) { 
        addLog(`Server error: ${res.status}`, 'error'); 
        setIsAborted(true);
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
            const parsed = JSON.parse(line);
            if (parsed.type === 'log') addLog(parsed.message, parsed.level?.toLowerCase() || 'info');
            if (parsed.type === 'progress') setProgress(prev => ({ ...prev, current: prev.current + 1 })); // Increment
            if (parsed.type === 'stats') setLiveStats(parsed.stats);
            if (parsed.type === 'done') {
                setIsExecuting(false);
                fetchData(); // Refresh static data
            }
          } catch {}
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        addLog('Campaign paused by user. Click Resume to continue.', 'warning');
      } else {
        addLog(`Critical stream error: ${err.message}`, 'error');
      }
      setIsAborted(true);
    } finally {
      abortControllerRef.current = null;
    }
  };

  // Auto-start if shouldExecute is true and we haven't aborted
  useEffect(() => {
    if (shouldExecute && data && (data.status === 'DRAFT' || data.status === 'SENDING') && !abortControllerRef.current && !isAborted) {
      startStream();
    }
  }, [shouldExecute, data, isAborted]);

  const handlePause = () => {
      if (abortControllerRef.current) {
          abortControllerRef.current.abort();
      }
  };

  const handleExportCSV = () => {
    if (!data) return;
    const headers = ['Email', 'Name', 'Status', 'Opened', 'Unsubscribed'];
    const rows = data.recipients.map(r => [
      r.email,
      r.name || '',
      r.status,
      r.openedAt ? 'Yes' : 'No',
      r.unsubscribed ? 'Yes' : 'No'
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `campaign_${id}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to permanently delete this campaign? All analytics will be lost.')) return;
    try {
      const res = await fetch(`/api/campaigns/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        window.location.href = '/dashboard';
      } else {
        alert('Failed to delete campaign: ' + json.error);
      }
    } catch (err) {
      alert('Failed to delete campaign.');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <main className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>Loading campaign data...</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-layout">
        <main className="main-content">
          <div className="empty-state">
            <p style={{ color: 'var(--error)' }}>{error}</p>
            <Link href="/dashboard" className="btn btn-ghost" style={{ marginTop: '1rem' }}>
              <IconArrow /> Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  // --- Execution Mode UI ---
  if (isExecuting) {
    const pct = progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;
    
    return (
      <div className="dashboard-layout" style={{ backgroundColor: '#0a0a0a' }}>
        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-top" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: '800' }}>
              <PigeonLogo size={24} />
              AtfroPigeon
            </div>
            <sub style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginLeft: '2rem', display: 'block', marginTop: '0.2rem' }}>by Atfro</sub>
          </div>
          <div>
            <div className="nav-section-label">Navigation</div>
            <Link href="/dashboard" className="nav-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
              Overview
            </Link>
            <Link href="/dashboard?tab=campaigns" className="nav-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
              Campaigns
            </Link>
            <Link href="/dashboard?tab=analytics" className="nav-item active">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
              Analytics
            </Link>
          </div>
          <div className="sidebar-footer">
            <Link href="/" className="nav-item btn-ghost">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
              Back to Home
            </Link>
          </div>
        </aside>

        <main className="main-content" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="badge badge-accent" style={{ marginBottom: '1rem', display: 'inline-block' }}>Command Center</div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 600, letterSpacing: '-0.03em', margin: '0 0 0.5rem 0', color: '#fff' }}>Executing Campaign</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{data.name} — Dispatching to {progress.total} recipients</p>
            </div>
            {isAborted ? (
              <button className="btn btn-primary" onClick={startStream} style={{ fontSize: '1.1rem', padding: '0.75rem 1.5rem' }}>
                <IconPlay /> Resume Campaign
              </button>
            ) : (
              <button className="btn btn-danger" onClick={handlePause} style={{ fontSize: '1.1rem', padding: '0.75rem 1.5rem' }}>
                <IconStop /> Pause Dispatch
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
             <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '1.5rem', borderRadius: '12px' }}>
                <div style={{ color: 'var(--success)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '0.5rem' }}>Total Sent</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--success)', lineHeight: 1 }}>{liveStats.sent}</div>
             </div>
             <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', padding: '1.5rem', borderRadius: '12px' }}>
                <div style={{ color: 'var(--accent)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '0.5rem' }}>Remaining</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1 }}>{liveStats.remaining}</div>
             </div>
             <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1.5rem', borderRadius: '12px' }}>
                <div style={{ color: 'var(--danger)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '0.5rem' }}>Failed</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--danger)', lineHeight: 1 }}>{liveStats.failed}</div>
             </div>
             <div style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '1.5rem', borderRadius: '12px' }}>
                <div style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '0.5rem' }}>Overall Progress</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', lineHeight: 1 }}>{pct}%</div>
             </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div className="progress-bar-track" style={{ height: '8px', background: 'rgba(255,255,255,0.1)' }}>
              <div className="progress-bar-fill" style={{ width: `${pct}%`, background: 'var(--accent)', transition: 'width 0.5s ease' }} />
            </div>
          </div>

          <div style={{ background: '#000', border: '1px solid #333', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '400px' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.85rem', color: '#888', fontFamily: 'monospace' }}>Terminal Output</span>
               {isAborted && <span style={{ fontSize: '0.85rem', color: 'var(--warning)', fontFamily: 'monospace' }}>● DISCONNECTED</span>}
               {!isAborted && <span style={{ fontSize: '0.85rem', color: 'var(--success)', fontFamily: 'monospace' }}>● LIVE STREAM</span>}
            </div>
            <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1, fontFamily: "'SF Mono', 'Fira Code', monospace", fontSize: '0.85rem', lineHeight: '1.8' }}>
              {logs.length === 0 && <span style={{ color: '#666' }}>Waiting for connection...</span>}
              {logs.map((log, i) => (
                <div key={i} style={{ 
                  color: log.level === 'error' ? '#ef4444' : log.level === 'success' ? '#10b981' : log.level === 'warning' ? '#f59e0b' : '#a3a3a3',
                  marginBottom: '0.25rem'
                }}>
                  <span style={{ color: '#555', marginRight: '1rem' }}>[{log.time}]</span>
                  {log.message}
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- Analytics Mode UI ---
  const sentCount = data.recipients.filter(r => r.status === 'SENT').length;
  const openedCount = data.recipients.filter(r => r.openedAt).length;
  const unsubCount = data.recipients.filter(r => r.unsubscribed).length;
  const openRate = sentCount > 0 ? ((openedCount / sentCount) * 100).toFixed(1) : '0.0';

  return (
    <div className="dashboard-layout">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-top" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: '800' }}>
            <PigeonLogo size={24} />
            AtfroPigeon
          </div>
          <sub style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginLeft: '2rem', display: 'block', marginTop: '0.2rem' }}>by Atfro</sub>
        </div>
        <div>
          <div className="nav-section-label">Navigation</div>
          <Link href="/dashboard" className="nav-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
            Overview
          </Link>
          <Link href="/dashboard?tab=campaigns" className="nav-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
            Campaigns
          </Link>
          <Link href="/dashboard?tab=analytics" className="nav-item active">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
            Analytics
          </Link>
        </div>
        <div className="sidebar-footer">
          <Link href="/" className="nav-item btn-ghost">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
            Back to Home
          </Link>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="main-content">
        <div className="page-header" style={{ marginBottom: '1.5rem' }}>
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <Link href="/dashboard" className="btn btn-ghost" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>
                <IconArrow /> Back to Dashboard
              </Link>
            </div>
            <h1 className="page-title">{data.name}</h1>
            <p className="page-subtitle">
              Sent on {new Date(data.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>•</span>
              Subject: <span style={{ color: 'var(--foreground)' }}>{data.subject}</span>
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-secondary" onClick={handleExportCSV}>
              <IconDownload /> Export CSV
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              <IconTrash /> Delete Campaign
            </button>
          </div>
        </div>

        <div className="stats-grid" style={{ marginBottom: '2rem' }}>
          <div className="stat-card">
            <div className="label">Total Sent</div>
            <div className="value">{sentCount}</div>
            <div className="trend">out of {data.recipients.length} recipients</div>
          </div>
          <div className="stat-card">
            <div className="label">Open Rate</div>
            <div className="value" style={{ color: 'var(--success)' }}>{openRate}%</div>
            <div className="trend">{openedCount} unique opens</div>
          </div>
          <div className="stat-card">
            <div className="label">Unsubscribes</div>
            <div className="value" style={{ color: 'var(--warning)' }}>{unsubCount}</div>
            <div className="trend">total opt-outs</div>
          </div>
        </div>

        <div className="glass-card">
          <div className="card-header">
            <span className="card-title">Recipient Details</span>
            {data.status === 'COMPLETED' && <span className="badge badge-success">Completed</span>}
            {data.status === 'FAILED' && <span className="badge badge-danger">Failed</span>}
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Opened</th>
                  <th>Unsubscribed</th>
                </tr>
              </thead>
              <tbody>
                {data.recipients.map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500, color: 'var(--foreground)' }}>{r.email}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{r.name}</td>
                    <td>
                      {r.status === 'SENT' ? (
                        <span className="badge badge-success">Sent</span>
                      ) : r.status === 'FAILED' ? (
                        <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--error)' }}>Failed</span>
                      ) : (
                        <span className="badge badge-muted">{r.status}</span>
                      )}
                    </td>
                    <td>{r.openedAt ? <span style={{ color: 'var(--success)' }}>✓</span> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                    <td>{r.unsubscribed ? <span style={{ color: 'var(--error)' }}>✓</span> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
