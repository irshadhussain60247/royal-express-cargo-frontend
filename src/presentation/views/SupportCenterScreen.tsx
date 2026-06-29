import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronDown,
    MessageCircle,
    Phone,
    Clock,
    Search,
    HelpCircle,
    Shield,
    Truck,
    CreditCard,
    ExternalLink,
    MapPin,
    Send,
    Globe,
    ShieldAlert,
    User,
    Mail
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

const categories = [
    { id: 'tracking', icon: Search, title: 'Tracking', desc: 'Find your shipment status' },
    { id: 'shipping', icon: Truck, title: 'Shipping', desc: 'Rates & delivery times' },
    { id: 'payment', icon: CreditCard, title: 'Payments', desc: 'Invoices & billing help' },
    { id: 'security', icon: Shield, title: 'Security', desc: 'Insurance & safety' },
];

const faqs = [
    {
        category: 'tracking',
        q: 'How do I track my shipment?',
        a: 'Go to Live Tracking and enter your unique shipment ID (e.g., REX-2024-001). You will receive real-time updates on your cargo\'s journey, current location, and estimated arrival time.'
    },
    {
        category: 'shipping',
        q: 'What are your delivery timeframes?',
        a: 'We offer tiered shipping options: Express (1–3 business days), Standard Air Freight (3–7 days), and Economy Sea Freight (10–30 days) depending on global lanes.'
    },
    {
        category: 'shipping',
        q: 'Can I change the delivery address after dispatch?',
        a: 'Address changes are possible if the shipment hasn\'t reached the final sorting facility. Contact our elite support team immediately for rerouting requests.'
    },
    {
        category: 'shipping',
        q: 'What is the maximum weight allowed?',
        a: 'Our standard network handles up to 500kg per individual piece. For industrial-scale cargo or oversized equipment, please request a custom logistics proposal.'
    },
    {
        category: 'security',
        q: 'Is my cargo insured during transit?',
        a: 'Yes, all shipments are covered under our Comprehensive Cargo Insurance (CCI). For high-value luxury goods, we recommend additional premium coverage.'
    },
    {
        category: 'payment',
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards, bank wire transfers, and localized payment gateways like Thawani and BenefitPay for Middle East clients.'
    },
];

