import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Webhook,
  X,
} from 'lucide-react';

type WebhookMode = 'production' | 'test';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  senderName: string;
  timestamp: string;
}

const WEBHOOK_SLUG = 'dcd2cbc5-b6f1-450c-9b55-de6ca4d6b234';
const DEFAULT_WEBHOOK_UI_NAME = 'Webhook Chat Asisten';

const QUICK_PROMPTS = [
  'Tips menghemat listrik AC di rumah?',
  'Berapa penghematan pasang panel surya?',
  'Rekomendasi produk hemat energi EcoDaya',
];

function createSessionId(): string {
  return `ecodaya_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function formatTimeNow(): string {
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

function createInitialMessages(assistantName: string): ChatMessage[] {
  return [
    {
      id: 'welcome-msg',
      role: 'assistant',
      senderName: assistantName,
      text: 'Halo! Saya terhubung langsung ke webhook asisten n8n. Tanyakan seputar tips hemat listrik, energi terbarukan, atau rekomendasi perangkat EcoDaya.',
      timestamp: formatTimeNow(),
    },
  ];
}

export function ChatAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<WebhookMode>('production');
  const [assistantName, setAssistantName] = useState(DEFAULT_WEBHOOK_UI_NAME);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    createInitialMessages(DEFAULT_WEBHOOK_UI_NAME),
  );
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string, appendUserBubble = true) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    setErrorText(null);
    setLastFailedPrompt(null);

    if (appendUserBubble) {
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        senderName: 'Anda',
        text: trimmed,
        timestamp: formatTimeNow(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setInputValue('');
    }

    setIsSending(true);

    try {
      const response = await fetch('/api/n8n-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
          mode,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        assistantName?: string;
        error?: string;
      };

      if (!response.ok) {
        setErrorText(
          data.error || 'Terjadi kendala saat menerima respons dari webhook n8n.',
        );
        setLastFailedPrompt(trimmed);
        return;
      }

      const resolvedName = data.assistantName?.trim() || assistantName;
      if (data.assistantName?.trim()) {
        setAssistantName(resolvedName);
      }

      const botMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        senderName: resolvedName,
        text: data.reply || 'Pesan diterima oleh webhook n8n.',
        timestamp: formatTimeNow(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setErrorText(
        'Tidak dapat terhubung ke layanan chat webhook. Periksa koneksi jaringan Anda.',
      );
      setLastFailedPrompt(trimmed);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(inputValue, true);
  };

  const handleResetChat = () => {
    setSessionId(createSessionId());
    setMessages(createInitialMessages(assistantName));
    setErrorText(null);
    setLastFailedPrompt(null);
    setInputValue('');
  };

  return (
    <>
      {/* Floating Chat Trigger */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Buka ${assistantName}`}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 active:bg-emerald-950 text-white shadow-lg border border-emerald-700/60 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500 text-slate-950">
            <MessageCircle className="w-4.5 h-4.5" strokeWidth={2.25} />
          </span>
          <span className="font-display text-sm font-semibold pr-1">
            {assistantName}
          </span>
        </button>
      )}

      {/* Chat Assistant Panel */}
      {isOpen && (
        <aside
          role="dialog"
          aria-label={assistantName}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[min(600px,calc(100vh-5.5rem))] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-emerald-900 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-800 border border-emerald-700 text-amber-400 shrink-0">
                <Webhook className="w-4.5 h-4.5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {assistantName}
                </h2>
                <p className="font-mono text-[11px] text-emerald-200/90 truncate">
                  POST · {mode === 'production' ? 'webhook' : 'webhook-test'}/{WEBHOOK_SLUG.slice(0, 8)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="Mulai ulang percakapan"
                title="Mulai ulang percakapan"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup panel chat"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Webhook Endpoint Mode Switcher (Production vs Test URL) */}
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3 shrink-0">
            <span className="text-xs font-medium text-slate-600 whitespace-nowrap">
              Trigger n8n
            </span>
            <div
              role="group"
              aria-label="Pilih mode webhook n8n"
              className="inline-flex p-0.5 bg-white border border-slate-200 rounded-lg"
            >
              <button
                type="button"
                aria-pressed={mode === 'production'}
                onClick={() => {
                  setMode('production');
                  setErrorText(null);
                }}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'production'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                Production
              </button>
              <button
                type="button"
                aria-pressed={mode === 'test'}
                onClick={() => {
                  setMode('test');
                  setErrorText(null);
                }}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'test'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                Test URL
              </button>
            </div>
          </div>

          {/* Messages Viewport */}
          <div className="flex-1 overflow-y-auto bg-slate-50/70 p-4 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1 px-1">
                    <span className="font-medium">{msg.senderName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{msg.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                      isUser
                        ? 'bg-emerald-600 text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {/* Starter Prompts when conversation is fresh */}
            {messages.length === 1 && !isSending && (
              <div className="pt-1 space-y-2">
                <p className="text-xs font-medium text-slate-500 px-1">
                  Contoh pertanyaan cepat
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt, true)}
                      className="text-left text-xs font-medium text-emerald-900 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-xl px-3 py-2 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isSending && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white border border-slate-200 px-4 py-2.5 text-xs font-medium text-slate-600">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                  <span>Menunggu respons webhook n8n...</span>
                </div>
              </div>
            )}

            {/* Error Banner with Retry */}
            {errorText && (
              <div
                role="alert"
                className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-xs text-slate-800 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{errorText}</p>
                </div>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt, false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Kirim Ulang</span>
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 bg-white p-3 flex items-center gap-2 shrink-0"
          >
            <label htmlFor="n8n-chat-input" className="sr-only">
              Tulis pesan untuk asisten webhook n8n
            </label>
            <input
              ref={inputRef}
              id="n8n-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tulis pesan Anda..."
              maxLength={2000}
              disabled={isSending}
              className="flex-1 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 disabled:opacity-60 transition-colors"
            />
            <button
              type="submit"
              disabled={isSending || !inputValue.trim()}
              aria-label="Kirim pesan"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 text-slate-950 transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
