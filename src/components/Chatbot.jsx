'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                {
                    type: 'bot',
                    text: 'Namaste 🌸 Welcome to Murli. How may I assist you in choosing the perfect pair?',
                },
            ]);
        }
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    const responses = {
        price: "Our curated collection ranges from ₹799 to ₹4,999. Each piece reflects the dedication of over 50 artisans and traditional Indian techniques passed through generations.",
        shipping: "We offer complimentary shipping on orders above ₹1,499. Your jewelry is carefully packed in our signature gift box and delivered within 5–7 business days.",
        return: "We understand the importance of finding the perfect piece. We offer hassle-free 7-day returns with full refund or exchange — because your satisfaction is paramount.",
        material: "Our earrings are lovingly handcrafted using premium gold-plated brass and sterling silver, embellished with Kundan, Meenakari, and semi-precious stones by master artisans of Jaipur.",
        care: "To preserve the beauty of your Murli earrings: store them in the provided pouch, avoid contact with water, perfume, and chemicals, and gently wipe with a soft cloth after wear.",
        collection: "Our collection celebrates three occasions: Daily Wear for effortless everyday elegance, Festive for celebrations & gatherings, and Bridal for your most treasured moments.",
        order: "You may browse our collection at /earrings, add your favourites to cart, and proceed with secure checkout. We accept UPI, cards, and net banking.",
        bridal: "Our Bridal collection features statement pieces — ornate Jhumkas and Chandbalis designed to make you feel like royalty on your special day. Each piece is meticulously handcrafted.",
        gift: "Every Murli order arrives in our signature luxury gift box with a care pouch — making it a perfect present. We also offer complimentary gift wrapping upon request.",
        contact: "We'd love to hear from you. Reach us at hello@murli.in or call +91 98765 43210. You may also visit our Contact page for more options.",
    };

    const suggestedQuestions = [
        'What materials do you use?',
        'Tell me about shipping',
        'Show me your collections',
        'Bridal earrings',
    ];

    const getResponse = (msg) => {
        const lower = msg.toLowerCase();
        if (lower.includes('price') || lower.includes('cost') || lower.includes('how much') || lower.includes('range')) return responses.price;
        if (lower.includes('ship') || lower.includes('deliver')) return responses.shipping;
        if (lower.includes('return') || lower.includes('refund') || lower.includes('exchange')) return responses.return;
        if (lower.includes('material') || lower.includes('made of') || lower.includes('quality')) return responses.material;
        if (lower.includes('care') || lower.includes('clean') || lower.includes('maintain')) return responses.care;
        if (lower.includes('collection') || lower.includes('category') || lower.includes('type')) return responses.collection;
        if (lower.includes('order') || lower.includes('buy') || lower.includes('checkout') || lower.includes('how to')) return responses.order;
        if (lower.includes('bridal') || lower.includes('wedding') || lower.includes('bride')) return responses.bridal;
        if (lower.includes('gift') || lower.includes('wrap') || lower.includes('box')) return responses.gift;
        if (lower.includes('contact') || lower.includes('phone') || lower.includes('email') || lower.includes('reach')) return responses.contact;
        if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('namaste')) return "Namaste! 🙏 It's wonderful to have you here. How may I help you discover your perfect pair today?";
        if (lower.includes('thank')) return "You're most welcome! It's our privilege to assist you. Do let us know if there's anything else we can help with. ✨";
        return "Thank you for your query. I'd be happy to help — could you share a bit more so I can assist you better? You may also reach our team at hello@murli.in for personalised guidance.";
    };

    const sendMessage = (text = null) => {
        const msg = text || input.trim();
        if (!msg) return;

        setMessages(prev => [...prev, { type: 'user', text: msg }]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { type: 'bot', text: getResponse(msg) }]);
        }, 800 + Math.random() * 600);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-luxury-gold transition-all duration-500 ${isOpen
                        ? 'bg-charcoal text-white rotate-90'
                        : 'bg-kesari-gold text-white hover:bg-gold-dark hover:scale-105'
                    }`}
                aria-label="Open Murli Concierge"
            >
                {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
            </button>

            {/* Chat Window */}
            <div
                className={`fixed bottom-24 right-6 z-50 w-[360px] max-h-[520px] rounded-2xl overflow-hidden shadow-luxury-lg transition-all duration-500 ${isOpen
                        ? 'opacity-100 translate-y-0 scale-100'
                        : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                    }`}
            >
                {/* Header */}
                <div className="bg-kesari-gold px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold">
                            M
                        </div>
                        <div>
                            <h3 className="font-playfair text-white font-bold text-sm">
                                Murli Concierge
                            </h3>
                            <p className="text-white/70 text-[11px]">Your personal styling assistant</p>
                        </div>
                    </div>
                </div>

                {/* Messages */}
                <div className="bg-cream h-[340px] overflow-y-auto p-4 space-y-3">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.type === 'user'
                                        ? 'bg-kesari-gold text-white rounded-br-md'
                                        : 'bg-ivory text-text-dark rounded-bl-md border border-warm-brown/10'
                                    }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-ivory rounded-2xl rounded-bl-md px-4 py-3 border border-warm-brown/10">
                                <div className="flex gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-kesari-gold/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2 h-2 rounded-full bg-kesari-gold/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2 h-2 rounded-full bg-kesari-gold/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Suggested Questions */}
                    {messages.length <= 1 && !isTyping && (
                        <div className="flex flex-wrap gap-2 mt-3">
                            {suggestedQuestions.map((q, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => sendMessage(q)}
                                    className="text-[11px] px-3 py-1.5 rounded-full border border-kesari-gold/30 text-kesari-gold hover:bg-kesari-gold/5 transition-colors"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="bg-ivory border-t border-warm-brown/10 px-4 py-3">
                    <div className="flex items-center gap-2">
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask us anything..."
                            className="flex-1 bg-cream rounded-full px-4 py-2.5 text-sm text-text-dark placeholder:text-text-light/50 focus:outline-none focus:ring-1 focus:ring-kesari-gold/30"
                        />
                        <button
                            onClick={() => sendMessage()}
                            disabled={!input.trim()}
                            className="w-10 h-10 rounded-full bg-kesari-gold text-white flex items-center justify-center hover:bg-gold-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
