'use client';

import { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

export default function WhatsAppConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = '97142711952'; // SHROOQ official WhatsApp line

  const quickPrompts = [
    'Hello, I want to inquire about Dubai Free Zone setup.',
    'I need information about the 10-Year Golden Visa.',
    'Can I open a corporate bank account with SHROOQ?',
  ];

  const handleSend = (text: string) => {
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Expanded popup box */}
      {isOpen && (
        <div className="w-80 glass-dark p-5 rounded-3xl border border-sage/30 shadow-2xl space-y-4 animate-scaleUp">
          {/* Top header */}
          <div className="flex items-center justify-between border-b border-sage/15 pb-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                  ش
                </div>
                <div className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-charcoal absolute bottom-0 right-0" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-ivory">SHROOQ WhatsApp Concierge</h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <Sparkles size={10} /> Live Dubai Advisors
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted hover:text-ivory transition-colors p-1"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-xs text-muted leading-relaxed">
            Welcome to SHROOQ Concierge. Select a topic or start a direct conversation on WhatsApp:
          </p>

          {/* Quick prompts */}
          <div className="space-y-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="w-full text-left text-[11px] p-2.5 rounded-xl bg-charcoal-light/60 border border-sage/15 hover:border-sage hover:bg-sage/10 text-ivory transition-all flex items-center justify-between group"
              >
                <span className="line-clamp-2">{prompt}</span>
                <Send size={12} className="text-sage opacity-60 group-hover:opacity-100 flex-shrink-0 ml-1" />
              </button>
            ))}
          </div>

          <button
            onClick={() => handleSend('Hello SHROOQ team, I would like to schedule a strategy call.')}
            className="w-full btn btn-primary text-xs py-2.5 justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white border-none"
          >
            <MessageCircle size={14} />
            Start Chat on WhatsApp
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 border border-emerald-400/40 group"
        aria-label="WhatsApp Concierge"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-charcoal animate-ping" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-charcoal" />
        <MessageCircle size={26} className="group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
}
