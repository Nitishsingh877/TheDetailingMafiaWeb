import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wrench, Clock, CheckCircle, DollarSign, TrendingUp, Users, Power, FileText } from 'lucide-react';
import { jwtDecode } from 'jwt-decode';
import axios from '../api/axiosInstance';
import { WasherSidebar } from '@/components/ui/washer-sidebar';
import '../styles/Dashboard.css';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import washerServiceAxios from '../api/WasherService';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';


const WasherDashboard: React.FC = () => {
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [washerId, setWasherId] = useState<string>('');


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        setWasherId(decoded.sub);
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }
  }, []);

  const toggleAvailability = async () => {
    if (!washerId) return;
    
    setLoading(true);
    try {
      await axios.put(`http://localhost:8080/api/users/${washerId}/status?isActive=${!isActive}`);
      setIsActive(!isActive);
      toast.success(`Status updated to ${!isActive ? 'Active' : 'Inactive'}`);
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  const [stats, setStats] = useState([
    { icon: Clock, label: 'Pending Orders', value: '0', color: '#F59E0B' },
    { icon: CheckCircle, label: 'Completed Today', value: '0', color: '#10B981' },
    { icon: DollarSign, label: 'Today\'s Earnings', value: '$0', color: '#8B5CF6' },
    { icon: Users, label: 'Total Customers', value: '0', color: '#3B82F6' }
  ]);
  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const [pendingRes, completedRes, earningsRes] = await Promise.all([
        washerServiceAxios.get('/orders/pending/count'),
        washerServiceAxios.get('/orders/completed/today'),
        washerServiceAxios.get('/earnings/today')
      ]);

      setStats([
        { icon: Clock, label: 'Pending Orders', value: pendingRes.data.toString(), color: '#F59E0B' },
        { icon: CheckCircle, label: 'Completed Jobs', value: completedRes.data.toString(), color: '#10B981' },
        { icon: DollarSign, label: 'Total Earnings', value: `$${earningsRes.data}`, color: '#8B5CF6' },
        { icon: Users, label: 'Monthly Earnings', value: '$0', color: '#3B82F6' }
      ]);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const recentActivities = [
    { action: 'Order completed', customer: 'BMW X5 - ABC123', time: '30 mins ago', status: 'completed' },
    { action: 'New order assigned', customer: 'Audi A4 - XYZ789', time: '1 hour ago', status: 'pending' },
    { action: 'Payment received', customer: 'Mercedes C-Class - DEF456', time: '2 hours ago', status: 'paid' }
  ];

  return (
    <WasherSidebar>
      <div>
        <motion.div 
          className="dashboard-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1>welcome <span className='subheader'>{sessionStorage.getItem('userName')}!</span></h1>
            <p>Manage your orders and track your performance</p>
          </div>
          <div className="header-actions">
            <Button 
              variant={isActive ? 'default' : 'secondary'}
              onClick={toggleAvailability}
              disabled={loading}
              className="gap-2"
            >
              <Power size={20} />
              {loading ? 'Updating...' : (isActive ? 'Available' : 'Unavailable')}
            </Button>
            <Link to={"/orders/pending"}>
              <Button size="lg" className="gap-2">
                <Wrench size={20} />
                View Orders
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
                  <Badge variant={activity.status === 'completed' ? 'default' : activity.status === 'pending' ? 'secondary' : 'outline'}>
                    {activity.status}
                  </Badge>
                  <div className="activity-content">
                    <p className="activity-action">{activity.action}</p>
                    <p className="activity-details">{activity.customer} • {activity.time}</p>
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
              <Wrench size={20} className="card-icon" />
            </div>
            <div className="quick-actions-grid">
              <Link to={"/orders/pending"} className="action-link">
                <motion.div 
                  className="action-card pending"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="action-icon">
                    <Clock size={24} />
                  </div>
                  <h4>Pending Orders</h4>
                  <p>View and manage orders</p>
                </motion.div>
              </Link>
              
              <Link to={"/washer/invoice"} className="action-link">
                <motion.div 
                  className="action-card invoice"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="action-icon">
                    <DollarSign size={24} />
                  </div>
                  <h4>Generate Invoice</h4>
                  <p>Create new invoice</p>
                </motion.div>
              </Link>
              
              <Link to={"/washer/invoices"} className="action-link">
                <motion.div 
                  className="action-card history"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="action-icon">
                    <FileText size={24} />
                  </div>
                  <h4>Invoice History</h4>
                  <p>View past invoices</p>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </WasherSidebar>
  );
};

export default WasherDashboard;