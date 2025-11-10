import { motion } from 'framer-motion';
import { XCircle, RefreshCw, Home, HelpCircle, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import "../../styles/PaymentFailed.css";

const PaymentFailed = () => {
  const handleRetryPayment = () => {
    window.history.back();
  };

  return (
    <div className="payment-result-container failed">
      <motion.div 
        className="result-card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div 
          className="failed-icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <XCircle size={80} />
        </motion.div>

        <motion.div 
          className="result-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h1>Payment Failed</h1>
          <p className="result-message">
            We couldn't process your payment. This could be due to insufficient funds, 
            card issues, or network problems.
          </p>
        </motion.div>

        <motion.div 
          className="troubleshooting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3>Common solutions:</h3>
          <div className="solutions-list">
            <div className="solution-item">
              <CreditCard size={18} />
              <span>Check your card details and try again</span>
            </div>
            <div className="solution-item">
              <RefreshCw size={18} />
              <span>Ensure sufficient funds are available</span>
            </div>
            <div className="solution-item">
              <HelpCircle size={18} />
              <span>Contact your bank if issues persist</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="action-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.button 
            className="primary-action retry"
            onClick={handleRetryPayment}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw size={18} />
            Try Again
          </motion.button>
          <Link to="/payments/pending">
            <motion.button 
              className="secondary-action"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <CreditCard size={18} />
              View Pending Payments
            </motion.button>
          </Link>
          <Link to="/dashboard/customer">
            <motion.button 
              className="tertiary-action"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Home size={18} />
              Go to Dashboard
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PaymentFailed;