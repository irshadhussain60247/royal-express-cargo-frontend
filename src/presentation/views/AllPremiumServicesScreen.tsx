import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Loader2, ServerCrash, Inbox } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

interface PremiumService {
    id: number;
    title: string;
    description: string;
    image: string;
    status: string | boolean;
}

const AllPremiumServicesScreen: React.FC = () => {
    const navigate = useNavigate();
    const [premiumServices, setPremiumServices] = useState<PremiumService[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPremiumServices = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const response = await fetch('/cargo/premium-services');
            if (!response.ok) {
                throw new Error('Failed to fetch premium services');
            }
            const data = await response.json();
            setPremiumServices(data);
        } catch (err: any) {
            console.error("Error fetching premium services:", err);
            setError('Database Sync Failed. We encountered an error connecting to the secure backend server. Please verify network access.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPremiumServices();
    }, []);

    const activeServices = premiumServices.filter(s => s.status === "Active" || s.status === "active" || s.status === "true" || s.status === true);

    return (
        <div className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 pt-4">
            {/* Header Section */}
            <div className="mb-8">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all mb-4 font-black uppercase text-[10px] tracking-widest group"
                >
                    <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                    Back to Hub
                </button>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tighter">
                    Premium <span className="text-indigo-600 dark:text-indigo-400">Services</span>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl text-sm leading-relaxed opacity-80">
                    Explore our comprehensive suite of state-of-the-art logistics solutions tailored for global excellence and maximum security.
                </p>
            </div>

            {/* Content Section */}
            {isLoading ? (
                <div className="min-h-[400px] flex flex-col items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Loader2 size={48} className="animate-spin mb-4" />
                    <p className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-sm">Loading Services...</p>
                </div>
            ) : error ? (
                <div className="min-h-[400px] flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-[40px] border border-red-50 dark:border-red-950/30 shadow-sm text-center px-6">
                    <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/20 rounded-2xl flex items-center justify-center text-rose-500 dark:text-rose-400 mb-4 border border-rose-100 dark:border-rose-900/30 animate-bounce">
                        <ServerCrash size={28} />
                    </div>
                    <h3 className="text-sm font-black text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium max-w-sm mb-6 leading-relaxed">{error}</p>
                    <Button size="sm" onClick={fetchPremiumServices} className="shadow-rose-100 dark:shadow-rose-950/20 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                        Sync Database
                    </Button>
                </div>
            ) : activeServices.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
                    <AnimatePresence>
                        {activeServices.map((service, idx) => (
                            <motion.div
                                key={service.id || idx}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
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
                        ))}
                    </AnimatePresence>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm text-center px-6">
                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4">
                        <Inbox size={28} />
                    </div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-1.5">No Services Available</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium max-w-sm leading-relaxed">
                        There are no active premium services available at the moment. Please contact customer support or check back later.
                    </p>
                </div>
            )}
        </div>
    );
};

export default AllPremiumServicesScreen;
