import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div style={{ paddingTop: '10rem', textAlign: 'center' }}>
      <div className="container">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4rem', marginBottom: '2rem' }}
        >
          About <span className="text-gradient">Cygnus</span>
        </motion.h1>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem', lineHeight: '1.8' }}>
            Cygnus was born out of a simple need: a better way for students to stay focused and track their progress without the clutter of traditional social media.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem', lineHeight: '1.8' }}>
            Inspired by Yeolpumta, but rebuilt for the desktop with a focus on performance and native aesthetics. Cygnus is built using Python and PyQt6, ensuring it runs smoothly on your hardware without the overhead of Electron.
          </p>
          
          <div className="glass" style={{ padding: '3rem', marginTop: '4rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Our Mission</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              To provide open-source, privacy-first productivity tools that help students achieve their goals through consistent habit tracking and deep focus.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
