import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, FileText, Lock } from 'lucide-react';
import { useLegal, LEGAL_CONTENT } from './LegalContext';

const GlobalLegalModal: React.FC = () => {
    const { selectedDoc, setSelectedDoc } = useLegal();

    return (
        <AnimatePresence>
            {selectedDoc && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 backdrop-blur-xl bg-slate-900/60"
                    onClick={() => setSelectedDoc(null)}
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.9, y: 20, opacity: 0 }}
                        className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[80vh] rounded-[40px] overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-500/20">
                                    {selectedDoc === 'privacy' && <Shield size={24} />}
                                    {selectedDoc === 'terms' && <FileText size={24} />}
                                    {selectedDoc === 'security' && <Lock size={24} />}
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                                    {LEGAL_CONTENT[selectedDoc].title}
                                </h3>
                            </div>
                            <button
                                onClick={() => setSelectedDoc(null)}
                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-400 hover:text-slate-900 dark:hover:text-white"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-8 overflow-y-auto custom-scrollbar flex-1 text-left">
                            <div dangerouslySetInnerHTML={{ __html: LEGAL_CONTENT[selectedDoc].content }} className="dark:text-slate-300" />
                        </div>

                        <div className="p-8 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
                            <button
                                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-[10px] uppercase tracking-[0.2em] font-black transition-all"
                                onClick={() => setSelectedDoc(null)}
                            >
                                I Understand & Agree
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default GlobalLegalModal;
