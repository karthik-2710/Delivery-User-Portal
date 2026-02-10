import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Truck, Package, ArrowUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import TrackingBar from '../components/TrackingBar';
import { motion } from 'framer-motion';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import type { Order } from '../lib/orderUtils';
import { OrderStatus } from '../lib/orderUtils';

export default function Tracking() {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'error'>('idle');
    const [order, setOrder] = useState<Order | null>(null);

    useEffect(() => {
        if (!id) {
            setStatus('idle');
            setOrder(null);
            return;
        }

        const fetchOrder = async () => {
            setStatus('loading');
            try {
                const q = query(
                    collection(db, "orders"),
                    where("trackingId", "==", id)
                );

                const querySnapshot = await getDocs(q);
                if (querySnapshot.empty) {
                    setStatus('error');
                    setOrder(null);
                } else {
                    const docFn = querySnapshot.docs[0];
                    setOrder({ ...docFn.data(), orderId: docFn.data().trackingId } as Order);
                    setStatus('found');
                }
            } catch (err) {
                console.error("Error fetching order:", err);
                setStatus('error');
            }
        };

        fetchOrder();
    }, [id]);

    const getStepStatus = (stepIndex: number, currentStatus: string) => {
        const flow = [
            OrderStatus.PENDING,
            OrderStatus.ACCEPTED,
            OrderStatus.PICKED_UP,
            OrderStatus.IN_TRANSIT,
            OrderStatus.DELIVERED
        ];

        const currentIndex = flow.indexOf(currentStatus as any);
        if (currentIndex === -1 && currentStatus === OrderStatus.CANCELLED) return 'cancelled';

        if (stepIndex <= currentIndex) return 'completed';
        return 'pending';
    };

    const timelineSteps = [
        { title: "Order Placed", date: "Date of booking", icon: Package },
        { title: "Pickup Completed", date: "Package with driver", icon: ArrowUp },
        { title: "In Transit", date: "On the way", icon: Truck },
        { title: "Delivered", date: "Destination reached", icon: CheckCircle2 }
    ];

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

                {status === 'loading' && (
                    <div className="text-center py-20 glass-panel">
                        <div className="animate-spin w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                        <p className="text-slate-400">Locating your package...</p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="text-center py-20 glass-panel border-red-500/30">
                        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-white mb-2">Tracking ID Not Found</h2>
                        <p className="text-slate-400">We couldn't find an order with ID <span className="font-mono text-slate-300">{id}</span>.</p>
                        <p className="text-slate-500 text-sm mt-2">Please check the ID and try again.</p>
                    </div>
                )}

                {status === 'found' && order && (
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
                                    <div className="text-2xl font-bold font-mono text-white">{order.orderId}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className={`px-4 py-2 rounded-lg text-sm font-medium border flex items-center gap-2 ${order.status === OrderStatus.DELIVERED ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                        order.status === OrderStatus.CANCELLED ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                            'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                                        }`}>
                                        <div className={`w-2 h-2 rounded-full ${order.status === OrderStatus.DELIVERED ? 'bg-emerald-500' :
                                            order.status === OrderStatus.CANCELLED ? 'bg-red-500' :
                                                'bg-cyan-500 animate-pulse'
                                            }`} />
                                        {order.status}
                                    </div>
                                    <div className="text-sm text-slate-400 hidden sm:block">
                                        Amount: <span className="text-slate-200 font-bold">₹{order.price}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Timeline */}
                            <div className="lg:col-span-2 relative">
                                <div className="space-y-8 relative">
                                    {/* Vertical Line */}
                                    <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-800" />

                                    {timelineSteps.map((step, i) => {
                                        const stepStatus = getStepStatus(i, order.status);
                                        const isCompleted = stepStatus === 'completed';

                                        return (
                                            <div key={i} className="relative flex gap-6 group">
                                                <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 shadow-lg transition-all ${isCompleted
                                                    ? 'bg-cyan-500 border-cyan-400 text-white shadow-cyan-500/30'
                                                    : 'bg-slate-900 border-slate-700 text-slate-600'
                                                    }`}>
                                                    <step.icon className="w-4 h-4" />
                                                </div>
                                                <div className={`${isCompleted ? 'text-slate-200' : 'text-slate-600'} transition-colors`}>
                                                    <div className="font-bold text-lg">{step.title}</div>
                                                    <div className="text-sm text-slate-500">{step.date}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Details Sidebar */}
                            <div className="space-y-6">
                                <div className="p-6 bg-slate-800/40 rounded-xl space-y-4 border border-slate-700/50">
                                    <div>
                                        <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">From</div>
                                        <div className="font-medium text-slate-200">{order.fromLocation}</div>
                                    </div>
                                    <div className="w-full h-px bg-slate-700/50" />
                                    <div>
                                        <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">To</div>
                                        <div className="font-medium text-slate-200">{order.toLocation}</div>
                                    </div>
                                </div>

                                <div className="p-6 border border-slate-700/50 rounded-xl space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Service</span>
                                        <span className="font-medium text-cyan-400 capitalize">{order.serviceName}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Weight</span>
                                        <span className="font-medium text-slate-300">{order.weight} kg</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Distance</span>
                                        <span className="font-medium text-slate-300">{order.distance} km</span>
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
