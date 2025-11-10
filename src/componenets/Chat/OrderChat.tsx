import React, { useState, useEffect, useRef } from 'react';
import { useWebSocket } from '../../hooks/useWebSocket';
import { Send, MessageCircle, X, User } from 'lucide-react';
import '../../styles/OrderChat.css';

interface OrderChatProps {
  orderId: string;
  receiverId: string;
  isOpen: boolean;
  onClose: () => void;
  onNewMessage?: (count: number) => void;
}

export const OrderChat: React.FC<OrderChatProps> = ({ 
  orderId, 
  receiverId, 
  isOpen, 
  onClose,
  onNewMessage 
}) => {
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [connected, setConnected] = useState(true);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUserId = localStorage.getItem('userId');

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      loadMessages();
      const interval = setInterval(loadMessages, 2000); // Poll every 2 seconds
      return () => clearInterval(interval);
    }
  }, [isOpen, orderId]);

  const loadMessages = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/chat/${orderId}/history`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        const prevCount = messages.length;
        setMessages(data);
        
        // Notify about unread messages
        if (!isOpen && data.length > prevCount) {
          const unreadCount = data.filter((msg: any) => 
            msg.senderId !== currentUserId && !msg.isRead
          ).length;
          onNewMessage?.(unreadCount);
        }
      }
    } catch (error) {
      console.error('Failed to load messages:', error);
      setMessages([]);
    }
  };

  const sendMessage = async (message: string, receiverId: string) => {
    if (!message.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8080/api/chat/${orderId}/send`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          orderId,
          senderId: localStorage.getItem('userId') || 'anonymous',
          receiverId,
          message: message.trim(),
          type: 'TEXT'
        })
      });
      
      if (response.ok) {
        loadMessages(); // Refresh messages
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async () => {
    try {
      await fetch(`http://localhost:8080/api/chat/${orderId}/read`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `userId=${localStorage.getItem('userId')}`
      });
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = () => {
    if (inputMessage.trim()) {
      sendMessage(inputMessage, receiverId);
      setInputMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="chat-modal-overlay" onClick={onClose}>
      <div className="chat-modal" onClick={(e) => e.stopPropagation()}>
        <div className="chat-header">
          <div className="chat-header-content">
            <MessageCircle size={20} />
            <span className="chat-header-title">Order Chat</span>
            <div className={`connection-status ${connected ? 'connected' : 'disconnected'}`} />
          </div>
          <button onClick={onClose} className="chat-close-btn">
            <X size={20} />
          </button>
        </div>
        
        <div className="chat-messages">
          {messages.length === 0 ? (
            <div className="chat-empty-state">
              <MessageCircle size={32} className="chat-empty-icon" />
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`chat-message ${msg.senderId === currentUserId ? 'sent' : 'received'}`}
              >
                {msg.type === 'SYSTEM' ? (
                  <div className="chat-message system">
                    {msg.message}
                  </div>
                ) : (
                  <>
                    <div className={`message-bubble ${msg.senderId === currentUserId ? 'sent' : 'received'}`}>
                      <p className="message-text">{msg.message}</p>
                    </div>
                    <div className={`message-meta ${msg.senderId === currentUserId ? 'sent' : 'received'}`}>
                      {msg.senderId !== currentUserId && (
                        <User size={12} />
                      )}
                      <span>
                        {new Date(msg.timestamp).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                      {msg.senderId === currentUserId && (
                        <span className={`read-status ${msg.isRead ? '' : 'unread'}`}>
                          {msg.isRead ? '✓✓' : '✓'}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="chat-input-area">
          <div className="chat-input-container">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="chat-input"
              disabled={false}
            />
            <button
              onClick={handleSend}
              disabled={!inputMessage.trim()}
              className="chat-send-btn"
            >
              <Send size={16} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};