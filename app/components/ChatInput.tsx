// components/ChatInput.tsx
import React, { useState, KeyboardEvent, FormEvent } from 'react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled = false }) => {
  const [input, setInput] = useState<string>('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="flex space-x-3 items-end">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              disabled={disabled}
              placeholder={disabled ? "AI is thinking..." : "Type your message... (Press Enter to send)"}
              rows={1}
              className={`
                w-full px-4 py-3 pr-12 text-gray-700 bg-gray-50 border border-gray-300 
                rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                resize-none transition-all duration-200
                ${disabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-white'}
              `}
              style={{ minHeight: '52px', maxHeight: '120px' }}
            />
            <button
              type="submit"
              disabled={!input.trim() || disabled}
              className={`
                absolute right-2 bottom-2 p-2 rounded-lg transition-all duration-200
                ${input.trim() && !disabled
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg active:scale-95'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
        <p className="text-xs text-gray-400 mt-2 text-center">
          AI Service Agent • Demo Mode — Connect to API for live responses
        </p>
      </div>
    </div>
  );
};

export default ChatInput;