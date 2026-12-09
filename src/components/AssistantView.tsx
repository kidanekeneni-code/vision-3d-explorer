import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Cpu, Send } from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  queryHardwareAssistant,
} from '../data/hardwareData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  relatedPartIds?: HardwareComponentId[];
}

interface AssistantViewProps {
  pendingQuestion: string | null;
  onConsumePendingQuestion: () => void;
  onViewIn3D: (deviceId: DeviceId, partId: HardwareComponentId) => void;
}

const QUICK_QUESTIONS = [
  'How do Vision Keys One hot-swap switches and stabilisers work?',
  'Explain Vision Mouse One 26,000 DPI sensor and 4KHz dongle',
  'Tell me about Vision Display 27 5K scaler board and 96W USB-C',
  'How does Vision Power 20K deliver 140W GaN charging and Qi2?',
  'Compare Vision Home One, Buds One, Drone One, and Air One',
  'How do layers explode across all sixteen devices?',
];

export function AssistantView({
  pendingQuestion,
  onConsumePendingQuestion,
  onViewIn3D,
}: AssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Ask anything about all 16 Vision devices: Vision One, Book 14, Sound Pro, Play One, Tab 11, Watch One, View 65, Cam One, Home One, Buds One, Drone One, Air One, Vision Keys One (Mechanical Keyboard), Vision Mouse One (Wireless Mouse), Vision Display 27 (5K Monitor), and Vision Power 20K (140W Power Bank).',
      relatedPartIds: [
        'battery',
        'keys-switches',
        'mouse-optical-sensor',
        'mon-scaler-board',
        'pwr-battery-cells',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const reply = queryHardwareAssistant(trimmed);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random()}`,
      role: 'user',
      text: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `a-${Date.now()}-${Math.random()}`,
      role: 'assistant',
      text: reply.answer,
      relatedPartIds: reply.relatedPartIds,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  useEffect(() => {
    if (pendingQuestion) {
      sendQuestion(pendingQuestion);
      onConsumePendingQuestion();
    }
  }, [pendingQuestion, onConsumePendingQuestion]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="mx-auto flex max-w-[1040px] flex-col px-4 py-8 pb-24 sm:px-6 md:py-10 md:pb-12 space-y-6">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>Offline Hardware Knowledge Base</span>
          <span aria-hidden="true">·</span>
          <span>All 16 Vision Devices</span>
          <span aria-hidden="true">·</span>
          <span>Zero API Key Required</span>
        </div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Hardware Assistant
        </h1>
      </div>

      {/* Quick Question Buttons */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-400">Quick Questions</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendQuestion(q)}
              className="rounded-xl border border-white/10 bg-[#11151C] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white text-left"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Transcript */}
      <div className="flex min-h-[380px] max-h-[55vh] flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-sky-500 text-slate-950 font-medium'
                    : 'border border-white/10 bg-[#090B0F] text-slate-200'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-sky-400">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Vision Reference</span>
                  </div>
                )}
                <p>{msg.text}</p>

                {msg.role === 'assistant' &&
                  msg.relatedPartIds &&
                  msg.relatedPartIds.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-white/8 pt-2.5">
                      {msg.relatedPartIds.map((partId) => {
                        const part = HARDWARE_COMPONENTS.find((c) => c.id === partId);
                        if (!part) return null;
                        const dev = ALL_DEVICES.find((d) => d.id === part.deviceId);
                        return (
                          <button
                            key={partId}
                            type="button"
                            onClick={() => onViewIn3D(part.deviceId, partId)}
                            className="inline-flex items-center gap-1 rounded-lg bg-sky-500/15 px-2.5 py-1 text-xs font-medium text-sky-300 hover:bg-sky-500/25 whitespace-nowrap"
                          >
                            <span>
                              {dev?.name}: {part.name}
                            </span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-[#0B0E14] p-3 rounded-b-2xl"
        >
          <label htmlFor="assistant-input" className="sr-only">
            Ask a hardware question
          </label>
          <input
            id="assistant-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Keys One, Mouse One, Display 27, Power 20K, or any Vision device..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <span>Send</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
