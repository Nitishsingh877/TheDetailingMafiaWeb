import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, Users, Star, CheckCircle, Heart, Car } from 'lucide-react';
import '../styles/AboutUs.css';
import aboutImage from "../assets/pexels-tima-miroshnichenko-6873088.jpg";
import { Link } from 'react-router-dom';

const AboutUs: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const features = [
    { icon: Award, title: 'Premium Quality', desc: 'State-of-the-art techniques and premium products' },
    { icon: Shield, title: 'Fully Insured', desc: 'Complete protection for your valuable vehicle' },
    { icon: Users, title: 'Expert Team', desc: 'Trained professionals with years of experience' },
    { icon: Star, title: '5-Star Service', desc: 'Consistently rated as the best in the industry' }
  ];

  const services = [
    'Ceramic Coating',
    'Deep Interior Cleaning', 
    'Scratch Removal',
    'Paint Protection',
    'Engine Bay Cleaning',
    'Headlight Restoration'
  ];

  return (
    <div className="about-container modern">
     

     <section className="about-content modern">
        <div className="container">
          <div className="content-grid">
            <motion.div 
              className="about-image"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img src={aboutImage} alt="About Us" />
              <div className="image-overlay">
                <div className="overlay-badge">
                  <Heart size={24} />
                  <span>Passion Driven</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2>Our Story</h2>
              <p>
                <strong>Detailing Mafia</strong>, founded by Nitish Singh, is more than just a car wash—it's 
                an elite automotive care experience designed to preserve and enhance your
                vehicle's beauty.
              </p>
              <p>
                We specialize in premium car detailing, offering services 
                such as ceramic coating, deep interior cleaning, scratch removal, and paint 
                protection, ensuring every ride maintains its showroom shine.
              </p>
              <p>
                At Detailing Mafia, we believe that every car deserves luxury treatment, 
                combining state-of-the-art techniques with eco-friendly solutions to deliver 
                the perfect finish.
              </p>
              <div className="highlight-text">
                <CheckCircle size={20} />
                <span>Your car is your passion—let us make it extraordinary.</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Why Choose Us?
          </motion.h2>
          <div className="features-grid">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="feature-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="feature-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="services-content">
            <motion.div 
              className="services-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2>Our Premium Services</h2>
              <p>
                We offer a comprehensive range of detailing services designed to keep 
                your vehicle looking its absolute best.
              </p>
              <div className="services-list">
                {services.map((service, index) => (
                  <motion.div 
                    key={index}
                    className="service-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle size={16} />
                    <span>{service}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="services-visual"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="quality-badge">
                <div className="badge-content">
                  <Star size={32} />
                  <h3>Obsessed With Quality</h3>
                  <p>Every detail matters to us</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.footer 
        className="footer modern"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="footer-content">
          {!isLoggedIn ? (
            <>
              <h3>Ready to Transform Your Car?</h3>
              <p>Join thousands of satisfied customers who trust us with their vehicles</p>
              <Link to="/signup">
                <motion.button 
                  className="register-btn modern"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started Today
                </motion.button>
              </Link>
            </>
          ) : (
            <>
              <h3>Welcome Back!</h3>
              <p>Ready to book your next premium detailing service?</p>
              <Link to="/booking/create">
                <motion.button 
                  className="register-btn modern"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Car size={20} />
                  Book Service Now
                </motion.button>
              </Link>
            </>
          )}
        </div>
      </motion.footer>
    </div>
  );
};

export default AboutUs;