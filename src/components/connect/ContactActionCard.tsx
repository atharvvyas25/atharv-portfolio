'use client';

import React, { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Mail, Linkedin, Github, Instagram, ChevronRight, Copy, Check, ExternalLink } from 'lucide-react';

interface ContactChannel {
  id: string;
  name: string;
  handle: string;
  description: string;
  url: string;
  isEmail?: boolean;
  icon: 'Mail' | 'Linkedin' | 'Github' | 'Instagram';
  colorClass: string;
  bgClass: string;
}

const CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    name: 'Email Atharv Directly',
    handle: 'vyats25@gmail.com',
    description: 'Fastest way to reach me for roles, inquiries, and project discussions.',
    url: 'mailto:vyats25@gmail.com',
    isEmail: true,
    icon: 'Mail',
    colorClass: 'text-brand-purple',
    bgClass: 'bg-purple-100/70 border-purple-200/60',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Profile',
    handle: 'linkedin.com/in/atharv-vyas-a95347231',
    description: 'Professional updates, network connections, and career history.',
    url: 'https://www.linkedin.com/in/atharv-vyas-a95347231/',
    icon: 'Linkedin',
    colorClass: 'text-[#0A66C2]',
    bgClass: 'bg-blue-100/70 border-blue-200/60',
  },
  {
    id: 'github',
    name: 'GitHub Repositories',
    handle: 'github.com/atharvvyas25',
    description: 'Explore my public codebases, repositories, and open source projects.',
    url: 'https://github.com/atharvvyas25',
    icon: 'Github',
    colorClass: 'text-neutral-900',
    bgClass: 'bg-neutral-100 border-neutral-300/70',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@atharvvyas25',
    description: 'Personal moments, creative inspiration, and behind-the-scenes building.',
    url: 'https://instagram.com/atharvvyas25',
    icon: 'Instagram',
    colorClass: 'text-[#E1306C]',
    bgClass: 'bg-rose-100/70 border-rose-200/60',
  },
];

const iconMap = {
  Mail: <Mail className="w-5 h-5" />,
  Linkedin: <Linkedin className="w-5 h-5" />,
  Github: <Github className="w-5 h-5" />,
  Instagram: <Instagram className="w-5 h-5" />,
};

export const ContactActionCards: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {CHANNELS.map((channel) => (
        <a
          key={channel.id}
          href={channel.url}
          target={channel.isEmail ? undefined : '_blank'}
          rel={channel.isEmail ? undefined : 'noopener noreferrer'}
          className="group block"
        >
          <Card
            variant="default"
            padding="md"
            radius="xl"
            className="h-full hover:border-neutral-300 hover:-translate-y-0.5 transition-all shadow-card group-hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className={`p-2.5 rounded-2xl ${channel.bgClass} ${channel.colorClass} border shrink-0`}>
                  {iconMap[channel.icon]}
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-text-primary tracking-tight font-sans">
                    {channel.name}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-brand-purple">
                    {channel.handle}
                  </p>
                  <p className="text-xs text-text-secondary pt-1 leading-snug">
                    {channel.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {channel.isEmail && (
                  <button
                    onClick={(e) => handleCopy(channel.id, channel.handle, e)}
                    title="Copy Email"
                    className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-text-muted hover:text-text-primary transition-colors"
                  >
                    {copiedId === channel.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                )}
                <div className="p-1.5 rounded-lg text-text-muted group-hover:text-brand-purple group-hover:translate-x-0.5 transition-all">
                  {channel.isEmail ? <ChevronRight className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                </div>
              </div>
            </div>
          </Card>
        </a>
      ))}
    </div>
  );
};
