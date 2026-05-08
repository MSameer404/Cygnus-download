import React from 'react';
import { motion } from 'framer-motion';
import { Timer, BarChart3, ListTodo, UserCircle, Camera, RefreshCw, Quote } from 'lucide-react';

const featureList = [
  {
    icon: <Timer size={32} />,
    title: 'Study Timer & Tracking',
    description: 'Deep focus sessions with manual logs for offline study tracking.'
  },
  {
    icon: <BarChart3 size={32} />,
    title: 'Rich Analytics',
    description: 'Visual progress charts and GitHub-style heatmaps for long-term consistency.'
  },
  {
    icon: <ListTodo size={32} />,
    title: 'Integrated To-Do',
    description: 'A comprehensive weekly view to manage tasks alongside your study routine.'
  },
  {
    icon: <UserCircle size={32} />,
    title: 'User Customization',
    description: 'Personalized profiles with custom pictures and study statistics.'
  },
  {
    icon: <Camera size={32} />,
    title: 'Daily Snapshots',
    description: 'Beautiful, shareable snapshots of your daily academic achievements.'
  },
  {
    icon: <RefreshCw size={32} />,
    title: 'Auto-Updates',
    description: 'Stay on the cutting edge with seamless background updates.'
  }
];

const Features = () => {
  return (
    <section id="features" className="bg-gradient">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-title"
        >
          Everything You Need to <span className="text-gradient">Succeed</span>
        </motion.h2>
        <p className="section-subtitle">
          Designed by students, for students. Cygnus combines modern aesthetics with high-performance tracking.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {featureList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass"
              style={{ padding: '2.5rem', transition: 'var(--transition-smooth)' }}
            >
              <div style={{ 
                color: 'var(--primary-color)', 
                marginBottom: '1.5rem',
                background: 'var(--surface-color)',
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '1rem',
                border: '1px solid var(--glass-border)'
              }}>
                {feature.icon}
              </div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
