"use client";

import { useEffect, useState } from "react";

export default function VoiceTestPage() {
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [selectedVoice, setSelectedVoice] = useState<string>("");
    const [testText, setTestText] = useState(
        "Hello! I'm Chimdike John, a passionate Software Engineer from Port Harcourt, Nigeria."
    );

    useEffect(() => {
        const loadVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            setVoices(availableVoices);

            // Auto-select first male voice
            const maleVoice = availableVoices.find((v) =>
                v.name.toLowerCase().includes("male") ||
                v.name.includes("David") ||
                v.name.includes("Daniel")
            );
            if (maleVoice) {
                setSelectedVoice(maleVoice.name);
            }
        };

        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);

    const playVoice = (voiceName: string) => {
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(testText);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;

        const voice = voices.find((v) => v.name === voiceName);
        if (voice) {
            utterance.voice = voice;
        }

        window.speechSynthesis.speak(utterance);
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">🎙️ Voice Tester</h1>
                    <p className="text-gray-300">
                        Listen to all available voices and pick your favorite for the chat
                    </p>
                </div>

                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6">
                    <label className="block text-white font-semibold mb-2">
                        Test Text:
                    </label>
                    <textarea
                        value={testText}
                        onChange={(e) => setTestText(e.target.value)}
                        className="w-full bg-white/5 text-white border border-white/20 rounded-lg p-3 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter text to test voices..."
                    />
                </div>

                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-white">
                            Available Voices ({voices.length})
                        </h2>
                        <button
                            onClick={stopSpeaking}
                            className="px-4 py-2 bg-red-500/80 hover:bg-red-600 text-white rounded-lg transition"
                        >
                            Stop All
                        </button>
                    </div>

                    <div className="space-y-2 max-h-[500px] overflow-y-auto">
                        {voices.map((voice) => {
                            const isMale =
                                voice.name.toLowerCase().includes("male") ||
                                voice.name.includes("David") ||
                                voice.name.includes("Daniel") ||
                                voice.name.includes("Fred") ||
                                voice.name.includes("Alex");

                            return (
                                <div
                                    key={voice.name}
                                    className={`flex items-center justify-between p-4 rounded-lg transition ${selectedVoice === voice.name
                                            ? "bg-purple-500/30 border-2 border-purple-400"
                                            : "bg-white/5 hover:bg-white/10 border-2 border-transparent"
                                        }`}
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-white font-semibold">
                                                {voice.name}
                                            </h3>
                                            {isMale && (
                                                <span className="px-2 py-1 bg-blue-500/50 text-blue-100 text-xs rounded-full">
                                                    Male
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-gray-400 text-sm">
                                            {voice.lang} • {voice.localService ? "Local" : "Remote"}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedVoice(voice.name);
                                                playVoice(voice.name);
                                            }}
                                            className="px-4 py-2 bg-purple-500/80 hover:bg-purple-600 text-white rounded-lg transition"
                                        >
                                            ▶ Play
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-6 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                    <p className="text-yellow-200 text-sm">
                        <strong>💡 Tip:</strong> Once you find your favorite voice, copy its
                        exact name and I'll update the code to use it by default!
                    </p>
                </div>
            </div>
        </div>
    );
}
