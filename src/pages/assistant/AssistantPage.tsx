import React, { useState, useRef } from 'react';
import { Sparkles, Send, Mic, MicOff, Volume2, RotateCcw, BookOpen } from 'lucide-react';
import { useApp, FiqhSchool } from '../../store/AppContext';
import { SUGGESTED_PROMPTS, getDemoAssistantResponse, AssistantResponse } from '../../data/assistantData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  meta?: AssistantResponse;
}

const FIQH_OPTIONS: FiqhSchool[] = ['Hanafi', "Shafi'i", 'Maliki', 'Hanbali', 'Not specified'];

export const AssistantPage: React.FC = () => {
  const { state, updateState, showToast } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const res = getDemoAssistantResponse(trimmed, state.religious.fiqh);
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: res.answer,
        meta: res,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setTyping(false);
    }, 650);
  };

  const toggleVoiceInput = () => {
    const SpeechRec =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Browser voice recognition unavailable — please type your question', 'info');
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => {
      setListening(false);
      showToast('Microphone permission denied or unavailable', 'info');
    };
    rec.onresult = (e: any) => {
      const transcript = e.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInput(transcript);
      }
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const speakResponse = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      window.speechSynthesis.speak(u);
    } else {
      showToast('Text-to-speech not supported in this browser', 'info');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-11rem)] md:h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E1D8] dark:border-[#2E3D36]">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A88B65]" />
            <h1 className="font-serif-display text-2xl">NOOR AI</h1>
          </div>
          <p className="text-xs text-[#85877F]">
            An Islamic learning companion · Curated demo knowledge base
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={state.religious.fiqh}
            onChange={(e) => {
              updateState((p) => ({
                ...p,
                religious: { ...p.religious, fiqh: e.target.value as FiqhSchool },
              }));
              showToast(`Fiqh perspective set to ${e.target.value}`, 'info');
            }}
            aria-label="Fiqh preference"
            className="px-3 py-1.5 rounded-full bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs"
          >
            {FIQH_OPTIONS.map((f) => (
              <option key={f} value={f}>
                Fiqh: {f}
              </option>
            ))}
          </select>

          {messages.length > 0 && (
            <button
              onClick={() => {
                setMessages([]);
                window.speechSynthesis?.cancel();
              }}
              className="p-2 rounded-full bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-[#85877F] hover:text-[#202E28]"
              aria-label="New conversation"
              title="New conversation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto py-6 space-y-5">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-[#EEEAE0] dark:bg-[#1E2924] flex items-center justify-center text-[#354438] dark:text-[#C8B99F]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-3xl">
                What would you like to understand today?
              </h2>
              <p className="text-sm text-[#85877F] mt-2">
                Explore Islamic knowledge, ask questions, and discover relevant Quran, Hadith, and
                Fiqh sources.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="px-4 py-2 rounded-full bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs hover:border-[#354438] transition-colors text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] sm:max-w-[78%] rounded-3xl px-5 py-4 text-sm leading-relaxed space-y-3 ${
                  msg.role === 'user'
                    ? 'bg-[#354438] text-[#F7F5EF] rounded-tr-sm'
                    : 'bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] rounded-tl-sm'
                }`}
              >
                <p>{msg.text}</p>

                {msg.meta && (msg.meta.quranRefs || msg.meta.hadithRefs || msg.meta.fiqhNote) && (
                  <div className="pt-3 border-t border-[#E5E1D8] dark:border-[#2E3D36] space-y-2 text-xs">
                    {msg.meta.quranRefs && (
                      <div className="flex items-start gap-2 text-[#354438] dark:text-[#9AA58F]">
                        <BookOpen className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                        <span>{msg.meta.quranRefs.join(' · ')}</span>
                      </div>
                    )}
                    {msg.meta.hadithRefs && (
                      <p className="text-[#85877F]">Hadith: {msg.meta.hadithRefs.join(' · ')}</p>
                    )}
                    {msg.meta.fiqhNote && (
                      <p className="bg-[#EEEAE0]/70 dark:bg-[#222F29] p-2.5 rounded-xl text-[#202E28]/85 dark:text-[#F2EFE9]/85">
                        {msg.meta.fiqhNote}
                      </p>
                    )}
                  </div>
                )}

                {msg.role === 'assistant' && (
                  <button
                    onClick={() => speakResponse(msg.text)}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#85877F] hover:text-[#354438]"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Listen
                  </button>
                )}
              </div>
            </div>
          ))
        )}

        {typing && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs text-[#85877F]">
              Consulting verified demo sources...
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="pt-3 border-t border-[#E5E1D8] dark:border-[#2E3D36] flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleVoiceInput}
          className={`p-3 rounded-full border transition-colors ${
            listening
              ? 'bg-[#A88B65] text-white border-[#A88B65] animate-pulse'
              : 'bg-white dark:bg-[#1E2924] border-[#E5E1D8] dark:border-[#2E3D36] text-[#85877F] hover:text-[#202E28]'
          }`}
          aria-label="Voice input"
        >
          {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Salah, Surah Al-Fatiha, Zakah, Ramadan, or Fiqh..."
          className="flex-1 px-4 py-3 rounded-full bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm focus:outline-none focus:border-[#354438]"
        />
        <button
          type="submit"
          disabled={!input.trim() || typing}
          className="p-3 rounded-full bg-[#354438] text-[#F7F5EF] hover:bg-[#202E28] disabled:opacity-40 transition-colors"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
