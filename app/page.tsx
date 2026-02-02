"use client";

import { useState, useRef, useEffect } from "react";
import {
  Send,
  Volume2,
  VolumeX,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  MessageCircle,
  Loader2,
} from "lucide-react";
import VoiceVisualizer from "./components/VoiceVisualizer";
import LivePulse from "./components/LivePulse";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  audioUrl?: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingVoice, setLoadingVoice] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Add welcome message on first load
  useEffect(() => {
    const welcomeMessage: Message = {
      id: "welcome",
      role: "assistant",
      content:
        "Hey there! I'm Chimdike's Digital Twin - your AI-powered gateway to learning about his skills, projects, and what makes him tick as a developer. Whether you're a recruiter, a fellow dev, or just curious, feel free to ask me anything! What would you like to know?",
    };
    setMessages([welcomeMessage]);
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.reply,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.error || "Failed to get response");
      }
    } catch (error: any) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Oops! I had a hiccup there. Mind trying again? Sometimes even digital twins need a moment!",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const playVoice = async (messageId: string, text: string) => {
    // Cancel any ongoing speech
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    // Stop current audio if playing
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setPlayingId(null);
      setIsSpeaking(false);
    }

    // If clicking on the same message, just stop
    if (playingId === messageId) {
      return;
    }

    setLoadingVoice(messageId);

    try {
      // Create speech synthesis utterance
      const utterance = new SpeechSynthesisUtterance(text);

      // Configure voice settings
      utterance.rate = 0.9; // Professional, steady pace
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      // Try to find a good male voice with comprehensive matching
      const voices = window.speechSynthesis.getVoices();

      // Priority order for male voices
      const maleVoicePatterns = [
        "Microsoft David",    // Windows
        "Google US English Male", // Chrome
        "Male",              // Generic male
        "David",             // macOS/iOS
        "Daniel",            // macOS/iOS
        "Fred",              // macOS
        "Alex",              // macOS (neutral but deeper)
      ];

      let preferredVoice = null;

      // Try to find voice by priority patterns
      for (const pattern of maleVoicePatterns) {
        preferredVoice = voices.find((voice) =>
          voice.name.includes(pattern)
        );
        if (preferredVoice) break;
      }

      // Fallback: find any voice with "male" in the name (case-insensitive)
      if (!preferredVoice) {
        preferredVoice = voices.find((voice) =>
          voice.name.toLowerCase().includes("male")
        );
      }

      if (preferredVoice) {
        utterance.voice = preferredVoice;
        console.log("Using voice:", preferredVoice.name);
      } else {
        console.log("No male voice found, using default voice");
      }

      // Set up event handlers
      utterance.onstart = () => {
        setPlayingId(messageId);
        setIsSpeaking(true);
        setLoadingVoice(null);
      };

      utterance.onend = () => {
        setPlayingId(null);
        setIsSpeaking(false);
      };

      utterance.onerror = (error) => {
        console.error("Speech synthesis error:", error);
        setPlayingId(null);
        setIsSpeaking(false);
        setLoadingVoice(null);
      };

      // Speak the text
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error("Voice error:", error);
      setLoadingVoice(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const suggestedQuestions = [
    "What are your main skills?",
    "Tell me about your recent projects",
    "Are you open to remote work?",
    "What's your tech stack?",
  ];

  return (
    <main className="min-h-screen flex flex-col bg-[#0a0a0f]">
      {/* Header */}
      <header className="glass border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg gradient-text">AskEcho.cv</h1>
              <p className="text-xs text-gray-400">Chimdike's Digital Twin</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/cdJohnEl"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-gray-400 hover:text-white" />
            </a>
            <a
              href="https://linkedin.com/in/cdJohnEl"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-white" />
            </a>
            <a
              href="mailto:contact@chimdike.dev"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-gray-400 hover:text-white" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        {/* Orb Section - Only show when no messages or just welcome */}
        {messages.length <= 1 && (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className={`orb ${isSpeaking ? "speaking" : ""} mb-8`} />
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">
              <span className="gradient-text">Hey, I'm Chimdike's Echo</span>
            </h2>
            <p className="text-gray-400 text-center max-w-md mb-8">
              Your AI-powered guide to everything about Chimdike John -
              Software Engineer from Port Harcourt, Nigeria. Ask me anything!
            </p>

            {/* Suggested Questions */}
            <div className="flex flex-wrap gap-2 justify-center max-w-lg">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="px-4 py-2 rounded-full text-sm bg-white/5 border border-white/10
                           hover:border-violet-500/50 hover:bg-violet-500/10 transition-all"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.slice(1).map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 ${message.role === "user"
                  ? "message-user text-white"
                  : "message-assistant"
                  }`}
              >
                <p className="text-sm md:text-base whitespace-pre-wrap">
                  {message.content}
                </p>

                {/* Voice Button for Assistant Messages */}
                {message.role === "assistant" && (
                  <div className="mt-2 pt-2 border-t border-white/10 flex items-center gap-2">
                    <button
                      onClick={() => playVoice(message.id, message.content)}
                      disabled={loadingVoice === message.id}
                      className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-violet-400
                               transition-colors disabled:opacity-50"
                    >
                      {loadingVoice === message.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : playingId === message.id ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                      {loadingVoice === message.id
                        ? "Generating..."
                        : playingId === message.id
                          ? "Stop"
                          : "Play Voice"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="message-assistant rounded-2xl px-4 py-3">
                <div className="flex items-center gap-1">
                  <div className="typing-dot w-2 h-2 bg-violet-400 rounded-full" />
                  <div className="typing-dot w-2 h-2 bg-violet-400 rounded-full" />
                  <div className="typing-dot w-2 h-2 bg-violet-400 rounded-full" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="sticky bottom-0 glass border-t border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about Chimdike..."
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3
                         text-white placeholder-gray-500 focus:outline-none input-glow transition-all"
                disabled={isLoading}
              />
            </div>

            {/* Voice Visualizer */}
            <VoiceVisualizer />

            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className="p-3 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500
                       text-white hover:opacity-90 transition-opacity disabled:opacity-50
                       disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
          <p className="text-center text-xs text-gray-500 mt-3">
            Powered by Groq AI & ElevenLabs | Built with Vibe Coding
          </p>
        </div>
      </div>

      {/* Live Pulse GitHub Feed */}
      <LivePulse />
    </main>
  );
}
