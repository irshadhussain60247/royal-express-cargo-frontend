import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, Loader2, ServerCrash, Inbox } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Rating } from '../../domain/entities';
import { ApiRatingRepository } from '../../data/repositories/ApiRatingRepository';

const AllReviewsScreen: React.FC = () => {
    const navigate = useNavigate();
    const [ratings, setRatings] = useState<Rating[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRatings = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const repository = new ApiRatingRepository();
            const data = await repository.getRatings();
            setRatings(data);
        } catch (err) {
            setError('Database Sync Failed. We encountered an error connecting to the secure backend server. Please verify network access.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchRatings();
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin" />
                <p className="text-slate-500 dark:text-slate-400 font-bold animate-pulse uppercase tracking-widest text-xs">Loading Global Reviews...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
                <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/20 rounded-2xl flex items-center justify-center text-rose-500 dark:text-rose-400 mb-4 border border-rose-100 dark:border-rose-900/30 animate-bounce">
                    <ServerCrash size={28} />
                </div>
                <h3 className="text-sm font-black text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium max-w-sm mb-6 leading-relaxed">{error}</p>
                <button
                    onClick={fetchRatings}
                    className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-rose-100 dark:shadow-rose-950/20 transition-all active:scale-95"
                >
                    Sync Database
                </button>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Header */}
            <div className="mb-12">
                <button
                    onClick={() => navigate('/home')}
                    className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-6 group"
                >
                    <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
                        <ChevronLeft size={20} />
                    </div>
                    <span className="font-bold text-sm">Back to Home</span>
                </button>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-4 shadow-sm">
                            <Star size={12} fill="currentColor" />
                            Global Feedback
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">
                            Customer <span className="text-indigo-600 dark:text-indigo-400">Testimonials</span>
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 font-medium mt-4 max-w-2xl text-sm md:text-base">
                            Hear from our clients worldwide about their experience with Royal Express Cargo's premium logistics services.
                        </p>
                    </div>
                </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ratings.map((rev, i) => (
                    <motion.div
                        key={rev.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm relative group flex flex-col justify-between h-full"
                    >
                        <div>
                            <div className="absolute top-8 right-8 text-indigo-100 dark:text-indigo-900/40 group-hover:text-indigo-200 dark:group-hover:text-indigo-800 transition-colors">
                                <Quote size={40} fill="currentColor" />
                            </div>
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, starIndex) => (
                                    <Star
                                        key={starIndex}
                                        size={16}
                                        className={starIndex < rev.ratingStar ? "text-yellow-400" : "text-slate-200 dark:text-slate-800"}
                                        fill="currentColor"
                                    />
                                ))}
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-8 italic">"{rev.reviewText}"</p>
                        </div>

                        <div className="flex items-center gap-4 pt-6 border-t border-slate-50 dark:border-slate-800">
                            <img
                                src={rev.userPic || `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.name)}&background=6366f1&color=fff`}
                                alt={rev.name}
                                className="w-12 h-12 rounded-2xl object-cover border-2 border-slate-50 dark:border-slate-800 shadow-sm"
                            />
                            <div>
                                <p className="font-black text-slate-900 dark:text-white leading-tight">{rev.name}</p>
                                <p className="text-[10px] font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-widest leading-tight mt-1">{rev.desc}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {
                ratings.length === 0 && !isLoading && (
                    <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm text-center px-6 col-span-full">
                        <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4">
                            <Inbox size={28} />
                        </div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-1.5">No Testimonials Found</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium max-w-sm leading-relaxed">
                            Be the first to share your experience with us! Check back later for verified feedback from our global clients.
                        </p>
                    </div>
                )
            }
        </div >
    );
};

export default AllReviewsScreen;
