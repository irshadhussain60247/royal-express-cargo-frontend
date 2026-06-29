import React, { useState, useEffect } from 'react';
import { X, Save, ShieldCheck, Info, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PremiumService } from '../../domain/entities';

interface AdminServiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (service: Partial<PremiumService>) => Promise<void>;
    initialData?: PremiumService | null;
    mode: 'add' | 'edit';
}

const AdminServiceModal: React.FC<AdminServiceModalProps> = ({ isOpen, onClose, onSave, initialData, mode }) => {
    const [formData, setFormData] = useState<Partial<PremiumService>>({
        title: '',
        description: '',
        image: '',
        status: 'Active'
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialData && mode === 'edit') {
            setFormData({
                title: initialData.title || initialData.name,
                description: initialData.description,
                image: initialData.image || '',
                status: initialData.status || 'Active'
            });
        } else {
            setFormData({
                title: '',
                description: '',
                image: '',
                status: 'Active'
            });
        }
    }, [initialData, mode, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            await onSave(formData);
            onClose();
        } catch (error) {
            console.error('Failed to save service:', error);
            alert('Failed to save service. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                    />
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100"
                    >
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-white">
                            <div>
                                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">
                                    {mode === 'edit' ? 'Edit Service' : 'New Service'}
                                </h2>
                                <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mt-1">Management Console</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                    <Info size={12} className="text-indigo-400" />
                                    Service Title
                                </label>
                                <input 
                                    type="text"
                                    required
                                    className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 placeholder:text-slate-300"
                                    placeholder="Enter premium service title..."
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                    <ImageIcon size={12} className="text-indigo-400" />
                                    Visual Identity (image URL)
                                </label>
                                <input 
                                    type="text"
                                    className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 placeholder:text-slate-300"
                                    placeholder="https://example.com/image.png"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                    <ShieldCheck size={12} className="text-indigo-400" />
                                    Full Description
                                </label>
                                <textarea 
                                    required
                                    rows={4}
                                    className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 placeholder:text-slate-300 resize-none"
                                    placeholder="Describe the benefits and logic of this service..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex-1 space-y-2">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                        <CheckCircle2 size={12} className="text-indigo-400" />
                                        Operational Status
                                    </label>
                                    <select 
                                        className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 appearance-none"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    >
                                        <option value="Active">Operational / Active</option>
                                        <option value="Inactive">Maintenance / Hidden</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:translate-y-0"
                                >
                                    {loading ? (
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <Save size={16} />
                                            {mode === 'edit' ? 'Update Service' : 'Publish Service'}
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default AdminServiceModal;
