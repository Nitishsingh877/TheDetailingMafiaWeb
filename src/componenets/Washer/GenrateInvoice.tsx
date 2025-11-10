import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, DollarSign, Hash, Calendar, CheckCircle } from 'lucide-react';
import washerapi from '../../api/WasherService';
import '../../styles/GenrateInvoice.css';
import DashboardLayout from '../Layouts/DashboardLayout';

interface InvoiceResponse {
  orderId: number;
  amount: number;
  timestamp: string;
  paymentId: string;
  clientSecret: string;
}

const GenerateInvoice: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [amount, setAmount] = useState('');
  const [invoice, setInvoice] = useState<InvoiceResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const token = localStorage.getItem("token");
      const response = await washerapi.post<InvoiceResponse>(
        `/invoice`,
        { orderId: parseInt(orderId), amount: parseFloat(amount) },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setInvoice(response.data);
      setOrderId('');
      setAmount('');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data || 'Failed to generate invoice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="invoice-container modern">
        <motion.div 
          className="invoice-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-icon">
            <FileText size={32} />
          </div>
          <h1>Generate Invoice</h1>
          <p>Create payment invoices for completed services</p>
        </motion.div>

        <div className="invoice-content">
          <motion.div 
            className="invoice-form-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="invoice-form modern">
              <div className="form-group">
                <label>
                  <Hash size={20} />
                  Order ID
                </label>
                <input
                  type="number"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Enter order ID"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <DollarSign size={20} />
                  Amount (USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter service amount"
                  required
                />
              </div>

              <motion.button 
                type="submit" 
                disabled={loading}
                className="generate-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <FileText size={20} />
                    Generate Invoice
                  </>
                )}
              </motion.button>
            </form>

            {error && (
              <motion.div 
                className="error-message"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}
          </motion.div>

          {invoice && (
            <motion.div 
              className="invoice-success"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="success-header">
                <CheckCircle size={48} className="success-icon" />
                <h3>Invoice Generated Successfully!</h3>
              </div>

              <div className="invoice-details">
                <div className="detail-row">
                  <Hash size={18} />
                  <div>
                    <label>Order ID</label>
                    <span>#{invoice.orderId}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <DollarSign size={18} />
                  <div>
                    <label>Amount</label>
                    <span>${invoice.amount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <Calendar size={18} />
                  <div>
                    <label>Generated At</label>
                    <span>
                      {invoice.timestamp 
                        ? new Date(invoice.timestamp + 'Z').toLocaleString() 
                        : 'N/A'}
                    </span>
                  </div>
                </div>

                <div className="detail-row">
                  <FileText size={18} />
                  <div>
                    <label>Payment ID</label>
                    <span className="payment-id">{invoice.paymentId}</span>
                  </div>
                </div>
              </div>

              <div className="success-message">
                <p>✅ Customer can now pay this invoice from their dashboard</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default GenerateInvoice;