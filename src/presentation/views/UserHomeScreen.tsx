import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    MapPin,
    ChevronRight,
    Zap,
    ShieldCheck,
    Activity,
    X,
    MessageCircle,
    Clock,
    Phone,
    Send,
    User,
    Mail,
    Package,
    Navigation,
    ShieldAlert,
    Smartphone,
    AppWindow,
    Database,
    Globe,
    Layers,
    Rocket,
    Layout,
    Briefcase,
    Shield,
    FileText,
    Lock
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { useLegal } from '../components/LegalContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';

const sliderImages = [
    '/images/slider1.jpg',
    '/images/slider2.png',
    '/images/slider3.jpg',
    '/images/slider4.jpeg',
    '/images/slider5.jpg',
    '/images/slider_royal_ship.png',
    '/images/slider_sea.png'
];

const shops = [
    {
        id: 1,
        name: 'Royal Express Cargo',
        location: 'Oman, Muscat Al Maabilah',
        description: 'Our flagship service center in the heart of Oman, providing end-to-end logistics support for the Middle East region. Equipped with high-velocity sorting systems and premium customer lounges.',
        phone: '+968 9622 9533',
        hours: 'Mon - Sat: 08:00 - 22:00',
        image: '/images/shop_royal.png',
        mapUrl: 'https://www.google.com/maps?q=23.6600668,58.1302402&z=17&hl=en'
    },
    {
        id: 2,
        name: 'Diamond Cargo and Travels',
        location: 'Oman, Muscat Al-Khud',
        description: 'A premium gateway for integrated logistics and global travel solutions. Beyond cargo, we offer luxury travel consulting, visa assistance, and bespoke holiday packages alongside our signature last-mile delivery expertise.',
        phone: '+968 9622 9533',
        hours: 'Mon - Fri: 09:00 - 18:00',
        image: '/images/shop_diamond.png',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Westminster+London'
    }
];

/*
interface PremiumService {
    id: number;
    title: string;
    description: string;
    image: string;
    status: string | boolean;
}
*/


