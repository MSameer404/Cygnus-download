import React from 'react';
import { Terminal, Globe, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ padding: '6rem 0 4rem', borderTop: '1px solid var(--glass-border)', marginTop: '8rem' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '3rem' }}>
          <div style={{ textAlign: 'left' }}>
            <h4 style={{ color: 'white', marginBottom: '1.2rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Project</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <a href="#" className="footer-link">Source Code</a>
              <a href="#" className="footer-link">Releases</a>
              <a href="#" className="footer-link">Documentation</a>
            </div>
          </div>
          <div style={{ textAlign: 'left' }}>
            <h4 style={{ color: 'white', marginBottom: '1.2rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Community</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <a href="#" className="footer-link">Discord Server</a>
              <a href="#" className="footer-link">Twitter</a>
              <a href="#" className="footer-link">Reddit</a>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <img src="/logo.png" alt="Cygnus Logo" style={{ width: '24px', height: '24px', opacity: 0.8 }} />
            <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Cygnus Study Project</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            © 2026 Cygnus. Built with Python & PyQt6.
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .footer-link:hover {
          color: white;
          transition: var(--transition-smooth);
        }
      `}} />
    </footer>
  );
};

export default Footer;
