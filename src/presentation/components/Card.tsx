import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    onClick,
    hover = true,
}) => {
    return (
        <div
            onClick={onClick}
            className={`
        bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm
        ${hover ? 'hover:shadow-xl hover:shadow-indigo-50/50 dark:hover:shadow-none hover:-translate-y-1 transition-all duration-300' : ''}
        ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}
        ${className}
      `}
        >
            {children}
        </div>
    );
};
