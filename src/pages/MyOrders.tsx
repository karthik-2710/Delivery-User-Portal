import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import type { Order } from '../lib/orderUtils';
import { OrderStatus } from '../lib/orderUtils';
import { motion } from 'framer-motion';
import { Package, Truck, MapPin, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function MyOrders() {
    const { currentUser, loading: authLoading } = useAuth() || {};
    const navigate = useNavigate();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    useEffect(() => {
        if (!authLoading && !currentUser) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            if (!currentUser) return;

            try {
                // Determine order by field. Firestore requires an index for compound queries (userId + createdAt).
                // If index is missing, it might error. For now, let's try just filtering by userId and sorting client-side if needed,
                // or assume index exists. Safest for prototype: Filter by userId, sort client side.
                const q = query(
                    collection(db, "orders"),
                    where("userId", "==", currentUser.uid)
                );

                const querySnapshot = await getDocs(q);
                const fetchedOrders: Order[] = [];
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    // Map trackingId to orderId for the interface
                    fetchedOrders.push({ ...data, orderId: data.trackingId } as Order);
                });

                // Client-side sort by createdAt descending
                fetchedOrders.sort((a, b) => {
                    const dateA = a.createdAt?.seconds || 0;
                    const dateB = b.createdAt?.seconds || 0;
                    return dateB - dateA;
                });

                setOrders(fetchedOrders);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [currentUser, authLoading, navigate]);

    const filteredOrders = orders.filter(order => {
        if (filter === 'all') return true;
        const isCompleted = order.status === OrderStatus.DELIVERED || order.status === OrderStatus.CANCELLED;
        return filter === 'completed' ? isCompleted : !isCompleted;
    });

    if (loading || authLoading) {
        return (
            <div className="min-h-screen bg-slate-950 pt-24 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">My Orders</h1>
                        <p className="text-slate-400 mt-1">Manage and track your shipments</p>
                    </div>
                    <Link to="/ship" className="btn-primary flex items-center gap-2 self-start sm:self-auto">
                        <Package className="w-4 h-4" /> New Shipment
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex gap-2 border-b border-slate-800 pb-1">
                    {(['all', 'active', 'completed'] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors relative ${filter === f ? 'text-cyan-400 bg-slate-800/50' : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                                }`}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                            {filter === f && (
                                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                    {filteredOrders.length === 0 ? (
                        <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
                            <Package className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-white mb-2">No orders found</h3>
                            <p className="text-slate-400 mb-6">You haven't placed any orders in this category yet.</p>
                            {filter !== 'all' && (
                                <button onClick={() => setFilter('all')} className="text-cyan-400 hover:underline">
                                    View all orders
                                </button>
                            )}
                        </div>
                    ) : (
                        filteredOrders.map((order, idx) => (
                            <motion.div
                                key={order.orderId || idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors group"
                            >
                                <div className="flex flex-col lg:flex-row gap-6 lg:items-center justify-between">

                                    {/* Order Info */}
                                    <div className="space-y-4 lg:w-1/3">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${order.status === OrderStatus.DELIVERED ? 'bg-emerald-500/10 text-emerald-400' :
                                                order.status === OrderStatus.CANCELLED ? 'bg-red-500/10 text-red-400' :
                                                    'bg-cyan-500/10 text-cyan-400'
                                                }`}>
                                                <Truck className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-sm text-slate-400">Tracking ID</div>
                                                <div className="font-mono font-bold text-white tracking-wide">{order.orderId}</div>
                                            </div>
                                        </div>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${order.status === OrderStatus.PENDING ? 'bg-slate-800 text-slate-300 border-slate-700' :
                                            order.status === OrderStatus.IN_TRANSIT ? 'bg-blue-900/30 text-blue-300 border-blue-800' :
                                                order.status === OrderStatus.DELIVERED ? 'bg-emerald-900/30 text-emerald-300 border-emerald-800' :
                                                    'bg-slate-800 text-slate-300 border-slate-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>

                                    {/* Route */}
                                    <div className="flex-1 space-y-3">
                                        <div className="flex items-center gap-2 text-sm">
                                            <MapPin className="w-4 h-4 text-emerald-500" />
                                            <span className="text-slate-300 truncate">{order.fromLocation}</span>
                                        </div>
                                        <div className="pl-2 ml-2 border-l border-slate-700 h-4" />
                                        <div className="flex items-center gap-2 text-sm">
                                            <MapPin className="w-4 h-4 text-red-500" />
                                            <span className="text-slate-300 truncate">{order.toLocation}</span>
                                        </div>
                                    </div>

                                    {/* Stats & Actions */}
                                    <div className="flex flex-col sm:flex-row gap-6 lg:items-center lg:justify-end lg:w-1/3 border-t lg:border-t-0 border-slate-800 pt-4 lg:pt-0">
                                        <div className="flex gap-8">
                                            <div>
                                                <div className="text-xs text-slate-500 uppercase">Distance</div>
                                                <div className="text-white font-medium">{order.distance} km</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-slate-500 uppercase">Amount</div>
                                                <div className="text-white font-medium">₹{order.price}</div>
                                            </div>
                                        </div>

                                        <Link
                                            to={`/track?id=${order.orderId}`}
                                            className="btn-secondary text-sm py-2 px-4 flex items-center justify-center gap-2 whitespace-nowrap"
                                        >
                                            Track Order <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>

                                </div>
                            </motion.div>
                        ))
                    )}
                </div>

            </div>
        </div>
    );
}
