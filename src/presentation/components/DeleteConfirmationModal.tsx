import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from './Button';
import { useAuth } from './AuthContext';
import { Package } from '../../domain/entities';

interface DeleteConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    shipment: Package | null;
}

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    shipment
}) => {
    const { packageViewModel } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        if (!shipment) return;
        setLoading(true);
        try {
            const success = await packageViewModel.deletePackage(shipment.id);
            if (success) {
                onConfirm();
                onClose();
            } else {
                throw new Error('Failed to delete shipment');
            }
        } catch (error) {
            console.error('Failed to delete shipment:', error);
            alert('Failed to delete shipment. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden border border-slate-100"
                    >
                        <div className="p-8 pb-0 text-center">
                            <div className="mx-auto w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-6">
                                <AlertTriangle size={32} />
                            </div>
                            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">Delete Shipment?</h2>
                            <p className="text-slate-500 font-medium">
                                You are about to permanently delete tracking <span className="text-slate-900 font-black">#{shipment?.trackingNumber}</span>. This action cannot be undone.
                            </p>
                        </div>

                        <div className="p-8 flex gap-4">
                            <button
                                type="button"
                                className="flex-1 py-3.5 rounded-2xl text-sm font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all"
                                onClick={onClose}
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <Button
                                variant="primary"
                                className="flex-1 !rounded-2xl shadow-xl shadow-rose-100 !bg-rose-500 hover:!bg-rose-600 border-none"
                                onClick={handleDelete}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin mr-2" size={18} />
                                        Deleting...
                                    </>
                                ) : (
                                    'Delete'
                                )}
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
