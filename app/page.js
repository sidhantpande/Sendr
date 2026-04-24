import Link from 'next/link';
import './landing.css';
import { IconMail, IconChartBar, IconCode, IconDatabase, IconRocket, IconShieldCheck, IconUsers, IconBolt, IconListCheck, IconLock, IconChartLine, IconUserCircle, IconBrandWhatsapp, IconSettings } from '@tabler/icons-react';
import { PigeonLogo } from '@/components/Logo';

export default function LandingPage() {
  return (
    <div className="landing-wrapper">
      {/* Navigation */}
      <nav className="nav-container animate-fade-in">
        <div className="logo">
          <div className="logo-top">
            <PigeonLogo size={28} />
            AtfroPigeon
          </div>
          <div className="logo-byline">by Atfro</div>
        </div>
        <div className="nav-links">
          <Link href="#features">Features</Link>
          <Link href="#channels">Channels</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#docs">Documentation</Link>
          <Link href="/dashboard" className="btn-god-primary">Go to Console</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-god">
        <div className="hero-content">
          <h1>Communication Automation.<br />Perfected.</h1>
          <p>
            Deploy high-performance communication workflows across Email, WhatsApp, and Social platforms. Real-time analytics, zero latency, and uncompromising deliverability.
          </p>
          <div className="hero-actions-god">
            <Link href="/dashboard" className="btn-god-primary btn-large">Start Automating</Link>
            <Link href="#features" className="btn-god-secondary">Explore Features</Link>
          </div>
        </div>

        {/* Hyper-Realistic 3D Isometric Coded Mockup */}
        <div className="hero-visual-container" style={{ zIndex: 10 }}>
          <div className="float-element">
            <div className="hero-dashboard-mockup">
            {/* Mock Sidebar */}
            <div style={{ width: '80px', borderRight: '1px solid rgba(255,255,255,0.08)', padding: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', background: 'rgba(255,255,255,0.01)' }}>
              <div style={{ marginBottom: '2rem' }}>
                <PigeonLogo size={36} />
              </div>
              <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconChartBar size={18} color="#a1a1aa" /></div>
              <div style={{ width: '32px', height: '32px', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.4)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(139,92,246,0.2)' }}><IconMail size={18} color="#a855f7" /></div>
              <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconBrandWhatsapp size={18} color="#a1a1aa" /></div>
              <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconUsers size={18} color="#a1a1aa" /></div>
              <div style={{ flex: 1 }}></div>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', border: '2px solid rgba(255,255,255,0.1)' }}></div>
            </div>
            
            {/* Mock Main Content */}
            <div style={{ flex: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', background: 'radial-gradient(ellipse at top right, rgba(139, 92, 246, 0.08), transparent)' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '0.25rem' }}>Campaign Insights</div>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Real-time Distribution</div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ padding: '0.4rem 1rem', background: 'linear-gradient(90deg, #8b5cf6, #0ea5e9)', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 600, boxShadow: '0 4px 14px rgba(139, 92, 246, 0.3)' }}>Create New</div>
                </div>
              </div>
              
              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '1rem', position: 'relative' }}>
                   <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>TOTAL SENT</div>
                   <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--success)' }}>142.8K</div>
                   <div style={{ fontSize: '0.6rem', color: 'var(--success)', marginTop: '0.25rem' }}>+12.4% vs last week</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '1rem', position: 'relative' }}>
                   <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>OPEN RATE</div>
                   <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>68.4%</div>
                   <div style={{ fontSize: '0.6rem', color: 'var(--accent)', marginTop: '0.25rem' }}>High Engagement</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '1rem', position: 'relative' }}>
                   <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>DELIVERY</div>
                   <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>99.9%</div>
                   <div style={{ fontSize: '0.6rem', color: 'var(--accent-secondary)', marginTop: '0.25rem' }}>Zero Latency</div>
                </div>
              </div>
              
              {/* Detailed Data Table Mock */}
              <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', overflow: 'hidden' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem', marginBottom: '0.25rem' }}>
                   <div style={{ width: '40%', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>CAMPAIGN NAME</div>
                   <div style={{ width: '30%', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>STATUS</div>
                   <div style={{ width: '30%', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>TIMESTAMP</div>
                </div>
                {[
                  { name: 'Product Launch v2', status: 'Delivered', time: '2m ago', color: 'var(--success)' },
                  { name: 'Newsletter Weekly', status: 'Sending...', time: 'Live', color: 'var(--accent)' },
                  { name: 'Onboarding Flow', status: 'Scheduled', time: 'Tomorrow', color: 'var(--warning)' }
                ].map((row, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '0.4rem 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                    <div style={{ width: '40%', fontSize: '0.75rem', color: '#fff', fontWeight: 500 }}>{row.name}</div>
                    <div style={{ width: '30%' }}>
                      <span style={{ fontSize: '0.6rem', padding: '0.15rem 0.5rem', borderRadius: '4px', background: row.color + '22', color: row.color, border: '1px solid ' + row.color + '44' }}>{row.status}</span>
                    </div>
                    <div style={{ width: '30%', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{row.time}</div>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>
        </div>
      </header>

      {/* Bento Grid Features */}
      <section id="features" className="bento-section">
        <div className="section-header-god">
          <h2>Enterprise-Grade Capabilities</h2>
          <p>Built for reliability and precision in omnichannel mass communication.</p>
        </div>
        
        <div className="bento-grid">
          {/* Card 1: Large (2x2) */}
          <div className="bento-card bento-large">
            <div className="bento-visual" style={{ top: 'auto', bottom: '-2rem', right: '-2rem', width: '85%', height: '75%', background: 'rgba(255,255,255,0.02)', borderTopLeftRadius: '32px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '-10px -10px 40px rgba(0,0,0,0.6)', overflow: 'hidden' }}>
               <div style={{ padding: '1.5rem', fontFamily: 'monospace', fontSize: '0.7rem', color: '#a1a1aa' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }}></div>
                  </div>
                  <div style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>{'const PigeonDispatch = async () => {'}</div>
                  <div style={{ marginLeft: '1.5rem', color: '#fff' }}>{'const res = await pigeon.broadcast({'}</div>
                  <div style={{ marginLeft: '3rem', color: 'var(--accent-secondary)' }}>{'template: "launch_v2",'}</div>
                  <div style={{ marginLeft: '3rem', color: 'var(--accent-secondary)' }}>{'recipients: users.filter(u => u.active)'}</div>
                  <div style={{ marginLeft: '1.5rem', color: '#fff' }}>{'});'}</div>
                  <div style={{ color: 'var(--accent)', marginTop: '0.5rem' }}>{'}'}</div>
                  <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                    <div style={{ flex: 1, height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}></div>
                    <div style={{ flex: 1, height: '40px', background: 'var(--accent-glow)', border: '1px solid var(--accent-border)', borderRadius: '8px' }}></div>
                  </div>
               </div>
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconCode size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <h3>Dynamic Rendering</h3>
              <p>Edge-optimized template processing with millisecond-precision personalization.</p>
            </div>
          </div>

          {/* Card 3: Tall (1x2) */}
          <div className="bento-card bento-tall">
            <div className="bento-visual" style={{ left: '0', right: '0', top: '0', bottom: '0', background: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.15) 0%, transparent 60%)' }}>
               <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', width: '85%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
                    <div key={i} style={{ padding: '0.4rem', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: i % 3 === 0 ? 'var(--success)' : 'rgba(255,255,255,0.1)' }}></div>
                      <div style={{ height: '6px', flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}></div>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconShieldCheck size={24} style={{ color: 'var(--success)' }} />
              </div>
              <h3>Infrastructure</h3>
              <p>Military-grade encryption and geo-redundant storage protocols.</p>
            </div>
          </div>

          {/* Card 2: Square (1x1) */}
          <div className="bento-card">
            <div className="bento-visual" style={{ top: 'auto', bottom: '0.75rem', right: '0.75rem', display: 'flex', alignItems: 'flex-end', gap: '4px', opacity: 0.8 }}>
              {[20, 50, 30, 80, 40, 60].map((h, i) => (
                <div key={i} style={{ width: '8px', height: h + 'px', background: 'linear-gradient(to top, var(--accent), var(--accent-secondary))', borderRadius: '2px' }}></div>
              ))}
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconChartBar size={24} style={{ color: 'var(--text-secondary)' }} />
              </div>
              <h3>Analytics</h3>
              <p>Granular open/click tracking with real-time heatmaps.</p>
            </div>
          </div>

          {/* Card 4: Square (1x1) */}
          <div className="bento-card">
            <div className="bento-visual" style={{ top: 'auto', bottom: '1rem', right: '1rem', opacity: 0.1 }}>
              <IconLock size={80} />
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconLock size={24} style={{ color: 'var(--text-secondary)' }} />
              </div>
              <h3>Security</h3>
              <p>Authenticated storage and zero-trust API access.</p>
            </div>
          </div>

          {/* Card 10: Dataset Sync (Extra Wide 3x1) - NEW REDESIGN */}
          <div className="bento-card bento-extra-wide">
            <div className="bento-visual" style={{ right: '2rem', top: '50%', transform: 'translateY(-50%)', width: '50%', height: '70%', background: 'rgba(0,0,0,0.4)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
               <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.08)', fontSize: '0.65rem', color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
                    <span>DATABASE SYNC</span>
                    <span style={{ color: 'var(--success)' }}>● ACTIVE</span>
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <table style={{ width: '100%', fontSize: '0.6rem', color: '#a1a1aa', borderCollapse: 'collapse' }}>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          <td style={{ padding: '0.4rem 0' }}>CUSTOMER_ID</td>
                          <td style={{ textAlign: 'right', color: 'var(--accent)' }}>{'{{id}}'}</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          <td style={{ padding: '0.4rem 0' }}>EMAIL_PRIMARY</td>
                          <td style={{ textAlign: 'right', color: 'var(--accent)' }}>{'{{email}}'}</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.4rem 0' }}>METADATA_CSV</td>
                          <td style={{ textAlign: 'right', color: 'var(--accent)' }}>{'{{props}}'}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
               </div>
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconDatabase size={24} style={{ color: 'var(--text-secondary)' }} />
              </div>
              <div style={{ maxWidth: '40%' }}>
                <h3>Intelligent Data Sync</h3>
                <p>Bi-directional mapping between your existing SQL/CSV infrastructure and our distribution engine.</p>
              </div>
            </div>
          </div>

          {/* Card 6: Square (1x1) */}
          <div className="bento-card">
            <div className="bento-visual" style={{ top: 'auto', bottom: '0.5rem', right: '0.5rem', display: 'flex', flexDirection: 'column', gap: '3px', opacity: 0.3 }}>
              {[1,2,3,4,5].map(i => <div key={i} style={{ width: (15 + i*8) + 'px', height: '3px', background: i === 3 ? 'var(--error)' : 'rgba(255,255,255,0.5)', borderRadius: '1.5px' }}></div>)}
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconListCheck size={24} style={{ color: 'var(--success)' }} />
              </div>
              <h3>Suppression</h3>
              <p>Automated global opt-out management.</p>
            </div>
          </div>

          {/* Card 8: Square (1x1) */}
          <div className="bento-card">
            <div className="bento-visual" style={{ top: 'auto', bottom: '0.75rem', right: '0.75rem', opacity: 0.2 }}>
              <IconCode size={70} />
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconSettings size={24} style={{ color: 'var(--accent-secondary)' }} />
              </div>
              <h3>API First</h3>
              <p>Full programmatic control coverage.</p>
            </div>
          </div>

          {/* Card 7: Wide (3x1) - NEW SPAN */}
          <div className="bento-card bento-extra-wide">
             <div className="bento-visual" style={{ left: '0', bottom: '0', height: '50%', width: '100%', top: 'auto', right: 'auto', background: 'linear-gradient(to top, rgba(14, 165, 233, 0.08), transparent)' }}>
                <div style={{ position: 'absolute', bottom: '15px', left: '2rem', right: '2rem', display: 'flex', gap: '8px' }}>
                  {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i => <div key={i} style={{ flex: 1, height: '4px', background: i % 4 === 0 ? 'var(--accent-secondary)' : 'rgba(255,255,255,0.05)', borderRadius: '2px' }}></div>)}
                </div>
             </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconBolt size={24} style={{ color: 'var(--accent-secondary)' }} />
              </div>
              <h3>Real-time Webhook Streaming</h3>
              <p>Stream interaction events directly to your enterprise backend with sub-second latency.</p>
            </div>
          </div>

          {/* Card 5: Wide (2x1) */}
          <div className="bento-card bento-wide">
             <div className="bento-visual" style={{ right: '0', top: '0', height: '100%', width: '40%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.02))' }}>
                <IconRocket size={120} stroke={0.5} style={{ position: 'absolute', right: '0rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.03)' }} />
             </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconRocket size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <h3>High Volume</h3>
              <p>Dispatch millions with ultra-reliable cloud infrastructure.</p>
            </div>
          </div>

          {/* Card 9: Wide (2x1) */}
          <div className="bento-card bento-wide">
            <div className="bento-visual" style={{ right: '2rem', top: '50%', transform: 'translateY(-50%)', display: 'flex', opacity: 0.6 }}>
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', marginLeft: i > 1 ? '-10px' : '0' }}></div>
              ))}
            </div>
            <div className="bento-content">
              <div className="bento-icon-wrapper">
                <IconUsers size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <h3>Collaboration</h3>
              <p>Shared templates and workspaces for enterprise teams.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section">
        <h2>Ready to optimize your communications?</h2>
        <Link href="/dashboard" className="btn-god-primary btn-large">Start Automating</Link>
      </section>

      {/* Footer */}
      <footer className="footer-god">
        <div className="footer-content">
          <div className="logo" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <div className="logo-top" style={{ filter: 'grayscale(100%)', opacity: 0.5 }}>
              <PigeonLogo size={20} />
              AtfroPigeon
            </div>
            <div className="logo-byline" style={{ filter: 'grayscale(100%)', opacity: 0.5 }}>by Atfro</div>
          </div>
          <p>&copy; 2026 Atfro Solutions. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
