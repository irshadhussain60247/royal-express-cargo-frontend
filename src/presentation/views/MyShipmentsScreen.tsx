import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    ChevronRight,
    Filter,
    MapPin,
    Clock,
    ServerCrash,
    Inbox
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { Package } from '../../domain/entities';
import GuestRestrictionView from '../components/GuestRestrictionView';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const statusFilters = ['ALL', 'PENDING', 'IN_TRANSIT', 'CUSTOMS_HOLD', 'DELIVERED'];

const statusStyles: Record<string, string> = {
    'in_transit': 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'delivered': 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    'pending': 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    'customs_hold': 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400',
};

const MyShipmentsScreen: React.FC = () => {
    const navigate = useNavigate();
    const { packageViewModel, user } = useAuth();
    const [activeFilter, setActiveFilter] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');
    const [shipments, setShipments] = useState<Package[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchShipments = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await packageViewModel.getPackages(activeFilter);
            setShipments(data);
        } catch (err: any) {
            console.error('Failed to fetch shipments', err);
            setError('Database Sync Failed. We encountered an error connecting to the secure backend server. Please verify network access.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShipments();
    }, [activeFilter, packageViewModel]);

    const filtered = shipments.filter(s => {
        const matchesSearch = s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.destination.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
    });

    if (user?.role === 'guest') {
        return <GuestRestrictionView
            title="Shipments Restricted"
            message="Your shipment history is only available for full accounts. Please login to view and manage your packages."
        />;
    }

    return (
        <div className="pb-20">
            {/* Page Header */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-0.5 uppercase tracking-tight">My <span className="text-indigo-600 dark:text-indigo-400">Shipments</span></h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Track and manage all your active and past shipments.</p>
            </motion.div>

            {/* Search + Filter */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="flex-1">
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search tracking number, origin..."
                        icon={<Search size={18} />}
                    />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 invisible-scrollbar">
                    <Filter size={14} className="text-slate-400 shrink-0 mr-1" />
                    {statusFilters.map(f => (
                        <Button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            variant={activeFilter === f ? "primary" : "secondary"}
                            size="sm"
                            className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest whitespace-nowrap shadow-none`}
                        >
                            {f.replace('_', ' ')}
                        </Button>
                    ))}
                </div>
            </motion.div>

            {/* Shipment Cards */}
            <div className="space-y-4">
                {loading ? (
                    [1, 2, 3].map((i) => (
                        <div key={i} className="h-40 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl animate-pulse" />
                    ))
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-[40px] border border-red-50 dark:border-red-950/30 shadow-sm text-center px-6">
                        <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/20 rounded-2xl flex items-center justify-center text-rose-500 dark:text-rose-400 mb-4 border border-rose-100 dark:border-rose-900/30 animate-bounce">
                            <ServerCrash size={28} />
                        </div>
                        <h3 className="text-sm font-black text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium max-w-sm mb-6 leading-relaxed">{error}</p>
                        <Button size="sm" onClick={fetchShipments} className="shadow-rose-100 dark:shadow-rose-950/20 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                            Sync Database
                        </Button>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm text-center px-6">
                        <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4">
                            <Inbox size={28} />
                        </div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-1.5">No Shipments Found</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium max-w-sm mb-6 leading-relaxed">
                            No active cargo shipments were found in your transaction history. If you recently placed an order, please try reloading or checking search filters.
                        </p>
                    </div>
                ) : (
                    filtered.map((s, i) => (
                        <motion.div key={s.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all group cursor-pointer">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{s.trackingNumber}</span>
                                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${statusStyles[s.status] || 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>{s.status.replace('_', ' ')}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
                                        <MapPin size={12} className="text-indigo-500 dark:text-indigo-400 shrink-0" />
                                        <span className="font-bold text-xs">{s.origin}</span>
                                        <ChevronRight size={12} className="text-slate-300 dark:text-slate-600" />
                                        <span className="font-bold text-xs">{s.destination}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-right shrink-0">
                                    <div>
                                        <p className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Type</p>
                                        <p className="font-bold text-[11px] text-slate-700 dark:text-slate-300">{s.type || 'Standard'}</p>
                                    </div>
                                    <div>
                                        <p className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Weight</p>
                                        <p className="font-bold text-[11px] text-slate-700 dark:text-slate-300">{s.weight}</p>
                                    </div>
                                    <div>
                                        <p className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">ETA</p>
                                        <p className="font-bold text-[11px] text-slate-700 dark:text-slate-300">{s.estimatedDelivery}</p>
                                    </div>
                                </div>
                            </div>
                            {/* Progress Bar */}
                            <div className="mt-1">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Transit Progress</span>
                                    <span className="text-[9px] font-black text-indigo-600 dark:text-indigo-400">{s.progress}%</span>
                                </div>
                                <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.progress}%` }} transition={{ duration: 1, delay: i * 0.1 + 0.3 }}
                                        className={`h-full rounded-full ${s.progress === 100 ? 'bg-green-500' : s.status === 'customs_hold' ? 'bg-red-400' : 'bg-indigo-600 dark:bg-indigo-500'}`} />
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50 dark:border-slate-800">
                                <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
                                    <Clock size={11} />
                                    <span className="text-[10px] font-medium">Shipped {s.shippedDate || 'TBD'}</span>
                                </div>
                                <button onClick={() => navigate('/home/tracking')} className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase tracking-widest hover:gap-1.5 transition-all">
                                    Track Live <ChevronRight size={12} />
                                </button>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyShipmentsScreen;
