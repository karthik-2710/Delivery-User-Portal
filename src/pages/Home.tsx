import { motion } from 'framer-motion';
import { Clock, Shield, Globe, Award, Zap, Truck, Thermometer, User, Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import TrackingBar from '../components/TrackingBar';

const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

export default function Home() {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-0 inset-x-0 h-full pointer-events-none">
                    <div className="absolute top-0 right-10 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
                    <div className="absolute bottom-0 left-10 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={staggerContainer}
                        className="space-y-8"
                    >
                        <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 text-cyan-400 font-semibold text-sm border border-slate-700/50 backdrop-blur-md">
                            <Award className="w-4 h-4" />
                            <span>#1 Premium Courier Network</span>
                        </motion.div>

                        <motion.h1 variants={fadeIn} className="text-5xl lg:text-7xl font-bold leading-tight text-white tracking-tight">
                            Global Logistics <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Reimagined.</span>
                        </motion.h1>

                        <motion.p variants={fadeIn} className="text-xl text-slate-400 max-w-lg leading-relaxed">
                            Experience the future of delivery. AI-driven routing, real-time transparency, and white-glove service for your most critical shipments.
                        </motion.p>

                        <motion.div variants={fadeIn} className="pt-4 max-w-lg">
                            <TrackingBar className="shadow-cyan-500/5" />
                        </motion.div>

                        <motion.div variants={fadeIn} className="pt-4 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-400">
                            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-cyan-400" /> Same-Day Delivery</span>
                            <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-cyan-400" /> Secure Handling</span>
                            <span className="flex items-center gap-2"><Globe className="w-4 h-4 text-cyan-400" /> 220+ Countries</span>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden lg:block relative"
                    >
                        {/* 3D-style Abstract Card */}
                        <div className="relative z-10 glass-panel p-8 transform rotate-[-3deg] hover:rotate-0 transition-all duration-500 border-slate-700/50">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/20">
                                        <User className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-lg">Shipment Update</h3>
                                        <p className="text-sm text-emerald-400 flex items-center gap-1">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                            </span>
                                            Live Tracking
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Tracking ID</p>
                                    <p className="font-mono font-bold text-slate-200">#DEC-8821</p>
                                </div>
                            </div>

                            <div className="space-y-8 relative pl-2">
                                <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-800" />

                                {[
                                    { title: "Delivered to Recipient", time: "10:30 AM", status: "completed", desc: "Signed by: Arjun M." },
                                    { title: "Out for Delivery", time: "08:45 AM", status: "completed", desc: "Agent: Vikram Singh" },
                                    { title: "Arrived at Local Hub", time: "06:15 AM", status: "completed", desc: "Processing complete" },
                                ].map((item, i) => (
                                    <div key={i} className="relative flex gap-6 group">
                                        <div className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center border border-slate-700 shadow-xl transition-colors ${i === 0 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
                                            {i === 0 ? <Check className="w-6 h-6" /> : <div className="w-2 h-2 bg-current rounded-full" />}
                                        </div>
                                        <div className="pb-2">
                                            <h4 className={`font-bold text-lg ${i === 0 ? 'text-white' : 'text-slate-400'}`}>{item.title}</h4>
                                            <p className="text-sm text-slate-500 mb-1 font-mono">{item.time}</p>
                                            <p className="text-sm text-slate-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Decor elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-2xl opacity-20 animate-pulse" />
                        <div className="absolute -bottom-5 -left-5 z-0 w-full h-full border border-cyan-500/20 rounded-3xl transform rotate-[6deg]" />
                    </motion.div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 relative" id="services">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-white sm:text-5xl mb-6">Premium Logistics Solutions</h2>
                        <p className="text-lg text-slate-400">Tailored delivery services designed for speed, security, and reliability.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "High-Speed Express", desc: "Guaranteed same-day delivery between major metros when booked before 12 PM.", icon: <Zap className="w-6 h-6" />, color: "from-amber-400 to-orange-500", bg: "bg-orange-500/10" },
                            { title: "Surface Logistics", desc: "Economical and reliable transport for heavy goods with real-time fleet tracking.", icon: <Truck className="w-6 h-6" />, color: "from-blue-400 to-indigo-500", bg: "bg-blue-500/10" },
                            { title: "Cold Chain", desc: "Temperature-controlled logistics for sensitive pharmaceuticals and perishables.", icon: <Thermometer className="w-6 h-6" />, color: "from-cyan-400 to-emerald-500", bg: "bg-emerald-500/10" },
                        ].map((service, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="glass-card p-8 group relative overflow-hidden"
                            >
                                <div className={`absolute top-0 right-0 p-32 ${service.bg} blur-3xl rounded-full -mr-16 -mt-16 transition-opacity opacity-0 group-hover:opacity-100`} />

                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}>
                                    <div className="text-white">
                                        {service.icon}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{service.title}</h3>
                                <p className="text-slate-400 mb-6 leading-relaxed">{service.desc}</p>
                                <Link to="/services/express" className="inline-flex items-center text-cyan-400 font-semibold hover:gap-2 transition-all">
                                    Explore Service <ArrowUpRight className="w-4 h-4 ml-1" />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-600/5" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-4xl sm:text-6xl font-bold text-white mb-8 tracking-tight">Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Accelerate?</span></h2>
                    <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">Join the next generation of logistics. Fast, secure, and always on time.</p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link to="/ship" className="btn-primary text-lg px-10 py-4 shadow-cyan-500/20">
                            Book Your Shipment
                        </Link>
                        <Link to="/track" className="px-10 py-4 rounded-xl border border-slate-700 text-white font-bold hover:bg-slate-800 transition-all text-lg backdrop-blur-sm">
                            Track Package
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
