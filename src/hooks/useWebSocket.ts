import { useState, useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

interface ChatMessage {
  id?: number;
  orderId: string;
  senderId: string;
  receiverId: string;
  message: string;
  type: 'TEXT' | 'IMAGE' | 'SYSTEM';
  timestamp: string;
  isRead: boolean;
}

export const useWebSocket = (orderId: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [connected, setConnected] = useState(false);
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws-chat'),
      connectHeaders: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      onConnect: () => {
        setConnected(true);
        client.subscribe(`/topic/chat/${orderId}`, (message) => {
          const chatMessage: ChatMessage = JSON.parse(message.body);
          setMessages(prev => [...prev, chatMessage]);
        });
        
        // Join chat room
        client.publish({
          destination: `/app/chat.join/${orderId}`,
          body: JSON.stringify({
            orderId,
            senderId: localStorage.getItem('userId') || 'anonymous',
            message: '',
            type: 'SYSTEM'
          })
        });
      },
      onDisconnect: () => setConnected(false),
      onStompError: (frame) => {
        console.error('STOMP error:', frame);
      }
    });

    client.activate();
    clientRef.current = client;

    // Load chat history
    loadChatHistory();

    return () => {
      if (clientRef.current) {
        clientRef.current.deactivate();
      }
    };
  }, [orderId]);

  const loadChatHistory = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/chat/${orderId}/history`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const history = await response.json();
      setMessages(history);
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const sendMessage = (message: string, receiverId: string) => {
    if (clientRef.current && connected && message.trim()) {
      const chatMessage: ChatMessage = {
        orderId,
        senderId: localStorage.getItem('userId') || 'anonymous',
        receiverId,
        message: message.trim(),
        type: 'TEXT',
        timestamp: new Date().toISOString(),
        isRead: false
      };

      clientRef.current.publish({
        destination: `/app/chat.send/${orderId}`,
        body: JSON.stringify(chatMessage)
      });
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
      console.error('Failed to mark messages as read:', error);
    }
  };

  return { 
    messages, 
    connected, 
    sendMessage, 
    markAsRead,
    loadChatHistory 
  };
};