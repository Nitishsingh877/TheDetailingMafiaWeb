import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Paperclip, FileText, Upload, Mic, MicOff, Volume2 } from 'lucide-react';
import axios from 'axios';
import { speechService } from '../../api/SpeechService';
import { useSpeechRecording } from '../../hooks/useSpeechRecording';
import './Chatbot.css';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const getWelcomeMessage = () => {
    switch(chatMode) {
      case 'smart':
        return "Hi! I'm your smart assistant. I can help you book services, manage orders, and more!";
      case 'rag':
        return "Hello! I can answer questions about uploaded documents. Upload a file to get started!";
      case 'simple':
        return "Hi! I'm here to answer your general questions about car detailing.";
      default:
        return "Hi! I'm your Detailing Mafia assistant. How can I help you today?";
    }
  };

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [chatMode, setChatMode] = useState<'smart' | 'rag' | 'simple'>(localStorage.getItem('token') ? 'smart' : 'simple');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isRecording, audioLevel, startRecording, stopRecording } = useSpeechRecording();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    setMessages([{
      id: 1,
      text: getWelcomeMessage(),
      isUser: false,
      timestamp: new Date()
    }]);
  }, [chatMode]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      let response;
      const token = localStorage.getItem('token');
      
      if (chatMode === 'smart' && token) {
        response = await axios.post('http://localhost:8080/api/ai/chat', {
          message: inputValue,
          token: token
        });
      } else if (chatMode === 'rag') {
        response = await axios.get(`http://localhost:8080/api/ai/answer?query=${encodeURIComponent(inputValue)}`);
      } else {
        const userId = localStorage.getItem('email') || 'anonymous';
        const sessionId = 'user_' + userId;
        response = await axios.post(`http://localhost:8080/api/ai/vertex-chat?message=${encodeURIComponent(inputValue)}&sessionId=${sessionId}`);
      }
      
      const botMessage: Message = {
        id: Date.now() + 1,
        text: response.data,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.log(error);
      
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStopRecording = async () => {
    setIsLoading(true);
    try {
      const text = await stopRecording();
      if (text) {
        setInputValue(text);
      }
    } catch (error) {
      console.error('Speech to text error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextToSpeech = async (text: string) => {
    try {
      await speechService.textToSpeech(text);
    } catch (error) {
      console.error('Text to speech error:', error);
    }
  };



  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['text/plain', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      const errorMessage: Message = {
        id: Date.now(),
        text: "Please upload only text (.txt) or PDF files.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      return;
    }

    setUploadingFile(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      let response;
      if (file.type === 'application/pdf') {
        response = await axios.post(`http://localhost:8080/api/ai/order/ingest-pdf`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        const text = await file.text();
        response = await axios.post(`http://localhost:8080/api/ai/order/ingest-text`, null, {
          params: { text, filename: file.name }
        });
      }

      const successMessage: Message = {
        id: Date.now(),
        text: `✅ File "${file.name}" uploaded successfully! I can now answer questions about its content.`,
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, successMessage]);
    } catch (error) {
      console.log(error);
      
      const errorMessage: Message = {
        id: Date.now(),
        text: "Failed to upload file. Please try again.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setUploadingFile(false);
      setShowFileUpload(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="chatbot-container">
      {!isOpen && (
        <button 
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
        >
          <MessageCircle size={24} />
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">
          <div className={`chatbot-header ${chatMode}`}>
            <div className="header-info">
              <Bot size={20} />
              <span>Detailing Assistant</span>
            </div>
            <div className="mode-toggle">
              {localStorage.getItem('token') && (
                <button 
                  className={`mode-btn ${chatMode === 'smart' ? 'active' : ''}`}
                  onClick={() => setChatMode('smart')}
                  title="Smart Assistant - Book services, manage orders"
                >
                  🧠
                </button>
              )}
              {localStorage.getItem('token') && (
                <button 
                  className={`mode-btn ${chatMode === 'rag' ? 'active' : ''}`}
                  onClick={() => setChatMode('rag')}
                  title="Document Search - Ask about uploaded files"
                >
                  📚
                </button>
              )}
              <button 
                className={`mode-btn ${chatMode === 'simple' ? 'active' : ''}`}
                onClick={() => setChatMode('simple')}
                title="Simple AI - General questions"
              >
                💬
              </button>
            </div>
            <button 
              className="close-btn"
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message) => (
              <div 
                key={message.id}
                className={`message ${message.isUser ? 'user' : 'bot'}`}
              >
                <div className="message-avatar">
                  {message.isUser ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className="message-content">
                  <p>{message.text}</p>
                  <div className="message-actions">
                    {!message.isUser && (
                      <button 
                        className="speech-btn"
                        onClick={() => handleTextToSpeech(message.text)}
                        title="Listen to message"
                      >
                        <Volume2 size={14} />
                      </button>
                    )}
                    <span className="message-time">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message bot">
                <div className="message-avatar">
                  <Bot size={16} />
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input">
            <div className="input-wrapper">
              {chatMode === 'rag' && (
                <button 
                  className="file-btn"
                  onClick={() => setShowFileUpload(!showFileUpload)}
                  disabled={isLoading || uploadingFile}
                  title="Upload file"
                >
                  <Paperclip size={18} />
                </button>
              )}
              <div className="mic-container">
                <button 
                  className={`mic-btn ${isRecording ? 'recording' : ''}`}
                  onClick={isRecording ? handleStopRecording : startRecording}
                  disabled={isLoading || uploadingFile}
                  title={isRecording ? 'Stop recording' : 'Start voice recording'}
                >
                  {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
                {isRecording && (
                  <div className="audio-visualizer">
                    <div 
                      className="audio-bar"
                      style={{ height: `${Math.max(4, audioLevel * 40)}px` }}
                    />
                    <div 
                      className="audio-bar"
                      style={{ height: `${Math.max(4, audioLevel * 35)}px` }}
                    />
                    <div 
                      className="audio-bar"
                      style={{ height: `${Math.max(4, audioLevel * 45)}px` }}
                    />
                    <div 
                      className="audio-bar"
                      style={{ height: `${Math.max(4, audioLevel * 30)}px` }}
                    />
                  </div>
                )}
              </div>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                disabled={isLoading || uploadingFile}
              />
              <button 
                onClick={sendMessage}
                disabled={!inputValue.trim() || isLoading || uploadingFile}
                className="send-btn"
              >
                <Send size={18} />
              </button>
            </div>
            
            {showFileUpload && (
              <div className="file-upload-area">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.pdf"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
                <div className="upload-options">
                  <button 
                    className="upload-option"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingFile}
                  >
                    <FileText size={16} />
                    <span>{uploadingFile ? 'Uploading...' : 'Upload Text/PDF'}</span>
                  </button>
                </div>
                <p className="upload-hint">Upload .txt or .pdf files to enhance my knowledge</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;