'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [contacts, setContacts] = useState([]);
  const [subject, setSubject] = useState('Important Update from Sendr');
  const [template, setTemplate] = useState('Hi {{name}},\n\nWe wanted to share some exciting news with you!');
  const [status, setStatus] = useState('idle'); // idle, parsing, sending, completed
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setStatus('parsing');
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/parse-csv', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setContacts(data.contacts);
        setStatus('idle');
        addLog(`Parsed ${data.contacts.length} valid contacts from CSV`, 'SUCCESS');
      } else {
        addLog(`CSV Parsing failed: ${data.error}`, 'ERROR');
        setStatus('idle');
      }
    } catch (err) {
      addLog(`Upload error: ${err.message}`, 'ERROR');
      setStatus('idle');
    }
  };

  const handleSend = async () => {
    if (contacts.length === 0) return alert('Please upload a CSV first.');
    if (!subject) return alert('Subject is required.');

    setStatus('sending');
    setProgress({ current: 0, total: contacts.length });
    
    try {
      const res = await fetch('/api/send-bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacts, subject, template }),
      });
      
      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(Boolean);
        
        for (const line of lines) {
          try {
            const data = JSON.parse(line);
            if (data.type === 'log') addLog(data.message, data.level);
            if (data.type === 'progress') setProgress({ current: data.current, total: data.total });
          } catch (e) {
            console.error('Error parsing stream chunk:', e);
          }
        }
      }
      
      setStatus('completed');
      addLog('Bulk sending session completed.', 'INFO');
    } catch (err) {
      addLog(`Sending error: ${err.message}`, 'ERROR');
      setStatus('idle');
    }
  };

  const addLog = (message, level = 'INFO') => {
    setLogs(prev => [{ message, level, time: new Date().toLocaleTimeString() }, ...prev]);
  };

  return (
    <main className="container">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '0.5rem', background: 'linear-gradient(135deg, #fff 0%, #6366f1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Sendr
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Personalized Bulk Emailing, Refined.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Left Column: Configuration */}
        <section className="glass-card">
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>✉️</span> Configuration
          </h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Upload Contacts (CSV)</label>
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleFileUpload} 
              className="input-field" 
              disabled={status === 'sending'}
            />
            {contacts.length > 0 && (
              <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--success)' }}>
                ✓ {contacts.length} recipients loaded
              </p>
            )}
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label>Email Subject</label>
            <input 
              type="text" 
              value={subject} 
              onChange={(e) => setSubject(e.target.value)} 
              className="input-field"
              placeholder="Enter subject line..."
              disabled={status === 'sending'}
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label>Email Template (HTML Supported)</label>
            <textarea 
              value={template} 
              onChange={(e) => setTemplate(e.target.value)} 
              className="input-field"
              style={{ minHeight: '200px', fontFamily: 'monospace' }}
              placeholder="Hello {{name}}, ..."
              disabled={status === 'sending'}
            ></textarea>
            <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Use <code>{"{{name}}"}</code> to inject names from CSV.
            </p>
          </div>

          <button 
            onClick={handleSend} 
            className="btn-primary" 
            style={{ width: '100%' }}
            disabled={status === 'sending' || contacts.length === 0}
          >
            {status === 'sending' ? `Sending (${progress.current}/${progress.total})...` : '🚀 Blast Off'}
          </button>
        </section>

        {/* Right Column: Monitor */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ flex: 1 }}>
            <h2 style={{ marginBottom: '1.5rem' }}>📡 Real-time Monitor</h2>
            <div style={{ height: '400px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '1rem' }}>
              {logs.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>No activity yet.</p>
              ) : (
                logs.map((log, i) => (
                  <div key={i} style={{ padding: '0.75rem', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', borderLeft: `4px solid ${log.level === 'SUCCESS' ? 'var(--success)' : log.level === 'ERROR' ? 'var(--error)' : 'var(--accent)'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span className={`status-badge status-${log.level.toLowerCase()}`}>{log.level}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.time}</span>
                    </div>
                    <p style={{ fontSize: '0.9rem' }}>{log.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Campaign Progress</h3>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ 
                width: `${(progress.current / (progress.total || 1)) * 100}%`, 
                height: '100%', 
                background: 'var(--accent)', 
                transition: 'width 0.3s ease' 
              }}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.875rem' }}>
              <span>{progress.current} sent</span>
              <span>{progress.total} total</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
