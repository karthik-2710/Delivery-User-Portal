import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Calculator, Truck, ArrowRight, Weight, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getCoordinates, getDistance } from '../lib/graphhopper';
import { calculatePricing, type PricingTier, getTierDisplayName } from '../lib/pricing';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { generateTrackingId, OrderStatus } from '../lib/orderUtils';

interface BookingCalculatorProps {
    serviceName: string;
    pricingTier?: PricingTier;
}

export default function BookingCalculator({ serviceName, pricingTier = 'standard' }: BookingCalculatorProps) {
    const { currentUser } = useAuth() || {};
    const navigate = useNavigate();

    const [fromLocation, setFromLocation] = useState('');
    const [toLocation, setToLocation] = useState('');
    const [weight, setWeight] = useState('');

    // Locked API Data
    const [confirmedDistance, setConfirmedDistance] = useState<number | null>(null);
    const [routeSignature, setRouteSignature] = useState<string | null>(null); // "from|to"
    const [price, setPrice] = useState<number | null>(null);

    const [calculating, setCalculating] = useState(false);
    const [booking, setBooking] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Effect: Re-calculate price only if weight changes AND distance is already confirmed
    useEffect(() => {
        if (confirmedDistance !== null && weight) {
            const newPrice = calculatePricing(confirmedDistance, Number(weight), pricingTier);
            setPrice(newPrice);
        }
    }, [weight, confirmedDistance, pricingTier]);

    // Effect: Invalidate distance if locations change
    useEffect(() => {
        const currentSignature = `${fromLocation.trim().toLowerCase()}|${toLocation.trim().toLowerCase()}`;
        if (routeSignature && currentSignature !== routeSignature) {
            setConfirmedDistance(null);
            setPrice(null);
            setRouteSignature(null);
        }
    }, [fromLocation, toLocation, routeSignature]);

    const handleCalculate = async () => {
        setError(null);
        setCalculating(true);

        try {
            const fromCoords = await getCoordinates(fromLocation);
            const toCoords = await getCoordinates(toLocation);

            if (!fromCoords) throw new Error(`Could not find location: ${fromLocation}`);
            if (!toCoords) throw new Error(`Could not find location: ${toLocation}`);

            const dist = await getDistance(fromCoords, toCoords);

            if (dist === null) throw new Error("Could not calculate route between these locations.");

            setConfirmedDistance(dist);
            setRouteSignature(`${fromLocation.trim().toLowerCase()}|${toLocation.trim().toLowerCase()}`);

            // Initial price calc
            if (weight) {
                const newPrice = calculatePricing(dist, Number(weight), pricingTier);
                setPrice(newPrice);
            }

        } catch (err: any) {
            console.error(err);
            setError(err.message || "Calculation failed. Please check your internet connection.");
        } finally {
            setCalculating(false);
        }
    };

    const handleBook = async () => {
        if (!currentUser) {
            alert("Please login to book a shipment.");
            navigate('/login');
            return;
        }

        if (!confirmedDistance || !price) return;

        setBooking(true);
        try {
            const trackingId = generateTrackingId();
            const commission = Math.round(price * 0.15);

            const orderData = {
                trackingId,
                userId: currentUser.uid,
                userEmail: currentUser.email,
                createdAt: serverTimestamp(),
                fromLocation,
                toLocation,
                distance: confirmedDistance,
                weight: Number(weight),
                price,
                commission, // Partner earnings
                partnerId: null, // Open for partners
                serviceName,
                pricingTier,
                status: OrderStatus.PENDING,
                isAvailable: true, // For partner visibility
                estimatedDelivery: "2-3 Days" // Mock estimation for now
            };

            await addDoc(collection(db, "orders"), orderData);

            alert(`Booking Confirmed!\nTracking ID: ${trackingId}\nTotal: ₹${price}`);
            // In a real app, we might redirect to payment first, but here we assume success
            navigate('/my-orders');

        } catch (err) {
            console.error("Error booking shipment:", err);
            setError("Failed to book shipment. Please try again.");
        } finally {
            setBooking(false);
        }
    };

    const isDirty = (routeSignature !== null && (`${fromLocation.trim().toLowerCase()}|${toLocation.trim().toLowerCase()}` !== routeSignature));
    const needsCalculation = confirmedDistance === null || isDirty;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-panel p-8 relative overflow-hidden transition-colors duration-500 ${pricingTier === 'express' ? 'border-orange-500/30 shadow-orange-500/10' :
                pricingTier === 'business' ? 'border-blue-500/30 shadow-blue-500/10' :
                    pricingTier === 'railway' ? 'border-emerald-500/30 shadow-emerald-500/10' : ''
                }`}
        >
            {/* Background Decor */}
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none opacity-20 ${pricingTier === 'express' ? 'bg-orange-600' :
                pricingTier === 'business' ? 'bg-blue-600' :
                    pricingTier === 'railway' ? 'bg-emerald-600' :
                        'bg-cyan-500'
                }`} />

            <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white">
                    <div className={`p-2 rounded-lg shadow-lg ${pricingTier === 'express' ? 'bg-gradient-to-br from-orange-500 to-red-600 shadow-orange-500/20' :
                        pricingTier === 'business' ? 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-500/20' :
                            pricingTier === 'railway' ? 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/20' :
                                'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-cyan-500/20'
                        }`}>
                        <Calculator className="w-5 h-5 text-white" />
                    </div>
                    <span>Get Instant Quote</span>
                    <span className="text-sm font-normal text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/50">
                        {getTierDisplayName(pricingTier)}
                    </span>
                </h3>

                <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 ml-1">Pickup Location</label>
                            <div className="relative group">
                                <MapPin className="absolute left-4 top-3 h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors pointer-events-none" />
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
                                <MapPin className="absolute left-4 top-3 h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors pointer-events-none" />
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
                            <Weight className="absolute left-4 top-3 h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors pointer-events-none" />
                            <input
                                type="number"
                                placeholder="0.0"
                                className="input-field pl-11"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 text-sm flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
                            <p>{error}</p>
                        </div>
                    )}

                    <button
                        onClick={handleCalculate}
                        disabled={!fromLocation || !toLocation || calculating || !needsCalculation}
                        className={`w-full flex items-center justify-center gap-2 group relative overflow-hidden py-3 rounded-xl font-bold transition-all ${!needsCalculation ? 'bg-slate-700 text-slate-400 cursor-not-allowed' :
                            pricingTier === 'express' ? 'btn-primary bg-gradient-to-r from-orange-500 to-red-600 hover:shadow-orange-500/25' :
                                pricingTier === 'business' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20' :
                                    pricingTier === 'railway' ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' :
                                        'btn-primary'
                            }`}
                    >
                        {calculating ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Calculating Route...</span>
                            </>
                        ) : !needsCalculation ? (
                            <>
                                <span>Route Locked</span>
                                <div className="text-xs font-normal opacity-70 ml-2">(Change location to unlock)</div>
                            </>
                        ) : (
                            <>
                                <span>{confirmedDistance ? "Re-Calculate Route" : "Calculate Shipping"}</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>

                    <AnimatePresence>
                        {confirmedDistance !== null && price !== null && !calculating && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                                className="overflow-hidden"
                            >
                                <div className="mt-2 p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-slate-700/50 relative">
                                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:20px_20px]" />

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-6">
                                            <div>
                                                <p className="text-slate-400 text-sm">Total Distance</p>
                                                <p className="text-xl font-bold text-white flex items-center gap-1">
                                                    {confirmedDistance} <span className="text-sm text-slate-500">km</span>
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
                                                    <span className={`text-2xl font-bold ${pricingTier === 'express' ? 'text-orange-400' :
                                                        pricingTier === 'business' ? 'text-blue-400' :
                                                            pricingTier === 'railway' ? 'text-emerald-400' :
                                                                'text-cyan-400'
                                                        }`}>₹</span>
                                                    <span className="text-4xl font-extrabold text-white tracking-tight">{price}</span>
                                                </div>
                                            </div>
                                            {pricingTier === 'business' && (
                                                <div className="bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                                                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Business Rate</span>
                                                </div>
                                            )}
                                            {pricingTier === 'railway' && (
                                                <div className="bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Eco Saver</span>
                                                </div>
                                            )}
                                        </div>

                                        <button
                                            onClick={handleBook}
                                            disabled={booking}
                                            className={`w-full font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${pricingTier === 'express' ? 'bg-orange-500 hover:bg-orange-400 text-white shadow-orange-500/20' :
                                                pricingTier === 'business' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20' :
                                                    pricingTier === 'railway' ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20' :
                                                        'bg-cyan-500 hover:bg-cyan-400 text-slate-900 shadow-cyan-500/20'
                                                } ${booking ? 'opacity-75 cursor-not-allowed' : ''}`}
                                        >
                                            {booking ? (
                                                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                            ) : (
                                                <Truck className="w-5 h-5" />
                                            )}
                                            <span>{booking ? 'CONFIRMING...' : 'BOOK SHIPMENT NOW'}</span>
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
