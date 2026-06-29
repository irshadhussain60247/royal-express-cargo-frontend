import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Search,
    Bell,
    LayoutDashboard,
    Package as PackageIcon,
    Settings,
    LogOut,
    Plus,
    TrendingUp,
    Clock,
    CheckCircle2,
    ChevronRight,
    Truck
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Package } from '../../domain/entities';
import { motion } from 'framer-motion';

const DashboardScreen: React.FC = () => {
    const { user, packageViewModel, setUser, authViewModel } = useAuth();
    const [packages, setPackages] = useState<Package[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchPackages = async () => {
            try {
                const data = await packageViewModel.getPackages();
                setPackages(data);
            } catch (error) {
                console.error('Failed to fetch packages', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPackages();
    }, [user, packageViewModel, navigate]);

    const handleLogout = async () => {
        await authViewModel.logout();
        setUser(null);
        navigate('/login');
    };

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'delivered': return 'text-emerald-500 bg-emerald-50';
            case 'in_transit': return 'text-indigo-500 bg-indigo-50';
            case 'pending': return 'text-amber-500 bg-amber-50';
            case 'customs_hold': return 'text-rose-500 bg-rose-50';
            case 'cancelled': return 'text-rose-500 bg-rose-50';
            default: return 'text-slate-500 bg-slate-50';
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#F8FAFC] flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-100 flex flex-col p-5 hidden lg:flex">
                <div className="flex items-center gap-3 mb-8 px-2">
                    <div className="bg-indigo-600 p-1.5 rounded-lg text-white shadow-sm">
                        <Box size={20} />
                    </div>
                    <span className="text-lg font-bold text-slate-900 tracking-tight">Royal Express</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
                    <NavItem icon={<PackageIcon size={20} />} label="My Shipments" />
                    <NavItem icon={<TrendingUp size={20} />} label="Analytics" />
                    <NavItem icon={<Settings size={20} />} label="Settings" />
                </nav>

                <div className="pt-6 border-t border-slate-50">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-slate-500 font-semibold hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                    >
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-auto">
                {/* Header */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 flex items-center justify-between sticky top-0 z-10">
                    <div className="flex-1 max-w-sm">
                        <div className="relative group">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={16} />
                            <input
                                type="text"
                                placeholder="Track your cargo..."
                                className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-10 pr-4 py-2 outline-none focus:bg-white focus:border-indigo-600 transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6 ml-8">
                        <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                            <Bell size={24} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900">{user?.fullName || 'Guest User'}</p>
                                <p className="text-xs font-medium text-slate-400 capitalize">{user?.role}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 shadow-md">
                                <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-indigo-600">
                                    {user?.fullName?.charAt(0) || 'G'}
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="p-8 pb-12">
                    {/* Welcome Section */}
                    <div className="flex items-end justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 mb-1">
                                Hello, {user?.fullName?.split(' ')[0]} 📦
                            </h1>
                            <p className="text-sm text-slate-500 font-medium tracking-tight">
                                Here's what's happening with your shipments today.
                            </p>
                        </div>
                        <Button size="sm" className="shadow-indigo-200 py-2.5">
                            <Plus size={18} className="mr-2" />
                            New Shipment
                        </Button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                        <StatCard icon={<Truck size={20} className="text-indigo-600" />} label="In Transit" value="12" subValue="+2 today" color="bg-indigo-50" />
                        <StatCard icon={<Clock size={20} className="text-amber-600" />} label="Expected" value="4" subValue="Due tomorrow" color="bg-amber-50" />
                        <StatCard icon={<CheckCircle2 size={20} className="text-emerald-600" />} label="Delivered" value="89" subValue="This month" color="bg-emerald-50" />
                    </div>

                    {/* Recent Shipments */}
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold text-slate-900">Recent Shipments</h2>
                        <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700">View All</button>
                    </div>
                    <div className="space-y-4">
                        {loading ? (
                            [1, 2, 3].map((i) => <div key={i} className="h-24 bg-white rounded-3xl animate-pulse" />)
                        ) : (
                            packages.map((pkg) => (
                                <motion.div
                                    key={pkg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card className="!p-4 flex flex-col md:flex-row items-center justify-between gap-5 group">
                                        <div className="flex items-center gap-4 w-full md:w-auto">
                                            <div className={`p-3 rounded-xl ${getStatusColor(pkg.status)}`}>
                                                <PackageIcon size={20} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900 text-sm">{pkg.trackingNumber}</h3>
                                                <p className="text-xs font-medium text-slate-400 capitalize">{pkg.status.replace('_', ' ')}</p>
                                            </div>
                                        </div>

                                        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 w-full">
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Origin</p>
                                                <p className="text-sm font-bold text-slate-600 truncate">{pkg.origin}</p>
                                            </div>
                                            <div className="flex items-center md:justify-center">
                                                <ChevronRight className="text-slate-200" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Destination</p>
                                                <p className="text-sm font-bold text-slate-600 truncate">{pkg.destination}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                            <div className="text-right">
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Delivery</p>
                                                <p className="text-sm font-bold text-slate-900">{pkg.estimatedDelivery || pkg.eta || 'TBD'}</p>
                                            </div>
                                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                Details
                                            </Button>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
    <button className={`
    flex items-center gap-3 px-4 py-3 w-full rounded-xl font-bold transition-all
    ${active ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'}
  `}>
        {icon}
        <span>{label}</span>
    </button>
);

const StatCard = ({ icon, label, value, subValue, color }: { icon: any, label: string, value: string, subValue: string, color: string }) => (
    <Card className="!p-5 flex items-start justify-between">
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

export default DashboardScreen;
