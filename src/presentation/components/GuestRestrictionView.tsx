import React from 'react';
import { motion } from 'framer-motion';
import { Lock, LogIn, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

interface GuestRestrictionViewProps {
    title?: string;
    message?: string;
    icon?: React.ReactNode;
}

const GuestRestrictionView: React.FC<GuestRestrictionViewProps> = ({
    title = "Access Restricted",
    message = "You are currently logged in as a Guest. Please login with a real account to access this feature.",
    icon = <Lock size={48} className="text-indigo-600" />
}) => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLoginClick = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div className="min-h-[60vh] flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[40px] p-10 border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none text-center"
            >
                <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-950/30 rounded-[32px] flex items-center justify-center mx-auto mb-8 relative">
                    {icon}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-700">
                        <ShieldAlert size={16} className="text-amber-500" />
                    </div>
                </div>

                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tight">
                    {title}
                </h3>

                <p className="text-slate-500 dark:text-slate-400 font-medium mb-10 leading-relaxed text-sm">
                    {message}
                </p>

                <div className="space-y-4">
                    <button
                        onClick={handleLoginClick}
                        className="w-full flex items-center justify-center gap-3 bg-indigo-600 text-white py-4 rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none group"
                    >
                        <LogIn size={18} />
                        Login to Real Account
                    </button>

                    <button
                        onClick={() => navigate('/home')}
                        className="w-full text-slate-400 font-bold text-[11px] uppercase tracking-widest hover:text-indigo-600 transition-colors"
                    >
                        Return to Home
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default GuestRestrictionView;
