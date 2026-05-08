import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'rgba(5, 5, 5, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--glass-border)',
        height: '64px',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <div className="container" style={{ 
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        width: '100%'
      }}>
        {/* Left: Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <img src="/logo.png" alt="Cygnus Logo" style={{ width: '32px', height: '32px', borderRadius: '4px' }} />
          <span style={{ fontWeight: 700, fontSize: '1.2rem', color: 'white' }}>Cygnus</span>
        </NavLink>

        {/* Center: Links */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link-centered active" : "nav-link-centered"}>Home</NavLink>
          <NavLink to="/docs" className={({ isActive }) => isActive ? "nav-link-centered active" : "nav-link-centered"}>Docs</NavLink>
          <NavLink to="/downloads" className={({ isActive }) => isActive ? "nav-link-centered active" : "nav-link-centered"}>Downloads</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link-centered active" : "nav-link-centered"}>About</NavLink>
        </div>

        {/* Right: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', justifyContent: 'flex-end' }}>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', borderRadius: '0.4rem', background: 'white', color: 'black' }}
          >
            <Star size={16} fill="black" /> Star Us (2.4k)
          </a>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .nav-link-centered {
          font-size: 0.95rem;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
          font-weight: 500;
        }
        .nav-link-centered:hover {
          color: white;
        }
        .nav-link-centered.active {
          color: var(--primary-color);
        }
      `}} />
    </motion.nav>
  );
};

export default Navbar;
