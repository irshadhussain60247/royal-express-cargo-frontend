import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Truck, GlobeLock, Package, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

const onboardingData = [
    {
        title: "Eco-friendly Delivery",
        description: "Every order you place helps us plant a tree and reduce carbon footprint.",
        Icon: GlobeLock,
        color: "bg-emerald-500",
    },
    {
        title: "Fast & Reliable",
        description: "Our global network ensures your packages arrive on time, every time.",
        Icon: Truck,
        color: "bg-indigo-500",
    },
    {
        title: "Secure Tracking",
        description: "Track your cargo in real-time with our advanced monitoring system.",
        Icon: Shield,
        color: "bg-amber-500",
    },
    {
        title: "Smart Logistics",
        description: "Optimize your supply chain with our Al-powered routing algorithms.",
        Icon: Package,
        color: "bg-rose-500",
    },
];

const OnboardingScreen: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();

    const handleNext = () => {
        if (currentIndex < onboardingData.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            localStorage.setItem('onboarding_seen', 'true');
            navigate('/login');
        }
    };

    const handleSkip = () => {
        localStorage.setItem('onboarding_seen', 'true');
        navigate('/login');
    };

    const ActiveIcon = onboardingData[currentIndex].Icon;

    return (
        <div className="h-screen w-full bg-slate-50 flex flex-col overflow-hidden">
            {/* Top Navigation */}
            <div className="p-6 flex justify-between items-center">
                <div className="flex gap-1.5">
                    {onboardingData.map((_, index) => (
                        <div
                            key={index}
                            className={`h-1.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-200'
                                }`}
                        />
                    ))}
                </div>
                <button
                    onClick={handleSkip}
                    className="text-slate-500 font-medium hover:text-indigo-600 transition-colors"
                >
                    Skip
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -50, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="flex flex-col items-center text-center"
                    >
                        <div className={`p-8 rounded-[32px] ${onboardingData[currentIndex].color} shadow-lg mb-10`}>
                            <ActiveIcon size={64} className="text-white" />
                        </div>

                        <h2 className="text-2xl font-black text-slate-900 mb-2.5 tracking-tighter uppercase">
                            {onboardingData[currentIndex].title}
                        </h2>
                        <p className="text-slate-500 text-sm font-bold leading-relaxed max-w-[280px] opacity-80">
                            {onboardingData[currentIndex].description}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom Footer */}
            <div className="p-8 pb-12 flex items-center justify-center">
                <Button
                    onClick={handleNext}
                    className="w-full max-w-md py-5 group"
                    size="lg"
                >
                    <span>{currentIndex === onboardingData.length - 1 ? "Get Started" : "Continue"}</span>
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
            </div>
        </div>
    );
};

export default OnboardingScreen;
