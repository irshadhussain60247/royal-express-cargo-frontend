import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Package,
    CheckCircle2,
    Calendar,
    Clock,
    Bell,
    Search,
    Filter
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import GuestRestrictionView from '../components/GuestRestrictionView';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const NotificationsScreen: React.FC = () => {
    const { user } = useAuth();

    interface NotificationItem {
        id: number;
        type: string;
        title: string;
        desc: string;
        time: string;
        isRead: boolean;
    }
    interface NotificationGroup {
        id: number;
        group: string;
        items: NotificationItem[];
    }

    const [notifications, setNotifications] = useState<NotificationGroup[]>([
        /*
        {
            id: 1,
            group: 'Today',
            items: [
                { id: 101, type: 'delivery', title: 'Shipment Out for Delivery', desc: 'Your royal cargo #REC-8492 is out for delivery. Estimated arrival in 2 hours.', time: '10 mins ago', isRead: false },
                { id: 102, type: 'customs', title: 'Customs Clearance Successful', desc: 'All luxury goods in shipment #REC-7731 have cleared customs seamlessly.', time: '2 hours ago', isRead: false },
            ]
        },
        {
            id: 2,
            group: 'Yesterday',
            items: [
                { id: 103, type: 'invoice', title: 'New Invoice Available', desc: 'The invoice for your recent VIP freight movement is ready for review and payment.', time: '1 day ago', isRead: true },
                { id: 104, type: 'delivery', title: 'Shipment #REC-9921 Delivered', desc: 'Your shipment has been successfully delivered and signed for at the priority destination.', time: '1 day ago', isRead: true },
            ]
        },
        {
            id: 3,
            group: 'Older',
            items: [
                { id: 105, type: 'customs', title: 'Route Optimization Update', desc: 'Your shipment #REC-5542 has been re-routed via air freight for faster delivery at no extra cost.', time: '3 days ago', isRead: true },
                { id: 106, type: 'invoice', title: 'Payment Received', desc: 'Thank you. We have received your payment of $12,500.00 for invoice #INV-2291.', time: '1 week ago', isRead: true },
            ]
        }
        */
    ]);

    const handleMarkAllRead = () => {
        setNotifications(notifications.map(group => ({
            ...group,
            items: group.items.map(item => ({ ...item, isRead: true }))
        })));
    };

    const handleMarkSingleRead = (groupId: number, itemId: number) => {
        setNotifications(notifications.map(group => {
            if (group.id === groupId) {
                return {
                    ...group,
                    items: group.items.map(item => item.id === itemId ? { ...item, isRead: true } : item)
                };
            }
            return group;
        }));
    };

    const [searchQuery, setSearchQuery] = useState('');

    const filteredNotifications = notifications.map(group => ({
        ...group,
        items: group.items.filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.desc.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(group => group.items.length > 0);

    if (user?.role === 'guest') {
        return <GuestRestrictionView
            title="Activity Restricted"
            message="Detailed activity history and notifications are reserved for registered accounts. Please login to stay updated."
        />;
    }

    return (
        <div className="space-y-8 pb-20">
            {/* Header Section */}
            <section>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <div className="flex items-center gap-2.5 mb-1.5">
                            <div className="p-1.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                                <Bell size={18} />
                            </div>
                            <h2 className="text-2xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">Activity <span className="text-indigo-600 dark:text-indigo-400">Center</span></h2>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium text-[13px] max-w-xl opacity-80">
                            Stay updated on all your cargo movements and customs statuses.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <div className="w-full md:w-56">
                            <Input
                                placeholder="Search activity..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                icon={<Search size={14} />}
                                className="!py-2"
                            />
                        </div>
                        <Button variant="secondary" className="p-2.5 rounded-xl">
                            <Filter size={16} />
                        </Button>
                    </div>
                </motion.div>
            </section>

            {/* Notifications List */}
            <section className="bg-white dark:bg-slate-900 rounded-[32px] p-5 sm:p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-50 dark:border-slate-800">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">Recent Activity</h3>
                    <Button
                        onClick={handleMarkAllRead}
                        variant="secondary"
                        size="sm"
                        className="text-[10px] font-black uppercase tracking-widest px-4 py-1.5 shadow-none"
                    >
                        Mark all read
                    </Button>
                </div>

                <div className="space-y-10">
                    {filteredNotifications.length > 0 ? (
                        filteredNotifications.map((group) => (
                            <div key={group.id} className="space-y-4">
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest pl-4">
                                    {group.group}
                                </p>

                                <div className="space-y-3">
                                    {group.items.map((notification) => (
                                        <motion.div
                                            key={notification.id}
                                            onClick={() => handleMarkSingleRead(group.id, notification.id)}
                                            whileHover={{ x: 2 }}
                                            className={`p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer relative group flex items-start gap-4 ${!notification.isRead
                                                ? 'bg-indigo-50/20 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-900/30 hover:bg-indigo-50/40 dark:hover:bg-indigo-900/20'
                                                : 'bg-white dark:bg-slate-900 border-slate-50 dark:border-slate-800 hover:border-slate-100 dark:hover:border-slate-700'
                                                }`}
                                        >
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${!notification.isRead ? 'bg-indigo-100 dark:bg-indigo-900/50' : 'bg-slate-50 dark:bg-slate-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors'
                                                }`}>
                                                {notification.type === 'delivery' && (
                                                    <Package size={18} className={!notification.isRead ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400'} />
                                                )}
                                                {notification.type === 'customs' && (
                                                    <CheckCircle2 size={18} className={!notification.isRead ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 group-hover:text-emerald-500 dark:group-hover:text-emerald-400'} />
                                                )}
                                                {notification.type === 'invoice' && (
                                                    <Calendar size={18} className={!notification.isRead ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400 group-hover:text-amber-500 dark:group-hover:text-amber-400'} />
                                                )}
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex items-center justify-between gap-2 mb-1">
                                                    <p className={`text-sm font-bold ${!notification.isRead ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                                                        {notification.title}
                                                    </p>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 shrink-0">
                                                        <Clock size={10} /> {notification.time}
                                                    </p>
                                                </div>
                                                <p className={`text-[11px] leading-relaxed ${!notification.isRead ? 'text-slate-600 dark:text-slate-400 font-medium' : 'text-slate-500 dark:text-slate-500'}`}>
                                                    {notification.desc}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search size={24} className="text-slate-400 dark:text-slate-600" />
                            </div>
                            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No activity found</h4>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">We couldn't find any notifications matching your search query.</p>
                        </div>
                    )}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 text-center">
                    <p className="text-slate-400 text-sm font-medium">You've reached the end of your activity history.</p>
                </div>
            </section>
        </div>
    );
};

export default NotificationsScreen;
