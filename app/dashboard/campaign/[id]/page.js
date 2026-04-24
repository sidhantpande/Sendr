'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Icons
const IconArrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>;
const IconDownload = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;

export default function CampaignDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/campaigns/${id}`);
        const json = await res.json();
        if (json.success) {
          setData(json.campaign);
        } else {
          setError(json.error);
        }
      } catch (err) {
        setError('Failed to fetch campaign data');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const handleExportCSV = () => {
    if (!data) return;
    const headers = ['Email', 'Name', 'Status', 'Opened', 'Clicked', 'Unsubscribed'];
    const rows = data.recipients.map(r => [
      r.email,
      r.name || '',
      r.status,
      r.opened ? 'Yes' : 'No',
      r.clicked ? 'Yes' : 'No',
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

  const sentCount = data.recipients.filter(r => r.status === 'SENT').length;
  const openedCount = data.recipients.filter(r => r.opened).length;
  const clickedCount = data.recipients.filter(r => r.clicked).length;
  const unsubCount = data.recipients.filter(r => r.unsubscribed).length;
  const openRate = sentCount > 0 ? ((openedCount / sentCount) * 100).toFixed(1) : '0.0';

  return (
    <div className="dashboard-layout">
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
          <button className="btn btn-secondary" onClick={handleExportCSV}>
            <IconDownload /> Export CSV
          </button>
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
            <div className="label">Clicks & Unsubscribes</div>
            <div className="value" style={{ color: 'var(--warning)' }}>{clickedCount} / {unsubCount}</div>
            <div className="trend">total interactions</div>
          </div>
        </div>

        <div className="glass-card">
          <div className="card-header">
            <span className="card-title">Recipient Details</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Opened</th>
                  <th>Clicked</th>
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
                    <td>{r.opened ? <span style={{ color: 'var(--success)' }}>✓</span> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                    <td>{r.clicked ? <span style={{ color: 'var(--accent)' }}>✓</span> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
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
