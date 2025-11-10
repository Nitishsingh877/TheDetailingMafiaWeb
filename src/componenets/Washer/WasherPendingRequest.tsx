import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Car, User, Calendar, CheckCircle, X, DollarSign, MessageCircle, Camera } from 'lucide-react';
import washerAxios from '../../api/WasherService';
import DashboardLayout from '../../componenets/Layouts/DashboardLayout';
import '../../styles/BookingList.css';
import { toast } from 'react-toastify';
import { OrderChat } from '../Chat/OrderChat';
import { ImageUpload } from '../Media/ImageUpload';
import { mediaService } from '../../api/MediaService';
import '../../styles/ServiceModal.css';
import { GlowingEffect } from '@/components/ui/glowing-effect';

interface WashRequest {
  orderId: number;
  carId: number;
  customerEmail: string;
  requestedAt: string;
  status: 'ASSIGNED' | 'ACCEPTED' | 'CANCELED' | 'COMPLETED' | string;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'UNKNOWN' | string;
}

const WasherPendingRequests = () => {
  const [requests, setRequests] = useState<WashRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<WashRequest | null>(null);
  const [unreadCounts, setUnreadCounts] = useState<{[key: string]: number}>({});
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [serviceModalType, setServiceModalType] = useState<'start' | 'done'>('start');

  const fetchRequests = () => {
    washerAxios.get('/request')
      .then(res => {
        setRequests(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching requests:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAccept = (orderId: number) => {
    washerAxios.post(`/accept/${orderId}`)
      .then(() => {
        toast.success(`Order #${orderId} accepted successfully`);
        fetchRequests();
      })
      .catch(err => {
        console.error('Error accepting request:', err);
        toast.error('Failed to accept order');
      });
  };

  const handleDecline = (orderId: number) => {
    washerAxios.post(`/decline/${orderId}`)
      .then(() => {
        toast.success(`Order #${orderId} declined`);
        fetchRequests();
      })
      .catch(err => {
        console.error('Error declining request:', err);
        toast.error('Failed to decline order');
      });
  };

  const handleMarkAsCompleted = (orderId: number) => {
    washerAxios.post(`/done/${orderId}`)
      .then(() => {
        toast.success(`Order #${orderId} marked as completed`);
        fetchRequests();
      })
      .catch(err => {
        console.error('Error marking order as completed:', err);
        toast.error(err.response?.data || '');
      });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'assigned': return '#F59E0B';
      case 'accepted': return '#3B82F6';
      case 'completed': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getPaymentColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'succeeded':
      case 'paid': return '#10B981';
      case 'pending': return '#F59E0B';
      case 'failed': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const openChat = (order: WashRequest) => {
    setSelectedOrder(order);
    setChatOpen(true);
    setUnreadCounts(prev => ({...prev, [order.orderId]: 0}));
  };

  const handleNewMessage = (orderId: string, count: number) => {
    setUnreadCounts(prev => ({...prev, [orderId]: count}));
  };

  const openServiceModal = (order: WashRequest, type: 'start' | 'done') => {
    setSelectedOrder(order);
    setServiceModalType(type);
    setShowServiceModal(true);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading pending requests...</p>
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
          <h1>Pending Orders</h1>
          <p>Manage your assigned wash requests</p>
        </motion.div>

        {requests.length === 0 ? (
          <motion.div 
            className="empty-state"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="empty-icon">
              <Clock size={64} />
            </div>
            <h3>No Pending Requests</h3>
            <p>All caught up! No new orders at the moment</p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-4 max-w-6xl mx-auto">
            {requests.map((req, index) => (
              <motion.div
                key={req.orderId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="relative rounded-xl border border-border p-3">
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <div className="relative flex flex-row items-center gap-6 p-4 bg-background rounded-lg">
                    <div className="flex-1 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">Order #{req.orderId}</span>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: getStatusColor(req.status), color: 'white' }}>
                          <Clock size={14} />
                          {req.status.toUpperCase()}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Car size={16} className="text-muted-foreground" />
                          <span>Vehicle ID: {req.carId}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User size={16} className="text-muted-foreground" />
                          <span className="truncate">{req.customerEmail}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-muted-foreground" />
                          <span>{new Date(req.requestedAt).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign size={16} className="text-muted-foreground" />
                          <span style={{ color: getPaymentColor(req.paymentStatus) }}>
                            {req.paymentStatus.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 flex-shrink-0">
                  {req.status === 'ASSIGNED' && (
                    <>
                      <motion.button 
                        className="accept-btn"
                        onClick={() => handleAccept(req.orderId)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <CheckCircle size={16} />
                        Accept Order
                      </motion.button>
                      <motion.button 
                        className="decline-btn"
                        onClick={() => handleDecline(req.orderId)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <X size={16} />
                        Decline
                      </motion.button>
                    </>
                  )}

                  {req.status !== 'ASSIGNED' && (
                    <>
                      <motion.button 
                        className="chat-btn"
                        onClick={() => openChat(req)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{ position: 'relative' }}
                      >
                        <MessageCircle size={16} />
                        Chat with Customer
                        {unreadCounts[req.orderId] > 0 && (
                          <span className="notification-badge">
                            {unreadCounts[req.orderId]}
                          </span>
                        )}
                      </motion.button>
                      {req.status === 'ACCEPTED' && (
                        <motion.button 
                          className="complete-btn"
                          onClick={() => openServiceModal(req, 'start')}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Camera size={16} />
                          Upload Start Images
                        </motion.button>
                      )}
                      {req.paymentStatus === 'succeeded' && req.status === 'ACCEPTED' && (
                        <motion.button 
                          className="complete-btn"
                          onClick={() => openServiceModal(req, 'done')}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Camera size={16} />
                          Upload Done Images & Complete
                        </motion.button>
                      )}
                    </>
                  )}
                </div>
                </div>
              </div>
              </motion.div>
            ))}
          </div>
        )}
        
        {selectedOrder && (
          <OrderChat 
            orderId={selectedOrder.orderId.toString()}
            receiverId={selectedOrder.customerEmail}
            isOpen={chatOpen}
            onClose={() => {
              setChatOpen(false);
              setSelectedOrder(null);
            }}
            onNewMessage={(count) => handleNewMessage(selectedOrder.orderId.toString(), count)}
          />
        )}
        
        {showServiceModal && selectedOrder && (
          <ServiceImageModal 
            orderId={selectedOrder.orderId.toString()}
            type={serviceModalType}
            onClose={() => {
              setShowServiceModal(false);
              setSelectedOrder(null);
            }}
            onComplete={() => {
              if (serviceModalType === 'done') {
                handleMarkAsCompleted(selectedOrder.orderId);
              }
              setShowServiceModal(false);
              setSelectedOrder(null);
            }}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

const ServiceImageModal: React.FC<{ 
  orderId: string; 
  type: 'start' | 'done';
  onClose: () => void;
  onComplete: () => void;
}> = ({ orderId, type, onClose, onComplete }) => {
  const handleImageUpload = async (file: File) => {
    try {
      await mediaService.uploadServiceImage(file, orderId, type === 'start' ? 'before' : 'after');
      toast.success(`${type === 'start' ? 'Start' : 'Completion'} image uploaded successfully`);
      if (type === 'done') {
        onComplete();
      }
    } catch (error) {
      toast.error(`Failed to upload ${type} image`);
    }
  };

  return (
    <div className="service-modal-overlay">
      <div className="service-modal">
        <div className="service-modal-header">
          <h3 className="service-modal-title">
            Upload {type === 'start' ? 'Service Start' : 'Service Completion'} Image
          </h3>
          <button onClick={onClose} className="service-modal-close">
            ×
          </button>
        </div>
        
        <div className="service-modal-content">
          <ImageUpload
            onUpload={handleImageUpload}
            type="service"
          />
          <p className="service-modal-description">
            {type === 'start' ? 'Take a photo before starting the service' : 'Take a photo after completing the service'}
          </p>
        </div>
        
        <div className="service-modal-actions">
          <button
            onClick={onClose}
            className="service-modal-cancel"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default WasherPendingRequests;