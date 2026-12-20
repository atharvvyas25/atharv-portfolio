'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/common/Card';
import { Sparkles, ArrowRight } from 'lucide-react';
import { HOME_SUGGESTED_QUESTIONS } from '@/data/profileData';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '@/lib/animations/gsap';

export const AskAtharvCard: React.FC = () => {
  const router = useRouter();
  const [inputValue, setInputValue] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ask-form', {
        opacity: 0,
        y: 12,
        duration: MOTION_TOKENS.duration.normal,
        ease: MOTION_TOKENS.ease.smooth,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 88%',
        },
      });

      gsap.from('.prompt-pill', {
        opacity: 0,
        scale: 0.95,
        duration: MOTION_TOKENS.duration.fast,
        stagger: MOTION_TOKENS.stagger.small,
        delay: 0.15,
        ease: MOTION_TOKENS.ease.smooth,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 88%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleQuerySubmit = (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const queryToUse = customQuery || inputValue;
    if (queryToUse.trim()) {
      router.push(`/ai-chat?q=${encodeURIComponent(queryToUse.trim())}`);
    } else {
      router.push('/ai-chat');
    }
  };

  return (
    <section ref={containerRef}>
      <Card variant="default" padding="md" className="bg-white border-neutral-200/80 shadow-card flex flex-col gap-4">
        {/* Main Input Banner */}
        <form onSubmit={handleQuerySubmit} className="ask-form flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-brand-purple-light/70 border border-brand-purple/20">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-brand-purple text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me anything about Atharv..."
                className="bg-transparent text-sm sm:text-base font-semibold text-text-primary placeholder:text-text-muted outline-none w-full"
              />
              <span className="text-xs text-text-muted truncate hidden sm:block">
                Discover my journey, skills, projects, interests and more.
              </span>
            </div>
          </div>

          <button
            type="submit"
            aria-label="Send query to Atharv AI"
            className="w-10 h-10 rounded-full bg-brand-purple hover:bg-purple-700 text-white flex items-center justify-center shrink-0 shadow-sm transition-all active:scale-95 self-end sm:self-center"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Suggested Question Pills */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Suggested Prompts
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {HOME_SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => handleQuerySubmit(undefined, question)}
                className="prompt-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-app-subtle hover:bg-brand-purple-light hover:text-brand-purple text-text-secondary transition-all border border-neutral-200/60 shrink-0 active:scale-95"
              >
                <span>{question}</span>
              </button>
            ))}
          </div>
        </div>
      </Card>
    </section>
  );
};
