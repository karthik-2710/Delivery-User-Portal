import BookingCalculator from '../components/BookingCalculator';
import { ArrowLeft, Phone, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceBookingPageProps {
    title: string;
    description: string;
    features: string[];
}

export default function ServiceBookingPage({ title, description, features }: ServiceBookingPageProps) {
    return (
        <div className="pt-24 pb-16 min-h-screen relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mb-8">
                    <Link to="/" className="inline-flex items-center text-slate-400 hover:text-cyan-400 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Link>
                </div>

                <div className="text-center mb-16">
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
                        <div className="glass-panel p-8">
                            <h2 className="text-2xl font-bold mb-8 text-white">Why Choose {title}?</h2>
                            <ul className="space-y-6">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <div className="flex-shrink-0 mt-1">
                                            <CheckCircle2 className="w-6 h-6 text-cyan-400" />
                                        </div>
                                        <p className="ml-4 text-lg text-slate-300 leading-relaxed">{feature}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-8 rounded-2xl border border-cyan-500/20 backdrop-blur-sm">
                            <h3 className="text-lg font-bold text-cyan-400 mb-2 flex items-center gap-2">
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
                        <BookingCalculator serviceName={title} />
                    </div>
                </div>
            </div>
        </div>
    );
}
