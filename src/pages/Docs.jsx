import React from 'react';
import { motion } from 'framer-motion';

const Docs = () => {
  return (
    <div style={{ paddingTop: '10rem', textAlign: 'center' }}>
      <div className="container">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4rem', marginBottom: '2rem' }}
        >
          Documentation
        </motion.h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          Learn how to get the most out of Cygnus. Detailed guides on tracking, analytics, and customization coming soon.
        </p>
        
        <div style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'left' }}>
          <div className="glass" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Getting Started</h3>
            <p style={{ color: 'var(--text-secondary)' }}>How to install and set up your first study session.</p>
          </div>
          <div className="glass" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Analytics Guide</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Understanding heatmaps and progress charts.</p>
          </div>
          <div className="glass" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Customization</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Personalizing your profile and study dashboard.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Docs;
