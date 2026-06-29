import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, Loader2, Send } from 'lucide-react';
import { Rating } from '../../domain/entities';

interface AddReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (review: Omit<Rating, 'id'>) => Promise<void>;
    onEdit?: (id: number, review: Omit<Rating, 'id'>) => Promise<void>;
    initialData?: Rating | null;
}

const AddReviewModal: React.FC<AddReviewModalProps> = ({ isOpen, onClose, onAdd, onEdit, initialData }) => {
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('Verified Customer');
    const [reviewText, setReviewText] = useState('');
    const [ratingStar, setRatingStar] = useState(5);
    const [isSubmitting, setIsSubmitting] = useState(false);

    React.useEffect(() => {
        if (initialData) {
            setName(initialData.name);
            setDesc(initialData.desc);
            setReviewText(initialData.reviewText);
            setRatingStar(initialData.ratingStar);
        } else {
            setName('');
            setDesc('Verified Customer');
            setReviewText('');
            setRatingStar(5);
        }
    }, [initialData, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !reviewText) return;

        try {
            setIsSubmitting(true);
            const reviewData = {
                name,
                desc,
                reviewText,
                ratingStar,
                userPic: initialData?.userPic || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff`
            };

            if (initialData && onEdit) {
                await onEdit(initialData.id, reviewData);
            } else {
                await onAdd(reviewData);
            }
            onClose();
        } catch (error) {
            console.error('Operation failed', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[40px] shadow-2xl z-[101] overflow-hidden"
                    >
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                                        {initialData ? 'Edit' : 'Add'} <span className="text-indigo-600">Review</span>
                                    </h2>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                                        {initialData ? 'Update existing feedback' : 'Post a new testimonial'}
                                    </p>
                                </div>
                                <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-xl transition-all text-slate-400">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Rating</label>
                                    <div className="flex gap-2 p-3 bg-slate-50 rounded-2xl">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRatingStar(star)}
                                                className="transition-transform hover:scale-125"
                                            >
                                                <Star
                                                    size={24}
                                                    className={star <= ratingStar ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Customer Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 outline-none focus:ring-4 focus:ring-indigo-50 font-bold text-sm transition-all"
                                            placeholder="e.g. John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Description</label>
                                        <input
                                            type="text"
                                            required
                                            value={desc}
                                            onChange={(e) => setDesc(e.target.value)}
                                            className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 outline-none focus:ring-4 focus:ring-indigo-50 font-bold text-sm transition-all"
                                            placeholder="e.g. Verified Customer"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Review Message</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={reviewText}
                                        onChange={(e) => setReviewText(e.target.value)}
                                        className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 outline-none focus:ring-4 focus:ring-indigo-50 font-bold text-sm transition-all resize-none"
                                        placeholder="Write customer feedback here..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    {isSubmitting ? (
                                        <Loader2 className="animate-spin" size={20} />
                                    ) : (
                                        <>
                                            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                            <span className="uppercase tracking-widest text-xs">
                                                {initialData ? 'Update Testimonial' : 'Post Testimonial'}
                                            </span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default AddReviewModal;
