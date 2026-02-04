import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Truck, MapPin, Package, ArrowUp } from 'lucide-react';
import TrackingBar from '../components/TrackingBar';
import { motion } from 'framer-motion';

export default function Tracking() {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const [status, setStatus] = useState<'loading' | 'found' | 'error'>('loading');

    useEffect(() => {
        if (id) {
            setStatus('loading');
            // Mock API call
            setTimeout(() => {
                setStatus('found');
            }, 1000);
        }
    }, [id]);

    if (!id) {
        return (
            <div className="min-h-screen pt-32 pb-12 px-4 flex flex-col items-center justify-center relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 inset-x-0 h-full pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
                </div>

                <div className="text-center mb-12 relative z-10">
                    <h1 className="text-4xl font-bold text-white mb-4">Track Your Shipment</h1>
                    <p className="text-slate-400">Enter your tracking ID to see real-time updates.</p>
                </div>
                <div className="w-full max-w-2xl relative z-10">
                    <TrackingBar className="shadow-cyan-500/10" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-28 pb-12 relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-4xl mx-auto px-4 relative z-10">
                <div className="mb-8">
                    <TrackingBar className="shadow-lg" />
                </div>

                {status === 'loading' ? (
                    <div className="text-center py-20 glass-panel">
                        <div className="animate-spin w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                        <p className="text-slate-400">Locating your package...</p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-slate-700/50 bg-slate-800/20">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="text-sm text-slate-400 mb-1">Tracking ID</div>
                                    <div className="text-2xl font-bold font-mono text-white">{id}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium border border-emerald-500/20 flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        In Transit
                                    </div>
                                    <div className="text-sm text-slate-400">
                                        Est. Delivery: <span className="text-slate-200 font-bold">Today, 8:00 PM</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Timeline */}
                            <div className="lg:col-span-2 relative">
                                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-700" />

                                <div className="space-y-8">
                                    {[
                                        { status: "Out for Delivery", loc: "South Delhi Hub", time: "10:30 AM", date: "Today", icon: <Truck className="w-5 h-5" />, active: true },
                                        { status: "Arrived at Regional Hub", loc: "Okhla Phase III", time: "06:15 AM", date: "Today", icon: <MapPin className="w-5 h-5" />, active: false },
                                        { status: "Departed from Source", loc: "Jaipur, Rajasthan", time: "11:45 PM", date: "Yesterday", icon: <ArrowUp className="w-5 h-5" />, active: false },
                                        { status: "Pickup Complete", loc: "Jaipur Center", time: "06:30 PM", date: "Yesterday", icon: <Package className="w-5 h-5" />, active: false },
                                    ].map((step, i) => (
                                        <div key={i} className="relative flex gap-6 group">
                                            <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 shadow-lg transition-all ${i === 0 ? 'bg-cyan-500 border-cyan-400 text-white scale-110 shadow-cyan-500/30' : 'bg-slate-800 border-slate-600 text-slate-400'}`}>
                                                {step.icon}
                                            </div>
                                            <div className={`${i === 0 ? 'text-white' : 'text-slate-500'} transition-colors`}>
                                                <div className="font-bold text-lg">{step.status}</div>
                                                <div className="text-sm text-slate-400">{step.loc}</div>
                                                <div className="text-xs mt-1 font-mono text-slate-500">{step.date}, {step.time}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Details Sidebar */}
                            <div className="space-y-6">
                                <div className="p-6 bg-slate-800/40 rounded-xl space-y-4 border border-slate-700/50">
                                    <div>
                                        <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">From</div>
                                        <div className="font-medium text-slate-200">Jaipur, RJ</div>
                                    </div>
                                    <div className="w-full h-px bg-slate-700/50" />
                                    <div>
                                        <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">To</div>
                                        <div className="font-medium text-slate-200">New Delhi, DL</div>
                                    </div>
                                </div>

                                <div className="p-6 border border-slate-700/50 rounded-xl space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Service</span>
                                        <span className="font-medium text-cyan-400">Express Corridor</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Weight</span>
                                        <span className="font-medium text-slate-300">2.5 kg</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Pieces</span>
                                        <span className="font-medium text-slate-300">1</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
