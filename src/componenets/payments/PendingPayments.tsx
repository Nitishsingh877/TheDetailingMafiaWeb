import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, DollarSign, Clock, AlertCircle, ExternalLink } from 'lucide-react';
import paymentApi from '../../api/PaymentsApi';
import '../../styles/PaymentCard.css';
import DashboardLayout from '../Layouts/DashboardLayout';
import { jwtDecode } from 'jwt-decode';

interface Payment {
  paymentId: string;
  orderId: number;
  amount: number;
  paymentUrl: string;
  status: string;
}

const PendingPayments: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  if (!token) {
    return (
      <DashboardLayout>
        <div className="error-container">
          <p className="error-message">Authentication required</p>
        </div>
      </DashboardLayout>
    );
  }

  const decoded: any = jwtDecode(token);
  const userEmail = decoded.sub;

  useEffect(() => {
    const fetchPendingPayments = async () => {
      try {
        const res = await paymentApi.get(`/pending`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const responseData = res.data;
        if (Array.isArray(responseData)) {
          setPayments(responseData);
        } else {
          setPayments([]);
        }
      } catch (error) {
        console.error("Failed to fetch pending payments", error);
        setPayments([]);
      } finally {
        setLoading(false);
      }
    };

    if (userEmail) fetchPendingPayments();
  }, [userEmail, token]);

  const handlePay = (url: string) => {
    window.location.href = url;
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading pending payments...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="payment-container modern">
        <motion.div 
          className="payment-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-icon">
            <CreditCard size={32} />
          </div>
          <h1>Pending Payments</h1>
          <p>Complete your outstanding payments</p>
        </motion.div>

        {payments.length === 0 ? (
          <motion.div 
            className="empty-state"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="empty-icon">
              <CreditCard size={64} />
            </div>
            <h3>All Payments Complete!</h3>
            <p>Great news! You have no outstanding payments. All your car detailing services are fully paid.</p>
          </motion.div>
        ) : (
          <div className="payments-grid">
            {payments.map((payment, index) => (
              <motion.div
                key={payment.paymentId}
                className="payment-card modern"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              >
                <div className="payment-header-card">
                  <div className="payment-id">
                    <span>Order #{payment.orderId}</span>
                  </div>
                  <div className="status-badge pending">
                    <Clock size={16} />
                    {payment.status}
                  </div>
                </div>

                <div className="payment-content">
                  <div className="amount-section">
                    <DollarSign size={24} className="amount-icon" />
                    <div className="amount-details">
                      <label>Amount Due</label>
                      <span className="amount">${payment.amount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="payment-info">
                    <div className="info-item">
                      <AlertCircle size={16} />
                      <span>Complete payment to finalize your car detailing service</span>
                    </div>
                    <div className="payment-benefits">
                      <div className="benefit-item">
                        <span>✓ Instant confirmation</span>
                      </div>
                      <div className="benefit-item">
                        <span>✓ Secure encrypted payment</span>
                      </div>
                      <div className="benefit-item">
                        <span>✓ Email receipt provided</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="payment-actions">
                  <motion.button 
                    className="pay-btn modern"
                    onClick={() => handlePay(payment.paymentUrl)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <CreditCard size={18} />
                    Pay Securely
                    <ExternalLink size={16} />
                  </motion.button>
                  <div className="payment-security">
                    <span>🔒 Secure Payment via Stripe</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default PendingPayments;