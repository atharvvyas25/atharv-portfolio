'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, SendHorizontal, Loader2 } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  isLoading,
}) => {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isLoading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  return (
    <div className="space-y-2">
      <form
        onSubmit={handleSubmit}
        className="relative flex items-center bg-white border border-neutral-300 rounded-full shadow-card focus-within:border-brand-purple focus-within:ring-2 focus-within:ring-brand-purple/20 transition-all p-1.5 sm:p-2"
      >
        <div className="pl-3 pr-2 text-brand-purple">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything about Atharv’s projects, tech stack, or career..."
          disabled={isLoading}
          className="w-full bg-transparent text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none px-1"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-all shrink-0 ${
            input.trim() && !isLoading
              ? 'bg-brand-purple text-white hover:bg-purple-700 shadow-xs'
              : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
          }`}
          aria-label="Send message"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <SendHorizontal className="w-4 h-4" />
          )}
        </button>
      </form>

      <p className="text-[11px] text-center text-text-muted font-sans">
        Answers are verified against Atharv’s official portfolio and public project documentation.
      </p>
    </div>
  );
};
