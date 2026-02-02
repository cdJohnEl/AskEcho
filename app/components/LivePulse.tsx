"use client";

import { useEffect, useState } from "react";

interface Commit {
    sha: string;
    message: string;
    repo: string;
    date: string;
    url: string;
}

export default function LivePulse() {
    const [commits, setCommits] = useState<Commit[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const response = await fetch("/api/github/activity");
                const data = await response.json();
                setCommits(data.commits || []);
            } catch (error) {
                console.error("Failed to fetch GitHub activity:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchActivity();
        // Refresh every 5 minutes
        const interval = setInterval(fetchActivity, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    const getTimeAgo = (dateString: string): string => {
        const date = new Date(dateString);
        const now = new Date();
        const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (seconds < 60) return "just now";
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
        return date.toLocaleDateString();
    };

    const truncate = (text: string, maxLength: number) => {
        return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
    };

    return (
        <div className="hidden lg:block fixed right-4 top-20 w-80 max-h-[calc(100vh-6rem)] overflow-hidden">
            <div className="bg-zinc-900/50 backdrop-blur-lg border border-zinc-800 rounded-2xl p-4 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                    <div className="relative">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                        <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75" />
                    </div>
                    <h2 className="text-white font-bold text-lg">Live Pulse</h2>
                </div>

                {loading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="bg-zinc-800/50 rounded-lg p-3 animate-pulse"
                            >
                                <div className="h-4 bg-zinc-700 rounded w-3/4 mb-2" />
                                <div className="h-3 bg-zinc-700 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-3 max-h-[calc(100vh-12rem)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
                        {commits.length === 0 ? (
                            <p className="text-zinc-500 text-sm text-center py-4">
                                No recent activity
                            </p>
                        ) : (
                            commits.map((commit) => (
                                <a
                                    key={commit.sha}
                                    href={commit.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block bg-zinc-800/50 hover:bg-zinc-800/70 border border-zinc-700/50 rounded-lg p-3 transition-all hover:border-green-500/30 group"
                                >
                                    <div className="flex items-start gap-2 mb-1">
                                        <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 group-hover:animate-pulse" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white text-sm font-medium truncate">
                                                {commit.repo}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-zinc-300 text-xs ml-4 mb-1">
                                        {truncate(commit.message, 60)}
                                    </p>
                                    <div className="flex items-center gap-2 ml-4">
                                        <span className="text-zinc-500 text-xs font-mono">
                                            {commit.sha}
                                        </span>
                                        <span className="text-zinc-600">•</span>
                                        <span className="text-zinc-500 text-xs">
                                            {getTimeAgo(commit.date)}
                                        </span>
                                    </div>
                                </a>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
