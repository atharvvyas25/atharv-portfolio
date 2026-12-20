'use client';

import React, { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChatHeader } from '@/components/chat/ChatHeader';
import { MessageBubble, ChatMessage } from '@/components/chat/MessageBubble';
import { ChatInput } from '@/components/chat/ChatInput';
import { SuggestedQuestions } from '@/components/chat/SuggestedQuestions';
import { ChatRightPanel } from '@/components/chat/ChatRightPanel';
import { Bot } from 'lucide-react';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'msg-0',
  role: 'assistant',
  content:
    "Hi there! I'm **Atharv AI** 👋 — Atharv's digital portfolio companion.\n\nYou can ask me about his **featured projects**, **engineering tech stack**, **work experience**, **hobbies & coffee**, or **how to collaborate with him**.\n\nWhat would you like to explore?",
  followups: [
    'What does Atharv do?',
    'What are his main skills?',
    'Tell me about Ledgerly',
    'How can I contact Atharv?',
  ],
  timestamp: 'Just now',
};

function ChatInner() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('query');

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialQueryHandled = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => {
      const newHistory = [...prev, userMsg];
      
      // Perform async fetch using current history
      (async () => {
        setIsLoading(true);
        try {
          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
            }),
          });

          if (!response.ok) {
            throw new Error('API response was not ok');
          }

          const data = await response.json();

          const aiMsg: ChatMessage = {
            id: `msg-${Date.now() + 1}`,
            role: 'assistant',
            content: data.reply,
            followups: data.followups || [],
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };

          setMessages((current) => [...current, aiMsg]);
        } catch (error) {
          console.error('Chat error:', error);
          const fallbackMsg: ChatMessage = {
            id: `msg-${Date.now() + 1}`,
            role: 'assistant',
            content:
              "Atharv AI had a small hiccup ☕. You can explore Atharv's projects on the [Projects Page](/projects) or reach out directly at **[vyats25@gmail.com](mailto:vyats25@gmail.com)**.",
            followups: ['What are his main skills?', 'Tell me about Ledgerly'],
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          setMessages((current) => [...current, fallbackMsg]);
        } finally {
          setIsLoading(false);
        }
      })();

      return newHistory;
    });
  }, [isLoading]);

  // Handle URL query parameter on first mount
  useEffect(() => {
    if (queryParam && !initialQueryHandled.current) {
      initialQueryHandled.current = true;
      handleSendMessage(queryParam);
    }
  }, [queryParam, handleSendMessage]);

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div className="flex flex-col gap-6 py-2">
      <ChatHeader onReset={handleReset} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Chat Stream Container (8 cols) */}
        <div className="lg:col-span-8 flex flex-col h-[650px] sm:h-[700px] bg-white border border-neutral-200/70 rounded-2xl shadow-card overflow-hidden">
          {/* Scrollable Message Thread */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onSelectPrompt={handleSendMessage}
              />
            ))}

            {/* Thinking / Typing indicator */}
            {isLoading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center text-white shrink-0 shadow-xs mt-1">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3.5 rounded-2xl bg-neutral-100 rounded-tl-sm flex items-center gap-1.5 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-brand-purple animate-bounce" />
                  <span
                    className="w-2 h-2 rounded-full bg-brand-purple animate-bounce"
                    style={{ animationDelay: '0.15s' }}
                  />
                  <span
                    className="w-2 h-2 rounded-full bg-brand-purple animate-bounce"
                    style={{ animationDelay: '0.3s' }}
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Interactive Input Bar */}
          <div className="p-3 sm:p-4 bg-app-subtle/50 border-t border-neutral-200/60 space-y-3">
            <SuggestedQuestions
              onSelectPrompt={handleSendMessage}
              disabled={isLoading}
            />
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          </div>
        </div>

        {/* Right Info Panel (4 cols desktop, hidden on mobile) */}
        <div className="hidden lg:block lg:col-span-4">
          <ChatRightPanel onSelectTopic={handleSendMessage} />
        </div>
      </div>
    </div>
  );
}

export default function AIChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="w-6 h-6 border-2 border-brand-purple border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ChatInner />
    </Suspense>
  );
}