const UserHomeScreen: React.FC = () => {
    const { user } = useAuth();
    const { setSelectedDoc } = useLegal();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedShop, setSelectedShop] = useState<typeof shops[0] | null>(null);
    // const [premiumServices, setPremiumServices] = useState<PremiumService[]>([]);
    // const [servicesLoading, setServicesLoading] = useState(true);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [quoteData, setQuoteData] = useState({
        fullName: '',
        email: '',
        phone: '',
        cargoType: 'General Cargo',
        quantity: '',
        destination: '',
        pickupPoint: '',
        selectedShop: '',
        message: ''
    });

    useEffect(() => {
        const fetchPremiumServices = async () => {
            try {
                const response = await fetch('/cargo/premium-services');
                if (response.ok) {
                    // const data = await response.json();
                    // setPremiumServices(data);
                } else {
                    console.error("Failed to fetch premium services");
                }
            } catch (error) {
                console.error("Error fetching premium services:", error);
            } finally {
                // setServicesLoading(false);
            }
        };

        fetchPremiumServices();
    }, []);

    const handleQuoteSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (user?.role === 'guest') {
            setErrors({ global: "You are logged in as a Guest. Please login with a real account to send quote requests or chat with support." });
            return;
        }
        const newErrors: Record<string, string> = {};

        // Validation: Check each field individually
        if (!quoteData.fullName.trim()) newErrors.fullName = "Full name is required";
        if (!quoteData.email.trim()) newErrors.email = "Email address is required";
        if (!quoteData.phone.trim()) newErrors.phone = "Phone number is required";
        if (!quoteData.cargoType.trim()) newErrors.cargoType = "Cargo type is required";
        if (!quoteData.quantity.trim()) newErrors.quantity = "Quantity/Weight is required";
        if (!quoteData.destination.trim()) newErrors.destination = "Destination is required";
        if (!quoteData.pickupPoint.trim()) newErrors.pickupPoint = "Pick up point is required";
        if (!quoteData.selectedShop.trim()) newErrors.selectedShop = "Please select a hub";
        if (!quoteData.message.trim()) newErrors.message = "Message is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        // Construct formatted message in the requested sequence:
        const messageTitle = encodeURIComponent("*New Premium Quote Request*\n\n");
        const messageBody = encodeURIComponent(
            `*Name:* ${quoteData.fullName}\n` +
            `*Email:* ${quoteData.email}\n` +
            `*Phone:* ${quoteData.phone}\n` +
            `*Cargo Type:* ${quoteData.cargoType}\n` +
            `*Quantity:* ${quoteData.quantity}\n` +
            `*Destination:* ${quoteData.destination}\n` +
            `*Pick-up Point:* ${quoteData.pickupPoint}\n` +
            `*Hub:* ${quoteData.selectedShop}\n` +
            `*Message:* ${quoteData.message}`
        );

        const shop = shops.find(s => s.name === quoteData.selectedShop);
        const phoneNumber = shop ? shop.phone.replace(/[^0-9]/g, '') : '96896229533';

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${messageTitle}${messageBody}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleWhatsAppChat = (phone: string, shopName: string) => {
        if (user?.role === 'guest') {
            setErrors({ global: "You are logged in as a Guest. Please login with a real account to send quote requests or chat with support." });
            return;
        }
        const cleanPhone = phone.replace(/[^0-9]/g, '');
        const message = encodeURIComponent(`Hello, I'm interested in supporting services from ${shopName}.`);
        window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev: number) => (prev + 1) % sliderImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="pb-20">
            {/* Slider */}
            <div className="relative h-[450px] rounded-[40px] overflow-hidden shadow-xl mb-12">
                <AnimatePresence mode='wait'>
                    <motion.img
                        key={currentSlide}
                        src={sliderImages[currentSlide]}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12">
                    <motion.h2
                        initial={{ y: 15, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        key={`h2-${currentSlide}`}
                        className="text-2xl md:text-3xl font-black text-white mb-3 leading-tight uppercase tracking-tight"
                    >
                        Royal Express Cargo <br /> Logistics Solutions
                    </motion.h2>
                    <div className="flex gap-2">
                        {sliderImages.map((_, i) => (
                            <div
                                key={i}
                                className={`h-1.5 rounded-full transition-all duration-500 ${currentSlide === i ? 'w-10 bg-white' : 'w-2 bg-white/40'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Services Section
            <section className="mb-16">
                <div className="flex items-center justify-between mb-8 px-1">
                    <div>
                        <h3 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Royal Premium Services</h3>
                        <p className="text-slate-500 font-medium">We provide state-of-the-art logistics solutions tailored for global excellence.</p>
                    </div>
                    <Link to="/home/premium-services" className="text-[11px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:gap-2 transition-all shrink-0">
                        explore All <ChevronRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-flow-col auto-cols-[280px] sm:auto-cols-[320px] gap-6 overflow-x-auto pb-6 snap-x hide-scrollbar items-stretch" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {servicesLoading ? (
                        <div className="col-span-1 sm:col-span-2 lg:col-span-4 py-12 flex justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                        </div>
                    ) : premiumServices.filter(s => s.status === "Active" || s.status === "active").length > 0 ? (
                        premiumServices
                            .filter(service => service.status === "Active" || service.status === "active")
                            .map((service, idx) => (
                                <motion.div
                                    key={service.id || idx}
                                    whileHover={{ y: -4 }}
                                    className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all group flex flex-col h-full cursor-pointer"
                                >
                                    <div className="w-14 h-14 bg-indigo-600 dark:bg-white/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-indigo-700 dark:group-hover:bg-white/20 transition-colors shadow-inner">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-8 h-8 object-contain transition-all duration-300 brightness-0 invert group-hover:scale-110"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/1004/1004733.png';
                                            }}
                                        />
                                    </div>
                                    <h4 className="text-base font-black text-slate-900 dark:text-white mb-3 uppercase tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                        {service.title}
                                    </h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-[11px] font-medium leading-relaxed flex-grow">
                                        {service.description}
                                    </p>
                                </motion.div>
                            ))
                    ) : (
                        <div className="col-span-full text-center text-slate-500 italic py-8">
                            No premium services available at this time.
                        </div>
                    )}
                </div>
            </section> */}

            {/* Business Story Section */}
            <section className="mb-20 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0.5, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative flex items-center justify-center p-10"
                    >
                        <div className="relative w-full aspect-square max-w-[500px]">
                            {/* Decorative background glow */}
                            <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse" />

                            {/* Main Center Image */}
                            <div className="absolute inset-[25%] rounded-full overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl z-20 group bg-slate-100 dark:bg-slate-800">
                                <img
                                    src="/images/l_item6.png"
                                    alt="Global Connectivity"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 rounded-full"
                                />
                                <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay" />
                            </div>

                            {/* Orbiting Items Container */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 z-30"
                            >
                                {[
                                    { src: '/images/l_item1.png', angle: 0 },
                                    { src: '/images/l_item2.png', angle: 72 },
                                    { src: '/images/l_item3.png', angle: 144 },
                                    { src: '/images/l_item4.png', angle: 216 },
                                    { src: '/images/l_item5.png', angle: 288 },
                                ].map((item, idx) => (
                                    <div
                                        key={idx}
                                        style={{
                                            position: 'absolute',
                                            width: '90px',
                                            height: '90px',
                                            top: '50%',
                                            left: '50%',
                                            transform: `translate(-50%, -50%) rotate(${item.angle}deg) translateY(-160px)`,
                                        }}
                                    >
                                        <motion.div
                                            animate={{ rotate: -360 }}
                                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                            className="w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl hover:scale-110 transition-transform cursor-pointer bg-slate-100 dark:bg-slate-800"
                                        >
                                            <img
                                                src={item.src}
                                                alt="Logistics Segment"
                                                className="w-full h-full object-cover rounded-full"
                                            />
                                            <div className="absolute inset-0 bg-black/5" />
                                        </motion.div>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Decorative floating shapes */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-2 border-dashed border-indigo-200 dark:border-indigo-800 rounded-full opacity-30"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-full text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                            <ShieldCheck size={14} />
                            Trust & Excellence
                        </div>
                        <h3 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tighter leading-[0.95]">
                            The Future of <br />
                            <span className="text-indigo-600 dark:text-indigo-400 decoration-8 underline-offset-8">Royal Express Cargo</span>
                        </h3>
                        <p className="text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8 max-w-lg">
                            We don't just move packages; we bridge worlds. Our platform integrates AI-driven logistics with a human-centric approach to ensure your cargo—no matter how precious—reaches its destination with royal precision.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex gap-4 p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-indigo-100 transition-colors text-left">
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm text-indigo-600">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h5 className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-tight">Global Reach</h5>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">200+ Countries</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-indigo-100 transition-colors text-left">
                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm text-emerald-600">
                                    <Zap size={20} />
                                </div>
                                <div>
                                    <h5 className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-tight">Rapid Speed</h5>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Real-time Sync</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 flex items-center gap-6">
                            <Button
                                variant="primary"
                                className="!rounded-2xl !px-8 hover:scale-105 transition-transform"
                                onClick={() => document.getElementById('quote-section')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Start Shipping
                            </Button>
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-200 overflow-hidden shadow-sm">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                    </div>
                                ))}
                                <div className="w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white shadow-sm z-10">
                                    5k+
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Core Features Grid Section */}
            <section className="mb-24 px-4 sm:px-0">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.3em] text-[10px] sm:text-xs">Exceeding Expectations</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mt-4 mb-6 uppercase tracking-tight leading-[0.95]">
                            Core Features Powering Your <br className="hidden sm:block" />
                            <span className="text-indigo-600 dark:text-indigo-400">Delivery Operation</span> with Precision
                        </h2>
                        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-sm sm:text-base">
                            Our enterprise-grade infrastructure is designed to handle the complexity of global logistics with automated tools and real-time visibility.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: <Activity className="text-indigo-600" />, title: "Real-Time Tracking", desc: "Gain full visibility of your shipments at every stage of the journey with live GPS updates." },
                        { icon: <User className="text-emerald-600" />, title: "Customer Portal", desc: "Empower your customers with a self-service platform for managing orders and documents." },
                        { icon: <Layout className="text-blue-600" />, title: "Operation Portal", desc: "Centralize your logistics operations with a powerful dashboard that simplifies daily management." },
                        { icon: <Smartphone className="text-amber-600" />, title: "Delivery App", desc: "Streamline last-mile deliveries with our easy-to-use dedicated application for personnel." },
                        { icon: <Layers className="text-rose-600" />, title: "3PL Integrations", desc: "Expand your reach with seamless third-party logistics provider and carrier integrations." },
                        { icon: <Globe className="text-cyan-600" />, title: "Ecommerce Sync", desc: "Simplify order fulfillment with direct connections to global eCommerce platforms." },
                        { icon: <Database className="text-violet-600" />, title: "Digital POD", desc: "Build unshakeable trust with secure, biometric, and verifiable electronic proof of delivery." },
                        { icon: <Briefcase className="text-slate-600" />, title: "Custom Tariffs", desc: "Tailor pricing structures and tax calculations to fit your unique local and global needs." }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="bg-white dark:bg-slate-900/50 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group"
                        >
                            <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-50 transition-colors">
                                {feature.icon}
                            </div>
                            <h4 className="text-base font-black text-slate-900 dark:text-white mb-3 uppercase tracking-tight">{feature.title}</h4>
                            <p className="text-xs font-medium text-slate-500 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Mobile App Promotion Section */}
            <section className="mb-24 relative overflow-hidden bg-slate-900 rounded-[60px] p-8 md:p-20 text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full -mr-300 -mt-300 blur-[120px]" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                    <div>
                        <span className="text-indigo-400 font-black uppercase tracking-[0.3em] text-xs">Mobile Ecosystem</span>
                        <h2 className="text-3xl md:text-5xl font-black mt-6 mb-8 uppercase tracking-tighter leading-none">
                            White Label <br />
                            <span className="text-indigo-400">Mobile Apps</span>
                        </h2>
                        <p className="text-lg text-slate-400 font-medium leading-relaxed mb-10 max-w-md">
                            Your brand, your app. Scale your operations with custom-branded applications on PlayStore and AppStore for customers and staff.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-3xl backdrop-blur-md">
                                <AppWindow className="text-indigo-400" />
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Available on</p>
                                    <p className="font-bold">PlayStore</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-3xl backdrop-blur-md">
                                <Smartphone className="text-indigo-400" />
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Available on</p>
                                    <p className="font-bold">AppStore</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative hidden lg:flex justify-center"
                    >
                        <div className="relative z-10 rounded-[40px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border-4 border-white/10">
                            <img src="/images/dual_mobile_mockup.png" alt="Royal Express Cargo Mobile Apps" className="w-full h-auto max-h-[600px] object-cover" />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]" />
                        <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" />
                    </motion.div>
                </div>
            </section>

            {/* Trusted by Industry Leaders Marquee */}
            <section className="mb-24 py-12 border-y border-slate-100 dark:border-slate-800/50">
                <div className="text-center mb-16">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Trusted by Global Logistics Leaders</p>
                </div>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                    {['GLOBALTECH', 'SHIPLOG', 'ROYAL EXPRESS CARGO', 'NEXUS', 'FAST TRACK', 'OCEANIC'].map((logo, i) => (
                        <div key={i} className="text-xl md:text-2xl font-black tracking-tighter text-slate-900 dark:text-white">{logo}</div>
                    ))}
                </div>
            </section>

            {/* Optimization & Business Fit Section */}
            <section className="mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                    <Card className="!p-6 sm:!p-10 border-transparent bg-indigo-50 dark:bg-indigo-900/20 rounded-[50px]">
                        <Rocket className="text-indigo-600 mb-8" size={40} />
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tighter">Optimize Every Stage of Your Operations</h3>
                        <p className="text-slate-600 dark:text-slate-400 font-medium mb-10 leading-relaxed">
                            Tools designed to drive massive growth and operational efficiency through automation and intelligence.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Efficient Warehouse Management to track inventory in real time.",
                                "Streamlined Local & International Delivery tools.",
                                "Automated Route Optimization for cost-effective operations.",
                                "Simplified COD Management for better cash flow."
                            ].map((text, i) => (
                                <li key={i} className="flex items-start gap-4 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                                    {text}
                                </li>
                            ))}
                        </ul>
                    </Card>

                    <Card className="!p-6 sm:!p-10 border-transparent bg-emerald-50 dark:bg-emerald-900/20 rounded-[50px]">
                        <ShieldCheck className="text-emerald-600 mb-8" size={40} />
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tighter">Built to Fit Your Business, Big or Small</h3>
                        <p className="text-slate-600 dark:text-slate-400 font-medium mb-10 leading-relaxed">
                            Flexible features that scale with your ambitions, from small startups to enterprise logistics giants.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Fully White Label platform for your custom branding.",
                                "Customizable Features tailored to your specific requirements.",
                                "Role-based User Permissions for enhanced security.",
                                "Easy-to-use interface that's incredibly simple to start."
                            ].map((text, i) => (
                                <li key={i} className="flex items-start gap-4 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                                    {text}
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
            </section>

            {/* Why Choose Our Cargos Section */}
            <section className="mb-24">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.3em] text-[10px]">Unmatched Value</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mt-4 mb-6 uppercase tracking-tight">
                            Why Choose <span className="text-indigo-600 dark:text-indigo-400">Royal Express Cargo?</span>
                        </h2>
                        <p className="text-slate-500 font-medium max-w-2xl mx-auto">
                            Empower your business with benefits that drive success and ensure total operational peace of mind.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { num: "01", title: "Security You Can Trust", desc: "Enterprise-grade protection for your data and high-value shipments with end-to-end encryption.", icon: <ShieldCheck size={24} /> },
                        { num: "02", title: "Cost Efficiency", desc: "Reduce manual processes and save up to 40% on operational costs with intelligent automation.", icon: <Zap size={24} /> },
                        { num: "03", title: "Scalable Solutions", desc: "Perfect for businesses of all sizes, our system grows with you as you expand across borders.", icon: <Rocket size={24} /> }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 rounded-[48px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl hover:shadow-indigo-500/10 transition-shadow"
                        >
                            <div className="text-6xl font-black text-indigo-600/10 dark:text-indigo-400/10 mb-6">{item.num}</div>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tight">{item.title}</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* See our Cargos in Action Section */}
            <section className="mb-16 py-16 bg-slate-50 dark:bg-slate-900/30 rounded-[80px] overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 uppercase tracking-tighter leading-[0.9]">
                                See <br />
                                <span className="text-indigo-600 dark:text-indigo-400">Royal Express Cargo In Action</span>
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium mb-10 leading-relaxed">
                                Experience the power of real-time logistics management. Our portal provides a seamless interface for tracking, quoting, and managing your global supply chain.
                            </p>
                            <div className="space-y-6 mb-10">
                                {[
                                    { title: "Live GPS updates", desc: "Track every movement in real-time." },
                                    { title: "Instant Document Access", desc: "Download invoices and PODs anywhere." },
                                    { title: "One-Click Quotes", desc: "Get pricing for any destination instantly." }
                                ].map((bullet, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1 p-1 bg-indigo-600 rounded-lg text-white">
                                            <ShieldCheck size={16} />
                                        </div>
                                        <div>
                                            <h5 className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-sm">{bullet.title}</h5>
                                            <p className="text-xs text-slate-500 font-medium">{bullet.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button
                                variant="primary"
                                className="!rounded-2xl !px-10"
                                onClick={() => document.getElementById('quote-section')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Request a Demo
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative z-10 rounded-2xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-white dark:border-slate-800">
                                <img src="/images/dashboard_mockup.png" alt="Laptop Dashboard Mockup" className="w-full h-auto" />
                            </div>
                            <div className="absolute -inset-10 bg-indigo-500/20 blur-[100px] rounded-full" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Global Trust & Compliance Section */}
            <section className="mb-24 px-4 sm:px-0">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.3em] text-[10px]">Global Standards</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mt-4 mb-6 uppercase tracking-tight">
                            Global Trust & <span className="text-indigo-600 dark:text-indigo-400">Compliance</span>
                        </h2>
                        <p className="text-slate-500 font-medium max-w-2xl mx-auto">
                            Operating with transparency and world-class security to protect your business and cargo at every border.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Privacy Policy",
                            icon: <Shield className="text-indigo-600" size={32} />,
                            desc: "We prioritize your data sovereignty. Our privacy protocols ensure full transparency on how your information is handled with zero-compromise confidentiality.",
                            linkText: "Read Policy",
                            type: 'privacy' as const
                        },
                        {
                            title: "Terms of Service",
                            icon: <FileText className="text-indigo-600" size={32} />,
                            desc: "Clear, fair, and professional operational guidelines that define our commitment to excellence and your rights as a Royal Express partner.",
                            linkText: "View Terms",
                            type: 'terms' as const
                        },
                        {
                            title: "Security Standards",
                            icon: <Lock className="text-indigo-600" size={32} />,
                            desc: "Utilizing AES-256 encryption, biometric POD, and rigorous maritime security protocols to ensure your cargo and data remain impenetrable.",
                            linkText: "Learn More",
                            type: 'security' as const
                        }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group p-10 rounded-[48px] bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 shadow-xl hover:shadow-2xl hover:border-indigo-200 transition-all backdrop-blur-sm relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-indigo-500/10 transition-colors" />
                            <div className="mb-8 w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tight">{item.title}</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">{item.desc}</p>
                            <button
                                onClick={() => setSelectedDoc(item.type)}
                                className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 flex items-center gap-2 hover:gap-3 transition-all"
                            >
                                {item.linkText} <ChevronRight size={14} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Request a Quote Section */}
            <section id="quote-section" className="mb-8 bg-indigo-900 rounded-[48px] p-4 md:p-8 lg:p-10 text-white relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full -ml-48 -mb-48 blur-3xl" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                            <Zap size={12} fill="currentColor" />
                            Instant Pricing
                        </div>
                        <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter leading-tight">Request a <br /><span className="text-indigo-400">Premium Quote</span></h3>
                        <p className="text-indigo-100 font-medium mb-8 leading-relaxed max-w-md">
                            Get an elite logistics proposal tailored specifically to your enterprise requirements. Our royal agents respond within 30 minutes.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                    <ShieldCheck size={24} className="text-indigo-400" />
                                </div>
                                <p className="font-bold">Guaranteed Lowest Enterprise Rates</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                    <Activity size={24} className="text-indigo-400" />
                                </div>
                                <p className="font-bold">Priority Processing Status</p>
                            </div>
                        </div>


                        {errors.global && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-8 p-5 bg-amber-500 text-amber-950 rounded-[32px] flex items-center gap-4 border-2 border-amber-400/50 shadow-xl shadow-amber-900/10"
                            >
                                <div className="bg-white/20 p-2 rounded-xl">
                                    <ShieldAlert size={20} />
                                </div>
                                <p className="text-[11px] font-black uppercase tracking-wider leading-tight">{errors.global}</p>
                            </motion.div>
                        )}
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-[40px] p-8 shadow-xl dark:shadow-none border border-transparent dark:border-slate-800">
                        <form className="space-y-4" onSubmit={handleQuoteSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Full Name"
                                    placeholder="John Al-Rashid"
                                    icon={<User size={16} />}
                                    value={quoteData.fullName}
                                    onChange={(e) => {
                                        setQuoteData({ ...quoteData, fullName: e.target.value });
                                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                                    }}
                                    error={errors.fullName}
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    placeholder="john@royal.com"
                                    icon={<Mail size={16} />}
                                    value={quoteData.email}
                                    onChange={(e) => {
                                        setQuoteData({ ...quoteData, email: e.target.value });
                                        if (errors.email) setErrors({ ...errors, email: '' });
                                    }}
                                    error={errors.email}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Phone Number"
                                    type="tel"
                                    placeholder="+971 50 000 0000"
                                    icon={<Phone size={16} />}
                                    value={quoteData.phone}
                                    onChange={(e) => {
                                        setQuoteData({ ...quoteData, phone: e.target.value });
                                        if (errors.phone) setErrors({ ...errors, phone: '' });
                                    }}
                                    error={errors.phone}
                                />
                                <div className="flex flex-col gap-1.5 w-full">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Cargo Type</label>
                                    <div className="relative group">
                                        <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors" size={16} />
                                        <select
                                            className={`
                                                w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-xl px-4 py-3 pl-11
                                                transition-all duration-200 outline-none
                                                focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-600 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50/50 dark:focus:ring-indigo-900/10
                                                placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white appearance-none cursor-pointer
                                                ${errors.cargoType ? 'border-red-500 focus:border-red-500 focus:ring-red-50 dark:focus:ring-red-900/10' : ''}
                                            `}
                                            value={quoteData.cargoType}
                                            onChange={(e) => {
                                                setQuoteData({ ...quoteData, cargoType: e.target.value });
                                                if (errors.cargoType) setErrors({ ...errors, cargoType: '' });
                                            }}
                                        >
                                            <option>General Cargo</option>
                                            <option>Perishable Goods</option>
                                            <option>High-Value / Luxury</option>
                                            <option>Dangerous Goods</option>
                                        </select>
                                    </div>
                                    {errors.cargoType && <span className="text-xs text-red-500 ml-1 font-medium">{errors.cargoType}</span>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Quantity/Weight"
                                    placeholder="500 kg / 10 Units"
                                    icon={<Activity size={16} />}
                                    value={quoteData.quantity}
                                    onChange={(e) => {
                                        setQuoteData({ ...quoteData, quantity: e.target.value });
                                        if (errors.quantity) setErrors({ ...errors, quantity: '' });
                                    }}
                                    error={errors.quantity}
                                />
                                <Input
                                    label="Destination"
                                    placeholder="Dubai, UAE"
                                    icon={<Navigation size={16} />}
                                    value={quoteData.destination}
                                    onChange={(e) => {
                                        setQuoteData({ ...quoteData, destination: e.target.value });
                                        if (errors.destination) setErrors({ ...errors, destination: '' });
                                    }}
                                    error={errors.destination}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Pick up point"
                                    placeholder="Muscat, Oman"
                                    icon={<MapPin size={16} />}
                                    value={quoteData.pickupPoint}
                                    onChange={(e) => {
                                        setQuoteData({ ...quoteData, pickupPoint: e.target.value });
                                        if (errors.pickupPoint) setErrors({ ...errors, pickupPoint: '' });
                                    }}
                                    error={errors.pickupPoint}
                                />
                                <div className="flex flex-col gap-1.5 w-full">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Select Shop</label>
                                    <div className="relative group">
                                        <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors" size={16} />
                                        <select
                                            className={`
                                                w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-xl px-4 py-3 pl-11
                                                transition-all duration-200 outline-none
                                                focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-600 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50/50 dark:focus:ring-indigo-900/10
                                                placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white appearance-none cursor-pointer
                                                ${errors.selectedShop ? 'border-red-500 focus:border-red-500 focus:ring-red-50 dark:focus:ring-red-900/10' : ''}
                                            `}
                                            value={quoteData.selectedShop}
                                            onChange={(e) => {
                                                setQuoteData({ ...quoteData, selectedShop: e.target.value });
                                                if (errors.selectedShop) setErrors({ ...errors, selectedShop: '' });
                                            }}
                                        >
                                            <option value="">Select a Hub</option>
                                            {shops.map(shop => (
                                                <option key={shop.id} value={shop.name}>{shop.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    {errors.selectedShop && <span className="text-xs text-red-500 ml-1 font-medium">{errors.selectedShop}</span>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1">Your Message</label>
                                <textarea
                                    placeholder="Describe your specific logistics needs..."
                                    rows={4}
                                    className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border ${errors.message ? 'border-red-200 dark:border-red-900/50 ring-4 ring-red-50 dark:ring-red-950/20' : 'border-slate-100 dark:border-slate-700'} rounded-3xl text-slate-900 dark:text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:focus:ring-indigo-400/20 transition-all resize-none`}
                                    value={quoteData.message}
                                    onChange={(e) => {
                                        setQuoteData({ ...quoteData, message: e.target.value });
                                        if (errors.message) setErrors({ ...errors, message: '' });
                                    }}
                                ></textarea>
                                {errors.message && <p className="text-red-500 text-[10px] font-bold mt-1 px-1 uppercase tracking-tighter">{errors.message}</p>}
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full py-4 text-[11px] font-black uppercase tracking-[0.2em] shadow-none"
                            >
                                <Send size={16} className="mr-3" />
                                Send Quote Request
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Shops Section */}
            <section>
                <div className="flex items-center justify-between mb-8 px-1">
                    <div>
                        <h3 className="text-xl font-black text-slate-900 dark:text-white leading-none mb-1.5 uppercase tracking-tighter">Global Hubs</h3>
                        <p className="text-[13px] text-slate-500 dark:text-slate-400 font-medium opacity-80">Official service centers for premium cargo support.</p>
                    </div>
                    <Link to="/home/hubs" className="text-[11px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:gap-2 transition-all">
                        View Locations <ChevronRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {shops.map((shop) => (
                        <motion.div
                            key={shop.id}
                            whileHover={{ y: -10 }}
                            className="group cursor-pointer"
                            onClick={() => setSelectedShop(shop)}
                        >
                            <div className="relative h-60 rounded-[32px] overflow-hidden shadow-sm mb-5">
                                <img src={shop.image} alt={shop.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500" />
                                <div className="absolute top-5 right-5">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        className="!p-2.5 !rounded-xl !bg-white/90 dark:!bg-slate-900/90 !backdrop-blur border-none shadow-sm text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            window.open(shop.mapUrl, '_blank');
                                        }}
                                    >
                                        <MapPin size={18} />
                                    </Button>
                                </div>
                            </div>
                            <div className="px-3">
                                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{shop.name}</h4>
                                <p className="text-[11px] text-slate-500 font-bold flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-indigo-500 dark:bg-indigo-400 rounded-full" />
                                    {shop.location}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Shop Detail Overlay */}
            <AnimatePresence>
                {selectedShop && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
                        onClick={() => setSelectedShop(null)}
                    >
                        <motion.div
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: "100%", opacity: 0 }}
                            transition={{ type: "spring", damping: 30, stiffness: 250 }}
                            className="bg-white dark:bg-slate-900 w-full max-w-5xl h-[95vh] sm:h-auto sm:max-h-[90vh] rounded-t-[50px] sm:rounded-[50px] shadow-xl overflow-hidden flex flex-col md:flex-row border border-white/20 dark:border-slate-800"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Image Section */}
                            <div className="md:w-5/12 h-80 md:h-auto relative shrink-0">
                                <img src={selectedShop.image} alt={selectedShop.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 sm:p-10">
                                    <h2 className="text-xl sm:text-3xl font-black text-white uppercase tracking-tighter leading-tight sm:leading-none">{selectedShop.name}</h2>
                                </div>
                                <Button
                                    variant="secondary"
                                    onClick={() => setSelectedShop(null)}
                                    className="absolute top-8 left-8 !p-4 !rounded-3xl !bg-white/10 !backdrop-blur-xl !border-white/20 text-white hover:!bg-white/20 shadow-none"
                                >
                                    <X size={24} />
                                </Button>
                            </div>

                            {/* Info Section */}
                            <div className="md:w-7/12 p-8 md:p-14 overflow-y-auto bg-white dark:bg-slate-900">
                                <div className="mb-8">
                                    <p className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest text-xs mb-2">Service Hub Details</p>
                                    <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed text-sm sm:text-base mb-8 sm:mb-10 opacity-90">
                                        {selectedShop.description}
                                    </p>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4 text-slate-800 dark:text-slate-200">
                                            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400">
                                                <MapPin size={20} />
                                            </div>
                                            <p className="font-bold">{selectedShop.location}</p>
                                        </div>
                                        <div className="flex items-center gap-4 text-slate-800 dark:text-slate-200">
                                            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400">
                                                <Phone size={20} />
                                            </div>
                                            <p className="font-bold">{selectedShop.phone}</p>
                                        </div>
                                        <div className="flex items-center gap-4 text-slate-800 dark:text-slate-200">
                                            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400">
                                                <Clock size={20} />
                                            </div>
                                            <p className="font-bold">{selectedShop.hours}</p>
                                        </div>
                                    </div>
                                </div>

                                {errors.global && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mb-8 p-4 bg-amber-500 text-amber-950 rounded-2xl flex items-center gap-3 border border-amber-400/50"
                                    >
                                        <ShieldAlert size={18} />
                                        <p className="text-[10px] font-black uppercase tracking-wider leading-tight">{errors.global}</p>
                                    </motion.div>
                                )}

                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                        <Button
                                            className="flex-1 py-3.5 sm:py-4 !rounded-[20px] sm:!rounded-[24px] text-[10px] sm:text-[11px] uppercase tracking-widest shadow-none"
                                            onClick={() => window.open(selectedShop.mapUrl, '_blank')}
                                        >
                                            <MapPin size={18} className="mr-2 sm:mr-3" />
                                            Get Directions
                                        </Button>
                                        <Button
                                            variant="secondary"
                                            className="flex-1 py-3.5 sm:py-4 !rounded-[20px] sm:!rounded-[24px] text-[10px] sm:text-[11px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400 !border-emerald-600 dark:!border-emerald-500 hover:!bg-emerald-50 dark:hover:!bg-emerald-900/20 shadow-none"
                                            onClick={() => handleWhatsAppChat(selectedShop.phone, selectedShop.name)}
                                        >
                                            <MessageCircle size={18} className="mr-2 sm:mr-3" />
                                            Chat with Support
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserHomeScreen;
