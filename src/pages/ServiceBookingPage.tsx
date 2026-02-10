import BookingCalculator from '../components/BookingCalculator';
import { ArrowLeft, Phone, CheckCircle2, TrendingUp, ShieldCheck, Clock, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PricingTier } from '../lib/pricing';

interface ServiceBookingPageProps {
    title: string;
    description: string;
    features: string[];
    variant?: PricingTier; // using PricingTier as variant key for simplicity
}

export default function ServiceBookingPage({ title, description, features, variant = 'standard' }: ServiceBookingPageProps) {

    // Variant config
    const config = {
        standard: {
            bgBlobs: ['bg-purple-600/10', 'bg-fuchsia-600/10'],
            accent: 'text-purple-500',
            panelBg: 'bg-gradient-to-br from-purple-900/20 to-fuchsia-900/20',
            border: 'border-purple-500/20',
            icon: Clock
        },
        express: {
            bgBlobs: ['bg-orange-600/10', 'bg-red-600/10'],
            accent: 'text-orange-500',
            panelBg: 'bg-gradient-to-br from-orange-900/20 to-red-900/20',
            border: 'border-orange-500/20',
            icon: TrendingUp
        },
        business: {
            bgBlobs: ['bg-blue-600/10', 'bg-slate-600/10'],
            accent: 'text-blue-500',
            panelBg: 'bg-gradient-to-br from-slate-800 to-slate-900', // Solid professional look
            border: 'border-blue-500/20',
            icon: Briefcase
        },
        railway: {
            bgBlobs: ['bg-emerald-600/10', 'bg-teal-600/10'],
            accent: 'text-emerald-500',
            panelBg: 'bg-gradient-to-br from-emerald-900/20 to-teal-900/20',
            border: 'border-emerald-500/20',
            icon: ShieldCheck
        }
    };

    const theme = config[variant];

    return (
        <div className="pt-24 pb-16 min-h-screen relative overflow-hidden bg-slate-950">
            {/* Background Effects */}
            <div className={`absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none ${theme.bgBlobs[0]}`} />
            <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none ${theme.bgBlobs[1]}`} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mb-8">
                    <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Link>
                </div>

                <div className="text-center mb-16">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-4 ${theme.border} ${theme.bgBlobs[0]} ${theme.accent}`}>
                        <theme.icon className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">{variant} Service</span>
                    </div>
                    <h1 className="text-4xl font-extrabold text-white sm:text-6xl tracking-tight mb-6">
                        {title}
                    </h1>
                    <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        {description}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Features/Details */}
                    <div className="space-y-8 animate-fade-in-up">
                        <div className={`glass-panel p-8 ${variant === 'business' ? 'border-l-4 border-l-blue-500 rounded-r-xl rounded-l-none' : ''}`}>
                            <h2 className="text-2xl font-bold mb-8 text-white">Why Choose {title}?</h2>
                            <ul className="space-y-6">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <div className="flex-shrink-0 mt-1">
                                            <CheckCircle2 className={`w-6 h-6 ${theme.accent}`} />
                                        </div>
                                        <p className="ml-4 text-lg text-slate-300 leading-relaxed">{feature}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={`${theme.panelBg} p-8 rounded-2xl border ${theme.border} backdrop-blur-sm`}>
                            <h3 className={`text-lg font-bold mb-2 flex items-center gap-2 ${theme.accent}`}>
                                <Phone className="w-5 h-5" /> Need Custom Solutions?
                            </h3>
                            <p className="text-slate-400 mb-4">
                                Our logistics experts are available 24/7 to assist you with complex shipment requirements.
                            </p>
                            <p className="text-xl font-bold text-white tracking-wide">
                                +91 1800-DELIVERY
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Calculator */}
                    <div className="animate-fade-in-up delay-100">
                        <BookingCalculator serviceName={title} pricingTier={variant} />
                    </div>
                </div>
            </div>
        </div>
    );
}