const SupportCenterScreen: React.FC = () => {
    const { user } = useAuth();
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        reason: '',
        message: ''
    });
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        reason: '',
        message: '',
        global: ''
    });

    const validateForm = () => {
        let isValid = true;
        const newErrors = { name: '', email: '', reason: '', message: '', global: '' };

        if (!formData.name.trim()) {
            newErrors.name = 'Please enter your full name';
            isValid = false;
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Please enter your email address';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
            isValid = false;
        }
        if (!formData.reason || formData.reason === 'Select Inquiry Reason') {
            newErrors.reason = 'Please select an inquiry reason';
            isValid = false;
        }
        if (!formData.message.trim()) {
            newErrors.message = 'Please enter your message details';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();

        if (user?.role === 'guest') {
            setErrors(prev => ({ ...prev, global: "You are logged in as a Guest. Please login with a real account to send messages." }));
            return;
        }

        if (validateForm()) {
            const phoneNumber = '96896229533';
            const text = `*New Support Inquiry*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Reason:* ${formData.reason}\n*Message:* ${formData.message}`;
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
            window.open(whatsappUrl, '_blank');
        }
    };

    const filteredFaqs = faqs.filter(faq => {
        const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.a.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="pb-24 bg-slate-50/30 dark:bg-slate-900/30">
            {/* Hero Section */}
            <section className="relative -mx-6 mb-8 px-6 py-12 bg-indigo-900 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full -mr-64 -mt-64 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl" />

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tighter uppercase">
                            How can we <span className="text-indigo-400">help you?</span>
                        </h1>
                        <p className="text-indigo-100/80 text-base font-medium mb-8 max-w-xl mx-auto">
                            Search our knowledge base or connect with our specialized logistics consultants.
                        </p>

                        <div className="relative max-w-xl mx-auto">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search for help (e.g. 'tracking')"
                                className="w-full pl-12 pr-6 py-3.5 bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-2xl shadow-sm text-slate-900 dark:text-white font-bold text-sm focus:outline-none focus:ring-4 focus:ring-indigo-600/20 dark:focus:ring-indigo-400/20 placeholder-slate-400 dark:placeholder-slate-500 transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <div className="max-w-6xl mx-auto space-y-12">
                {/* Categories */}
                <section>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                        {categories.map((cat, i) => (
                            <motion.button
                                key={cat.id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => setActiveCategory(cat.id === activeCategory ? 'all' : cat.id)}
                                className={`p-6 rounded-3xl border transition-all text-left flex flex-col h-full group ${activeCategory === cat.id
                                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                                    : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-lg'
                                    }`}
                            >
                                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-colors ${activeCategory === cat.id ? 'bg-white/20' : 'bg-indigo-50 dark:bg-indigo-800/50 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600'
                                    }`}>
                                    <cat.icon size={22} />
                                </div>
                                <h3 className="text-lg font-black mb-1.5 uppercase tracking-tight">{cat.title}</h3>
                                <p className={`text-xs font-medium leading-relaxed ${activeCategory === cat.id ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                                    {cat.desc}
                                </p>
                            </motion.button>
                        ))}
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1">
                        <div className="sticky top-10">
                            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter uppercase leading-tight">Frequently <br /> Asked Questions</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-6">
                                Quick answers to our most common queries.
                            </p>
                            <button className="flex items-center gap-2 text-indigo-600 font-black uppercase text-[10px] tracking-widest group">
                                View all documentation <ExternalLink size={14} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        {filteredFaqs.length > 0 ? (
                            filteredFaqs.map((faq, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[28px] overflow-hidden transition-all hover:border-indigo-100 dark:hover:border-indigo-900/30"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between p-6 text-left group"
                                    >
                                        <span className={`text-base font-bold transition-colors ${openFaq === i ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400'}`}>
                                            {faq.q}
                                        </span>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${openFaq === i ? 'bg-indigo-600 text-white rotate-180 dark:shadow-none' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'}`}>
                                            <ChevronDown size={14} />
                                        </div>
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                            >
                                                <div className="px-8 pb-8 pt-2 border-t border-slate-50 dark:border-slate-800">
                                                    <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                                        {faq.a}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))
                        ) : (
                            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-[32px] p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
                                <HelpCircle size={48} className="mx-auto text-slate-300 dark:text-slate-700 mb-4" />
                                <p className="font-bold text-slate-400 dark:text-slate-500">No matches found for "{searchQuery}"</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Contact Section */}
                <section className="bg-white dark:bg-slate-900 rounded-[40px] p-6 md:p-12 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-100/10 dark:shadow-none">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter uppercase">Direct Reach</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-5">
                                    <div className="w-11 h-11 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Contact Number</p>
                                        <p className="text-lg font-black text-slate-900 dark:text-white">+968 9622 9533</p>
                                        <div className="flex items-center gap-2 text-slate-500 font-medium text-xs">
                                            <Clock size={12} className="text-indigo-400" />
                                            <span>Monday – Saturday: 08:00 – 22:00 GST</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="w-11 h-11 bg-green-50 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                                        <MessageCircle size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Instant Messaging</p>
                                        <p className="text-lg font-black text-slate-900 dark:text-white">WhatsApp Support</p>
                                        <button className="mt-1 text-green-600 dark:text-green-500 font-black uppercase text-[10px] tracking-widest border-b border-green-200 dark:border-green-800 pb-0.5">Start Conversion</button>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="w-11 h-11 bg-amber-50 dark:bg-amber-900/30 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Global HQ</p>
                                        <p className="text-lg font-black text-slate-900 dark:text-white">Muscat, Oman</p>
                                        <div className="flex items-center gap-2 text-slate-500 font-medium text-xs">
                                            <Globe size={12} className="text-amber-400" />
                                            <span>Royal Express Cargo, Al Maabilah</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-800/80 rounded-[40px] p-8 md:p-10 border border-transparent dark:border-slate-800">
                            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tight">Send a Priority Message</h4>
                            <form className="space-y-4" onSubmit={handleSendMessage}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        placeholder="Your Name"
                                        icon={<User size={16} />}
                                        value={formData.name}
                                        onChange={(e) => {
                                            setFormData({ ...formData, name: e.target.value });
                                            if (errors.name) setErrors({ ...errors, name: '' });
                                        }}
                                        error={errors.name}
                                        className="!bg-white dark:!bg-slate-900"
                                    />
                                    <Input
                                        type="email"
                                        placeholder="Email Address"
                                        icon={<Mail size={16} />}
                                        value={formData.email}
                                        onChange={(e) => {
                                            setFormData({ ...formData, email: e.target.value });
                                            if (errors.email) setErrors({ ...errors, email: '' });
                                        }}
                                        error={errors.email}
                                        className="!bg-white dark:!bg-slate-900"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <select
                                        className={`w-full px-6 py-4 bg-white dark:bg-slate-900 border ${errors.reason ? 'border-rose-500' : 'border-slate-100 dark:border-slate-700'} rounded-2xl font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none text-slate-900 dark:text-white transition-all`}
                                        value={formData.reason}
                                        onChange={(e) => {
                                            setFormData({ ...formData, reason: e.target.value });
                                            if (errors.reason) setErrors({ ...errors, reason: '' });
                                        }}
                                    >
                                        <option className="dark:bg-slate-900">Select Inquiry Reason</option>
                                        <option className="dark:bg-slate-900">Bespoke Logistics Quote</option>
                                        <option className="dark:bg-slate-900">Technical Issue</option>
                                        <option className="dark:bg-slate-900">Billing & Payments</option>
                                        <option className="dark:bg-slate-900">Partnership Inquiry</option>
                                    </select>
                                    {errors.reason && <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest pl-4">{errors.reason}</p>}
                                </div>
                                <div className="space-y-1">
                                    <textarea
                                        placeholder="Message details..."
                                        rows={4}
                                        className={`w-full px-6 py-4 bg-white dark:bg-slate-900 border ${errors.message ? 'border-rose-500' : 'border-slate-100 dark:border-slate-700'} rounded-3xl font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 transition-all`}
                                        value={formData.message}
                                        onChange={(e) => {
                                            setFormData({ ...formData, message: e.target.value });
                                            if (errors.message) setErrors({ ...errors, message: '' });
                                        }}
                                    ></textarea>
                                    {errors.message && <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest pl-4">{errors.message}</p>}
                                </div>

                                {errors.global && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-amber-500 text-amber-950 rounded-2xl flex items-center gap-3 border border-amber-400/50 mb-2"
                                    >
                                        <ShieldAlert size={18} />
                                        <p className="text-[10px] font-black uppercase tracking-wider leading-tight">{errors.global}</p>
                                    </motion.div>
                                )}

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-full py-5 text-[11px] font-black uppercase tracking-[0.2em] !rounded-[20px] shadow-none"
                                >
                                    <Send size={18} className="mr-3" /> Send Message
                                </Button>
                            </form>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default SupportCenterScreen;
