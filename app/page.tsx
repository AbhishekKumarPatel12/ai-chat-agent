// app/agent/page.tsx
'use client';

import React, { useState, useRef, useEffect } from 'react';
import ChatContainer from './components/hatContainer';
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AgentPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! I\'m your AI Service Agent. How can I help you today?' }
  ]);
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const simulateAIReply = (userMessage: string) => {
    setLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      let replyText = '';
      
      // Simple conversation logic for demonstration
      if (userMessage.toLowerCase().includes('solar') || userMessage.toLowerCase().includes('installation')) {
        replyText = "Sure! I can help with solar installation. Please provide your name and preferred contact number, and I'll have a specialist reach out to you.";
      } else if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
        replyText = "Hello! How can I assist you today? I can help with solar installation inquiries, technical support, or general questions.";
      } else if (userMessage.toLowerCase().includes('price') || userMessage.toLowerCase().includes('cost')) {
        replyText = "The cost of solar installation varies based on your energy needs, roof size, and location. Could you provide more details so I can give you a better estimate?";
      } else if (userMessage.toLowerCase().includes('thank')) {
        replyText = "You're welcome! Feel free to reach out if you have any more questions. Have a great day!";
      } else {
        replyText = "Thank you for your message. I'm here to help with any questions about solar installation or our services. Could you provide more details so I can assist you better?";
      }
      
      setMessages(prev => [...prev, { role: 'assistant', content: replyText }]);
      setLoading(false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds for realism
  };

  const handleSendMessage = (message: string) => {
    if (!message.trim() || loading) return;
    
    // Add user message
    const userMessageObj: Message = { role: 'user', content: message };
    setMessages(prev => [...prev, userMessageObj]);
    
    // Simulate AI response
    simulateAIReply(message);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">AI Service Agent</h1>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-hidden">
        <div className="max-w-4xl mx-auto h-full flex flex-col">
          <ChatContainer>
            {messages.map((message, index) => (
              <MessageBubble
                key={index}
                role={message.role}
                content={message.content}
              />
            ))}
            {loading && (
              <div className="flex justify-start mb-4">
                <div className="bg-gray-200 rounded-2xl rounded-bl-none px-5 py-3 max-w-[80%]">
                  <div className="flex space-x-2 items-center">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </ChatContainer>
          
          <ChatInput onSendMessage={handleSendMessage} disabled={loading} />
        </div>
      </main>
    </div>
  );
}