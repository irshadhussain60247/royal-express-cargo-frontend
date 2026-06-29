import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import RoyalExpressLogo from '../components/RoyalExpressLogo';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bell,
    CheckCircle2,
    Calendar,
    Package,
    Clock,
    Settings,
    LogOut,
    Home,
    Clipboard,
    Search,
    Headphones,
    Info,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    ChevronRight,
    Phone,
    Mail,
    MessageCircle,
    MapPin,
    Star,
    Quote
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { useLegal } from '../components/LegalContext';
import { Rating } from '../../domain/entities';
import { ApiRatingRepository } from '../../data/repositories/ApiRatingRepository';

const UserMainLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const { setSelectedDoc } = useLegal();
    const navigate = useNavigate();
    const location = useLocation();
    const isDashboard = location.pathname === '/home';
    const isAboutPage = location.pathname === '/home/about';
    const isShipmentsPage = location.pathname === '/home/shipments';
    const isTrackingPage = location.pathname === '/home/tracking';
    const isSupportPage = location.pathname === '/home/support';
    const isSettingsPage = location.pathname === '/home/settings';
    const isNotificationsPage = location.pathname === '/home/notifications';
    const isPremiumServicesPage = location.pathname === '/home/premium-services';
    const isHubsPage = location.pathname === '/home/hubs';
    const isReviewsPage = location.pathname === '/home/reviews';
    const showExtendedSections = !isShipmentsPage && !isTrackingPage && !isSupportPage && !isSettingsPage && !isNotificationsPage && !isPremiumServicesPage && !isHubsPage && !isReviewsPage && !isAboutPage;
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    interface Notification {
        id: number;
        type: string;
        title: string;
        desc: string;
        time: string;
        isRead: boolean;
    }
    const [notifications, setNotifications] = useState<Notification[]>([
        /*
        { id: 1, type: 'delivery', title: 'Shipment Out for Delivery', desc: 'Your royal cargo #REC-8492 is out for delivery. Estimated arrival in 2 hours.', time: '10 mins ago', isRead: false },
        { id: 2, type: 'customs', title: 'Customs Clearance Successful', desc: 'All luxury goods in shipment #REC-7731 have cleared customs seamlessly.', time: '2 hours ago', isRead: false },
        { id: 3, type: 'invoice', title: 'New Invoice Available', desc: 'The invoice for your recent VIP freight movement is ready for review and payment.', time: '1 day ago', isRead: false },
        */
    ]);
    const [ratings, setRatings] = useState<Rating[]>([]);

    useEffect(() => {
        const fetchRatings = async () => {
            try {
                const repository = new ApiRatingRepository();
                const data = await repository.getRatings();
                setRatings(data);
            } catch (err) {
                console.error('Failed to fetch ratings:', err);
            }
        };
        fetchRatings();
    }, []);

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const sidebarItems = [
        { icon: Home, label: 'Home', path: '/home' },
        { icon: Clipboard, label: 'My Shipments', path: '/home/shipments' },
        { icon: Search, label: 'Live Tracking', path: '/home/tracking' },
        { icon: Headphones, label: 'Support Center', path: '/home/support' },
        { icon: Info, label: 'About Us', path: '/home/about' }
    ];

    return (
        <div className="min-h-screen bg-[#FDFDFF] dark:bg-slate-950 text-slate-900 dark:text-white font-sans flex flex-col transition-colors duration-300">
            {/* Top Bar */}
            <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 px-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-6 shrink-0">
                    <Link to="/home" className="flex items-center gap-2">
                        <RoyalExpressLogo size={32} />
                        <span className="text-xl font-black tracking-tighter uppercase hidden lg:block text-slate-900 dark:text-white">
                            Royal Express <span className="text-indigo-600">Cargo</span>
                        </span>
                        <span className="text-xl font-black tracking-tighter uppercase lg:hidden text-slate-900 dark:text-white">
                            REC
                        </span>
                    </Link>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 relative flex-1 justify-end">
                    {/* Top Navigation */}
                    <nav className="flex items-center gap-1 sm:gap-2 mr-2 sm:mr-4 overflow-x-auto scrollbar-hide py-2">
                        {sidebarItems.map((item, i) => {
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
                                {user?.fullName || 'Guest User'}
                            </p>
                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                                {user?.role || 'Guest'}
                            </p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
                            {user?.fullName?.charAt(0) || 'G'}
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
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Account</p>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user?.email || 'guest@royalexpresscargo.com'}</p>
                                    </div>

                                    <div className="space-y-1">
                                        <button
                                            onClick={() => { navigate('/home/settings'); setIsProfileMenuOpen(false); }}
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

                    {/* Notification Drawer */}
                    <AnimatePresence>
                        {isNotificationOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-[60]"
                                    onClick={() => setIsNotificationOpen(false)}
                                />
                                <motion.div
                                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                    className="absolute top-full right-0 mt-4 w-80 md:w-96 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col z-[70] overflow-hidden max-h-[80vh]"
                                >
                                    <div className="p-5 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 sticky top-0 z-10">
                                        <div>
                                            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Notifications</h3>
                                            <p className="text-xs font-bold text-slate-400">
                                                {unreadCount > 0 ? `You have ${unreadCount} unread message${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                                            </p>
                                        </div>
                                        {unreadCount > 0 && (
                                            <button
                                                onClick={() => setNotifications(notifications.map(n => ({ ...n, isRead: true })))}
                                                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                    </div>

                                    <div className="overflow-y-auto flex-1 p-2 space-y-1">
                                        {notifications.map((notification) => (
                                            <div
                                                key={notification.id}
                                                onClick={() => {
                                                    setNotifications(notifications.map(n => n.id === notification.id ? { ...n, isRead: true } : n));
                                                }}
                                                className="p-4 rounded-2xl hover:bg-slate-50 transition-colors flex gap-4 cursor-pointer relative group"
                                            >
                                                {!notification.isRead && (
                                                    <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
                                                )}
                                                {notification.type === 'delivery' && (
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notification.isRead ? 'bg-slate-50 border border-slate-100' : 'bg-indigo-50 border border-indigo-100'}`}>
                                                        <Package size={20} className={notification.isRead ? 'text-slate-400' : 'text-indigo-600'} />
                                                    </div>
                                                )}
                                                {notification.type === 'customs' && (
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notification.isRead ? 'bg-slate-50 border border-slate-100' : 'bg-emerald-50 border border-emerald-100'}`}>
                                                        <CheckCircle2 size={20} className={notification.isRead ? 'text-slate-400' : 'text-emerald-600'} />
                                                    </div>
                                                )}
                                                {notification.type === 'invoice' && (
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notification.isRead ? 'bg-slate-50 border border-slate-100' : 'bg-amber-50 border border-amber-100'}`}>
                                                        <Calendar size={20} className={notification.isRead ? 'text-slate-400' : 'text-amber-600'} />
                                                    </div>
                                                )}

                                                <div className={`flex-1 ${notification.isRead ? 'opacity-60' : ''}`}>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight mb-1">{notification.title}</p>
                                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">{notification.desc}</p>
                                                    <p className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-widest flex items-center gap-1">
                                                        <Clock size={10} /> {notification.time}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="p-4 border-t border-slate-50 bg-slate-50/50 text-center">
                                        <button
                                            onClick={() => {
                                                navigate('/home/notifications');
                                                setIsNotificationOpen(false);
                                            }}
                                            className="text-xs font-bold text-slate-600 hover:text-indigo-600 uppercase tracking-widest"
                                        >
                                            View All Activity
                                        </button>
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

            {/* Premium Leadership Section */}
            {showExtendedSections && (
                <section className="max-w-7xl mx-auto px-6 mb-20">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">Leadership Team</h3>
                        <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto text-sm md:text-base">The visionaries behind our global excellence and royal precision.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "Akhtar Alam", role: "Chief Executive Officer (CEO)", image: "https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png" },
                            { name: "Fazal Amin", role: "Chief Operations Officer (COO)", image: "https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png" },
                            { name: "Amir Hussain", role: "Chief Technology Officer (CTO)", image: "https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png" },
                            { name: "Naveed Hussain", role: "Chief Marketing Officer (CMO)", image: "https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png" }
                        ].map((t, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-100/50 dark:shadow-none hover:shadow-indigo-100/50 transition-all group text-center"
                            >
                                <div className="relative w-24 h-24 mx-auto mb-6">
                                    <div className="absolute inset-0 bg-indigo-50 rounded-3xl group-hover:bg-indigo-600 transition-colors duration-300" />
                                    <img src={t.image} alt={t.name} className="relative w-full h-full rounded-3xl object-cover border-2 border-white shadow-lg grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-105" />
                                </div>
                                <h4 className="text-xl font-black text-slate-900 dark:text-white mb-1 uppercase tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{t.name}</h4>
                                <p className="text-[10px] font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-[0.2em] mb-4">{t.role}</p>
                                <div className="flex justify-center gap-3 pt-4 border-t border-slate-50">
                                    <div className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all cursor-pointer">
                                        <Linkedin size={16} />
                                    </div>
                                    <div className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all cursor-pointer">
                                        <MessageCircle size={16} />
                                    </div>
                                    <div className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all cursor-pointer">
                                        <Facebook size={16} />
                                    </div>
                                    <div className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all cursor-pointer">
                                        <Instagram size={16} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}

            {/* Testimonials Section */}
            {showExtendedSections && (
                <section className="bg-slate-50/50 dark:bg-slate-900/50 py-20 mb-20 border-y border-slate-100 dark:border-slate-800 transition-colors duration-300">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 mb-4 shadow-sm">
                                <Star size={12} fill="currentColor" />
                                Trusted Worldwide
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">Our Happy Customer Says</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto text-sm">Discover why leading global enterprises trust Royal Express for their mission-critical logistics.</p>

                        </div>

                        <div className="flex justify-end mb-8 px-1">
                            <Link to="/home/reviews" className="text-[11px] font-black uppercase tracking-widest text-indigo-600 flex items-center gap-1 hover:gap-2 transition-all shrink-0">
                                Explore All <ChevronRight size={14} />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {ratings.slice(0, 3).map((rev, i) => (
                                <motion.div
                                    key={rev.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-100/50 dark:shadow-none relative group"
                                >
                                    <div className="absolute top-8 right-8 text-indigo-100 group-hover:text-indigo-200 transition-colors">
                                        <Quote size={40} fill="currentColor" />
                                    </div>
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(5)].map((_, starIndex) => (
                                            <Star
                                                key={starIndex}
                                                size={16}
                                                className={starIndex < rev.ratingStar ? "text-yellow-400" : "text-slate-200"}
                                                fill="currentColor"
                                            />
                                        ))}
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-8 italic text-sm">"{rev.reviewText}"</p>
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={rev.userPic || `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.name)}&background=6366f1&color=fff`}
                                            alt={rev.name}
                                            className="w-12 h-12 rounded-2xl object-cover"
                                        />
                                        <div>
                                            <p className="font-black text-slate-900 dark:text-white leading-tight">{rev.name}</p>
                                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest leading-tight mt-1">{rev.desc}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        {ratings.length === 0 && (
                            <div className="text-center py-10">
                                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading premium reviews...</p>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Global Headquarters Banner */}
            {!isDashboard && !isShipmentsPage && !isTrackingPage && !isSupportPage && !isSettingsPage && !isNotificationsPage && !isPremiumServicesPage && !isHubsPage && !isReviewsPage && (
                <section className="max-w-7xl mx-auto px-6 mb-20">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-slate-950 dark:bg-slate-900 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-center gap-6 justify-between text-center sm:text-left border border-white/5 dark:border-slate-800">
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                                <MapPin size={28} className="text-indigo-400" />
                            </div>
                            <div>
                                <p className="font-black text-lg">Global Headquarters</p>
                                <p className="text-slate-400 font-medium text-sm">Muscat, Oman</p>
                            </div>
                        </div>
                        {isAboutPage && (
                            <button
                                onClick={() => navigate('/home/support')}
                                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shrink-0"
                            >
                                Get in Touch
                            </button>
                        )}
                    </motion.div>
                </section>
            )}

            {/* Premium Footer Section */}
            <footer className="w-full bg-slate-950 text-slate-400 pt-20 pb-10 mt-20">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Section */}
                    <div className="space-y-6 text-left">
                        <div className="flex items-center gap-2">
                            <RoyalExpressLogo size={36} />
                            <span className="text-2xl font-black tracking-tighter uppercase text-white">
                                Royal Express <span className="text-indigo-500">Cargo</span>
                            </span>
                        </div>
                        <p className="text-sm font-medium leading-relaxed">
                            Redefining global logistics with royal precision. Our state-of-the-art infrastructure and dedicated team ensure your cargo reaches its destination with maximum security and speed.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <button key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <Icon size={18} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick & Support Links */}
                    <div className="text-left">
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Quick Navigation</h4>
                        <ul className="space-y-4 text-sm font-bold">
                            {[
                                { label: 'Global Tracking', path: '/home/tracking' },
                                { label: 'Shipment Booking', path: '/home/shipments' },
                                { label: 'Our Hub Locations', path: '/home' },
                                { label: 'Service Catalog', path: '/home' },
                                { label: 'Careers at Royal Express', path: '/home/about' },
                                { label: 'Partner Portal', path: '/home' }
                            ].map((link) => (
                                <li key={link.label}>
                                    <button
                                        onClick={() => navigate(link.path)}
                                        className="hover:text-white flex items-center gap-2 transition-colors text-left"
                                    >
                                        <ChevronRight size={14} className="text-indigo-500" />
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Hub */}
                    <div className="text-left">
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Contact Global Hub</h4>
                        <div className="space-y-6">
                            <a
                                href="https://wa.me/96896229533"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-4 group cursor-pointer"
                            >
                                <div className="p-2 bg-white/5 rounded-xl text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black text-slate-500 tracking-wider mb-1">Global Hotline</p>
                                    <p className="text-white font-bold text-sm group-hover:text-indigo-400 transition-colors">+968 9622 9533</p>
                                </div>
                            </a>
                            <a
                                href="mailto:contact@royalexpresscargo.com"
                                className="flex items-start gap-4 group cursor-pointer"
                            >
                                <div className="p-2 bg-white/5 rounded-xl text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black text-slate-500 tracking-wider mb-1">Corporate Inquiry</p>
                                    <p className="text-white font-bold text-sm group-hover:text-indigo-400 transition-colors">contact@royalexpresscargo.com</p>
                                </div>
                            </a>
                            <a
                                href="https://www.google.com/maps?q=23.6600668,58.1302402&z=17&hl=en"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-4 group cursor-pointer"
                            >
                                <div className="p-2 bg-white/5 rounded-xl text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black text-slate-500 tracking-wider mb-1">Headquarters</p>
                                    <p className="text-white font-bold text-sm text-wrap group-hover:text-indigo-400 transition-colors">Muscat, Oman Al Maabilah</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Legal Bar */}
                <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs font-bold uppercase tracking-widest">
                        &copy; 2015 <span className="text-white">Royal Express Cargo Global Logistics.</span> All Rights Reserved.
                    </p>
                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
                        <button
                            onClick={() => setSelectedDoc('privacy')}
                            className="hover:text-white transition-colors"
                        >
                            Privacy Policy
                        </button>
                        <button
                            onClick={() => setSelectedDoc('terms')}
                            className="hover:text-white transition-colors"
                        >
                            Terms of Service
                        </button>
                        <button
                            onClick={() => setSelectedDoc('security')}
                            className="hover:text-white transition-colors"
                        >
                            Security Standards
                        </button>
                    </div>
                </div>
            </footer>
        </div >
    );
};

export default UserMainLayout;
