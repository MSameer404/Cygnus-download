import React from 'react';
import { motion } from 'framer-motion';
import { Download, Monitor, Smartphone, Apple, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" style={{ paddingTop: '10rem', paddingBottom: '6rem', position: 'relative' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{ fontSize: '6rem', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>
            Cygnus
          </h1>
          <p style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
            Open source, extensible, and native. No tracking, no premium, just your focus.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginBottom: '3rem' }}>
            <motion.a 
              href="#download"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary"
              style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}
            >
              <Download size={20} /> Downloads
            </motion.a>
            <motion.a 
              href="#features"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-secondary"
              style={{ fontSize: '1.1rem', padding: '1rem 2.5rem', background: 'rgba(88, 101, 242, 0.1)', color: 'var(--primary-color)', border: 'none' }}
            >
              Learn More
            </motion.a>
          </div>

          {/* Platform Icons */}
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '1.5rem', color: '#00ff00' }}>
            <Monitor size={24} style={{ color: '#00ff00' }} /> {/* Android-ish color */}
            <Monitor size={24} style={{ color: '#00a4ef' }} /> {/* Windows color */}
            <Monitor size={24} style={{ color: '#ffffff' }} /> {/* Linux/Apple color */}
            <Apple size={24} style={{ color: '#ffffff' }} />
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '5rem' }}>
            And it's <span style={{ color: '#f43f5e', textDecoration: 'underline' }}>not</span> built with Electron
          </p>

          {/* Featured Badges */}
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ 
              background: 'white', 
              color: 'black', 
              padding: '0.6rem 1.2rem', 
              borderRadius: '0.4rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.8rem',
              fontWeight: 700,
              fontSize: '0.9rem',
              border: '2px solid #ff6600'
            }}>
              <span style={{ background: '#ff6600', color: 'white', padding: '0.1rem 0.4rem', borderRadius: '2px' }}>Y</span>
              <span>FEATURED ON <span style={{ color: '#ff6600' }}>Hacker News</span> <span style={{ opacity: 0.5 }}>▲ 853</span></span>
            </div>
            
            <div style={{ 
              background: 'black', 
              color: 'white', 
              padding: '0.6rem 1.2rem', 
              borderRadius: '0.4rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.8rem',
              fontWeight: 700,
              fontSize: '0.9rem',
              border: '1px solid var(--glass-border)'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
                <div style={{ width: '6px', height: '6px', background: 'white' }} />
                <div style={{ width: '6px', height: '6px', background: 'white', borderRadius: '50%' }} />
                <div style={{ width: '6px', height: '6px', background: 'white' }} />
                <div style={{ width: '6px', height: '6px', background: 'white' }} />
              </div>
              <span>GET IT ON <span style={{ fontSize: '1.1rem' }}>Flathub</span></span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
