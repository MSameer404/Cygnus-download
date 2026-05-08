import React from 'react';
import { motion } from 'framer-motion';

const AnalyticsPreview = () => {
  // Generate fake heatmap data
  const weeks = Array.from({ length: 30 }, () => 
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  );

  const getColor = (level) => {
    switch(level) {
      case 0: return 'rgba(255, 255, 255, 0.05)';
      case 1: return 'rgba(0, 255, 255, 0.2)';
      case 2: return 'rgba(0, 255, 255, 0.4)';
      case 3: return 'rgba(0, 255, 255, 0.6)';
      case 4: return 'rgba(0, 255, 255, 0.9)';
      default: return 'transparent';
    }
  };

  return (
    <section id="analytics">
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-title"
        >
          Track Your <span className="text-gradient">Growth</span>
        </motion.h2>
        <p className="section-subtitle">
          Watch your consistency grow with detailed heatmaps and session analytics. 
          Every minute spent studying is a step towards your goal.
        </p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass"
          style={{ 
            padding: '3rem', 
            marginTop: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem'
          }}
        >
          <div style={{ display: 'flex', gap: '4px' }}>
            {weeks.map((week, wIndex) => (
              <div key={wIndex} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {week.map((level, dIndex) => (
                  <motion.div
                    key={dIndex}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: (wIndex * 7 + dIndex) * 0.002 }}
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '2px',
                      backgroundColor: getColor(level),
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
          
          <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>124</span> Days Streak
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>1,420</span> Total Hours
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Top 5%</span> Consistency
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AnalyticsPreview;
