import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Package as PackageIcon,
    Plus,
    Clock,
    CheckCircle2,
    Truck,
    ServerCrash,
    Inbox
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Package } from '../../domain/entities';
import { motion } from 'framer-motion';
import { ShipmentModal } from '../components/ShipmentModal';

const AdminDashboardScreen: React.FC = () => {
    const { user, packageViewModel } = useAuth();
    const [packages, setPackages] = useState<Package[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    const fetchPackages = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await packageViewModel.getPackages();
            setPackages(data);
        } catch (err: any) {
            console.error('Failed to fetch packages', err);
            setError('Database connection error. Could not retrieve real-time shipments overview.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        fetchPackages();
    }, [user, packageViewModel, navigate]);

    return (
        <div className="w-full pb-8">
            {/* Welcome Section */}
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-1">
                        Admin Home 📦
                    </h1>
                    <p className="text-sm text-slate-500 font-medium tracking-tight">
                        Here's an overview of the system today.
                    </p>
                </div>
                <Button
                    size="sm"
                    className="shadow-indigo-200 py-2.5"
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={18} className="mr-2" />
                    Add Shipment
                </Button>
            </div>

            <ShipmentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={fetchPackages}
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                <StatCard
                    icon={<Truck size={20} className="text-indigo-600" />}
                    label="Total Shipments"
                    value={packages.length.toString()}
                    subValue="All time packages"
                    color="bg-indigo-50"
                />
                <StatCard
                    icon={<Clock size={20} className="text-amber-600" />}
                    label="Pending"
                    value={packages.filter(p => p.status.toLowerCase() === 'pending').length.toString()}
                    subValue="Awaiting update"
                    color="bg-amber-50"
                />
                <StatCard
                    icon={<CheckCircle2 size={20} className="text-emerald-600" />}
                    label="In Transit"
                    value={packages.filter(p => p.status.toLowerCase() === 'in_transit').length.toString()}
                    subValue="Active shipments"
                    color="bg-emerald-50"
                />
            </div>

            {/* Recent Activity */}
            <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-slate-900">Recent System Activity</h2>
                <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700">View Logs</button>
            </div>

            <div className="space-y-4">
                {loading ? (
                    [1, 2, 3].map((i) => <div key={i} className="h-24 bg-white rounded-3xl animate-pulse" />)
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-[40px] border border-red-50 shadow-sm text-center px-6">
                        <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-4 border border-rose-100 animate-bounce">
                            <ServerCrash size={28} />
                        </div>
                        <h3 className="text-sm font-black text-rose-600 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                        <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">{error}</p>
                        <Button size="sm" onClick={fetchPackages} className="shadow-rose-100 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                            Sync Database
                        </Button>
                    </div>
                ) : packages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-[40px] border border-slate-100 shadow-sm text-center px-6">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                            <Inbox size={28} />
                        </div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">No Shipments Found</h3>
                        <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
                            Your system has no active cargo records today. Click 'Add Shipment' to initiate the first global movement log.
                        </p>
                        <Button size="sm" onClick={() => setIsModalOpen(true)} className="shadow-indigo-100 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                            Add Shipment
                        </Button>
                    </div>
                ) : (
                    packages.slice(0, 5).map((pkg) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Card className="!p-4 flex flex-col md:flex-row items-center justify-between gap-5 group">
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div className="p-3 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                        <PackageIcon size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-sm">{pkg.trackingNumber}</h3>
                                        <p className="text-xs font-medium text-slate-400 capitalize">{pkg.status.replace('_', ' ')}</p>
                                    </div>
                                </div>
                                <div className="flex-1 text-center hidden md:block">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase">Origin to Destination</p>
                                    <p className="text-xs font-bold text-slate-700">{pkg.origin} ➝ {pkg.destination}</p>
                                </div>
                                <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/shipments')}>
                                    Review
                                </Button>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, subValue, color }: { icon: any, label: string, value: string, subValue: string, color: string }) => (
    <Card className="!p-5 flex items-start justify-between border-transparent hover:border-indigo-100 transition-all">
        <div>
            <p className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-widest">{label}</p>
            <h4 className="text-2xl font-black text-slate-900 mb-1">{value}</h4>
            <p className="text-[10px] font-bold text-slate-400">{subValue}</p>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
            {icon}
        </div>
    </Card>
);

export default AdminDashboardScreen;
