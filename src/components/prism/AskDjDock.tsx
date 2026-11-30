'use client';

import { FormEvent, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

type AskMessage = { role: 'user' | 'ai'; text: string };

type AskDjDockProps = {
  darkMode: boolean;
  context?: unknown;
  title?: string;
};

export function AskDjDock({ darkMode, context, title = 'Ask DJ' }: AskDjDockProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AskMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const ask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    const nextMessages = [...messages, { role: 'user' as const, text: question }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          history: messages,
          data: context,
          preferredProvider: 'auto',
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.error || 'Ask DJ is currently unavailable.');
      setMessages((current) => [
        ...current,
        { role: 'ai', text: payload?.text || payload?.reply || 'Ask DJ did not return an answer.' },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: 'ai', text: 'The Neural Link is flickering. Try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const panel = darkMode
    ? 'bg-slate-950/95 border-cyan-400/25 text-slate-100'
    : 'bg-white/95 border-slate-300 text-slate-900';
  const messageSurface = darkMode
    ? 'bg-white/10 border-white/10 text-slate-100'
    : 'bg-slate-100 border-slate-200 text-slate-800';

  return (
    <div className="pointer-events-auto fixed bottom-4 right-3 z-[240] sm:bottom-6 sm:right-6">
      {open && (
        <section
          aria-label={`${title} chat`}
          className={`mb-3 flex w-[calc(100vw-1.5rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-xl`}
        >
          <header className="flex items-center justify-between bg-cyan-600 px-4 py-3 text-white">
            <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-widest">
              <MessageCircle size={16} /> {title}
            </h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close Ask DJ" className="rounded-lg p-1 hover:bg-white/15">
              <X size={17} />
            </button>
          </header>
          <div className={`max-h-[min(42dvh,280px)] min-h-[110px] space-y-3 overflow-y-auto p-3 text-sm ${panel}`}>
            {messages.length === 0 && (
              <p className="py-7 text-center text-sm opacity-75">
                Ask a general question now, or ask about the current quest after you start reading.
              </p>
            )}
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[88%] rounded-2xl border px-3 py-2 ${message.role === 'user' ? 'bg-cyan-600 text-white' : messageSurface}`}>
                  {message.text}
                </p>
              </div>
            ))}
            {loading && <p className="animate-pulse opacity-70">Thinking…</p>}
          </div>
          <form onSubmit={ask} className={`flex gap-2 border-t p-2 ${panel}`}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question..."
              aria-label="Ask DJ question"
              className={`min-w-0 flex-1 rounded-xl border px-3 py-2 text-sm outline-none ${darkMode ? 'border-white/15 bg-white/10 text-white placeholder:text-slate-400' : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500'}`}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send Ask DJ question" className="rounded-xl bg-cyan-600 p-2.5 text-white disabled:opacity-50">
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Ask DJ"
          className="flex items-center gap-2 rounded-2xl bg-cyan-600 px-4 py-3 text-xs font-black uppercase tracking-widest text-white shadow-xl shadow-cyan-950/25 transition hover:bg-cyan-500 active:scale-95"
        >
          <MessageCircle size={18} /> Ask DJ
        </button>
      )}
    </div>
  );
}
