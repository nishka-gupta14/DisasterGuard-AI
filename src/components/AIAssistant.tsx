/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, Play, Square, Globe, ShieldAlert, Cpu } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "model",
      content: "Hello. This is **DisasterGuard AI**. I can assist you with severe weather precautions, emergency exit guidelines, or medical first aid details. Select your dialect and describe your threat.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const languages = [
    "English", "Español (Spanish)", "Français (French)", "日本語 (Japanese)", 
    "Deutsch (German)", "Hindi (हिन्दी)", "中文 (Mandarin)", "Arabic (العربية)"
  ];

  const quickScenarios = [
    { label: "🔥 Grease Fire", prompt: "There is a kitchen grease fire out of control. Help me put it out!" },
    { label: "🌊 Trapped in Flood", prompt: "Water is entering my first-floor room. I have no ladder to the roof." },
    { label: "🩸 Severe Bleeding", prompt: "A family member has a deep cut on their arm and is bleeding severely. What should I do?" },
    { label: "⚡ Live Wire Nearby", prompt: "A power pole collapsed onto our driveway. Is it safe to move past?" },
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const userMessage: ChatMessage = {
      id: "usr_" + Date.now(),
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // Keep only last 6 messages as context to save tokens and improve speed
      const conversationHistory = messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/gemini/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          language,
          conversationHistory,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            id: "ai_" + Date.now(),
            role: "model",
            content: data.content,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: "err_" + Date.now(),
          role: "model",
          content: "🚨 **System Notice**: Visualizing latency limits. I have engaged backup survival rules: Maintain shelter high ground, do not make direct contact with flowing floodwaters, and keep backup communication batteries warm. Please confirm offline contacts.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Safe client TTS reader
  const handleSpeak = (text: string) => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    // Strip markdown chars for high intelligibility narration
    const cleanText = text
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/#/g, "")
      .replace(/`+/g, "")
      .replace(/-\s+/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language.includes("Español") ? "es-ES" : language.includes("日本語") ? "ja-JP" : "en-US";
    speechUtteranceRef.current = utterance;

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="flex flex-col h-full rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden relative shadow-lg shadow-black/20">
      {/* Top dashboard header bar */}
      <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 text-white flex items-center justify-center shadow-md shadow-red-500/10">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide uppercase">AI Emergency Responder</h2>
            <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">SYSTEM SECURE • MULTILINGUAL GATEWAY</p>
          </div>
        </div>
 
        {/* Translation Language selector */}
        <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-lg px-2.5 py-1">
          <Globe className="w-3.5 h-3.5 text-slate-400" />
          <select
            id="lang-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs bg-transparent text-slate-200 border-none outline-none cursor-pointer focus:ring-0 max-w-[120px] font-semibold"
          >
            {languages.map((l) => (
              <option key={l} value={l} className="bg-slate-950 text-slate-200 text-xs">
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>
 
      {/* Messages layout */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[460px] min-h-[300px]">
        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-br-none border border-blue-500/30 font-medium"
                  : "bg-white/10 text-slate-200 border border-white/5 rounded-bl-none font-sans"
              }`}
            >
              {/* Simple Markdown compiler inline parser */}
              <div className="space-y-1">
                {m.content.split("\n").map((line, idx) => {
                  let parsedLine = line;
                  // Handle bold
                  if (parsedLine.startsWith("### ")) {
                    return <h4 key={idx} className="text-white font-mono uppercase tracking-wide text-[11px] mt-2 mb-1">{parsedLine.substring(4)}</h4>;
                  }
                  if (parsedLine.startsWith("**") && parsedLine.endsWith("**")) {
                    return <p key={idx} className="font-bold text-slate-100">{parsedLine.replace(/\*\*/g, "")}</p>;
                  }
                  // simple bold replacement
                  const parts = parsedLine.split("**");
                  if (parts.length > 1) {
                    return (
                      <p key={idx}>
                        {parts.map((p, pIdx) => (pIdx % 2 === 1 ? <strong key={pIdx} className="text-white font-semibold">{p}</strong> : p))}
                      </p>
                    );
                  }
                  return <p key={idx}>{parsedLine}</p>;
                })}
              </div>
 
              {m.role === "model" && m.id !== "init" && (
                <div className="mt-3 pt-2 border-t border-white/5 flex justify-end">
                  <button
                    id={`speak-${m.id}`}
                    onClick={() => handleSpeak(m.content)}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-black/40 hover:bg-black/60 border border-white/10 rounded-lg text-[10px] text-slate-400 hover:text-white transition-colors"
                  >
                    {speaking ? (
                      <>
                        <Square className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" /> Stop Narration
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" /> Listen Out Loud
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
            <span className="text-[10px] text-slate-500 mt-1 px-1 font-mono">{m.timestamp}</span>
          </div>
        ))}
 
        {loading && (
          <div className="flex items-start gap-2">
            <div className="bg-white/5 border border-white/5 px-4 py-3 rounded-2xl rounded-bl-none text-xs text-slate-400 animate-pulse">
              <span className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-orange-400 animate-bounce" /> Analyzers generating safety checkpoints...
              </span>
            </div>
          </div>
        )}
      </div>
 
      {/* Recommended triage shortcuts */}
      <div className="p-3 bg-black/20 border-t border-white/5">
        <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider mb-2 font-bold">Instant Scenario Triage Shortcuts:</p>
        <div className="flex flex-wrap gap-2">
          {quickScenarios.map((qs) => (
            <button
              id={`shortcut-${qs.label.replace(/\s+/g, "_")}`}
              key={qs.label}
              disabled={loading}
              onClick={() => handleSendMessage(qs.prompt)}
              className="text-[10px] bg-white/5 hover:bg-white/10 hover:border-white/25 text-slate-200 px-3 py-1.5 border border-white/10 rounded-lg transition-all text-left font-medium cursor-pointer"
            >
              {qs.label}
            </button>
          ))}
        </div>
      </div>
 
      {/* Input row */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-4 bg-black/40 border-t border-white/5 flex items-center gap-2"
      >
        <div className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 flex items-center justify-between gap-2 focus-within:border-blue-500/50 transition-all">
          <input
            id="assistant-query"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type emergency query..."
            className="flex-1 bg-transparent text-xs text-slate-100 outline-none placeholder-slate-500 min-w-0"
            disabled={loading}
          />
          <button
            id="assistant-send-btn"
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#2dd4bf]/20 text-[#2dd4bf] hover:bg-[#2dd4bf]/30 p-2 rounded-full transition-all disabled:opacity-40 flex items-center justify-center shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
