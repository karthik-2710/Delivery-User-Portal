import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, MapPin, CreditCard, ChevronRight, Check, Loader2 } from 'lucide-react';

export default function Ship() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleNext = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(s => s + 1);
        }, 500);
    }

    return (
        <div className="min-h-screen pt-28 pb-12 relative">
            <div className="absolute top-20 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-3xl mx-auto px-4 relative z-10">
                {/* Steps */}
                <div className="mb-12 flex justify-between items-center relative">
                    <div className="absolute left-0 top-1/2 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0" />
                    {[
                        { num: 1, label: "Details", icon: <MapPin className="w-4 h-4" /> },
                        { num: 2, label: "Service", icon: <Truck className="w-4 h-4" /> },
                        { num: 3, label: "Payment", icon: <CreditCard className="w-4 h-4" /> },
                        { num: 4, label: "Done", icon: <Check className="w-4 h-4" /> },
                    ].map((s) => (
                        <div key={s.num} className="relative z-10 flex flex-col items-center gap-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${step >= s.num ? 'bg-cyan-500 border-cyan-400 text-white shadow-lg shadow-cyan-500/25' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>
                                {s.icon}
                            </div>
                            <span className={`text-xs font-semibold ${step >= s.num ? 'text-cyan-400' : 'text-slate-600'}`}>{s.label}</span>
                        </div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="glass-panel p-8"
                    >
                        {step === 1 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold text-white">Shipment Details</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <h3 className="font-semibold text-slate-500 uppercase text-xs tracking-wider">Origin</h3>
                                        <input className="input-field" placeholder="Pincode" />
                                        <input className="input-field" placeholder="Address Line 1" />
                                        <input className="input-field" placeholder="City, State" />
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="font-semibold text-slate-500 uppercase text-xs tracking-wider">Destination</h3>
                                        <input className="input-field" placeholder="Pincode" />
                                        <input className="input-field" placeholder="Address Line 1" />
                                        <input className="input-field" placeholder="City, State" />
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-slate-700/50">
                                    <h3 className="font-semibold text-slate-500 uppercase text-xs tracking-wider mb-4">Package Info</h3>
                                    <div className="grid grid-cols-3 gap-4">
                                        <input className="input-field" placeholder="Weight (kg)" />
                                        <input className="input-field" placeholder="Length (cm)" />
                                        <input className="input-field" placeholder="Width (cm)" />
                                    </div>
                                </div>
                                <button onClick={handleNext} className="btn-primary w-full py-4 text-lg shadow-cyan-500/20">
                                    {loading ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : <span className="flex items-center justify-center gap-2">Find Services <ChevronRight className="w-5 h-5" /></span>}
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold text-white">Select Service</h2>
                                <div className="space-y-4">
                                    {[
                                        { name: "Express Corridor", time: "Same Day (by 8 PM)", cost: "₹450", tag: "Fastest", color: "from-cyan-500 to-blue-500" },
                                        { name: "Standard Air", time: "Tomorrow (by 12 PM)", cost: "₹280", tag: "Popular", color: "from-slate-700 to-slate-600" },
                                        { name: "Surface Heavy", time: "2-3 Days", cost: "₹120", tag: "Saver", color: "from-slate-700 to-slate-600" },
                                    ].map((s, i) => (
                                        <div key={i} className="glass-card group flex items-center justify-between p-5 cursor-pointer hover:border-cyan-500/50" onClick={handleNext}>
                                            <div className="flex items-center gap-4">
                                                <div className={`p-3 rounded-lg bg-gradient-to-br ${s.color} text-white shadow-lg`}>
                                                    <Truck className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{s.name}</h3>
                                                    <p className="text-sm text-slate-400">{s.time}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-bold text-xl text-white">{s.cost}</div>
                                                {s.tag && <div className="text-xs font-semibold bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full inline-block mt-1 border border-emerald-500/30">{s.tag}</div>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button onClick={() => setStep(1)} className="text-slate-500 hover:text-white transition-colors text-sm">Back</button>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 text-center">
                                <h2 className="text-2xl font-bold text-white">Payment</h2>
                                <div className="p-8 bg-slate-800/40 rounded-xl border border-dashed border-slate-600">
                                    <p className="text-slate-500 mb-4">Mock Payment Gateway</p>
                                    <h3 className="text-4xl font-bold text-white mb-2">₹450.00</h3>
                                    <p className="text-sm text-slate-400">Total Amount</p>
                                </div>
                                <button onClick={handleNext} className="btn-secondary w-full py-4 text-lg shadow-emerald-500/20 bg-emerald-500 hover:bg-emerald-600 border-emerald-500 text-white">
                                    {loading ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : "Pay Now"}
                                </button>
                                <button onClick={() => setStep(2)} className="text-slate-500 hover:text-white transition-colors text-sm">Back</button>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="text-center py-8">
                                <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/30 shadow-2xl shadow-emerald-500/20">
                                    <Check className="w-12 h-12 text-emerald-400" />
                                </div>
                                <h2 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h2>
                                <p className="text-slate-400 mb-8 max-w-md mx-auto">Your shipment has been booked successfully. A pickup agent will be assigned shortly.</p>
                                <div className="bg-slate-800/50 p-4 rounded-xl inline-block mb-8 border border-slate-700">
                                    <span className="text-slate-500 text-sm">Tracking ID:</span>
                                    <span className="ml-2 font-mono font-bold text-cyan-400 tracking-wider">DEC-99821</span>
                                </div>
                                <div className="flex gap-4 justify-center">
                                    <button onClick={() => window.location.href = '/track?id=DEC-99821'} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 rounded-xl font-medium transition-all">Track Order</button>
                                    <button onClick={() => setStep(1)} className="px-6 py-3 btn-primary rounded-xl font-medium">Book Another</button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
