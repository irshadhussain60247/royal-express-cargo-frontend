import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, Eye, EyeOff } from 'lucide-react';
import RoyalExpressLogo from '../components/RoyalExpressLogo';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { motion } from 'framer-motion';
import { useLegal } from '../components/LegalContext';

const SignupScreen: React.FC = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [agree, setAgree] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<{ field: string; message: string } | null>(null);
    const [successMessage, setSuccessMessage] = useState('');

    const navigate = useNavigate();
    const { setSelectedDoc } = useLegal();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage('');

        // Local Validation
        if (!fullName.trim()) {
            setError({ field: 'fullName', message: 'Name should not be empty' });
            return;
        }
        if (!email.trim()) {
            setError({ field: 'email', message: 'Email should not be empty' });
            return;
        }
        if (!password.trim()) {
            setError({ field: 'password', message: 'Password should not be empty' });
            return;
        }
        if (password.length < 8) {
            setError({ field: 'password', message: 'Password should not be less than 8 characters' });
            return;
        }
        if (!agree) {
            setError({ field: 'agree', message: 'You must agree to the Terms of Service' });
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`/cargo/auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: fullName.trim(),
                    email: email.trim(),
                    password: password
                })
            });

            let data;
            try {
                data = await response.json();
            } catch (e) {
                // Ignore JSON parse error if response is empty or invalid
                data = {};
            }

            if (!response.ok) {
                throw new Error(data.message || 'Signup failed. Please try again or contact support.');
            }

            // Success
            setSuccessMessage(data.message || 'User registered successfully. Redirecting to login...');

            // Wait briefly so user can see success message before navigating
            setTimeout(() => {
                navigate('/login', {
                    state: { message: 'Registration successful! Please log in to access your account.' }
                });
            }, 2000);

        } catch (err: any) {
            console.error('Signup Error:', err);

            let errorMessage = err.message || 'An unexpected error occurred';

            // Handle specific "Failed to fetch" which usually means server is down or CORS issue
            if (errorMessage === 'Failed to fetch') {
                errorMessage = 'Unable to connect to the server. Please check your internet connection or try again later.';
            }

            setError({ field: 'general', message: errorMessage });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 transition-colors duration-500">
            <div className="w-full max-w-md">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="text-center mb-6">
                        <div className="inline-flex mb-5">
                            <RoyalExpressLogo size={64} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1.5">Create Account</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Join our Royal Express cargo network today</p>
                    </div>

                    <Card className="!p-6 mb-5">
                        <form onSubmit={handleSignup} className="space-y-4" autoComplete="off">
                            <div className="space-y-1">
                                <Input
                                    label="Full Name"
                                    type="text"
                                    placeholder="John Doe"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    icon={<UserIcon size={18} />}
                                    required
                                />
                                {error?.field === 'fullName' && (
                                    <p className="text-red-500 text-[10px] font-medium pl-1">{error.message}</p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Input
                                    label="Email Address"
                                    type="email"
                                    placeholder="name@gmail.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    icon={<Mail size={18} />}
                                    required
                                />
                                {error?.field === 'email' && (
                                    <p className="text-red-500 text-[10px] font-medium pl-1">{error.message}</p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Input
                                    label="Password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    icon={<Lock size={18} />}
                                    endIcon={
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="text-slate-400 hover:text-indigo-600 focus:outline-none transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    }
                                    required
                                />
                                {error?.field === 'password' && (
                                    <p className="text-red-500 text-[10px] font-medium pl-1">{error.message}</p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <label className="flex items-center gap-3 p-1 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={agree}
                                        onChange={(e) => setAgree(e.target.checked)}
                                        className="w-4 h-4 text-indigo-600 border-slate-300 dark:border-slate-700 rounded focus:ring-indigo-500 dark:bg-slate-800"
                                    />
                                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                                        I agree to the <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedDoc('terms'); }} className="text-indigo-600 dark:text-indigo-400 hover:underline">Terms</button> and <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedDoc('privacy'); }} className="text-indigo-600 dark:text-indigo-400 hover:underline">Privacy</button>
                                    </span>
                                </label>
                                {error?.field === 'agree' && (
                                    <p className="text-red-500 text-[10px] font-medium pl-1">{error.message}</p>
                                )}
                            </div>

                            {error?.field === 'general' && (
                                <div className="bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 p-3 rounded-xl text-sm font-medium border border-red-100 dark:border-red-900/30 flex items-center justify-between">
                                    {error.message}
                                </div>
                            )}

                            {successMessage && (
                                <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl text-sm font-medium border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-between">
                                    {successMessage}
                                </div>
                            )}

                            <Button type="submit" className="w-full" loading={loading} size="md">
                                Sign Up
                            </Button>
                        </form>
                    </Card>

                    <p className="text-center text-slate-500 dark:text-slate-400 font-medium">
                        Already have an account?{' '}
                        <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                            Sign In
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default SignupScreen;
