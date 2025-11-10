import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, DollarSign, Clock, Star } from 'lucide-react';

const BecomeWasherPrompt: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPrompt = localStorage.getItem('hasSeenWasherPrompt');
      if (!hasSeenPrompt) {
        setIsVisible(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('hasSeenWasherPrompt', 'true');
  };

  const handleJoinMafia = () => {
    window.open('mailto:thedetailingmafia@mafia.com?subject=Join The Detailing Mafia&body=I want to become a washer for The Detailing Mafia!');
    handleClose();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="washer-prompt-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            backdropFilter: 'blur(4px)'
          }}
        >
          <motion.div
            className="washer-prompt-card"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            style={{
              background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)',
              borderRadius: '20px',
              padding: '2rem',
              maxWidth: '400px',
              width: '90%',
              color: 'white',
              position: 'relative',
              border: '2px solid #FFD700',
              boxShadow: '0 25px 80px rgba(255, 215, 0, 0.3)'
            }}
          >
            <button 
              onClick={handleClose}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                color: '#FFD700',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: '50%',
                transition: 'background 0.2s'
              }}
            >
              <X size={20} />
            </button>
            
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <Crown size={32} style={{ color: '#FFD700', marginBottom: '1rem' }} />
              <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: 'bold' }}>
                Join The Detailing Mafia
              </h2>
              <p style={{ color: '#FFD700', fontSize: '0.9rem', margin: 0 }}>
                Become a Made Member
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <DollarSign size={24} style={{ color: '#FFD700' }} />
                <span>Earn $50-100/day</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Clock size={24} style={{ color: '#FFD700' }} />
                <span>Flexible Hours</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Star size={24} style={{ color: '#FFD700' }} />
                <span>Premium Clients</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
              <button 
                onClick={handleJoinMafia}
                style={{
                  background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                  color: '#1a1a1a',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  transition: 'transform 0.2s'
                }}
              >
                <Crown size={18} />
                Join The Family
              </button>
              <button 
                onClick={handleClose}
                style={{
                  background: 'transparent',
                  color: '#ccc',
                  border: '1px solid #555',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Maybe Later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BecomeWasherPrompt;