// components/ChatContainer.tsx
import React from 'react';

interface ChatContainerProps {
  children: React.ReactNode;
}

const ChatContainer: React.FC<ChatContainerProps> = ({ children }) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth">
      <div className="max-w-3xl mx-auto">
        {children}
      </div>
    </div>
  );
};

export default ChatContainer;