import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Download, Send, MessageCircle } from 'lucide-react';
import { profile } from '@/data/resume';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Public endpoint of the chat Worker (the Gemini key lives only inside the Worker).
const CHAT_URL = 'https://rey-portfolio-chat.reyreyesjr09.workers.dev/chat';
const MAX_CHARS = 500;

type Msg = { role: 'user' | 'assistant'; content: string };

const SUGGESTIONS = [
  'What has Rey built with AI?',
  'Tell me about his Newo certifications',
  'What was his role at SyncRise AI?',
  'Which automation tools does he use?',
];

const INTRO: Msg = {
  role: 'assistant',
  content:
    "Hi! I'm an AI assistant that answers questions about Rey's experience, skills and services, using only what's on this page. What would you like to know?",
};

const InterviewChat = () => {
  const [messages, setMessages] = useState<Msg[]>([INTRO]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const [chatVisible, setChatVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Phones: show the resume pill next to Ask my AI once the visitor starts scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide the floating button while the chat itself is on screen.
  useEffect(() => {
    const el = document.querySelector('#ask');
    if (!el || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(([entry]) => setChatVisible(entry.isIntersecting), { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const send = async (text: string) => {
    const content = text.trim().slice(0, MAX_CHARS);
    if (!content || loading) return;

    const next: Msg[] = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      // Send only the real conversation (not the greeting) and the last few turns.
      const history = next.slice(1).slice(-6);
      const response = await fetch(CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      const data = await response.json().catch(() => ({}));
      const reply =
        response.ok && typeof data.reply === 'string'
          ? data.reply
          : data.message ||
            'Sorry, the assistant is unavailable right now. Please use the contact form below.';
      setMessages([...next, { role: 'assistant', content: reply }]);
    } catch {
      setMessages([
        ...next,
        {
          role: 'assistant',
          content: 'Sorry, I could not reach the assistant. Please use the contact form below.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const scrollToChat = () => {
    document.querySelector('#ask')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      <section id="ask" className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Ask <span className="text-gradient">My AI</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Preparing for an interview or sizing up a project? Ask about Rey&apos;s experience, tools and what
              he can do.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto rounded-xl bg-card border border-border overflow-hidden"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-display font-semibold text-foreground leading-tight">Rey&apos;s AI assistant</p>
                <p className="text-xs text-muted-foreground">Answers come only from this page</p>
              </div>
            </div>

            <div ref={listRef} className="h-64 sm:h-80 overflow-y-auto px-5 py-4 space-y-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-sm'
                        : 'bg-secondary text-foreground rounded-bl-sm'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-secondary text-muted-foreground rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm">
                    Thinking…
                  </div>
                </div>
              )}
            </div>

            {messages.length === 1 && (
              <div className="px-5 pb-3 flex gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    disabled={loading}
                    className="text-xs sm:text-sm px-4 py-2.5 min-h-[44px] shrink-0 whitespace-nowrap rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex gap-2 px-5 py-4 border-t border-border"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_CHARS}
                placeholder="Ask a question about Rey…"
                aria-label="Ask a question about Rey"
                className="bg-secondary border-border focus:border-primary"
              />
              <Button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                aria-label="Send question"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
            <p className="px-5 pb-4 text-xs text-muted-foreground">
              AI-generated answers based on Rey&apos;s resume; they can be wrong. Please don&apos;t share personal
              information. For anything important, use the contact form below.
            </p>
          </motion.div>
        </div>
      </section>

      {!chatVisible && (
        <div
          style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
          className="pointer-events-none fixed inset-x-0 z-40 flex items-center justify-center gap-2 px-4 sm:inset-x-auto sm:right-6 sm:px-0"
        >
          <button
            type="button"
            onClick={scrollToChat}
            aria-label="Ask Rey's AI assistant"
            className="pointer-events-auto flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 sm:h-auto sm:px-4 sm:py-3"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Ask my AI</span>
          </button>
          <AnimatePresence>
            {scrolled && (
              <motion.a
                key="resume-pill"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download my resume"
                initial={{ opacity: 0, x: -12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -12, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-auto flex h-12 items-center justify-center gap-2 rounded-full border border-primary bg-background/90 px-5 text-sm font-medium text-primary shadow-lg backdrop-blur-md transition-colors hover:bg-primary/10 sm:hidden"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>My Resume</span>
              </motion.a>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
};

export default InterviewChat;
