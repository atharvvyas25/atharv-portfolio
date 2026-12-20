'use client';

import React, { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Send, CheckCircle2 } from 'lucide-react';

export const DirectMessageForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Create mailto link for direct transmission
    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject || 'Project Discussion'}`);
    const mailtoBody = encodeURIComponent(
      `Hi Atharv,\n\n${formData.message}\n\nBest regards,\n${formData.name} (${formData.email})`
    );
    window.location.href = `mailto:vyats25@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <Card variant="default" padding="lg" radius="xl" className="shadow-card">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-text-primary tracking-tight font-sans">
            Send a Direct Message
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
            Fill in the details below and it will compose a direct email to Atharv.
          </p>
        </div>

        {isSubmitted ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h4 className="text-base font-bold text-emerald-900">
              Opening your email client...
            </h4>
            <p className="text-xs text-emerald-700">
              Thank you for reaching out! If your email app didn&apos;t open automatically, write directly to <strong>vyats25@gmail.com</strong>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-text-secondary block">
                  Your Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Chen"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-app-subtle/50 border border-neutral-200 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-text-secondary block">
                  Your Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-app-subtle/50 border border-neutral-200 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-secondary block">
                Subject
              </label>
              <input
                type="text"
                placeholder="e.g. New Project Opportunity / Quick Question"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-app-subtle/50 border border-neutral-200 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-secondary block">
                Your Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="Hi Atharv, I saw your work on Ledgerly and would love to chat about..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-app-subtle/50 border border-neutral-200 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-brand-dark hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold transition-all shadow-xs"
            >
              <Send className="w-4 h-4 text-brand-purple-light" />
              <span>Send Message</span>
            </button>
          </form>
        )}
      </div>
    </Card>
  );
};
