import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { History, Car, User, Calendar, CheckCircle, Star, RotateCcw, Hash, FileText, Eye, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import DashboardLayout from '../../componenets/Layouts/DashboardLayout';
import ReviewModal from '../../componenets/Review/ReviewModal';
import bookingAxios from '../../api/BookingService';
import axios from '../../api/axiosInstance';
import { toast } from 'react-toastify';
import '../../styles/BookingList.css';
import reviewInstance from '../../api/reviewInstance';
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
}

const PastBookings = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>('');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<number>(0);
  const [orderReviews, setOrderReviews] = useState<{[key: number]: any}>({});

  useEffect(() => {
    // Get user role from token
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        setUserRole(decoded.role || 'CUSTOMER');
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }

    bookingAxios.get('/past')
      .then(async (res) => {
        setOrders(res.data);
        
        // Fetch reviews for each order
        const reviews: {[key: number]: any} = {};
        for (const order of res.data) {
          try {
            const reviewRes = await reviewInstance.get(`/order/${order.id}`);
            if (reviewRes.data && reviewRes.data.length > 0) {
              reviews[order.id] = reviewRes.data[0];
            }
          } catch (error) {
            // No review exists for this order
          }
        }
        setOrderReviews(reviews);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching past bookings:', err);
        setLoading(false);
      });
  }, []);

  const handleDeleteReview = async (orderId: number) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewInstance.delete(`/order/${orderId}`);
        // Remove review from state
        const updatedReviews = { ...orderReviews };
        delete updatedReviews[orderId];
        setOrderReviews(updatedReviews);
        toast.success('Review deleted successfully');
      } catch (error) {
        console.error('Error deleting review:', error);
        toast.error('Failed to delete review');
      }
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading booking history...</p>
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
            <History size={32} />
          </div>
          <h1>Booking History</h1>
          <p>Review your completed services</p>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div 
            className="empty-state"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="empty-icon">
              <History size={64} />
            </div>
            <h3>No Booking History</h3>
            <p>You haven't completed any bookings yet</p>
            <Link to="/booking/create">
              <motion.button 
                className="empty-action-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Your First Service
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-4 max-w-6xl mx-auto">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="relative rounded-xl border border-border p-3">
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <div className="relative flex flex-row items-center gap-6 p-4 bg-background rounded-lg">
                    <div className="flex-1 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">Order #{order.id}</span>
                        <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          <CheckCircle size={14} />
                          COMPLETED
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
                            <span>{new Date(order.scheduledTime).toLocaleDateString()}</span>
                          </div>
                        )}
                        {order.washerEmail && (
                          <div className="flex items-center gap-2">
                            <User size={16} className="text-muted-foreground" />
                            <span className="truncate">{order.washerEmail}</span>
                          </div>
                        )}
                      </div>
                    </div>

                <div className="flex flex-col gap-2 flex-shrink-0">
                  {userRole === 'WASHER' ? (
                    <>
                      <motion.button 
                        className="view-details-btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Eye size={16} />
                        View Details
                      </motion.button>
                      <Link to="/washer/invoice">
                        <motion.button 
                          className="invoice-btn"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <FileText size={16} />
                          Generate Invoice
                        </motion.button>
                      </Link>
                    </>
                  ) : (
                    <>
                      {orderReviews[order.id] ? (
                        <div className="review-display">
                          <div className="review-header">
                            <div className="review-rating">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                  key={star} 
                                  size={16} 
                                  className={star <= orderReviews[order.id].rating ? 'star-filled' : 'star-empty'}
                                />
                              ))}
                              <span className="rating-value">({orderReviews[order.id].rating}/5)</span>
                            </div>
                            <div className="review-actions">
                              <button 
                                className="edit-review-btn"
                                onClick={() => {
                                  setSelectedOrderId(order.id);
                                  setReviewModalOpen(true);
                                }}
                                title="Edit Review"
                              >
                                <Edit size={14} />
                              </button>
                              <button 
                                className="delete-review-btn"
                                onClick={() => handleDeleteReview(order.id)}
                                title="Delete Review"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                          {orderReviews[order.id].comment && (
                            <p className="review-comment">"{orderReviews[order.id].comment}"</p>
                          )}
                        </div>
                      ) : (
                        <motion.button 
                          className="rate-btn"
                          onClick={() => {
                            setSelectedOrderId(order.id);
                            setReviewModalOpen(true);
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Star size={16} />
                          Rate Service
                        </motion.button>
                      )}
                      <Link to="/booking/create">
                        <motion.button 
                          className="rebook-btn"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <RotateCcw size={16} />
                          Book Again
                        </motion.button>
                      </Link>
                    </>
                  )}
                </div>
                </div>
              </div>
              </motion.div>
            ))}
          </div>
        )}
        
        <ReviewModal
          isOpen={reviewModalOpen}
          onClose={() => setReviewModalOpen(false)}
          orderId={selectedOrderId}
          existingReview={orderReviews[selectedOrderId]}
        />
      </div>
    </DashboardLayout>
  );
};

export default PastBookings;