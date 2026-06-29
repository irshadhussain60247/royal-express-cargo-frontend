import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, Eye, EyeOff, Key } from 'lucide-react';
import RoyalExpressLogo from '../components/RoyalExpressLogo';
import { useAuth } from '../components/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { motion } from 'framer-motion';

const LoginScreen: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Forgot Password Flow States
    const [view, setView] = useState<'login' | 'forgot-email' | 'forgot-otp' | 'forgot-new-password'>('login');
    const [forgotEmail, setForgotEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { setUser } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Handle passed success messages
    const [successMessage, setSuccessMessage] = useState(location.state?.message || '');

    // Clear location state aggressively so a page reload removes the message
    React.useEffect(() => {
        if (location.state?.message) {
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch('/cargo/auth/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: forgotEmail })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to send verification code.');
            }

            setSuccessMessage(data.message || 'Verification code sent successfully!');
            setView('forgot-otp');
        } catch (err: any) {
            console.error('Send OTP Error:', err);
            setError(err.message || 'Failed to send verification code.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch('/cargo/auth/verify-reset-otp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: forgotEmail, otp })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Invalid or expired verification code.');
            }

            setSuccessMessage(data.message || 'OTP verified successfully!');
            setView('forgot-new-password');
        } catch (err: any) {
            console.error('Verify OTP Error:', err);
            setError(err.message || 'Invalid verification code.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();

        if (newPassword.length < 8) {
            setError('Password must be at least 8 characters long.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch('/cargo/auth/reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: forgotEmail, otp, password: newPassword })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to reset password.');
            }

            setSuccessMessage(data.message || 'Password reset successfully!');

            setForgotEmail('');
            setOtp('');
            setNewPassword('');
            setConfirmPassword('');

            setTimeout(() => {
                setView('login');
                setSuccessMessage('Password reset successfully! Please sign in.');
            }, 2000);
        } catch (err: any) {
            console.error('Reset Password Error:', err);
            setError(err.message || 'Failed to reset password.');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        setLoading(true);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch('/cargo/auth/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: forgotEmail })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to resend verification code.');
            }

            setSuccessMessage(data.message || 'A new verification code has been sent!');
        } catch (err: any) {
            console.error('Resend OTP Error:', err);
            setError(err.message || 'Failed to resend verification code.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        setSuccessMessage('');

        try {
            const response = await fetch('/cargo/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            let data;
            try {
                data = await response.json();
            } catch (e) {
                data = {};
            }

            if (!response.ok) {
                throw new Error(data.message || 'Login failed. Please check your credentials.');
            }

            const backendRole = data.role?.toUpperCase();
            let frontendRole: 'super_admin' | 'sub_admin' | 'user' | 'guest' | 'admin' = 'user';

            if (backendRole === 'SUPER_ADMIN') frontendRole = 'super_admin';
            else if (backendRole === 'SUB_ADMIN') frontendRole = 'sub_admin';
            else if (backendRole === 'USER') frontendRole = 'user';
            else if (backendRole === 'GUEST') frontendRole = 'guest';

            const mappedUser = {
                id: data.userId?.toString() || '',
                email: data.email,
                fullName: data.name,
                role: frontendRole
            };

            sessionStorage.setItem('cargo_token', data.token);
            sessionStorage.setItem('cargo_user', JSON.stringify(mappedUser));

            setUser(mappedUser);
            setSuccessMessage(data.message || 'Login successful! Redirecting to home...');

            setTimeout(() => {
                navigate('/dashboard');
            }, 1000);
        } catch (err: any) {
            console.error('Login Error:', err);
            let errorMessage = err.message || 'Login failed';

            if (errorMessage === 'Failed to fetch') {
                errorMessage = 'Unable to connect to the server. Please check your internet connection or try again later.';
            }

            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleGuestLogin = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch('/cargo/auth/guest-login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            let data;
            try {
                data = await response.json();
            } catch (e) {
                data = {};
            }

            if (!response.ok) {
                throw new Error(data.message || 'Guest login failed.');
            }

            let frontendRole: 'super_admin' | 'sub_admin' | 'user' | 'guest' | 'admin' = 'guest';

            const mappedUser = {
                id: data.userId?.toString() || '',
                email: data.email,
                fullName: data.name,
                role: frontendRole
            };

            sessionStorage.setItem('cargo_token', data.token);
            sessionStorage.setItem('cargo_user', JSON.stringify(mappedUser));

            setUser(mappedUser);
            navigate('/dashboard');
        } catch (err: any) {
            console.error('Guest Login Error:', err);
            setError(err.message || 'Guest login failed');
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
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1.5">
                            {view === 'login' && "Welcome Back"}
                            {view === 'forgot-email' && "Forgot Password"}
                            {view === 'forgot-otp' && "Verify Code"}
                            {view === 'forgot-new-password' && "New Password"}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                            {view === 'login' && "Please enter your details to sign in"}
                            {view === 'forgot-email' && "Enter your email address to receive a 6-digit verification code"}
                            {view === 'forgot-otp' && `Enter the 6-digit verification code sent to ${forgotEmail}`}
                            {view === 'forgot-new-password' && "Set your new account password"}
                        </p>
                    </div>

                    <Card className="!p-6 mb-5">
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 p-3 rounded-xl text-sm font-medium border border-red-100 dark:border-red-900/30 flex items-center justify-between mb-4">
                                {error}
                            </div>
                        )}

                        {successMessage && !error && (
                            <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl text-sm font-medium border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-between mb-4">
                                {successMessage}
                            </div>
                        )}

                        {view === 'login' && (
                            <form onSubmit={handleLogin} className="space-y-4">
                                <Input
                                    label="Email Address"
                                    type="email"
                                    placeholder="name@gmail.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    icon={<Mail size={18} />}
                                    required
                                />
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

                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() => { setView('forgot-email'); setError(''); setSuccessMessage(''); }}
                                        className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                                    >
                                        Forgot Password?
                                    </button>
                                </div>

                                <Button type="submit" className="w-full" loading={loading} size="md">
                                    Sign In
                                </Button>

                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-100 dark:border-slate-800"></div>
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="bg-white dark:bg-slate-900 px-3 text-slate-400 dark:text-slate-500 font-medium transition-colors">Or continue with</span>
                                    </div>
                                </div>

                                <Button
                                    variant="secondary"
                                    className="w-full group"
                                    size="md"
                                    onClick={handleGuestLogin}
                                    disabled={loading}
                                >
                                    <UserIcon size={18} className="mr-2 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                                    Sign in as Guest
                                </Button>
                            </form>
                        )}

                        {view === 'forgot-email' && (
                            <form onSubmit={handleSendOtp} className="space-y-4">
                                <Input
                                    label="Email Address"
                                    type="email"
                                    placeholder="name@gmail.com"
                                    value={forgotEmail}
                                    onChange={(e) => setForgotEmail(e.target.value)}
                                    icon={<Mail size={18} />}
                                    required
                                />

                                <Button type="submit" className="w-full" loading={loading} size="md">
                                    Send Verification Code
                                </Button>

                                <div className="text-center pt-2">
                                    <button
                                        type="button"
                                        onClick={() => { setView('login'); setError(''); setSuccessMessage(''); }}
                                        className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                                    >
                                        Back to Login
                                    </button>
                                </div>
                            </form>
                        )}

                        {view === 'forgot-otp' && (
                            <form onSubmit={handleVerifyOtp} className="space-y-4">
                                <Input
                                    label="Verification Code"
                                    type="text"
                                    maxLength={6}
                                    placeholder="123456"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    icon={<Key size={18} />}
                                    required
                                />

                                <div className="flex justify-between items-center px-1">
                                    <button
                                        type="button"
                                        onClick={handleResendOtp}
                                        disabled={loading}
                                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline disabled:opacity-50"
                                    >
                                        Resend Code
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setView('forgot-email'); setError(''); setSuccessMessage(''); }}
                                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                                    >
                                        Change Email
                                    </button>
                                </div>

                                <Button type="submit" className="w-full" loading={loading} size="md">
                                    Verify Code
                                </Button>

                                <div className="text-center pt-2">
                                    <button
                                        type="button"
                                        onClick={() => { setView('login'); setError(''); setSuccessMessage(''); }}
                                        className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                                    >
                                        Back to Login
                                    </button>
                                </div>
                            </form>
                        )}

                        {view === 'forgot-new-password' && (
                            <form onSubmit={handleResetPassword} className="space-y-4">
                                <Input
                                    label="New Password"
                                    type={showNewPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    icon={<Lock size={18} />}
                                    endIcon={
                                        <button
                                            type="button"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                            className="text-slate-400 hover:text-indigo-600 focus:outline-none transition-colors"
                                        >
                                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    }
                                    required
                                />
                                <Input
                                    label="Confirm New Password"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    icon={<Lock size={18} />}
                                    endIcon={
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="text-slate-400 hover:text-indigo-600 focus:outline-none transition-colors"
                                        >
                                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    }
                                    required
                                />

                                <Button type="submit" className="w-full" loading={loading} size="md">
                                    Update Password
                                </Button>
                            </form>
                        )}
                    </Card>

                    <p className="text-center text-slate-500 dark:text-slate-400 font-medium">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                            Sign Up
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginScreen;
