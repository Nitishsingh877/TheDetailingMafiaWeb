import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)',
      color: 'white',
      padding: '3rem 2rem 1rem',
      marginTop: 'auto'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Brand Section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Crown size={24} style={{ color: '#FFD700' }} />
              <h3 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>
                The Detailing Mafia
              </h3>
            </div>
            <p style={{ color: '#ccc', lineHeight: 1.6, margin: '0 0 1rem 0' }}>
              Premium car detailing services with a touch of class. 
              We don't just clean cars, we make them shine like royalty.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Facebook size={20} style={{ color: '#FFD700', cursor: 'pointer' }} />
              <Twitter size={20} style={{ color: '#FFD700', cursor: 'pointer' }} />
              <Instagram size={20} style={{ color: '#FFD700', cursor: 'pointer' }} />
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: '#FFD700', marginBottom: '1rem', fontSize: '1.1rem' }}>
              Our Services
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Premium Wash', 'Interior Detailing', 'Ceramic Coating', 'Paint Protection', 'Mobile Service'].map((service) => (
                <li key={service} style={{ 
                  marginBottom: '0.5rem', 
                  color: '#ccc',
                  cursor: 'pointer',
                  transition: 'color 0.2s'
                }}>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#FFD700', marginBottom: '1rem', fontSize: '1.1rem' }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ccc' }}>
                <Mail size={16} style={{ color: '#FFD700' }} />
                <span>thedetailingmafia@mafia.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ccc' }}>
                <Phone size={16} style={{ color: '#FFD700' }} />
                <span>+1 (555) MAFIA-99</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ccc' }}>
                <MapPin size={16} style={{ color: '#FFD700' }} />
                <span>Downtown, Premium District</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ 
          borderTop: '1px solid #444', 
          paddingTop: '1rem', 
          textAlign: 'center',
          color: '#888',
          fontSize: '0.9rem'
        }}>
          <p style={{ margin: 0 }}>
            © 2024 The Detailing Mafia. Licensed with Nitish Singh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;