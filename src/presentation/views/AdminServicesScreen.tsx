import React, { useEffect, useState } from 'react';
import { Plus, Search, Loader2, Sparkles, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { Button } from '../components/Button';
import { useAuth } from '../components/AuthContext';
import { PremiumService } from '../../domain/entities';
import { motion, AnimatePresence } from 'framer-motion';
import { ConfirmationModal } from '../components/ConfirmationModal';
import AdminServiceModal from '../components/AdminServiceModal';

const AdminServicesScreen: React.FC = () => {
    const { serviceViewModel } = useAuth();
    const [services, setServices] = useState<PremiumService[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeMenuId, setActiveMenuId] = useState<string | number | null>(null);
    const [deletingId, setDeletingId] = useState<string | number | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
    const [selectedService, setSelectedService] = useState<PremiumService | null>(null);

    const fetchServices = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await serviceViewModel.getPremiumServices();
            console.log('DEBUG: AdminServicesScreen received services:', data);
            setServices(data);
        } catch (error) {
            console.error('Failed to fetch services:', error);
            setError('Could not connect to the services database.');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (service: PremiumService) => {
        setModalMode('edit');
        setSelectedService(service);
        setIsModalOpen(true);
        setActiveMenuId(null);
    };

    const handleSave = async (data: Partial<PremiumService>) => {
        try {
            if (modalMode === 'edit' && selectedService) {
                await serviceViewModel.updatePremiumService(selectedService.id, data);
            } else {
                await serviceViewModel.createPremiumService(data);
            }
            await fetchServices();
        } catch (error) {
            console.error('Failed to save service:', error);
            throw error;
        }
    };

    const handleDelete = async () => {
        if (!deletingId) return;
        try {
            setDeleteLoading(true);
            await serviceViewModel.deletePremiumService(deletingId);
            await fetchServices();
            setDeletingId(null);
            setActiveMenuId(null);
        } catch (error) {
            alert('Failed to delete service. Please try again.');
        } finally {
            setDeleteLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, [serviceViewModel]);

    const filteredServices = services.filter(s => 
        (s.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
        (s.description?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full pb-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 uppercase tracking-tighter">Admin Services</h1>
                    <p className="text-xs text-slate-500 font-medium text-wrap">Manage exclusive logistics offerings and premium delivery options.</p>
                </div>
                <Button 
                    onClick={() => { setModalMode('add'); setSelectedService(null); setIsModalOpen(true); }}
                    className="shadow-indigo-200 py-2.5 px-5 !rounded-xl text-[10px] uppercase tracking-widest font-black"
                >
                    <Plus size={16} className="mr-2" />
                    Add Premium Service
                </Button>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search services..."
                            className="w-full bg-white border border-slate-100 rounded-xl pl-11 pr-5 py-2.5 outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all text-xs font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
                    {loading ? (
                        <div className="col-span-full flex flex-col items-center justify-center py-16 bg-white">
                            <Loader2 className="animate-spin text-indigo-600 mb-3" size={32} />
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Loading Services...</p>
                        </div>
                    ) : error ? (
                        <div className="col-span-full py-16 text-center">
                            <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest mb-2">{error}</p>
                            <Button variant="secondary" size="sm" onClick={fetchServices} className="!rounded-lg py-2 text-[10px]">Try Again</Button>
                        </div>
                    ) : filteredServices.length > 0 ? (
                        filteredServices.map((service) => (
                            <motion.div
                                key={service.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white border border-slate-100 rounded-[24px] p-5 hover:shadow-lg hover:shadow-indigo-500/5 transition-all group relative overflow-hidden"
                            >
                                <div className="absolute top-2 right-2 p-2">
                                    <button 
                                        onClick={() => setActiveMenuId(activeMenuId === service.id ? null : service.id)}
                                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all"
                                    >
                                        <MoreVertical size={20} />
                                    </button>
                                    
                                    <AnimatePresence>
                                        {activeMenuId === service.id && (
                                            <>
                                                <div className="fixed inset-0 z-10" onClick={() => setActiveMenuId(null)} />
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.95, x: 20 }}
                                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                                    exit={{ opacity: 0, scale: 0.95, x: 20 }}
                                                    className="absolute right-0 mt-2 w-40 bg-white border border-slate-100 rounded-xl shadow-xl p-1 z-20"
                                                >
                                                    <button 
                                                        onClick={() => handleEdit(service)}
                                                        className="w-full flex items-center gap-2 p-2.5 rounded-lg hover:bg-slate-50 text-slate-600 hover:text-indigo-600 transition-all font-bold text-[10px] uppercase tracking-widest text-left"
                                                    >
                                                        <Edit2 size={14} /> Edit
                                                    </button>
                                                    <button 
                                                        onClick={() => { setDeletingId(service.id); setActiveMenuId(null); }}
                                                        className="w-full flex items-center gap-2 p-2.5 rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 transition-all font-bold text-[10px] uppercase tracking-widest text-left"
                                                    >
                                                        <Trash2 size={14} /> Delete
                                                    </button>
                                                </motion.div>
                                            </>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-500 shadow-sm border border-slate-50 overflow-hidden p-2">
                                    {service.image ? (
                                        <img src={service.image} alt={service.name} className="w-full h-full object-contain" />
                                    ) : (
                                        <Sparkles size={24} className="text-indigo-600" />
                                    )}
                                </div>

                                <h3 className="text-base font-black text-slate-900 mb-2 uppercase tracking-tight line-clamp-1">{service.name}</h3>
                                <p className="text-[12px] font-medium text-slate-500 leading-relaxed line-clamp-2">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full py-16 text-center">
                            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">No premium services found.</p>
                        </div>
                    )}
                </div>
            </div>

            <AdminServiceModal 
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setSelectedService(null); }}
                onSave={handleSave}
                initialData={selectedService}
                mode={modalMode}
            />

            <ConfirmationModal
                isOpen={deletingId !== null}
                onClose={() => setDeletingId(null)}
                onConfirm={handleDelete}
                title="Remove Premium Service"
                message="Are you sure you want to remove this premium service? This action will permanently delete it from the system."
                confirmText="Yes, Remove"
                cancelText="Keep Service"
                type="danger"
                loading={deleteLoading}
            />
        </div>
    );
};

export default AdminServicesScreen;
