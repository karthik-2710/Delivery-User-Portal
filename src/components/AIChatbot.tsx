import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Minimize2, Loader2, Bot, MapPin, Package, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

interface Message {
    id: string;
    text: React.ReactNode;
    sender: 'user' | 'bot';
    timestamp: Date;
}

export default function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Context-aware initial message
    const getInitialMessage = () => {
        const path = location.pathname;
        if (path.includes('/ship')) return "Ready to send a package? I can help you find the best rates!";
        if (path.includes('/track')) return "Looking for a package? Just send me the tracking ID (e.g., TRK-123).";
        if (path.includes('/services')) return "Need help choosing the right service? Ask me about Express or Truckload options.";
        return "Hi there! I'm your delivery assistant. How can I help you today?";
    };

    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: getInitialMessage(),
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Update greeting when location changes if chat is empty or only has default greeting
    useEffect(() => {
        if (messages.length <= 1) {
            setMessages([{
                id: '1',
                text: getInitialMessage(),
                sender: 'bot',
                timestamp: new Date()
            }]);
        }
    }, [location.pathname]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputText('');
        setIsTyping(true);

        // Simulate AI processing
        setTimeout(() => {
            const responseText = generateBotResponse(userMsg.text as string);
            const botResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: responseText,
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1000);
    };

    const navigateTo = (path: string) => {
        navigate(path);
        // Optional: Keep chat open or close it
    };

    const generateBotResponse = (input: string): React.ReactNode => {
        const lowerInput = input.toLowerCase();

        // 1. Booking / Shipping
        if (lowerInput.includes('book') || lowerInput.includes('send') || lowerInput.includes('ship')) {
            return (
                <div className="space-y-2">
                    <p>I can help with that! To book a new shipment, you can use our <strong className="text-purple-400">Voice Booking</strong> feature on the home page or go to our manual booking page.</p>
                    <button onClick={() => navigateTo('/ship')} className="text-xs bg-purple-600 text-white px-3 py-1.5 rounded-lg hover:bg-purple-700 transition-colors">
                        Go to Booking Page
                    </button>
                </div>
            );
        }

        // 2. Tracking
        if (lowerInput.includes('track') || lowerInput.includes('where')) {
            return (
                <div className="space-y-2">
                    <p>You can track your package in real-time. Do you have your Tracking ID?</p>
                    <button onClick={() => navigateTo('/track')} className="text-xs bg-slate-800 text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors flex items-center gap-1 w-fit">
                        <MapPin size={12} /> Go to Tracker
                    </button>
                </div>
            );
        }

        // 3. Pricing
        if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('rate')) {
            return "Our pricing is dynamic based on distance, weight, and service speed. Local deliveries start at ₹40, while Express National starts at ₹150. Use the Booking Calculator for an exact quote!";
        }

        // 4. Services
        if (lowerInput.includes('service') || lowerInput.includes('options')) {
            return (
                <div className="space-y-1">
                    <p>We offer several tiers:</p>
                    <ul className="list-disc pl-4 text-xs space-y-1">
                        <li><strong>Express:</strong> 24-48 hours</li>
                        <li><strong>Same-Day:</strong> Within city limits</li>
                        <li><strong>Truckloads:</strong> B2B volume</li>
                    </ul>
                </div>
            );
        }

        // 5. General Support
        if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            return "Hello! I'm here to help you ship faster and smarter. What do you need today?";
        }

        return "I'm not sure I understood that. You can ask me about booking a shipment, tracking a package, or checking our service rates.";
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[500px] bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 flex flex-col overflow-hidden z-[60]"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 p-4 flex justify-between items-center text-white shadow-lg">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm border border-white/10">
                                    <Bot size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">Delivery Assistant</h3>
                                    <p className="text-[10px] text-purple-100 flex items-center gap-1.5 opacity-90">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
                                        Always Online
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 hover:bg-white/20 rounded-full transition-colors"
                            >
                                <Minimize2 size={16} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-purple-200 dark:scrollbar-thumb-slate-700">
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user'
                                            ? 'bg-purple-600 text-white rounded-br-none'
                                            : 'bg-slate-800 text-slate-200 rounded-bl-none border border-white/5'
                                            }`}
                                    >
                                        {msg.text}
                                        <div className={`text-[10px] mt-1.5 text-right opacity-70`}>
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-700 shadow-sm flex gap-1.5 items-center">
                                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-slate-900 border-t border-white/10">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-slate-800 border-slate-700 text-white rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500/50 placeholder:text-slate-500"
                                    disabled={isTyping}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!inputText.trim() || isTyping}
                                    className="bg-purple-600 text-white p-2 rounded-xl hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <Send size={20} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 p-4 bg-purple-600 text-white rounded-full shadow-lg shadow-purple-600/30 z-[60] hover:bg-purple-700 transition-all border-2 border-white/20"
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </motion.button>
        </>
    );
}
