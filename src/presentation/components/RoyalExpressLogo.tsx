import React from 'react';

interface LogoProps {
    size?: number;
    className?: string;
    showBg?: boolean;
}

export const RoyalExpressLogo: React.FC<LogoProps> = ({ size = 24, className = '', showBg = false }) => {
    // Generate a unique ID for gradients to prevent overlap issues
    const bgGradId = `bgGrad-${Math.random().toString().substring(2, 6)}`;
    const goldGradId = `goldGrad-${Math.random().toString().substring(2, 6)}`;

    const svgEl = (
        <svg
            width={size}
            height={size}
            viewBox="0 0 512 512"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
                <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
            </defs>
            {/* Background Circle */}
            <circle cx="256" cy="256" r="240" fill={`url(#${bgGradId})`} />
            {/* Inner Ring */}
            <circle cx="256" cy="256" r="225" fill="none" stroke={`url(#${goldGradId})`} strokeWidth="8" opacity="0.4" />
            {/* White Crown Body */}
            <path d="M120 180 l40 200 h192 l40 -200 -70 80 -66 -100 -66 100 -70 -80 z" fill="#ffffff" />
            {/* Golden Express Arrow */}
            <path d="M210 320 h60 v-40 h40 l-70 -70 -70 70 h40 z" fill={`url(#${goldGradId})`} />
            {/* Crown Jewel Points */}
            <circle cx="120" cy="180" r="16" fill={`url(#${goldGradId})`} />
            <circle cx="256" cy="160" r="18" fill={`url(#${goldGradId})`} />
            <circle cx="392" cy="180" r="16" fill={`url(#${goldGradId})`} />
        </svg>
    );

    if (showBg) {
        return (
            <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                {svgEl}
            </div>
        );
    }

    return svgEl;
};

export default RoyalExpressLogo;
