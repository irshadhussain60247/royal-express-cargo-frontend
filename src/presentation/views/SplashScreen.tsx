import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box } from 'lucide-react';

const SplashScreen: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            const hasSeenOnboarding = localStorage.getItem('onboarding_seen');
            const isLoggedIn = sessionStorage.getItem('cargo_token') !== null;

            if (isLoggedIn) {
                navigate('/dashboard');
            } else if (hasSeenOnboarding) {
                navigate('/login');
            } else {
                navigate('/onboarding');
            }
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-premium-gradient overflow-hidden">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative"
            >
                <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[40px] border border-white/20 shadow-xl">
                    <Box size={80} className="text-white animate-pulse" />
                </div>

                {/* Decorative elements */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-4 -right-4 w-12 h-12 bg-indigo-400/30 rounded-full blur-xl"
                />
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/20 rounded-full blur-2xl"
                />
            </motion.div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-8 text-center"
            >
                <h1 className="text-4xl font-bold text-white tracking-tight mb-2">
                    ROYAL EXPRESS CARGO
                </h1>
                <p className="text-indigo-100 text-lg font-medium opacity-80">
                    Fast. Secure. Global.
                </p>
            </motion.div>

            <motion.div
                initial={{ width: 0 }}
                animate={{ width: "200px" }}
                transition={{ delay: 1, duration: 2, ease: "easeInOut" }}
                className="h-1 bg-white/30 rounded-full mt-12 overflow-hidden"
            >
                <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="w-1/2 h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"
                />
            </motion.div>
        </div>
    );
};

export default SplashScreen;
