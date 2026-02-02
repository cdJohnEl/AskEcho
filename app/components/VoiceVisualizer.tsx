"use client";

import { useEffect, useState } from "react";

export default function VoiceVisualizer() {
    const [isSpeaking, setIsSpeaking] = useState(false);

    useEffect(() => {
        const checkSpeaking = () => {
            setIsSpeaking(window.speechSynthesis.speaking);
        };

        const interval = setInterval(checkSpeaking, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative flex items-center justify-center w-24 h-24">
            {/* Outer glow layers */}
            <div
                className={`absolute inset-0 rounded-full transition-all duration-500 ${isSpeaking
                        ? "bg-purple-500/30 blur-2xl opacity-75 animate-pulse-glow"
                        : "bg-blue-900/20 blur-xl opacity-50"
                    }`}
            />
            <div
                className={`absolute inset-2 rounded-full transition-all duration-500 ${isSpeaking
                        ? "bg-purple-400/40 blur-xl opacity-75 animate-pulse-glow-delayed"
                        : "bg-blue-800/20 blur-lg opacity-40"
                    }`}
            />

            {/* Core orb */}
            <div
                className={`relative w-16 h-16 rounded-full transition-all duration-300 ${isSpeaking
                        ? "bg-gradient-to-br from-purple-400 to-pink-500 shadow-lg shadow-purple-500/50 animate-breathing"
                        : "bg-gradient-to-br from-blue-600 to-blue-800 shadow-md shadow-blue-500/30"
                    }`}
            >
                {/* Inner highlight */}
                <div className="absolute inset-2 rounded-full bg-white/20 blur-sm" />
            </div>

            <style jsx>{`
        @keyframes pulse-glow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.75;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.9;
          }
        }

        @keyframes pulse-glow-delayed {
          0%, 100% {
            transform: scale(1);
            opacity: 0.75;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.85;
          }
        }

        @keyframes breathing {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-pulse-glow-delayed {
          animation: pulse-glow-delayed 2s ease-in-out infinite 0.3s;
        }

        .animate-breathing {
          animation: breathing 2s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
}
