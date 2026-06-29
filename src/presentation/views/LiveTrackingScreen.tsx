import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    ChevronRight,
    MapPin,
    Clock,
    CheckCircle,
    AlertCircle,
    Loader2
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Package } from '../../domain/entities';
import GuestRestrictionView from '../components/GuestRestrictionView';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

interface TrackingEvent {
    time: string;
    location: string;
    description: string;
    done: boolean;
}

interface TrackingResult {
    id: string;
    origin: string;
    destination: string;
    status: string;
    carrier: string;
    events: TrackingEvent[];
}

const LiveTrackingScreen: React.FC = () => {
    const { packageViewModel, user } = useAuth();
    const [trackingInput, setTrackingInput] = useState('');
    const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(null);
    const [notFound, setNotFound] = useState(false);
    const [loading, setLoading] = useState(false);

    const synthesizeEvents = (pkg: Package): TrackingEvent[] => {
        const events: TrackingEvent[] = [];

        // Add Origin Event
        events.push({
            time: pkg.shippedDate || 'TBD',
            location: pkg.origin,
            description: 'Shipment picked up and processed',
            done: true
        });

        // Add In Transit Event if applicable
        if (['in_transit', 'delivered', 'customs_hold'].includes(pkg.status.toLowerCase())) {
            events.push({
                time: 'Processing',
                location: 'Transit Hub',
                description: pkg.status.toLowerCase() === 'customs_hold' ? 'Package on hold at customs' : 'Shipment in transit to destination',
                done: pkg.status.toLowerCase() !== 'pending' && pkg.status.toLowerCase() !== 'customs_hold'
            });
        }

        // Add Delivery Event
        events.push({
            time: pkg.estimatedDelivery || pkg.eta || 'TBD',
            location: pkg.destination,
            description: pkg.status === 'delivered' ? 'Successfully delivered to recipient' : 'Estimated delivery to destination',
            done: pkg.status === 'delivered'
        });

        return events;
    };

    const handleTrack = async () => {
        if (!trackingInput.trim()) return;

        setLoading(true);
        setNotFound(false);
        setTrackingResult(null);

        try {
            const pkg = await packageViewModel.trackPackage(trackingInput.trim());
            if (pkg) {
                setTrackingResult({
                    id: pkg.trackingNumber,
                    origin: pkg.origin,
                    destination: pkg.destination,
                    status: pkg.status.replace('_', ' ').toUpperCase(),
                    carrier: pkg.type || 'Standard Freight',
                    events: synthesizeEvents(pkg)
                });
            } else {
                setNotFound(true);
            }
        } catch (error) {
            console.error('Tracking failed', error);
            setNotFound(true);
        } finally {
            setLoading(false);
        }
    };

    if (user?.role === 'guest') {
        return <GuestRestrictionView
            title="Tracking Restricted"
            message="Real-time tracking of global shipments is reserved for registered accounts. Please login to track your cargo."
        />;
    }

    return (
        <div className="pb-20">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-0.5 uppercase tracking-tight">Live <span className="text-indigo-600 dark:text-indigo-400">Tracking</span></h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium opacity-80">Enter your shipment ID to get real-time updates from our global network.</p>
            </motion.div>

            {/* Search Box */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 shadow-sm mb-6">
                <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 pl-1">Shipment ID</p>
                <div className="flex gap-3">
                    <div className="flex-1">
                        <Input
                            value={trackingInput}
                            onChange={(e) => setTrackingInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
                            placeholder="e.g. REX-2024-001"
                            disabled={loading}
                        />
                    </div>
                    <Button
                        onClick={handleTrack}
                        disabled={loading || !trackingInput.trim()}
                        variant="primary"
                        className="px-6 h-[52px] text-[11px] font-black uppercase tracking-widest shadow-none"
                    >
                        {loading ? <Loader2 size={16} className="animate-spin mr-2" /> : <Search size={16} className="mr-2" />}
                        Track
                    </Button>
                </div>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-3 font-medium italic transition-colors">Enter your unique REX or CRG tracking number.</p>
            </motion.div>

            {/* Not Found */}
            {notFound && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-3xl p-6 text-center mb-6">
                    <AlertCircle size={32} className="text-red-400 mx-auto mb-3" />
                    <p className="font-bold text-red-600 dark:text-red-400">Shipment not found.</p>
                    <p className="text-sm text-red-400 dark:text-red-500 font-medium mt-1">The ID "{trackingInput}" was not found in our global database. Please check and try again.</p>
                </motion.div>
            )}

            {/* Live Location Map */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[32px] p-1.5 shadow-sm overflow-hidden mb-6">
                <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400">
                            <MapPin size={16} />
                        </div>
                        <div>
                            <h3 className="text-[11px] font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                {trackingResult ? "Shipment Location" : "Global Network"}
                            </h3>
                            <p className="text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                {trackingResult ? "Visual Tracking" : "Primary Hubs"}
                            </p>
                        </div>
                    </div>
                    {trackingResult && (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-full border border-emerald-100 dark:border-emerald-900/30">
                            <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[8px] font-black text-emerald-600 dark:text-emerald-400 uppercase">Live</span>
                        </div>
                    )}
                </div>
                <div className="h-64 sm:h-96 w-full rounded-[24px] overflow-hidden border border-slate-50 dark:border-slate-800">
                    <iframe
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0 }}
                        src={`https://www.google.com/maps?q=${encodeURIComponent(
                            trackingResult
                                ? trackingResult.events.filter(e => e.done).reverse()[0]?.location || trackingResult.origin
                                : "Muscat, Oman"
                        )}&output=embed`}
                        allowFullScreen
                        title="Tracking Map"
                    />
                </div>
            </motion.div>

            {/* Tracking Result */}
            {trackingResult && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    {/* Summary Card */}
                    <div className="bg-indigo-600 rounded-3xl p-5 text-white shadow-sm">
                        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-70">{trackingResult.id}</span>
                            <span className="px-2 py-0.5 rounded-md bg-white/20 text-[9px] font-black uppercase tracking-widest">{trackingResult.status}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="text-center sm:text-left flex-1">
                                <p className="text-[9px] font-black opacity-60 uppercase tracking-widest mb-1">From</p>
                                <p className="font-black text-base leading-tight uppercase tracking-tight">{trackingResult.origin}</p>
                            </div>
                            <div className="flex items-center justify-center p-1.5 bg-white/20 rounded-full">
                                <ChevronRight size={18} className="opacity-80 shrink-0 rotate-90 sm:rotate-0" />
                            </div>
                            <div className="text-center sm:text-left flex-1">
                                <p className="text-[9px] font-black opacity-60 uppercase tracking-widest mb-1">To</p>
                                <p className="font-black text-base leading-tight uppercase tracking-tight">{trackingResult.destination}</p>
                            </div>
                            <div className="sm:ml-auto text-center sm:text-right flex-1 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-5">
                                <p className="text-[9px] font-black opacity-60 uppercase tracking-widest mb-1">Carrier</p>
                                <p className="font-black text-xs uppercase tracking-tighter text-indigo-100">{trackingResult.carrier}</p>
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[32px] p-5 shadow-sm">
                        <h2 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6 px-1">Tracking History</h2>
                        <div className="relative">
                            <div className="absolute left-[1.75rem] top-3 bottom-0 w-px bg-slate-50 dark:bg-slate-800" />
                            <div className="space-y-6">
                                {trackingResult.events.map((ev, i) => (
                                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                        className="flex gap-5 relative">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 transition-transform hover:scale-110 ${ev.done ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-50 dark:bg-slate-800 text-slate-300 dark:text-slate-600'}`}>
                                            {ev.done ? <CheckCircle size={14} /> : <Clock size={14} />}
                                        </div>
                                        <div className={`flex-1 pb-2 ${ev.done ? '' : 'opacity-60'}`}>
                                            <p className={`font-black text-sm uppercase tracking-tight ${ev.done ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>{ev.description}</p>
                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5">
                                                <div className="flex items-center gap-1.5 text-indigo-500 dark:text-indigo-400">
                                                    <Clock size={11} />
                                                    <span className="text-[11px] font-black uppercase tracking-tight">{ev.time}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
                                                    <MapPin size={11} />
                                                    <span className="text-[11px] font-bold uppercase tracking-tight">{ev.location}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default LiveTrackingScreen;
