import React, { useState } from 'react';
import { Search, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TrackingBar({ className = "" }: { className?: string }) {
    const [trackingId, setTrackingId] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleTrack = (e: React.FormEvent) => {
        e.preventDefault();
        if (!trackingId) return;

        setIsLoading(true);
        // Simulate API delay
        setTimeout(() => {
            setIsLoading(false);
            navigate(`/track?id=${trackingId}`);
        }, 800);
    };

    return (
        <form onSubmit={handleTrack} className={`glass-panel p-2 flex items-center w-full max-w-2xl mx-auto ${className}`}>
            <div className="pl-6 text-slate-400">
                <Search className="w-5 h-5" />
            </div>
            <input
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter Tracking ID (e.g. DEL123456789)"
                className="flex-1 px-4 py-3 outline-none text-white placeholder:text-slate-500 font-medium bg-transparent"
            />
            <button
                type="submit"
                disabled={isLoading}
                className="btn-primary rounded-xl px-8 py-3 font-bold transition-all flex items-center gap-2 disabled:opacity-70"
            >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Track"}
                {!isLoading && <ArrowRight className="w-5 h-5" />}
            </button>
        </form>
    );
}
