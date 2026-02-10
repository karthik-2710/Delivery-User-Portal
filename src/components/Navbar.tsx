import { useState, useEffect } from 'react';
import { Menu, X, Package, User, ChevronDown, Rocket, Truck, Globe, MapPin } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { currentUser, logout } = useAuth() || {};
    const navigate = useNavigate();
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const handleLogout = async () => {
        try {
            if (logout) await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    }

    const navLinkClass = (path: string) => `
        relative px-3 py-2 text-sm font-medium transition-colors duration-200
        ${location.pathname === path ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-300'}
    `;

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed w-full z-50 transition-all duration-300 border-b border-transparent
                ${scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-slate-800/50 shadow-lg' : 'bg-transparent'}`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all duration-300">
                            <Package className="text-white w-6 h-6" />
                            <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="font-bold text-2xl tracking-tight text-white group-hover:text-purple-400 transition-colors">
                            .gdelivery
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className={navLinkClass('/')}>Home</Link>
                        <Link to="/track" className={navLinkClass('/track')}>Tracking</Link>

                        {/* Services Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 text-slate-400 hover:text-cyan-300 font-medium text-sm px-3 py-2">
                                Services <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                            </button>
                            <div className="absolute top-full left-0 w-64 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl p-2 overflow-hidden">
                                    <Link to="/services/express" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 group/item transition-colors">
                                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover/item:bg-indigo-500/20 transition-colors">
                                            <Rocket className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-slate-200 font-medium text-sm">Express</div>
                                            <div className="text-slate-500 text-xs">Fastest delivery option</div>
                                        </div>
                                    </Link>
                                    <Link to="/services/truckloads" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 group/item transition-colors">
                                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover/item:bg-emerald-500/20 transition-colors">
                                            <Truck className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-slate-200 font-medium text-sm">Truckloads</div>
                                            <div className="text-slate-500 text-xs">For large cargo</div>
                                        </div>
                                    </Link>
                                    <Link to="/services/international" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 group/item transition-colors">
                                        <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 group-hover/item:bg-purple-500/20 transition-colors">
                                            <Globe className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-slate-200 font-medium text-sm">International</div>
                                            <div className="text-slate-500 text-xs">Global shipping</div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Ship Now Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 text-slate-400 hover:text-cyan-300 font-medium text-sm px-3 py-2">
                                Ship Now <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                            </button>
                            <div className="absolute top-full left-0 w-64 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl p-2">
                                    <Link to="/ship/business" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 group/item transition-colors">
                                        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 group-hover/item:bg-amber-500/20 transition-colors">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div className="text-slate-200 font-medium text-sm">Business Solutions</div>
                                    </Link>
                                    <Link to="/ship/local" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 group/item transition-colors">
                                        <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 group-hover/item:bg-pink-500/20 transition-colors">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div className="text-slate-200 font-medium text-sm">Local Delivery</div>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {currentUser ? (
                            <div className="flex items-center gap-4 ml-4">
                                <Link
                                    to="/my-orders"
                                    className="text-slate-400 hover:text-cyan-400 text-sm font-medium transition-colors"
                                >
                                    My Orders
                                </Link>
                                <span className="text-slate-400 text-sm font-medium">
                                    Hi, <span className="text-slate-200">{currentUser.email?.split('@')[0]}</span>
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="px-5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 hover:border-slate-600 transition-all text-sm font-medium"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="ml-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300 flex items-center gap-2"
                            >
                                <User className="w-4 h-4" />
                                <span>Login</span>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800"
                    >
                        <div className="px-4 py-6 space-y-4">
                            <Link to="/" className="block text-lg font-medium text-slate-300 hover:text-white">Home</Link>
                            <Link to="/track" className="block text-lg font-medium text-slate-300 hover:text-white">Tracking</Link>
                            <div className="pt-4 border-t border-slate-800">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Services</p>
                                <Link to="/services/express" className="block py-2 text-slate-400 hover:text-cyan-400">Express Delivery</Link>
                                <Link to="/services/truckloads" className="block py-2 text-slate-400 hover:text-cyan-400">Truckloads</Link>
                                <Link to="/services/international" className="block py-2 text-slate-400 hover:text-cyan-400">International</Link>
                            </div>
                            <div className="pt-4 border-t border-slate-800">
                                {currentUser ? (
                                    <>
                                        <Link
                                            to="/my-orders"
                                            className="block py-3 text-center rounded-xl bg-slate-800 text-slate-300 font-medium hover:bg-slate-700 hover:text-white transition-colors mb-2"
                                        >
                                            My Orders
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full py-3 rounded-xl bg-red-500/10 text-red-500 font-medium hover:bg-red-500/20 transition-colors"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="block w-full text-center py-3 rounded-xl bg-cyan-600 text-white font-medium hover:bg-cyan-500 transition-colors"
                                    >
                                        Login
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
