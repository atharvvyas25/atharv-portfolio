'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, User, Check, Copy } from 'lucide-react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  followups?: string[];
  timestamp: string;
}

interface MessageBubbleProps {
  message: ChatMessage;
  onSelectPrompt?: (prompt: string) => void;
}

/**
 * Lightweight safe markdown renderer for chat bubbles
 */
const renderFormattedText = (text: string) => {
  const lines = text.split('\n');

  return lines.map((line, lineIdx) => {
    // Handle bullet points
    const trimmed = line.trim();
    const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');
    const content = isBullet ? trimmed.slice(2) : line;

    // Parse bold text and links within the line
    const parts: React.ReactNode[] = [];
    let remaining = content;
    let keyCounter = 0;

    // Pattern for **bold** and [link text](url)
    const tokenRegex = /(\*\*.*?\*\*|\[.*?\]\(.*?\))/g;
    let match: RegExpExecArray | null;
    let lastIndex = 0;

    while ((match = tokenRegex.exec(content)) !== null) {
      // Text before the match
      if (match.index > lastIndex) {
        parts.push(content.substring(lastIndex, match.index));
      }

      const token = match[0];

      if (token.startsWith('**') && token.endsWith('**')) {
        parts.push(
          <strong key={`b-${keyCounter++}`} className="font-bold text-text-primary">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('[') && token.includes('](') && token.endsWith(')')) {
        const linkText = token.substring(1, token.indexOf(']('));
        const linkUrl = token.substring(token.indexOf('](') + 2, token.length - 1);
        parts.push(
          <Link
            key={`l-${keyCounter++}`}
            href={linkUrl}
            className="text-brand-purple font-semibold hover:underline"
          >
            {linkText}
          </Link>
        );
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex));
    }

    if (isBullet) {
      return (
        <li key={lineIdx} className="ml-4 list-disc pl-1 text-xs sm:text-sm leading-relaxed my-0.5">
          {parts.length > 0 ? parts : content}
        </li>
      );
    }

    if (trimmed === '') {
      return <div key={lineIdx} className="h-2" />;
    }

    return (
      <p key={lineIdx} className="text-xs sm:text-sm leading-relaxed">
        {parts.length > 0 ? parts : content}
      </p>
    );
  });
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onSelectPrompt,
}) => {
  const [copied, setCopied] = useState(false);
  const isAssistant = message.role === 'assistant';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex items-start gap-3 message-bubble ${
        isAssistant ? 'justify-start' : 'justify-end'
      }`}
    >
      {/* Assistant Avatar */}
      {isAssistant && (
        <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center text-white shrink-0 shadow-xs mt-1">
          <Bot className="w-4 h-4" />
        </div>
      )}

      {/* Bubble Container */}
      <div className={`max-w-[85%] sm:max-w-[78%] space-y-2`}>
        <div
          className={`relative p-4 rounded-2xl text-text-primary shadow-xs ${
            isAssistant
              ? 'bg-white border border-neutral-200/80 rounded-tl-sm'
              : 'bg-brand-purple text-white rounded-tr-sm ml-auto'
          }`}
        >
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3 pb-1 border-b border-black/5 text-[11px] font-mono text-text-muted">
            <span className={isAssistant ? 'text-brand-purple font-semibold' : 'text-purple-100 font-semibold'}>
              {isAssistant ? 'Atharv AI' : 'You'}
            </span>
            <div className="flex items-center gap-2">
              <span className={isAssistant ? 'text-neutral-400' : 'text-purple-200'}>
                {message.timestamp}
              </span>
              <button
                onClick={handleCopy}
                title="Copy message"
                className={`p-1 rounded hover:bg-black/5 transition-colors ${
                  isAssistant ? 'text-neutral-400 hover:text-text-primary' : 'text-purple-200 hover:text-white'
                }`}
              >
                {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className={`pt-2 space-y-1.5 ${!isAssistant ? 'text-white' : 'text-text-primary'}`}>
            {renderFormattedText(message.content)}
          </div>
        </div>

        {/* Followup Question Pills */}
        {isAssistant && message.followups && message.followups.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 pl-1">
            <span className="text-[11px] text-text-muted font-medium mr-1">Suggested:</span>
            {message.followups.map((followup, idx) => (
              <button
                key={idx}
                onClick={() => onSelectPrompt && onSelectPrompt(followup)}
                className="text-xs px-2.5 py-1 rounded-full bg-white hover:bg-neutral-100 text-text-secondary hover:text-brand-purple border border-neutral-200/80 shadow-xs transition-colors"
              >
                {followup}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* User Avatar */}
      {!isAssistant && (
        <div className="w-8 h-8 rounded-full bg-brand-dark flex items-center justify-center text-white shrink-0 shadow-xs mt-1">
          <User className="w-4 h-4 text-neutral-300" />
        </div>
      )}
    </div>
  );
};
