import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
    endIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    icon,
    endIcon,
    className = '',
    ...props
}) => {
    return (
        <div className={`flex flex-col gap-1.5 w-full ${className}`}>
            {label && (
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">
                        {icon}
                    </div>
                )}
                <input
                    className={`
            w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-xl px-4 py-3 
            ${icon ? 'pl-11' : ''} 
            ${endIcon ? 'pr-11' : ''}
            transition-all duration-200 outline-none
            focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-600 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50/50 dark:focus:ring-indigo-900/10
            placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-50 dark:focus:ring-red-900/10' : ''}
          `}
                    {...props}
                />
                {endIcon && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                        {endIcon}
                    </div>
                )}
            </div>
            {error && (
                <span className="text-xs text-red-500 ml-1 font-medium">{error}</span>
            )}
        </div>
    );
};
