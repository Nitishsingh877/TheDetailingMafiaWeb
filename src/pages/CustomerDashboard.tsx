import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Car, Calendar, Clock, Star, TrendingUp, Award } from 'lucide-react';
import { CustomerSidebar } from '@/components/ui/customer-sidebar';
import { toast } from 'react-toastify';
import '../styles/Dashboard.css';
import { Link } from 'react-router-dom';
import carServiceAxios from '../api/CarService';
import bookingServiceAxios from '../api/BookingService';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const CustomerDashboard: React.FC = () => {
  const [stats, setStats] = useState([
    { icon: Car, label: 'Total Cars', value: '0', color: '#3B82F6' },
    { icon: Calendar, label: 'Bookings', value: '0', color: '#10B981' },
    { icon: Clock, label: 'Pending', value: '0', color: '#F59E0B' },
    { icon: Star, label: 'Rating', value: '0', color: '#8B5CF6' }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

//   const dashboardStats = axios.create({
//   baseURL: 'http://localhost:8080',
//   timeout: 10000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

  const fetchDashboardStats = async () => {
    try {
      const [carsRes, bookingsRes, pendingRes] = await Promise.all([
        carServiceAxios.get('/count'),
        bookingServiceAxios.get('/count'),
        bookingServiceAxios.get('/pending/count')
      ]);

      setStats([
        { icon: Car, label: 'Total Cars', value: carsRes.data.toString(), color: '#3B82F6' },
        { icon: Calendar, label: 'Bookings', value: bookingsRes.data.toString(), color: '#10B981' },
        { icon: Clock, label: 'Pending', value: pendingRes.data.toString(), color: '#F59E0B' },
        { icon: Star, label: 'Rating', value: '4.8', color: '#8B5CF6' }
      ]);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const recentActivities = [
    { action: 'Car wash completed', car: 'BMW X5', time: '2 hours ago', status: 'completed' },
    { action: 'Booking confirmed', car: 'Audi A4', time: '1 day ago', status: 'confirmed' },
    { action: 'Payment processed', car: 'Mercedes C-Class', time: '3 days ago', status: 'paid' }
  ];

  return (
    <CustomerSidebar>
      <div>
        <motion.div 
          className="dashboard-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1>Welcome <span className='subheader'>{sessionStorage.getItem('userName')}!</span></h1>
            <p className='header-para'>Here's what's happening with your car detailing services</p>
          </div>
          <div className="header-actions">
           <Link to="/booking/create">
            <Button size="lg" className="gap-2">
              <Calendar size={20} />
              Book Service
            </Button>
           </Link>
          </div>
        </motion.div>

        <div className="stats-grid">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
              >
                <div className="stat-icon" style={{ color: stat.color }}>
                  <IconComponent size={24} />
                </div>
                <div className="stat-content">
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="dashboard-grid">
          <motion.div 
            className="dashboard-card"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="card-header">
              <h3>Recent Activities</h3>
              <TrendingUp size={20} className="card-icon" />
            </div>
            <div className="activities-list">
              {recentActivities.map((activity, index) => (
                <motion.div 
                  key={index}
                  className="activity-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <Badge variant={activity.status === 'completed' ? 'default' : activity.status === 'confirmed' ? 'secondary' : 'outline'}>
                    {activity.status}
                  </Badge>
                  <div className="activity-content">
                    <p className="activity-action">{activity.action}</p>
                    <p className="activity-details">{activity.car} • {activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="dashboard-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="card-header">
              <h3>Quick Actions</h3>
              <Award size={20} className="card-icon" />
            </div>
            <div className="quick-actions-grid">
              <Link to={"/car/add"} className="action-link">
                <motion.div 
                  className="action-card car"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="action-icon">
                    <Car size={24} />
                  </div>
                  <h4>Add New Car</h4>
                  <p>Register your vehicle</p>
                </motion.div>
              </Link>
              
              <Link to={"/booking/create"} className="action-link">
                <motion.div 
                  className="action-card booking"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="action-icon">
                    <Calendar size={24} />
                  </div>
                  <h4>Book Service</h4>
                  <p>Schedule car wash</p>
                </motion.div>
              </Link>
              
              <Link to={"/booking/past"} className="action-link">
                <motion.div 
                  className="action-card history"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="action-icon">
                    <Clock size={24} />
                  </div>
                  <h4>View History</h4>
                  <p>Past bookings</p>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </CustomerSidebar>
  );
};

export default CustomerDashboard;