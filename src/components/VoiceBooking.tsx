import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VoiceBookingProps {
    onBookingDetails?: (details: { pickup: string; drop: string; weight: string }) => void;
}

export default function VoiceBooking({ onBookingDetails }: VoiceBookingProps) {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [step, setStep] = useState<'idle' | 'listening' | 'processing' | 'success' | 'error'>('idle');
    const [details, setDetails] = useState({ pickup: '', drop: '', weight: '' });

    // Browser Speech Recognition Support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = SpeechRecognition ? new SpeechRecognition() : null;

    useEffect(() => {
        if (!recognition) return;

        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onstart = () => {
            setIsListening(true);
            setStep('listening');
        };

        recognition.onend = () => {
            setIsListening(false);
            if (step === 'listening') {
                setStep('processing');
            }
        };

        recognition.onresult = (event: any) => {
            const current = event.resultIndex;
            const text = event.results[current][0].transcript;
            setTranscript(text);
            processVoiceCommand(text);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event.error);
            setStep('error');
            setTimeout(() => setStep('idle'), 3000);
        };
    }, [recognition, step]);

    const startListening = () => {
        if (recognition) {
            try {
                recognition.start();
            } catch (e) {
                console.error(e);
            }
        } else {
            alert("Voice recognition is not supported in this browser.");
        }
    };

    const stopListening = () => {
        if (recognition) {
            recognition.stop();
        }
    };

    const processVoiceCommand = (text: string) => {
        // Simple mock parsing logic
        // Expected format: "Pickup from [Location] drop at [Location] weight [Number] kg"
        // This is a naive implementation; in production, you'd use NLU/regex or an AI service.

        // For demo purposes, we'll just parse simple keywords or simulated success
        setTimeout(() => {
            const mockDetails = {
                pickup: "Central Station",
                drop: "Tech Park",
                weight: "5kg"
            };

            setDetails(mockDetails);
            setStep('success');
            if (onBookingDetails) {
                onBookingDetails(mockDetails);
            }

            setTimeout(() => setStep('idle'), 4000);
        }, 1500);
    };

    if (!recognition) return null;

    return (
        <div className="relative">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={isListening ? stopListening : startListening}
                className={`flex items-center gap-2 px-6 py-3 rounded-full shadow-lg transition-all ${isListening
                        ? 'bg-red-500 text-white shadow-red-500/30'
                        : 'bg-white text-indigo-600 border-2 border-indigo-100 hover:border-indigo-200'
                    }`}
            >
                {isListening ? (
                    <>
                        <MicOff size={20} />
                        <span className="font-medium">Stop Listening</span>
                        <span className="flex gap-1 ml-2">
                            <span className="w-1 h-4 bg-white/70 animate-[soundwave_0.5s_ease-in-out_infinite]"></span>
                            <span className="w-1 h-6 bg-white/70 animate-[soundwave_0.5s_ease-in-out_infinite_0.1s]"></span>
                            <span className="w-1 h-4 bg-white/70 animate-[soundwave_0.5s_ease-in-out_infinite_0.2s]"></span>
                        </span>
                    </>
                ) : (
                    <>
                        <Mic size={20} />
                        <span className="font-medium">Voice Booking</span>
                    </>
                )}
            </motion.button>

            <AnimatePresence>
                {step !== 'idle' && step !== 'listening' && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-16 left-0 right-0 z-20"
                    >
                        <div className="glass-panel p-4 w-72 mx-auto text-center">
                            {step === 'processing' && (
                                <div className="flex flex-col items-center gap-2 text-indigo-600">
                                    <Loader2 className="animate-spin" size={24} />
                                    <p className="text-sm font-medium">Processing request...</p>
                                    <p className="text-xs text-slate-500">"{transcript}"</p>
                                </div>
                            )}

                            {step === 'success' && (
                                <div className="flex flex-col items-center gap-2 text-green-600">
                                    <CheckCircle size={24} />
                                    <p className="text-sm font-bold">Booking Details Found!</p>
                                    <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg w-full text-left">
                                        <p>📍 <strong>Pick:</strong> {details.pickup}</p>
                                        <p>🏁 <strong>Drop:</strong> {details.drop}</p>
                                        <p>📦 <strong>Weight:</strong> {details.weight}</p>
                                    </div>
                                </div>
                            )}

                            {step === 'error' && (
                                <div className="flex flex-col items-center gap-2 text-red-500">
                                    <AlertCircle size={24} />
                                    <p className="text-sm font-medium">Could not understand.</p>
                                    <p className="text-xs text-slate-500">Please try again clearly.</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
