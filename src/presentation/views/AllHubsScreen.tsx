import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    MapPin,
    Phone,
    Clock,
    X,
    MessageCircle,
    Search
} from 'lucide-react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const shops = [
    {
        id: 1,
        name: 'Royal Express Cargo',
        location: 'Oman, Muscat Al Maabilah',
        description: 'Our flagship service center in the heart of Oman, providing end-to-end logistics support for the Middle East region. Equipped with high-velocity sorting systems and premium customer lounges.',
        phone: '+968 9622 9533',
        hours: 'Mon - Sat: 08:00 - 22:00',
        image: '/images/shop1.png',
        mapUrl: 'https://www.google.com/maps?q=23.6600668,58.1302402&z=17&hl=en'
    },
    {
        id: 2,
        name: 'Diamond Cargo and Travels',
        location: 'Oman, Muscat Al-Khud',
        description: 'A premium gateway for integrated logistics and global travel solutions. Beyond cargo, we offer luxury travel consulting, visa assistance, and bespoke holiday packages alongside our signature last-mile delivery expertise.',
        phone: '+968 9622 9533',
        hours: 'Mon - Fri: 09:00 - 18:00',
        image: '/images/shop2_final.png',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Westminster+London'
    }
];

const AllHubsScreen: React.FC = () => {
    const navigate = useNavigate();
    const [selectedShop, setSelectedShop] = useState<typeof shops[0] | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredShops = shops.filter(shop =>
        shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleWhatsAppChat = (phone: string, shopName: string) => {
        const cleanPhone = phone.replace(/[^0-9]/g, '');
        const message = encodeURIComponent(`Hello, I'm interested in supporting services from ${shopName}.`);
        window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
    };

    return (
        <div className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 pt-4">
            {/* Header Section */}
            <div className="mb-8">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all mb-4 font-black uppercase text-[10px] tracking-widest group"
                >
                    <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                    Back to Home
                </button>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tighter">
                            Global <span className="text-indigo-600 dark:text-indigo-400">Hubs</span>
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xl text-sm leading-relaxed opacity-80">
                            Our official service centers and logistics excellence hubs strategically located across the region to serve you better.
                        </p>
                    </div>

                    <div className="w-full md:w-80">
                        <Input
                            placeholder="Search hubs or cities..."
                            icon={<Search size={18} />}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Grid Section */}
            {filteredShops.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredShops.map((shop, idx) => (
                        <motion.div
                            key={shop.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="group cursor-pointer"
                            onClick={() => setSelectedShop(shop)}
                        >
                            <div className="relative h-64 rounded-[40px] overflow-hidden shadow-sm mb-6 border-4 border-white dark:border-slate-800">
                                <img src={shop.image} alt={shop.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-12 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <h5 className="text-xl font-black text-white uppercase tracking-tighter leading-tight font-heading">
                                        {shop.name}
                                    </h5>
                                </div>
                                <div className="absolute top-5 right-5">
                                    <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest shadow-sm">
                                        Active Hub
                                    </div>
                                </div>
                            </div>
                            <div className="px-4">
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest mb-1.5 flex items-center gap-2">
                                    <MapPin size={12} className="text-indigo-500 dark:text-indigo-400" />
                                    {shop.location}
                                </p>
                                <p className="text-slate-400 dark:text-slate-500 text-[11px] font-medium leading-relaxed line-clamp-2">
                                    {shop.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="min-h-[400px] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900/50 rounded-[48px] border-4 border-dashed border-slate-200 dark:border-slate-800">
                    <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-3xl flex items-center justify-center mb-4 shadow-sm">
                        <Search size={32} className="text-slate-300 dark:text-slate-700" />
                    </div>
                    <p className="text-slate-800 dark:text-white text-lg font-black uppercase tracking-tight">No hubs found</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Try searching for a different city or location.</p>
                    <Button
                        onClick={() => setSearchQuery('')}
                        variant="primary"
                        className="mt-6 px-8 py-3 !rounded-2xl text-[10px] uppercase tracking-widest shadow-none"
                    >
                        Clear Search
                    </Button>
                </div>
            )}

            {/* Shop Detail Overlay */}
            <AnimatePresence>
                {selectedShop && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
                        onClick={() => setSelectedShop(null)}
                    >
                        <motion.div
                            initial={{ y: "100%", scale: 0.95 }}
                            animate={{ y: 0, scale: 1 }}
                            exit={{ y: "100%", scale: 0.95 }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="bg-white dark:bg-slate-900 w-full max-w-5xl h-[95vh] sm:h-auto sm:max-h-[90vh] rounded-t-[50px] sm:rounded-[50px] shadow-xl overflow-hidden flex flex-col md:flex-row border border-white/20 dark:border-slate-800"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Image Section */}
                            <div className="md:w-5/12 h-80 md:h-auto relative shrink-0">
                                <img src={selectedShop.image} alt={selectedShop.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 sm:p-10">
                                    <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tighter leading-tight sm:leading-none">{selectedShop.name}</h2>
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
                            <div className="md:w-7/12 p-8 md:p-14 overflow-y-auto bg-slate-50/30 dark:bg-slate-900/50">
                                <div className="mb-10">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-6 shadow-sm">
                                        Official Logistics Hub
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed text-sm sm:text-base mb-8 sm:mb-10 opacity-90">
                                        {selectedShop.description}
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4">
                                            <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                                                <MapPin size={22} />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Location</p>
                                                <p className="font-bold text-slate-800 dark:text-white text-xs">{selectedShop.location}</p>
                                            </div>
                                        </div>
                                        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4">
                                            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                                                <Phone size={22} />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Contact</p>
                                                <p className="font-bold text-slate-800 dark:text-white text-xs">{selectedShop.phone}</p>
                                            </div>
                                        </div>
                                        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4 sm:col-span-2">
                                            <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                                                <Clock size={22} />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Opening Hours</p>
                                                <p className="font-bold text-slate-800 dark:text-white text-xs">{selectedShop.hours}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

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
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AllHubsScreen;
