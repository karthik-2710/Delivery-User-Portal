import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Calculator, Truck, ArrowRight, Weight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingCalculatorProps {
    serviceName: string;
}

export default function BookingCalculator({ serviceName }: BookingCalculatorProps) {
    const { currentUser } = useAuth() || {};
    const navigate = useNavigate();

    const [fromLocation, setFromLocation] = useState('');
    const [toLocation, setToLocation] = useState('');
    const [weight, setWeight] = useState('');
    const [distance, setDistance] = useState<number | null>(null);
    const [price, setPrice] = useState<number | null>(null);
    const [calculating, setCalculating] = useState(false);

    const calculateDistance = async () => {
        setCalculating(true);
        // Mocking API call latency
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (fromLocation && toLocation) {
            const mockDist = Math.floor(Math.random() * 500) + 10;
            setDistance(mockDist);
            calculatePrice(mockDist, Number(weight));
        }
        setCalculating(false);
    };

    const calculatePrice = (dist: number, wt: number) => {
        let ratePerKg = 0;
        if (dist < 50) ratePerKg = 25;
        else if (dist <= 200) ratePerKg = 45;
        else ratePerKg = 65;

        const calculatedPrice = Math.floor(dist * 0.5 + (ratePerKg * wt));
        setPrice(calculatedPrice);
    };

    const handleBook = () => {
        if (!currentUser) {
            // Toast notification would go here
            alert("Please login to book a shipment.");
            navigate('/login');
            return;
        }
        alert(`Booking Confirmed for ${serviceName}!\nTotal: ₹${price}`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-8 relative overflow-hidden"
        >
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none" />

            <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white">
                    <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg shadow-lg shadow-cyan-500/20">
                        <Calculator className="w-5 h-5 text-white" />
                    </div>
                    <span>Get Instant Quote</span>
                    <span className="text-sm font-normal text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/50">
                        {serviceName}
                    </span>
                </h3>

                <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 ml-1">Pickup Location</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <MapPin className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Enter origin city"
                                    className="input-field pl-11"
                                    value={fromLocation}
                                    onChange={(e) => setFromLocation(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 ml-1">Drop Location</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <MapPin className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Enter destination city"
                                    className="input-field pl-11"
                                    value={toLocation}
                                    onChange={(e) => setToLocation(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Package Weight (kg)</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Weight className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                            </div>
                            <input
                                type="number"
                                placeholder="0.0"
                                className="input-field pl-11"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        onClick={calculateDistance}
                        disabled={!fromLocation || !toLocation || !weight || calculating}
                        className="w-full btn-primary flex items-center justify-center gap-2 group relative overflow-hidden"
                    >
                        {calculating ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Calculating Best Rates...</span>
                            </>
                        ) : (
                            <>
                                <span>Calculate Shipping</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>

                    <AnimatePresence>
                        {distance !== null && price !== null && !calculating && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                                className="overflow-hidden"
                            >
                                <div className="mt-2 p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-slate-700/50 relative">
                                    {/* Result Decor */}
                                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:20px_20px]" />

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-6">
                                            <div>
                                                <p className="text-slate-400 text-sm">Total Distance</p>
                                                <p className="text-xl font-bold text-white flex items-center gap-1">
                                                    {distance} <span className="text-sm text-slate-500">km</span>
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-slate-400 text-sm">Weight</p>
                                                <p className="text-xl font-bold text-white flex items-center gap-1 justify-end">
                                                    {weight} <span className="text-sm text-slate-500">kg</span>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="h-px bg-slate-700/50 my-4" />

                                        <div className="flex items-end justify-between mb-6">
                                            <div>
                                                <p className="text-slate-400 text-sm mb-1">Estimated Cost</p>
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-2xl font-bold text-cyan-400">₹</span>
                                                    <span className="text-4xl font-extrabold text-white tracking-tight">{price}</span>
                                                </div>
                                            </div>
                                            <div className="bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Best Value</span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={handleBook}
                                            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                                        >
                                            <Truck className="w-5 h-5" />
                                            <span>BOOK SHIPMENT NOW</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
}
