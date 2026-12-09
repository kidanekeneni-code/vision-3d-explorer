import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Cpu, Layers, Send } from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  queryHardwareAssistant,
} from '../data/hardwareData';
import {
  askGeminiAssistant,
  ExplorerActionIntent,
} from '../utils/geminiClient';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'offline' | 'system';
  fallbackReason?: string;
  relatedPartIds?: HardwareComponentId[];
  explorerAction?: ExplorerActionIntent | null;
}

interface AssistantViewProps {
  pendingQuestion: string | null;
  activeDeviceId: DeviceId;
  selectedComponentId: HardwareComponentId | null;
  explodePercent: number;
  onConsumePendingQuestion: () => void;
  onViewIn3D: (deviceId: DeviceId, partId: HardwareComponentId) => void;
  onRunExplorerAction: (action: {
    deviceId?: DeviceId;
    partId?: HardwareComponentId;
    explode?: number;
  }) => void;
}

const QUICK_QUESTIONS = [
  'Separate the battery',
  'Explode the drone',
  'Open the electric car and show the battery pack',
  'How do Vision Cycle One hydraulic disc brakes and derailleur work?',
  'Explain Vision Lamp One LED array, dimmer, and friction hinges',
  'Open the tablet and show the rear camera',
];

export function AssistantView({
  pendingQuestion,
  activeDeviceId,
  selectedComponentId,
  explodePercent,
  onConsumePendingQuestion,
  onViewIn3D,
  onRunExplorerAction,
}: AssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      source: 'system',
      text: 'Ask anything about all 19 Vision devices and 192 hardware components—electronics, EV systems, bicycles, desk lighting, specs, failure modes, or plain 3D commands like "Separate the battery", "Explode the car", or "Open the bicycle".',
      relatedPartIds: [
        'battery',
        'car-battery-pack',
        'cycle-drivetrain',
        'lamp-led-panel',
        'keys-switches',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const isMountedRef = useRef(true);
  const messagesRef = useRef<ChatMessage[]>(messages);
  messagesRef.current = messages;

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const activeDevice = ALL_DEVICES.find((d) => d.id === activeDeviceId);
  const selectedPart = selectedComponentId
    ? HARDWARE_COMPONENTS.find((c) => c.id === selectedComponentId)
    : null;

  const sendQuestion = useCallback(
    async (questionText: string) => {
      const trimmed = questionText.trim();
      if (!trimmed) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}-${Math.random()}`,
        role: 'user',
        text: trimmed,
      };

      const historySnapshot = messagesRef.current
        .filter((m) => m.id !== 'welcome')
        .slice(-6)
        .map((m) => ({
          role: m.role === 'user' ? ('user' as const) : ('model' as const),
          text: m.text,
        }));

      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsLoading(true);

      const outcome = await askGeminiAssistant({
        question: trimmed,
        history: historySnapshot,
        explorerContext: {
          deviceId: activeDeviceId,
          selectedComponentId,
          explodePercent,
        },
      });

      if (!isMountedRef.current) return;
      setIsLoading(false);

      if (outcome.source === 'gemini') {
        const botMsg: ChatMessage = {
          id: `a-${Date.now()}-${Math.random()}`,
          role: 'assistant',
          source: 'gemini',
          text: outcome.answer,
          relatedPartIds: outcome.relatedPartIds,
          explorerAction: outcome.explorerAction,
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        const offlineReply = queryHardwareAssistant(trimmed);
        const botMsg: ChatMessage = {
          id: `a-${Date.now()}-${Math.random()}`,
          role: 'assistant',
          source: 'offline',
          fallbackReason: outcome.fallbackReason,
          text: offlineReply.answer,
          relatedPartIds: offlineReply.relatedPartIds,
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    },
    [activeDeviceId, explodePercent, selectedComponentId]
  );

  useEffect(() => {
    if (pendingQuestion) {
      const q = pendingQuestion;
      onConsumePendingQuestion();
      void sendQuestion(q);
    }
  }, [pendingQuestion, onConsumePendingQuestion, sendQuestion]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    void sendQuestion(input);
  };

  return (
    <div className="mx-auto flex max-w-[1040px] flex-col px-4 py-8 pb-24 sm:px-6 md:py-10 md:pb-12 space-y-6">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>Gemini Hardware Intelligence</span>
          <span aria-hidden="true">·</span>
          <span>Offline Fallback Ready</span>
          <span aria-hidden="true">·</span>
          <span>All 19 Vision Devices</span>
        </div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          AI Hardware Assistant
        </h1>
        <p className="text-xs text-slate-400">
          3D Explorer context: {activeDevice?.name ?? activeDeviceId}
          {selectedPart ? ` · Selected: ${selectedPart.name}` : ''}
          {` · ${explodePercent}% exploded`}
        </p>
      </div>

      {/* Quick Question & Action Buttons */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-400">Quick Questions &amp; 3D Commands</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={isLoading}
              onClick={() => void sendQuestion(q)}
              className="rounded-xl border border-white/10 bg-[#11151C] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white disabled:opacity-50 text-left"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Transcript */}
      <div className="flex min-h-[380px] max-h-[56vh] flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C]">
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
                  <div
                    className={`mb-1.5 flex items-center gap-1.5 text-xs font-medium ${
                      msg.source === 'offline' ? 'text-amber-300' : 'text-sky-400'
                    }`}
                  >
                    <Cpu className="h-3.5 w-3.5" />
                    <span>
                      {msg.source === 'gemini'
                        ? 'Answered by Gemini'
                        : msg.source === 'offline'
                          ? 'Offline answer (Gemini unavailable)'
                          : 'Vision Hardware Reference'}
                    </span>
                  </div>
                )}

                {msg.role === 'assistant' && msg.fallbackReason && (
                  <p className="mb-1.5 text-xs text-amber-200/85">{msg.fallbackReason}</p>
                )}

                <p>{msg.text}</p>

                {msg.role === 'assistant' && msg.explorerAction && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() =>
                        onRunExplorerAction({
                          deviceId: msg.explorerAction?.deviceId,
                          partId: msg.explorerAction?.partId,
                          explode: msg.explorerAction?.explode,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>{msg.explorerAction.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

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

          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-white/10 bg-[#090B0F] px-4 py-3 text-sm text-slate-300">
                <div className="flex items-center gap-1.5 text-xs font-medium text-sky-400">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Thinking with Gemini...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-[#0B0E14] p-3 rounded-b-2xl"
        >
          <label htmlFor="assistant-input" className="sr-only">
            Ask a hardware question or give a 3D Explorer command
          </label>
          <input
            id="assistant-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about any part, failure mode, or say 'Separate the battery'..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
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
