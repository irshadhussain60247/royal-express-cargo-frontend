import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Bell, Shield, Eye, EyeOff,
    Globe, Smartphone, LogOut, Check, Save
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import GuestRestrictionView from '../components/GuestRestrictionView';
import { useTheme } from '../components/ThemeContext';

const SettingsScreen: React.FC = () => {
    const { user, logout } = useAuth();
    const { theme, setTheme, isDark } = useTheme();
    const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'preferences'>('profile');
    const [showPassword, setShowPassword] = useState(false);
    const [saved, setSaved] = useState(false);

    // Form States
    const [fullName, setFullName] = useState(user?.fullName || '');
    const [email, setEmail] = useState(user?.email || '');
    const [phone, setPhone] = useState('');
    const [notifications, setNotifications] = useState({
        shipmentUpdates: true,
        deliveryAlerts: true,
        promotions: false,
        newsletter: false,
    });

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'preferences', label: 'Preferences', icon: Globe },
    ];

    if (user?.role === 'guest') {
        return <GuestRestrictionView
            title="Account Restricted"
            message="Profile management and account settings are reserved for registered members. Please login to customize your experience."
        />;
    }

    return (
        <div className="pb-20">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-1 tracking-tight uppercase">Account <span className="text-indigo-600 dark:text-indigo-400">Settings</span></h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Configure your account preferences and security protocols.</p>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Sidebar Navigation */}
                <aside className="w-full lg:w-64 shrink-0">
                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-2.5 shadow-sm sticky top-24">
                        <div className="space-y-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-black text-[11px] transition-all group ${activeTab === tab.id
                                        ? 'bg-indigo-600 text-white shadow-sm'
                                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400'
                                        }`}
                                >
                                    <tab.icon size={16} className={activeTab === tab.id ? 'text-white' : 'text-slate-400 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'} />
                                    <span className="uppercase tracking-widest">{tab.label}</span>
                                    {activeTab === tab.id && <motion.div layoutId="activeDot" className="ml-auto w-1 h-1 bg-white rounded-full" />}
                                </button>
                            ))}
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-50 dark:border-slate-800 px-1">
                            <button
                                onClick={logout}
                                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-rose-500 font-black text-[10px] uppercase tracking-widest hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-all"
                            >
                                <LogOut size={14} />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-6"
                        >
                            {/* Profile Tab */}
                            {activeTab === 'profile' && (
                                <>
                                    <Card className="!p-6 overflow-hidden relative">
                                        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                                            <User size={100} className="text-slate-900 dark:text-white" />
                                        </div>

                                        <div className="flex flex-col md:flex-row items-center gap-6 mb-8 relative z-10">
                                            <div className="relative group">
                                                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-1 shadow-sm">
                                                    <div className="w-full h-full rounded-[22px] bg-white dark:bg-slate-900 flex items-center justify-center text-3xl font-black text-indigo-600 dark:text-indigo-400">
                                                        {fullName.charAt(0)}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-center md:text-left">
                                                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-0.5">{fullName || 'Guest User'}</h2>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-3">{email || 'No email set'}</p>
                                                <div className="flex gap-2 justify-center md:justify-start">
                                                    <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-lg text-[9px] font-black uppercase tracking-widest">{user?.role?.replace('_', ' ')}</span>
                                                    <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-lg text-[9px] font-black uppercase tracking-widest">Active</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <SettingInput label="Full Name" value={fullName} onChange={setFullName} icon={<User size={16} />} />
                                            <SettingInput label="Email Address" value={email} onChange={setEmail} icon={<Globe size={16} />} />
                                            <SettingInput label="Phone Number" value={phone} onChange={setPhone} icon={<Smartphone size={16} />} placeholder="+1 234 567 890" />
                                        </div>
                                    </Card>

                                    <Card className="!p-6">
                                        <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-5">Regional Settings</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1">Timezone</label>
                                                <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl font-bold text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-900 dark:text-white appearance-none transition-all">
                                                    <option>Gulf Standard Time (GST) - UTC+4</option>
                                                    <option>Eastern Standard Time (EST) - UTC-5</option>
                                                    <option>Central European Time (CET) - UTC+1</option>
                                                </select>
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1">Language</label>
                                                <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl font-bold text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-900 dark:text-white appearance-none transition-all">
                                                    <option>English (US)</option>
                                                    <option>Arabic (عربي)</option>
                                                    <option>German (Deutsch)</option>
                                                </select>
                                            </div>
                                        </div>
                                    </Card>
                                </>
                            )}

                            {/* Notifications Tab */}
                            {activeTab === 'notifications' && (
                                <Card className="!p-6">
                                    <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6">Notification Preferences</h3>
                                    <div className="space-y-5">
                                        <ToggleItem
                                            title="Shipment Updates"
                                            desc="Real-time alerts for cargo status changes"
                                            checked={notifications.shipmentUpdates}
                                            onChange={(v: boolean) => setNotifications({ ...notifications, shipmentUpdates: v })}
                                        />
                                        <ToggleItem
                                            title="Delivery Alerts"
                                            desc="Get notified when packages arrive at destination"
                                            checked={notifications.deliveryAlerts}
                                            onChange={(v: boolean) => setNotifications({ ...notifications, deliveryAlerts: v })}
                                        />
                                        <ToggleItem
                                            title="Promotional Offers"
                                            desc="Exclusive discounts on premium high-lane routes"
                                            checked={notifications.promotions}
                                            onChange={(v: boolean) => setNotifications({ ...notifications, promotions: v })}
                                        />
                                        <ToggleItem
                                            title="Monthly Newsletter"
                                            desc="Logistics insights and company global updates"
                                            checked={notifications.newsletter}
                                            onChange={(v: boolean) => setNotifications({ ...notifications, newsletter: v })}
                                        />
                                    </div>
                                </Card>
                            )}

                            {/* Security Tab */}
                            {activeTab === 'security' && (
                                <>
                                    <Card className="!p-6">
                                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Access Security</h3>
                                        <div className="space-y-5">
                                            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center shadow-sm text-indigo-600 dark:text-indigo-400">
                                                        <Smartphone size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900 dark:text-white text-sm">Two-Factor Authentication</p>
                                                        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Add an extra layer of security</p>
                                                    </div>
                                                </div>
                                                <Button size="sm" variant="ghost" className="text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase">Enable</Button>
                                            </div>

                                            <div className="space-y-3 pt-2">
                                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1">Current Password</label>
                                                <div className="relative">
                                                    <input
                                                        type={showPassword ? 'text' : 'password'}
                                                        className="w-full pl-5 pr-12 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl font-bold text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-all"
                                                        placeholder="••••••••••••"
                                                    />
                                                    <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-all">
                                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                                    </button>
                                                </div>
                                                <Button variant="ghost" className="text-rose-500 font-black text-[9px] uppercase tracking-widest px-1">Forgot Current Password?</Button>
                                            </div>
                                        </div>
                                    </Card>

                                    <Card className="!p-6 bg-rose-50/20 dark:bg-rose-900/10 border-rose-100/50 dark:border-rose-900/30 shadow-none">
                                        <h3 className="text-[10px] font-black text-rose-500 dark:text-rose-400 uppercase tracking-[0.2em] mb-3">Danger Zone</h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-5">Permanently delete your account and history. This action cannot be reversed.</p>
                                        <Button size="sm" className="bg-rose-500 dark:bg-rose-600 hover:bg-rose-600 dark:hover:bg-rose-700 text-white shadow-rose-100 dark:shadow-none text-[10px] uppercase tracking-widest">Deactivate Account</Button>
                                    </Card>
                                </>
                            )}

                            {/* Preferences Tab */}
                            {activeTab === 'preferences' && (
                                <Card className="!p-6">
                                    <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6">User Preferences</h3>
                                    <div className="space-y-5">
                                        <ToggleItem
                                            title="Dark Mode"
                                            desc="Switch to high-contrast dark interface"
                                            checked={theme === 'dark' || (theme === 'system' && isDark)}
                                            onChange={(v: boolean) => setTheme(v ? 'dark' : 'light')}
                                        />
                                        <div className="flex items-center justify-between group">
                                            <div>
                                                <p className="font-bold text-slate-900 dark:text-white text-sm transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">Sync with System</p>
                                                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Follow your OS theme automatically</p>
                                            </div>
                                            <button
                                                onClick={() => setTheme('system')}
                                                className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${theme === 'system' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
                                            >
                                                {theme === 'system' ? 'Active' : 'Enable'}
                                            </button>
                                        </div>
                                        <ToggleItem
                                            title="Auto-Refresh Data"
                                            desc="Keep shipment status synchronized automatically"
                                            checked={true}
                                            onChange={() => { }}
                                        />
                                    </div>
                                </Card>
                            )}

                            {/* Save Actions Bar */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-indigo-900 dark:bg-indigo-950 rounded-3xl text-white shadow-sm"
                            >
                                <div>
                                    <h4 className="font-black text-sm mb-0.5 uppercase tracking-tight">Unsaved Changes</h4>
                                    <p className="text-indigo-200 text-[10px] font-medium opacity-80">Ensure all preferences are locked in.</p>
                                </div>
                                <div className="flex gap-3 w-full sm:w-auto">
                                    <button
                                        className="px-5 py-2.5 rounded-xl font-bold text-[11px] bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all flex-1 sm:flex-none uppercase tracking-widest"
                                    >
                                        Discard
                                    </button>
                                    <Button
                                        variant="secondary"
                                        size="md"
                                        onClick={handleSave}
                                        className={`flex-1 sm:flex-none relative overflow-hidden transition-all text-[11px] font-black uppercase tracking-widest ${saved ? '!bg-emerald-500 !text-white' : 'bg-white text-indigo-900 hover:bg-indigo-50'}`}
                                    >
                                        <AnimatePresence mode="wait">
                                            {saved ? (
                                                <motion.div key="check" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2">
                                                    <Check size={16} /> Success
                                                </motion.div>
                                            ) : (
                                                <motion.div key="save" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2">
                                                    <Save size={14} /> Save Changes
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </Button>
                                </div>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const SettingInput = ({ label, value, onChange, icon, placeholder }: any) => (
    <div className="space-y-1.5">
        <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1">{label}</label>
        <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">
                {icon}
            </div>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-11 pr-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl font-bold text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
            />
        </div>
    </div>
);

const ToggleItem = ({ title, desc, checked, onChange }: any) => (
    <div className="flex items-center justify-between group">
        <div>
            <p className="font-bold text-slate-900 dark:text-white text-sm transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">{title}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{desc}</p>
        </div>
        <button
            onClick={() => onChange(!checked)}
            className={`w-11 h-6 rounded-full transition-all relative ${checked ? 'bg-indigo-600 shadow-sm' : 'bg-slate-100 dark:bg-slate-800'}`}
        >
            <motion.div
                animate={{ x: checked ? 21 : 3 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white dark:bg-slate-200 shadow-sm"
            />
        </button>
    </div>
);

export default SettingsScreen;
