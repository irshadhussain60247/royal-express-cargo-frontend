import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, Loader2, Search, Trash2, MoreVertical, Edit2, Plus, LayoutGrid, List, ServerCrash, Inbox } from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Rating } from '../../domain/entities';
import AddReviewModal from '../components/AddReviewModal';

const AdminReviewsScreen: React.FC = () => {
    const { ratingViewModel } = useAuth();
    const [ratings, setRatings] = useState<Rating[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [activeMenuId, setActiveMenuId] = useState<number | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingReview, setEditingReview] = useState<Rating | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const fetchRatings = async () => {
        try {
            setLoading(true);
            const data = await ratingViewModel.getRatings();
            setRatings(data);
            setError(null);
        } catch (err) {
            setError('Database Sync Failed. We encountered an error connecting to the secure backend server. Please verify network access.');
        } finally {
            setLoading(false);
        }
    };

    const handleAddReview = async (review: Omit<Rating, 'id'>) => {
        try {
            await ratingViewModel.postRating(review);
            fetchRatings();
        } catch (err) {
            console.error('Failed to post review', err);
            alert('Failed to post review. Please try again.');
        }
    };

    const handleEditReview = async (id: number, review: Omit<Rating, 'id'>) => {
        try {
            await ratingViewModel.updateRating(id, review);
            fetchRatings();
        } catch (err) {
            console.error('Failed to update review', err);
            alert('Failed to update review. Please try again.');
        }
    };

    const handleDeleteReview = async () => {
        if (!deletingId) return;
        try {
            await ratingViewModel.deleteRating(deletingId);
            setDeletingId(null);
            fetchRatings();
        } catch (err) {
            console.error('Failed to delete review', err);
            alert('Failed to delete review. Please try again.');
        }
    };

    useEffect(() => {
        fetchRatings();
    }, [ratingViewModel]);

    const filteredRatings = ratings.filter(r => 
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        r.reviewText.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.desc.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full pb-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 uppercase tracking-tighter">Admin Reviews</h1>
                    <p className="text-xs text-slate-500 font-medium text-wrap">Monitor customer feedback and manage public testimonials.</p>
                </div>
                <button 
                    onClick={() => { setEditingReview(null); setIsModalOpen(true); }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap"
                >
                    <Plus size={18} />
                    Add Review
                </button>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search reviews..."
                            className="w-full bg-white border border-slate-100 rounded-xl pl-11 pr-5 py-2.5 outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all text-xs font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center bg-white border border-slate-100 rounded-xl p-1 shadow-sm">
                        <button 
                            onClick={() => setViewMode('grid')}
                            className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-indigo-600'}`}
                            title="Grid View"
                        >
                            <LayoutGrid size={18} />
                        </button>
                        <button 
                            onClick={() => setViewMode('list')}
                            className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-indigo-600'}`}
                            title="List View"
                        >
                            <List size={18} />
                        </button>
                    </div>
                </div>

                <div className="overflow-y-auto h-[calc(100vh-360px)] p-8">
                    <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex flex-col gap-4'}`}>
                        {loading ? (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white">
                                <Loader2 className="animate-spin text-indigo-600 mb-3" size={32} />
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Loading Global Feedback...</p>
                            </div>
                        ) : error ? (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-red-50 shadow-sm text-center px-6">
                                <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-4 border border-rose-100 animate-bounce">
                                    <ServerCrash size={28} />
                                </div>
                                <h3 className="text-sm font-black text-rose-600 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                                <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">{error}</p>
                                <button 
                                    onClick={fetchRatings} 
                                    className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-rose-100 transition-all active:scale-95"
                                >
                                    Sync Database
                                </button>
                            </div>
                        ) : filteredRatings.length > 0 ? (
                            filteredRatings.map((rev, i) => (
                                <motion.div
                                    key={rev.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`bg-white rounded-[32px] border border-slate-100 shadow-sm relative group flex hover:shadow-xl hover:shadow-indigo-500/5 transition-all ${viewMode === 'grid' ? 'p-6 flex-col justify-between h-full' : 'p-5 flex-row items-center gap-6'}`}
                                >
                                    {viewMode === 'list' && (
                                        <img
                                            src={rev.userPic || `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.name)}&background=6366f1&color=fff`}
                                            alt={rev.name}
                                            className="w-14 h-14 rounded-2xl object-cover border-4 border-slate-50 shadow-sm shrink-0"
                                        />
                                    )}

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, starIndex) => (
                                                    <Star
                                                        key={starIndex}
                                                        size={viewMode === 'grid' ? 14 : 12}
                                                        className={starIndex < rev.ratingStar ? "text-yellow-400" : "text-slate-100"}
                                                        fill="currentColor"
                                                    />
                                                ))}
                                            </div>
                                            {viewMode === 'grid' && (
                                                <div className="text-indigo-50/50 group-hover:text-indigo-100 transition-colors duration-500">
                                                    <Quote size={28} fill="currentColor" />
                                                </div>
                                            )}
                                        </div>

                                        {viewMode === 'list' && (
                                            <div className="mb-2">
                                                <p className="font-black text-slate-900 leading-tight text-sm truncate">{rev.name}</p>
                                                <p className="text-[8px] font-black text-indigo-500 uppercase tracking-widest mt-0.5">{rev.desc}</p>
                                            </div>
                                        )}

                                        <p className={`text-slate-600 font-medium leading-relaxed italic ${viewMode === 'grid' ? 'text-[13px] line-clamp-3 mb-6' : 'text-xs line-clamp-2'}`}>
                                            "{rev.reviewText}"
                                        </p>

                                        {viewMode === 'grid' && (
                                            <div className="flex items-center justify-between pt-5 border-t border-slate-50 relative">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={rev.userPic || `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.name)}&background=6366f1&color=fff`}
                                                        alt={rev.name}
                                                        className="w-10 h-10 rounded-xl object-cover border-2 border-slate-50 shadow-sm"
                                                    />
                                                    <div>
                                                        <p className="font-black text-slate-900 leading-tight text-sm">{rev.name}</p>
                                                        <p className="text-[9px] font-black text-indigo-500 uppercase tracking-widest leading-tight mt-1">{rev.desc}</p>
                                                    </div>
                                                </div>

                                                <div className="relative">
                                                    <button 
                                                        onClick={() => setActiveMenuId(activeMenuId === rev.id ? null : rev.id)}
                                                        className={`p-1.5 rounded-lg transition-all ${activeMenuId === rev.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'}`}
                                                    >
                                                        <MoreVertical size={18} />
                                                    </button>
                                                    
                                                    <AnimatePresence>
                                                        {activeMenuId === rev.id && (
                                                            <>
                                                                <div className="fixed inset-0 z-10" onClick={() => setActiveMenuId(null)} />
                                                                <motion.div
                                                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                    className="absolute right-0 bottom-full mb-2 w-40 bg-white border border-slate-100 rounded-xl shadow-xl p-1 z-20"
                                                                >
                                                                    <button 
                                                                        onClick={() => { setEditingReview(rev); setIsModalOpen(true); setActiveMenuId(null); }}
                                                                        className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 text-slate-600 hover:text-indigo-600 transition-all font-bold text-[9px] uppercase tracking-widest text-left"
                                                                    >
                                                                        <Edit2 size={14} /> Edit
                                                                    </button>
                                                                    <button 
                                                                        onClick={() => { setDeletingId(rev.id); setActiveMenuId(null); }}
                                                                        className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 transition-all font-bold text-[9px] uppercase tracking-widest text-left"
                                                                    >
                                                                        <Trash2 size={14} /> Delete
                                                                    </button>
                                                                </motion.div>
                                                            </>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {viewMode === 'list' && (
                                        <div className="flex gap-2 shrink-0">
                                            <button 
                                                onClick={() => { setEditingReview(rev); setIsModalOpen(true); }}
                                                className="p-2.5 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-50 transition-all"
                                                title="Edit"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button 
                                                onClick={() => setDeletingId(rev.id)}
                                                className="p-2.5 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    )}
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-slate-100 shadow-sm text-center px-6">
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                                    <Inbox size={28} />
                                </div>
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">No Reviews Found</h3>
                                <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
                                    No customer testimonials match the active search parameters. Log a public testimonial or check back later.
                                </p>
                                <button 
                                    onClick={() => { setEditingReview(null); setIsModalOpen(true); }}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 transition-all active:scale-95"
                                >
                                    Add Review
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <AddReviewModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onAdd={handleAddReview}
                onEdit={handleEditReview}
                initialData={editingReview}
            />

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {deletingId && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setDeletingId(null)}
                            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200]"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-[40px] shadow-2xl z-[201] overflow-hidden p-8 text-center"
                        >
                            <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-500 mx-auto mb-6">
                                <Trash2 size={40} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-2">Delete Review?</h3>
                            <p className="text-slate-500 text-xs font-medium mb-8">This testimonial will be permanently removed from Royal Express Cargo. This action cannot be undone.</p>
                            
                            <div className="flex gap-3">
                                <button 
                                    onClick={() => setDeletingId(null)}
                                    className="flex-1 px-6 py-4 rounded-2xl bg-slate-50 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleDeleteReview}
                                    className="flex-1 px-6 py-4 rounded-2xl bg-red-600 text-white font-black text-[10px] uppercase tracking-widest shadow-xl shadow-red-100 hover:bg-red-700 transition-all"
                                >
                                    Yes, Delete
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminReviewsScreen;
