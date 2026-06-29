import React, { useState } from 'react';
import { 
    User, 
    Bell, 
    Lock, 
    Globe, 
    Shield, 
    Save, 
    Check
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { motion, AnimatePresence } from 'framer-motion';

const AdminSettingsScreen: React.FC = () => {
    const { user } = useAuth();
    const [saved, setSaved] = useState(false);
    const [activeTab, setActiveTab] = useState('Profile');

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="w-full pb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">System Settings</h1>
                    <p className="text-slate-500 font-medium">Configure administrative preferences and security protocols.</p>
                </div>
                <Button 
                    className={`shadow-none py-3.5 px-8 !rounded-2xl transition-all ${saved ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-indigo-600'}`}
                    onClick={handleSave}
                >
                    {saved ? (
                        <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="flex items-center">
                            <Check size={18} className="mr-2" />
                            Changes Applied
                        </motion.div>
                    ) : (
                        <div className="flex items-center uppercase tracking-widest font-black text-[11px]">
                            <Save size={18} className="mr-2.5" />
                            Save Configuration
                        </div>
                    )}
                </Button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
                <nav className="w-full lg:w-64 flex flex-row lg:flex-col gap-2 p-2 bg-white rounded-3xl border border-slate-100 shrink-0 overflow-x-auto hide-scrollbar">
                    {['Profile', 'Notifications', 'Security', 'Global'].map((tab) => {
                        const icons: any = { Profile: User, Notifications: Bell, Security: Lock, Global: Globe };
                        const Icon = icons[tab];
                        return (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
                                    activeTab === tab 
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                                }`}
                            >
                                <Icon size={18} />
                                {tab}
                            </button>
                        );
                    })}
                </nav>

                <div className="flex-1 w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Card className="!p-8 sm:!p-10 border-slate-50">
                                {activeTab === 'Profile' && (
                                    <div className="space-y-8">
                                        <div className="flex flex-col sm:flex-row items-center gap-8 mb-4 pb-8 border-b border-slate-50">
                                            <div className="relative group">
                                                <div className="w-32 h-32 rounded-[40px] bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-4xl font-black shadow-xl group-hover:scale-105 transition-transform duration-500">
                                                    {user?.fullName?.charAt(0) || 'A'}
                                                </div>
                                                <button className="absolute -bottom-2 -right-2 p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-xl text-indigo-600 border border-slate-100 dark:border-slate-800 hover:scale-110 transition-all">
                                                    <SavingIcon />
                                                </button>
                                            </div>
                                            <div className="text-center sm:text-left">
                                                <h3 className="text-2xl font-black text-slate-900 mb-1 uppercase tracking-tight">{user?.fullName || 'Super Admin'}</h3>
                                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{user?.role || 'System Administrator'}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <Input label="Full Name" value={user?.fullName || ''} icon={<User size={18} />} readOnly />
                                            <Input label="Email Address" value={user?.email || ''} icon={<Globe size={18} />} readOnly />
                                        </div>
                                    </div>
                                )}

                                {activeTab !== 'Profile' && (
                                    <div className="py-20 text-center">
                                        <Shield size={60} className="mx-auto text-slate-100 mb-6" />
                                        <h3 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tight">{activeTab} Controls Restricted</h3>
                                        <p className="text-sm font-medium text-slate-500 max-w-xs mx-auto">Access to these low-level system configuration points requires additional authentication clearance.</p>
                                    </div>
                                )}
                            </Card>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const SavingIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
        <circle cx="12" cy="13" r="4"></circle>
    </svg>
);

export default AdminSettingsScreen;
