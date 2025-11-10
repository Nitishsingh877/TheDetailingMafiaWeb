import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, DollarSign, User, Download, Eye, Edit, Trash2, Plus } from 'lucide-react';
import DashboardLayout from '../../componenets/Layouts/DashboardLayout';
import axios from '../../api/axiosInstance';
import { toast } from 'react-toastify';
import '../../styles/InvoiceHistory.css';
import washerServiceAxios from '../../api/WasherService';

interface Invoice {
  id: number;
  orderId: number;
  customerEmail: string;
  amount: number;
  createdAt: string;
  status: string;
}

const InvoiceHistory: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const response = await washerServiceAxios.get('/invoices');
      setInvoices(response.data);
    } catch (error) {
      console.error('Error fetching invoices:', error);
      toast.error('Failed to load invoices');
    } finally {
      setLoading(false);
    }
  };

  const downloadInvoice = async (invoiceId: number) => {
    try {
      const response = await axios.get(`/api/washers/invoices/${invoiceId}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${invoiceId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success('Invoice downloaded successfully');
    } catch (error) {
      console.error('Error downloading invoice:', error);
      toast.error('Failed to download invoice');
    }
  };

  const viewInvoice = (invoiceId: number) => {
    toast.info(`Viewing invoice #${invoiceId}`);
  };

  const editInvoice = (invoiceId: number) => {
    toast.info(`Editing invoice #${invoiceId}`);
  };

  const deleteInvoice = async (invoiceId: number) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await axios.delete(`/api/washers/invoices/${invoiceId}`);
        setInvoices(invoices.filter(inv => inv.id !== invoiceId));
        toast.success('Invoice deleted successfully');
      } catch (error) {
        console.error('Error deleting invoice:', error);
        toast.error('Failed to delete invoice');
      }
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading invoices...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="invoice-history-container">
        <motion.div 
          className="invoice-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-content">
            <div className="header-info">
              <div className="header-icon">
                <FileText size={32} />
              </div>
              <div>
                <h1>Invoice History</h1>
                <p>Manage and track your generated invoices</p>
              </div>
            </div>
            <motion.button 
              className="create-invoice-btn"
              onClick={() => window.location.href = '/washer/invoice'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus size={20} />
              Create Invoice
            </motion.button>
          </div>
        </motion.div>

        {invoices.length === 0 ? (
          <motion.div 
            className="empty-state"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="empty-icon">
              <FileText size={64} />
            </div>
            <h3>No Invoices Found</h3>
            <p>You haven't generated any invoices yet</p>
          </motion.div>
        ) : (
          <div className="invoices-grid">
            {invoices.map((invoice, index) => (
              <motion.div
                key={invoice.id}
                className="invoice-card modern"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -2, boxShadow: "0 12px 30px rgba(0,0,0,0.1)" }}
              >
                <div className="invoice-header">
                  <div className="invoice-info">
                    <div className="invoice-icon">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h3>Invoice #{invoice.id}</h3>
                      <span className={`status-badge ${invoice.status?.toLowerCase() || 'pending'}`}>
                        {invoice.status || 'Pending'}
                      </span>
                    </div>
                  </div>
                  <div className="invoice-amount">
                    <span className="amount">${invoice.amount}</span>
                  </div>
                </div>

                <div className="invoice-details">
                  <div className="detail-item">
                    <User size={16} />
                    <div>
                      <label>Customer</label>
                      <span>{invoice.customerEmail}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <Calendar size={16} />
                    <div>
                      <label>Created</label>
                      <span>{new Date(invoice.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="invoice-actions">
                  <button 
                    className="action-btn view"
                    onClick={() => viewInvoice(invoice.id)}
                    title="View Invoice"
                  >
                    <Eye size={16} />
                  </button>
                  <button 
                    className="action-btn edit"
                    onClick={() => editInvoice(invoice.id)}
                    title="Edit Invoice"
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    className="action-btn download"
                    onClick={() => downloadInvoice(invoice.id)}
                    title="Download Invoice"
                  >
                    <Download size={16} />
                  </button>
                  <button 
                    className="action-btn delete"
                    onClick={() => deleteInvoice(invoice.id)}
                    title="Delete Invoice"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))
          }
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default InvoiceHistory;