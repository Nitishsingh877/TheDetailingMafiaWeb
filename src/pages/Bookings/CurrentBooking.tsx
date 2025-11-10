import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Car, User, Calendar, CheckCircle, AlertCircle, Loader, Hash, X, MessageSquare, MessageCircle, Image } from 'lucide-react';
import DashboardLayout from '../../componenets/Layouts/DashboardLayout';
import bookingAxios from '../../api/BookingService';
import { toast } from 'react-toastify';
import { OrderChat } from '../../componenets/Chat/OrderChat';
import '../../styles/BookingList.css';
import axios from '../../api/axiosInstance';
import { GlowingEffect } from '@/components/ui/glowing-effect';

interface Order {
  id: number;
  carId: number;
  customerEmail: string;
  washerEmail?: string;
  scheduledTime?: string;
  status: string;
  carBrand?: string;
  carModel?: string;
  licenseNumberPlate?: string;
  note?: string;
  serviceImages?: { before: string[], after: string[] };
}

const CurrentBookings = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [unreadCounts, setUnreadCounts] = useState<{[key: string]: number}>({});
  const [serviceImages, setServiceImages] = useState<{[key: string]: {before: string[], after: string[]}}>({});

  useEffect(() => {
    bookingAxios.get('/current')
      .then(async (res) => {
        console.log(res);
        setOrders(res.data);
        
        // Fetch service images for each order
        const imagePromises = res.data.map(async (order: Order) => {
          try {
            const [beforeRes, afterRes] = await Promise.all([
              fetch(`http://localhost:8080/api/media/entity/${order.id}`).then(r => r.json()).then(data => 
                data.filter((img: any) => img.entityType === 'SERVICE_BEFORE')
              ),
              fetch(`http://localhost:8080/api/media/entity/${order.id}`).then(r => r.json()).then(data => 
                data.filter((img: any) => img.entityType === 'SERVICE_AFTER')
              )
            ]);
            return {
              orderId: order.id,
              before: beforeRes.map((img: any) => img.id),
              after: afterRes.map((img: any) => img.id)
            };
          } catch (error) {
            return { orderId: order.id, before: [], after: [] };
          }
        });
        
        const imageResults = await Promise.all(imagePromises);
        const imageMap = imageResults.reduce((acc, result) => {
          acc[result.orderId] = { before: result.before, after: result.after };
          return acc;
        }, {} as {[key: string]: {before: string[], after: string[]}});
        
        setServiceImages(imageMap);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching current bookings:', err);
        setLoading(false);
      });
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return <Clock size={20} className="status-icon pending" />;
      case 'in_progress':
        return <Loader size={20} className="status-icon progress" />;
      case 'completed':
        return <CheckCircle size={20} className="status-icon completed" />;
      default:
        return <AlertCircle size={20} className="status-icon default" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return '#F59E0B';
      case 'accepted': return '#8B5CF6';
      case 'assigned': return '#8B5CF6';
      case 'in_progress': return '#3B82F6';
      case 'completed': return '#10B981';
      default: return '#6B7280';
    }
  };

  const cancelOrder = async (orderId: number) => {
    try {
      await bookingAxios.delete(`/${orderId}/cancel`);
      setOrders(orders.filter(order => order.id !== orderId));
      toast.success('Order cancelled successfully');
    } catch (error:any) {
      console.error('Error cancelling order:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel order');
    }
  };

  const openChat = (order: Order) => {
    setSelectedOrder(order);
    setChatOpen(true);
    // Clear unread count when opening chat
    setUnreadCounts(prev => ({...prev, [order.id]: 0}));
  };

  const handleNewMessage = (orderId: string, count: number) => {
    setUnreadCounts(prev => ({...prev, [orderId]: count}));
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading current bookings...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="booking-list-container modern">
        <motion.div 
          className="booking-list-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-icon">
            <Clock size={32} />
          </div>
          <h1>Current Bookings</h1>
          <p>Track your active service requests</p>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div 
            className="empty-state"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="empty-icon">
              <Clock size={64} />
            </div>
            <h3>No Current Bookings</h3>
            <p>You don't have any active bookings at the moment</p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-4 max-w-6xl mx-auto">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="relative rounded-xl border border-border p-3">
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <div className="relative flex flex-row items-center gap-6 p-4 bg-background rounded-lg" style={{ borderLeft: `4px solid ${getStatusColor(order.status)}` }}>
                    <div className="flex-1 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">Order #{order.id}</span>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: getStatusColor(order.status), color: 'white' }}>
                          {getStatusIcon(order.status)}
                          {order.status.replace('_', ' ').toUpperCase()}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Car size={16} className="text-muted-foreground" />
                          <span>{order.carBrand && order.carModel ? `${order.carBrand} ${order.carModel}` : `Vehicle ID: ${order.carId}`}</span>
                        </div>
                        {order.licenseNumberPlate && (
                          <div className="flex items-center gap-2">
                            <Hash size={16} className="text-muted-foreground" />
                            <span>{order.licenseNumberPlate}</span>
                          </div>
                        )}
                        {order.scheduledTime && (
                          <div className="flex items-center gap-2">
                            <Calendar size={16} className="text-muted-foreground" />
                            <span>{new Date(order.scheduledTime).toLocaleString()}</span>
                          </div>
                        )}
                        {order.washerEmail && (
                          <div className="flex items-center gap-2">
                            <User size={16} className="text-muted-foreground" />
                            <span className="truncate">{order.washerEmail}</span>
                          </div>
                        )}

                      </div>
                      {serviceImages[order.id] && (serviceImages[order.id].before.length > 0 || serviceImages[order.id].after.length > 0) && (
                    <div className="service-images-section">
                      <div className="service-images-header">
                        <Image size={18} />
                        <label>Service Images</label>
                      </div>
                      <div className="service-images-grid">
                        {serviceImages[order.id].before.length > 0 && (
                          <div className="image-category">
                            <span className="image-label">Before</span>
                            <div className="image-thumbnails">
                              {serviceImages[order.id].before.map((imageId, idx) => (
                                <img 
                                  key={idx}
                                  src={`http://localhost:8080/api/media/display/${imageId}`}
                                  alt={`Before service ${idx + 1}`}
                                  className="service-thumbnail"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                        {serviceImages[order.id].after.length > 0 && (
                          <div className="image-category">
                            <span className="image-label">After</span>
                            <div className="image-thumbnails">
                              {serviceImages[order.id].after.map((imageId, idx) => (
                                <img 
                                  key={idx}
                                  src={`http://localhost:8080/api/media/display/${imageId}`}
                                  alt={`After service ${idx + 1}`}
                                  className="service-thumbnail"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 flex-shrink-0">
                  {(order.status.toLowerCase() === 'pending' || order.status.toLowerCase() === 'accepted') && (
                    <motion.button 
                      className="cancel-btn"
                      onClick={() => cancelOrder(order.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <X size={16} />
                      Cancel
                    </motion.button>
                  )}
                  {order.washerEmail && order.status.toLowerCase() !== 'pending' && (
                    <motion.button 
                      className="chat-btn"
                      onClick={() => openChat(order)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      style={{ position: 'relative' }}
                    >
                      <MessageCircle size={16} />
                      Chat with Washer
                      {unreadCounts[order.id] > 0 && (
                        <span className="notification-badge">
                          {unreadCounts[order.id]}
                        </span>
                      )}
                    </motion.button>
                  )}
                  <motion.button 
                    className="contact-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Contact Support
                  </motion.button>
                </div>
                </div>
              </div>
              </motion.div>
            ))}
          </div>
        )}
        
        {selectedOrder && (
          <OrderChat 
            orderId={selectedOrder.id.toString()}
            receiverId={selectedOrder.washerEmail || ''}
            isOpen={chatOpen}
            onClose={() => {
              setChatOpen(false);
              setSelectedOrder(null);
            }}
            onNewMessage={(count) => handleNewMessage(selectedOrder.id.toString(), count)}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default CurrentBookings;