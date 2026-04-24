import Link from 'next/link';
import './landing.css';

export default function LandingPage() {
  return (
    <div className="landing-wrapper">
      {/* Navigation */}
      <nav className="nav-container">
        <div className="logo">Sendr</div>
        <div className="nav-links">
          <Link href="#features">Features</Link>
          <Link href="#how-it-works">How it Works</Link>
          <Link href="/dashboard" className="btn-primary">Access Platform</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <span className="badge">Platform Update: Enterprise Features v3.0</span>
          <h1>Communication Systems <br /><span>Optimized.</span></h1>
          <p>
            Deploy professional, high-performance communication campaigns via secure SMTP infrastructure. 
            Full control. Zero latency. Professional results.
          </p>
          <div className="hero-actions">
            <Link href="/dashboard" className="btn-primary btn-large">Launch Dashboard</Link>
            <Link href="#features" className="btn-secondary">Technical Overview</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="glass-card mockup">
            <div className="mockup-header">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
            <div className="mockup-body">
              <div className="line"></div>
              <div className="line short"></div>
              <div className="line"></div>
              <div className="line medium"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2>Enterprise-Grade Capabilities</h2>
          <p>Built for reliability and precision in communication.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <span className="status-badge status-info" style={{ marginBottom: '1rem', display: 'inline-block' }}>New</span>
            <h3>Live HTML Preview</h3>
            <p>Render and inspect your email templates in real-time before dispatching the campaign.</p>
          </div>
          <div className="feature-card">
            <span className="status-badge status-info" style={{ marginBottom: '1rem', display: 'inline-block' }}>New</span>
            <h3>Test Dispatch</h3>
            <p>Send isolated test emails to verify formatting and deliverability before bulk execution.</p>
          </div>
          <div className="feature-card">
            <span className="status-badge status-success" style={{ marginBottom: '1rem', display: 'inline-block' }}>Enhanced</span>
            <h3>Granular Analytics</h3>
            <p>Monitor engagement with precision tracking for open rates and interaction metrics.</p>
          </div>
          <div className="feature-card">
            <span className="status-badge status-success" style={{ marginBottom: '1rem', display: 'inline-block' }}>Enhanced</span>
            <h3>Dynamic Personalization</h3>
            <p>Utilize sophisticated templating to ensure every communication is contextually relevant.</p>
          </div>
          <div className="feature-card">
            <h3>High-Volume Delivery</h3>
            <p>Efficiently process and dispatch large-scale email distributions with controlled throughput.</p>
          </div>
          <div className="feature-card">
            <h3>Secure Infrastructure</h3>
            <p>Utilize authenticated SQLite adapters and SMTP protocols to maintain data integrity.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-logo">Sendr</div>
          <p>&copy; 2026 Atfro Solutions. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
