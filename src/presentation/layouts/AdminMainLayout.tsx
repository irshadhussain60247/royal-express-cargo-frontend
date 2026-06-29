import React, { useState } from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import RoyalExpressLogo from '../components/RoyalExpressLogo';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bell,
    Settings,
    LogOut,
    Home,
    Package,
    Users,
    Star,
    FileText
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { useTheme } from '../components/ThemeContext';

const AdminMainLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const { isDark } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);

    React.useEffect(() => {
        const root = window.document.documentElement;
        const hadDark = root.classList.contains('dark');
        
        // Force light mode in the admin panel by removing the dark mode class
        if (hadDark) {
            root.classList.remove('dark');
        }
        
        return () => {
            // Restore dark mode if user theme setting is dark upon leaving the admin panel
            if (isDark) {
                root.classList.add('dark');
            }
        };
    }, [isDark]);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const adminItems = [
        { icon: Home, label: 'Home', path: '/dashboard' },
        { icon: Package, label: 'Shipments', path: '/dashboard/shipments' },
        { icon: FileText, label: 'Receipts', path: '/dashboard/receipts' },
        { icon: Users, label: 'Users', path: '/dashboard/users' },
        { icon: Star, label: 'Reviews', path: '/dashboard/reviews' }
    ];

    return (
        <div className="min-h-screen bg-[#FDFDFF] dark:bg-slate-950 text-slate-900 dark:text-white font-sans flex flex-col transition-colors duration-300">
            {/* Top Bar */}
            <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 px-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-6 shrink-0">
                    <Link to="/dashboard" className="flex items-center gap-2">
                        <RoyalExpressLogo size={32} />
                        <span className="text-xl font-black tracking-tighter uppercase hidden lg:block text-slate-900 dark:text-white">
                            Admin <span className="text-indigo-600">Panel</span>
                        </span>
                    </Link>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 relative flex-1 justify-end">
                    {/* Top Navigation */}
                    <nav className="flex items-center gap-1 sm:gap-2 mr-2 sm:mr-4 overflow-x-auto scrollbar-hide py-2">
                        {adminItems.map((item, i) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <button
                                    key={i}
                                    onClick={() => navigate(item.path)}
                                    className={`px-3 py-2 rounded-xl text-[11px] sm:text-xs md:text-sm font-bold flex items-center gap-1.5 md:gap-2 transition-all whitespace-nowrap ${isActive
                                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    <item.icon size={16} />
                                    <span className="hidden md:inline">{item.label}</span>
                                </button>
                            );
                        })}
                    </nav>

                    <button
                        onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                        className="p-2 text-slate-400 hover:text-indigo-600 transition-colors shrink-0 relative"
                    >
                        <Bell size={24} />
                        <span className="absolute top-1 max-md:right-1 md:right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                    </button>

                    <button
                        onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                        className="flex items-center gap-3 pl-4 border-l border-slate-100 dark:border-slate-800 hover:opacity-80 transition-all text-left"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold leading-none mb-1 text-slate-900 dark:text-white">
                                {user?.fullName || 'Super Admin'}
                            </p>
                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                                {user?.role || 'ADMIN'}
                            </p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
                            {user?.fullName?.charAt(0) || 'A'}
                        </div>
                    </button>

                    {/* Profile Dropdown Menu */}
                    <AnimatePresence>
                        {isProfileMenuOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-[60]"
                                    onClick={() => setIsProfileMenuOpen(false)}
                                />
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute top-full right-0 mt-4 w-64 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 p-3 z-[70] overflow-hidden"
                                >
                                    <div className="p-4 border-b border-slate-50 dark:border-slate-800 mb-2">
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Administrator</p>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user?.email || 'admin@royalexpresscargo.com'}</p>
                                    </div>

                                    <div className="space-y-1">
                                        <button
                                            onClick={() => { navigate('/dashboard/settings'); setIsProfileMenuOpen(false); }}
                                            className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all group"
                                        >
                                            <div className="p-2 bg-slate-50 dark:bg-slate-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 rounded-xl transition-colors">
                                                <Settings size={18} />
                                            </div>
                                            <span className="font-bold text-sm">Settings</span>
                                        </button>

                                        <div className="pt-2 border-t border-slate-50">
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-red-50 text-slate-600 hover:text-red-600 transition-all group"
                                            >
                                                <div className="p-2 bg-slate-50 group-hover:bg-red-100 rounded-xl transition-colors text-slate-400 group-hover:text-red-500">
                                                    <LogOut size={18} />
                                                </div>
                                                <span className="font-bold text-sm">Logout</span>
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>
            </header>

            <main className="flex-1 pt-24 px-6 max-w-7xl mx-auto w-full">
                <Outlet />
            </main>

        </div>
    );
};

export default AdminMainLayout;
