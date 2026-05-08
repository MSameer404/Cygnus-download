import React from 'react';
import { motion } from 'framer-motion';
import { Download, Monitor, Apple, Globe } from 'lucide-react';

const Downloads = () => {
  const versions = [
    { platform: 'Windows', icon: <Monitor size={24} />, version: 'v2.0.4', ext: '.exe', size: '85MB' },
    { platform: 'macOS', icon: <Apple size={24} />, version: 'v2.0.4', ext: '.dmg', size: '92MB' },
    { platform: 'Linux', icon: <Globe size={24} />, version: 'v2.0.4', ext: '.AppImage', size: '78MB' },
  ];

  return (
    <div style={{ paddingTop: '10rem', textAlign: 'center' }}>
      <div className="container">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4rem', marginBottom: '2rem' }}
        >
          Downloads
        </motion.h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 4rem' }}>
          Choose your platform and start your study journey today.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {versions.map((v, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass" 
              style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
            >
              <div style={{ color: 'var(--primary-color)' }}>{v.icon}</div>
              <h3 style={{ fontSize: '1.8rem' }}>{v.platform}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{v.version} • {v.ext}</p>
              <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>Size: {v.size}</p>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Download size={18} /> Download
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Downloads;
