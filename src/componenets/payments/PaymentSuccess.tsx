import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Home, Calendar, Mail } from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import Paymentapi from '../../api/PaymentsApi';
import '../../styles/PaymentSuccess.css';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState('Confirming your payment...');
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const paymentId = searchParams.get('paymentId');

  useEffect(() => {
    if (paymentId) {
      Paymentapi.post(`/confirm/${paymentId}`)
        .then(res => {
          if (res.data.status === 'SUCCESS') {
            setMessage("Payment successful! Your car detailing service is confirmed.");
            setIsSuccess(true);
          } else {
            setMessage("Payment processed but confirmation pending.");
          }
        })
        .catch(err => {
          console.error(err);
          setMessage("Failed to confirm payment. Please contact support.");
        })
        .finally(() => setLoading(false));
    }
  }, [paymentId]);

  return (
    <div className="payment-result-container success">
      <motion.div 
        className="result-card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner large"></div>
            <h2>Confirming Payment...</h2>
            <p>Please wait while we process your payment</p>
          </div>
        ) : (
          <>
            <motion.div 
              className="success-icon"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <CheckCircle size={80} />
            </motion.div>

            <motion.div 
              className="result-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h1>Payment Successful!</h1>
              <p className="result-message">{message}</p>
            </motion.div>

            {isSuccess && (
              <motion.div 
                className="next-steps"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <h3>What happens next?</h3>
                <div className="steps-list">
                  <div className="step-item">
                    <Clock size={20} />
                    <span>Your washer will begin the service shortly</span>
                  </div>
                  <div className="step-item">
                    <Mail size={20} />
                    <span>You'll receive email updates on progress</span>
                  </div>
                  <div className="step-item">
                    <CheckCircle size={20} />
                    <span>Service completion notification will be sent</span>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div 
              className="action-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link to="/booking/current">
                <motion.button 
                  className="primary-action"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Calendar size={18} />
                  View Current Bookings
                </motion.button>
              </Link>
              <Link to="/dashboard/customer">
                <motion.button 
                  className="secondary-action"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Home size={18} />
                  Go to Dashboard
                </motion.button>
              </Link>
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;