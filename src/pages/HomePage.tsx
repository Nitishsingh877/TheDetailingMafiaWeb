import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Calendar, Award, Star, Shield, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const HomePage: React.FC = () => {
  const [description, setDescription] = useState('Experience the best car wash service at your doorstep.');

  const handleHover = (newDescription: string) => {
    setDescription(newDescription);
  };

  const services = [
    { icon: Leaf, title: 'Eco-Friendly', desc: 'Eco-friendly cleaning products used.', color: '#10B981' },
    { icon: Calendar, title: 'Convenient Booking', desc: 'Convenient online booking available.', color: '#3B82F6' },
    { icon: Award, title: 'Professional Service', desc: 'Trained professionals at your service.', color: '#F59E0B' }
  ];

  const features = [
    { icon: Shield, title: 'Insured Service', desc: 'Fully insured and bonded professionals' },
    { icon: Clock, title: '24/7 Support', desc: 'Round the clock customer support' },
    { icon: Star, title: '5-Star Rated', desc: 'Highest rated car detailing service' }
  ];

  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="overlay"></div>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <span className='span-special'>"Detailing</span> is not a skill,<br />
            It's an<span className='span-special'> Attitude!"</span>
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Premium car detailing services at your doorstep
          </motion.p>
         
         <Link to={"/login"}>
          <Button size="lg" className="text-lg px-8 py-6">
            Book Now
          </Button>
         </Link>
        </motion.div>
      </div>
      
      <div className="info-section">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Why Choose Us?
        </motion.h2>
        <div className="services-grid">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onMouseEnter={() => handleHover(service.desc)}
                onMouseLeave={() => handleHover('Experience the best car wash service at your doorstep.')}
              >
                <Card className="info-card modern border-2 hover:border-purple-500 transition-all">
                  <CardHeader>
                    <div className="card-icon" style={{ color: service.color }}>
                      <IconComponent size={48} />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="card-desc">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="features-section">
        <div className="features-grid">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Badge variant="secondary" className="mb-2">
                  <IconComponent size={20} className="mr-1" />
                  {feature.title}
                </Badge>
                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="washer-recruitment">
        <motion.div 
          className="recruitment-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge variant="outline" className="mb-4 text-lg px-4 py-2">💼 Career Opportunity</Badge>
          <h3>Join The Detailing Mafia Family</h3>
          <p>Become a professional washer and earn $50-100 per day with flexible hours</p>
          <Button 
            size="lg"
            onClick={() => window.open('mailto:thedetailingmafia@mafia.com?subject=Join The Detailing Mafia&body=I want to become a washer!')}
          >
            Join Now
          </Button>
        </motion.div>
      </div>

      <motion.footer 
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <p>{description}</p>
      </motion.footer>
    </div>
  );
};

export default HomePage;