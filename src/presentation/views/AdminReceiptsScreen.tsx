import React, { useEffect, useState, useRef } from 'react';
import { Search, Loader2, FileText, Trash2, Printer, Eye, X, Award, MapPin, Calendar, CreditCard, Coins, Share2, Plus, Edit2, ChevronLeft, ChevronRight, ServerCrash, Inbox } from 'lucide-react';
import { Button } from '../components/Button';
import { useAuth } from '../components/AuthContext';
import { Receipt, User } from '../../domain/entities';
import { motion, AnimatePresence } from 'framer-motion';
import { ConfirmationModal } from '../components/ConfirmationModal';

const UserSearch: React.FC<{
    label: string,
    value: string,
    users: User[],
    fetchingUsers: boolean,
    onSelect: (val: string) => void,
    placeholder: string
}> = ({ label, value, users, fetchingUsers, onSelect, placeholder }) => {
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const selectedUser = users.find(u => u.id?.toString() === value.toString());
        if (selectedUser) {
            setSearch(selectedUser.fullName ? `${selectedUser.fullName} (${selectedUser.email})` : selectedUser.email);
        } else {
            setSearch('');
        }
    }, [value, users]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredUsers = users.filter(u =>
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        (u.fullName && u.fullName.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="space-y-1.5 relative text-left" ref={containerRef}>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
            <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
                    <Search size={16} />
                </div>
                <input
                    required
                    value={search}
                    onFocus={() => setIsOpen(true)}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setIsOpen(true);
                    }}
                    placeholder={fetchingUsers ? "Loading users..." : placeholder}
                    disabled={fetchingUsers}
                    className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-2xl pl-12 pr-6 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none"
                />
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 z-[60] max-h-60 overflow-y-auto"
                    >
                        {filteredUsers.map(u => (
                            <button
                                key={u.id}
                                type="button"
                                onClick={() => {
                                    onSelect(u.id?.toString() || '');
                                    setSearch(u.fullName ? `${u.fullName} (${u.email})` : u.email);
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-6 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold text-slate-655 transition-colors border-b border-slate-50 dark:border-slate-800/50 last:border-none flex flex-col"
                            >
                                <span className="text-xs text-slate-700 dark:text-slate-200 font-bold">{u.email}</span>
                                {u.fullName && <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">{u.fullName} (ID: {u.id})</span>}
                            </button>
                        ))}

                        {filteredUsers.length === 0 && (
                            <div className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 text-center uppercase tracking-widest">
                                No users found
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};


const ClientNameSearch: React.FC<{
    label: string,
    value: string,
    users: User[],
    fetchingUsers: boolean,
    onSelectUser: (user: User) => void,
    onSelectManual: (name: string) => void,
    placeholder: string
}> = ({ label, value, users, fetchingUsers, onSelectUser, onSelectManual, placeholder }) => {
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setSearch(value);
    }, [value]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredUsers = users.filter(u =>
        u.fullName && u.fullName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-1.5 relative text-left" ref={containerRef}>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
            <div className="relative">
                <input
                    required
                    value={search}
                    onFocus={() => setIsOpen(true)}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        onSelectManual(e.target.value);
                        setIsOpen(true);
                    }}
                    placeholder={fetchingUsers ? "Loading users..." : placeholder}
                    disabled={fetchingUsers}
                    className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none"
                />
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 z-[60] max-h-60 overflow-y-auto"
                    >
                        <button
                            type="button"
                            onClick={() => {
                                onSelectManual(search);
                                setIsOpen(false);
                            }}
                            className="w-full text-left px-6 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-black text-indigo-600 dark:text-indigo-400 transition-colors border-b border-slate-100 dark:border-slate-800 flex items-center justify-between"
                        >
                            <span>✍️ Use manual name: "{search || 'Type manual name...'}"</span>
                        </button>

                        {filteredUsers.map(u => (
                            <button
                                key={u.id}
                                type="button"
                                onClick={() => {
                                    onSelectUser(u);
                                    setSearch(u.fullName || '');
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-6 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold text-slate-655 transition-colors border-b border-slate-50 dark:border-slate-800/50 last:border-none flex flex-col"
                            >
                                <span className="text-xs text-slate-700 dark:text-slate-200 font-bold">{u.fullName}</span>
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">{u.email} (ID: {u.id})</span>
                            </button>
                        ))}

                        {filteredUsers.length === 0 && search && (
                            <div className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 text-center uppercase tracking-widest">
                                No matching registered users
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

interface CreateReceiptModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    receiptToEdit?: Receipt | null;
}

const CreateReceiptModal: React.FC<CreateReceiptModalProps> = ({ isOpen, onClose, onSuccess, receiptToEdit }) => {
    const { receiptViewModel, userViewModel } = useAuth();
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [fetchingUsers, setFetchingUsers] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    const [formData, setFormData] = useState({
        trackingNumber: '',
        amount: '',
        paymentMethod: 'Cash',
        paymentStatus: 'PAID',
        userId: '',
        shopId: '1',
        clientName: '',
        clientPhone: '',
    });

    useEffect(() => {
        if (isOpen) {
            const fetchUsers = async () => {
                setFetchingUsers(true);
                try {
                    const data = await userViewModel.getUsers();
                    const filteredUsers = data.filter(u => u.role !== 'admin' && u.role !== 'super_admin' && u.role !== 'sub_admin' && u.role !== 'guest');
                    setUsers(filteredUsers);
                } catch (error) {
                    console.error('Failed to fetch users:', error);
                } finally {
                    setFetchingUsers(false);
                }
            };
            fetchUsers();
            setFieldErrors({});
            
            if (receiptToEdit) {
                setFormData({
                    trackingNumber: receiptToEdit.trackingNumber,
                    amount: receiptToEdit.amount.toString(),
                    paymentMethod: receiptToEdit.paymentMethod,
                    paymentStatus: receiptToEdit.paymentStatus,
                    userId: receiptToEdit.userId ? receiptToEdit.userId.toString() : '',
                    shopId: receiptToEdit.shopId ? receiptToEdit.shopId.toString() : '1',
                    clientName: receiptToEdit.clientName || receiptToEdit.userName || '',
                    clientPhone: receiptToEdit.clientPhone || '',
                });
            } else {
                setFormData({
                    trackingNumber: '',
                    amount: '',
                    paymentMethod: 'Cash',
                    paymentStatus: 'PAID',
                    userId: '',
                    shopId: '1',
                    clientName: '',
                    clientPhone: '',
                });
            }
        }
    }, [isOpen, userViewModel, receiptToEdit]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Inline validation
        const errors: Record<string, string> = {};
        if (!formData.trackingNumber.trim()) errors.trackingNumber = 'Tracking number is required.';
        if (!formData.amount || Number(formData.amount) <= 0) errors.amount = 'Please enter a valid amount (greater than 0).';
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setLoading(true);
        try {
            if (receiptToEdit) {
                await receiptViewModel.updateReceipt(receiptToEdit.id, {
                    trackingNumber: formData.trackingNumber.trim(),
                    amount: Number(formData.amount),
                    paymentMethod: formData.paymentMethod,
                    paymentStatus: formData.paymentStatus,
                    userId: formData.userId ? Number(formData.userId) : undefined,
                    shopId: formData.shopId ? Number(formData.shopId) : undefined,
                    clientName: formData.clientName.trim(),
                    clientPhone: formData.clientPhone.trim(),
                });
            } else {
                await receiptViewModel.createReceipt({
                    trackingNumber: formData.trackingNumber.trim(),
                    amount: Number(formData.amount),
                    paymentMethod: formData.paymentMethod,
                    paymentStatus: formData.paymentStatus,
                    userId: formData.userId ? Number(formData.userId) : undefined,
                    shopId: formData.shopId ? Number(formData.shopId) : undefined,
                    clientName: formData.clientName.trim(),
                    clientPhone: formData.clientPhone.trim(),
                });
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error('Failed to save receipt:', error);
            alert('Failed to save receipt. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (fieldErrors[name]) setFieldErrors(prev => ({ ...prev, [name]: '' }));
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100 dark:border-slate-800"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-slate-50 dark:border-slate-800/50">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h2 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-tight">{receiptToEdit ? 'Edit Receipt' : 'Manually Add Receipt'}</h2>
                                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-0.5">{receiptToEdit ? 'Modify receipt details' : 'Generate Receipt record manually'}</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-400 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {/* Line 1: Shop / Hub */}
                            <div className="space-y-1.5 text-left">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Shop / Hub</label>
                                <select
                                    name="shopId"
                                    value={formData.shopId}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none appearance-none font-bold"
                                >
                                    <option value="1">Royal Express Cargo (Muscat Al Maabilah)</option>
                                    <option value="2">Diamond Cargo and Travels (Muscat Al-Khud)</option>
                                </select>
                            </div>

                            {/* Line 2: Tracking Number & Client Name */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5 text-left">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tracking Number</label>
                                    <input
                                        name="trackingNumber"
                                        value={formData.trackingNumber}
                                        onChange={handleChange}
                                        placeholder="REX-2024-XXX"
                                        className="w-full bg-slate-50 dark:bg-slate-950 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none"
                                        style={fieldErrors.trackingNumber ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                    />
                                    {fieldErrors.trackingNumber && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.trackingNumber}</p>}
                                </div>

                                <ClientNameSearch
                                     label="Client Name"
                                     value={formData.clientName}
                                     users={users}
                                     fetchingUsers={fetchingUsers}
                                     onSelectUser={(u) => {
                                         setFormData(prev => ({ 
                                             ...prev, 
                                             userId: u.id?.toString() || '',
                                             clientName: u.fullName
                                         }));
                                     }}
                                     onSelectManual={(name) => {
                                         setFormData(prev => ({ 
                                             ...prev, 
                                             userId: '',
                                             clientName: name
                                         }));
                                     }}
                                     placeholder="Search name or type..."
                                 />
                            </div>

                            {/* Line 3: Select User (Client Email) */}
                            <UserSearch
                                label="Select User (Gmail)"
                                value={formData.userId}
                                users={users}
                                fetchingUsers={fetchingUsers}
                                onSelect={(val) => {
                                    const selected = users.find(u => u.id?.toString() === val.toString());
                                    setFormData(prev => ({ 
                                        ...prev, 
                                        userId: val,
                                        clientName: selected ? selected.fullName : prev.clientName
                                    }));
                                }}
                                placeholder="Search user email or name..."
                            />

                            {/* Line 4: Phone Number */}
                            <div className="space-y-1.5 text-left">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                <input
                                    name="clientPhone"
                                    value={formData.clientPhone}
                                    onChange={handleChange}
                                    placeholder="e.g. +968 12345678"
                                    className="w-full bg-slate-50 dark:bg-slate-950 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none"
                                />
                            </div>

                            {/* Line 5: Amount, Method, Status */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Receipt Amount</label>
                                    <input
                                        name="amount"
                                        type="number"
                                        min="0"
                                        step="0.001"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        placeholder="0.000"
                                        className="w-full bg-slate-50 dark:bg-slate-950 rounded-xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none"
                                        style={fieldErrors.amount ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                    />
                                    {fieldErrors.amount && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.amount}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Payment Method</label>
                                    <select
                                        name="paymentMethod"
                                        value={formData.paymentMethod}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none appearance-none font-bold"
                                    >
                                        <option value="Cash">Cash</option>
                                        <option value="Card">Card</option>
                                        <option value="Bank Transfer">Bank Transfer</option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Payment Status</label>
                                    <select
                                        name="paymentStatus"
                                        value={formData.paymentStatus}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all outline-none appearance-none font-bold"
                                    >
                                        <option value="PAID">PAID</option>
                                        <option value="PENDING">PENDING</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4 border-t border-slate-50 dark:border-slate-800/50">
                                <button
                                    type="button"
                                    className="flex-1 py-3 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-500 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-all"
                                    onClick={onClose}
                                >
                                    Cancel
                                </button>
                                <Button
                                    type="submit"
                                    className="flex-[2] !rounded-2xl shadow-xl shadow-indigo-100 dark:shadow-none"
                                    disabled={loading || fetchingUsers}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="animate-spin mr-2" size={14} />
                                            Saving...
                                        </>
                                    ) : (
                                        receiptToEdit ? 'Save Changes' : 'Create Receipt'
                                    )}
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

const AdminReceiptsScreen: React.FC = () => {
    const { receiptViewModel } = useAuth();
    const [receipts, setReceipts] = useState<Receipt[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [shopFilter, setShopFilter] = useState('ALL');
    const [deletingId, setDeletingId] = useState<string | number | null>(null);
    const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);
    const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const [receiptToEdit, setReceiptToEdit] = useState<Receipt | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, shopFilter]);

    const getShopName = (shopId?: string | number) => {
        if (shopId === 2 || shopId === '2') {
            return 'Diamond Cargo and Travels';
        }
        return 'Royal Express Cargo';
    };

    const handleEditReceipt = (receipt: Receipt) => {
        setReceiptToEdit(receipt);
        setIsReceiptModalOpen(false);
        setIsCreateModalOpen(true);
    };

    const getReceiptText = (receipt: Receipt) => {
        const shopName = getShopName(receipt.shopId);
        const clientName = receipt.clientName || receipt.userName;
        const clientLine = clientName ? `*Client:* ${clientName}${receipt.userEmail ? ` (${receipt.userEmail})` : ''}\n` : '';
        const phoneLine = receipt.clientPhone ? `*Phone:* ${receipt.clientPhone}\n` : '';
        return `*${shopName} - Payment Receipt*\n\n` +
            `*Receipt Number:* ${receipt.receiptNumber}\n` +
            clientLine +
            phoneLine +
            `*Tracking Number:* ${receipt.trackingNumber}\n` +
            `*Amount:* OMR ${Number(receipt.amount).toFixed(3)}\n` +
            `*Payment Method:* ${receipt.paymentMethod}\n` +
            `*Payment Status:* ${receipt.paymentStatus}\n` +
            `*Route:* ${receipt.shipment?.origin || 'N/A'} ➝ ${receipt.shipment?.destination || 'N/A'}\n` +
            `*Type:* ${receipt.shipment?.type || 'N/A'}\n` +
            `*Date:* ${receipt.createdAt ? receipt.createdAt.split(' ')[0] : 'N/A'}\n\n` +
            `Redefining global logistics with royal precision.`;
    };

    const handleShareWhatsApp = () => {
        if (!selectedReceipt) return;
        const text = encodeURIComponent(getReceiptText(selectedReceipt));
        window.open(`https://wa.me/?text=${text}`, '_blank');
    };

    const handleShareEmail = () => {
        if (!selectedReceipt) return;
        const subject = encodeURIComponent(`Payment Receipt - ${selectedReceipt.receiptNumber}`);
        const body = encodeURIComponent(getReceiptText(selectedReceipt).replace(/\*/g, ''));
        window.open(`mailto:?subject=${subject}&body=${body}`, '_self');
    };

    const handleCopyDetails = () => {
        if (!selectedReceipt) return;
        navigator.clipboard.writeText(getReceiptText(selectedReceipt));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleNativeShare = async () => {
        if (!selectedReceipt) return;
        const text = getReceiptText(selectedReceipt);
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Payment Receipt - ${selectedReceipt.receiptNumber}`,
                    text: text,
                });
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            handleCopyDetails();
        }
    };

    const fetchReceipts = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await receiptViewModel.getReceipts();
            setReceipts(data);
        } catch (error) {
            console.error('Failed to fetch receipts:', error);
            setError('Could not connect to the receipts database.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!deletingId) return;
        try {
            setDeleteLoading(true);
            await receiptViewModel.deleteReceipt(deletingId);
            await fetchReceipts();
            setDeletingId(null);
        } catch (error) {
            alert('Failed to delete receipt. Please try again.');
        } finally {
            setDeleteLoading(false);
        }
    };

    const handlePrintReceipt = () => {
        const printContent = document.getElementById('printable-receipt');
        if (!printContent) return;

        const printWindow = window.open('', '_blank');
        if (!printWindow) return;

        printWindow.document.write(`
            <html>
                <head>
                    <title>Print Receipt - ${selectedReceipt?.receiptNumber}</title>
                    <style>
                        body { font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; }
                        .receipt-card { border: 1px solid #e2e8f0; border-radius: 20px; padding: 40px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
                        .header { text-align: center; border-bottom: 2px dashed #e2e8f0; padding-bottom: 30px; margin-bottom: 30px; }
                        .brand { font-size: 24px; font-weight: 900; letter-spacing: -0.05em; text-transform: uppercase; color: #1e293b; }
                        .brand span { color: #4f46e5; }
                        .title { font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b; font-weight: bold; margin-top: 10px; }
                        .grid { display: grid; grid-template-cols: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
                        .grid-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; font-weight: 800; margin-bottom: 5px; }
                        .grid-value { font-size: 13px; font-weight: 700; color: #334155; }
                        .amount-box { background: #f8fafc; border-radius: 16px; padding: 20px; text-align: center; margin-bottom: 30px; border: 1px solid #f1f5f9; }
                        .amount-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b; font-weight: bold; }
                        .amount-value { font-size: 32px; font-weight: 900; color: #4f46e5; margin-top: 5px; }
                        .footer { text-align: center; font-size: 11px; color: #94a3b8; font-weight: 600; margin-top: 40px; border-top: 1px solid #e2e8f0; pt: 20px; }
                        @media print {
                            body { padding: 0; background: none; }
                            .receipt-card { border: none; box-shadow: none; padding: 20px; }
                        }
                    </style>
                </head>
                <body>
                    <div class="receipt-card">
                        <div class="header">
                            <div class="brand">${selectedReceipt?.shopId === 2 || selectedReceipt?.shopId === '2' ? 'Diamond Cargo <span>and Travels</span>' : 'Royal Express <span>Cargo</span>'}</div>
                            <div class="title">Official Payment Receipt</div>
                        </div>
                        <div class="grid">
                            <div>
                                <div class="grid-label">Receipt Number</div>
                                <div class="grid-value">${selectedReceipt?.receiptNumber}</div>
                            </div>
                            <div>
                                <div class="grid-label">Date Created</div>
                                <div class="grid-value">${selectedReceipt?.createdAt?.split(' ')[0]}</div>
                            </div>
                            <div>
                                <div class="grid-label">Tracking Number</div>
                                <div class="grid-value">${selectedReceipt?.trackingNumber}</div>
                            </div>
                            <div>
                                <div class="grid-label">Payment Method</div>
                                <div class="grid-value">${selectedReceipt?.paymentMethod}</div>
                            </div>
                            ${(selectedReceipt?.clientName || selectedReceipt?.userName) ? `
                            <div style="grid-column: span 2;">
                                <div class="grid-label">Client</div>
                                <div class="grid-value">
                                    ${selectedReceipt.clientName || selectedReceipt.userName} 
                                    ${selectedReceipt.userEmail ? `(${selectedReceipt.userEmail})` : ''}
                                </div>
                            </div>
                            ` : ''}
                            ${selectedReceipt?.clientPhone ? `
                            <div style="grid-column: span 2;">
                                <div class="grid-label">Phone Number</div>
                                <div class="grid-value">${selectedReceipt.clientPhone}</div>
                            </div>
                            ` : ''}
                            <div>
                                <div class="grid-label">Origin Country</div>
                                <div class="grid-value">${selectedReceipt?.shipment?.origin || 'N/A'}</div>
                            </div>
                            <div>
                                <div class="grid-label">Destination Country</div>
                                <div class="grid-value">${selectedReceipt?.shipment?.destination || 'N/A'}</div>
                            </div>
                            <div>
                                <div class="grid-label">Cargo Type</div>
                                <div class="grid-value">${selectedReceipt?.shipment?.type || 'N/A'}</div>
                            </div>
                            <div>
                                <div class="grid-label">Payment Status</div>
                                <div class="grid-value" style="color: ${selectedReceipt?.paymentStatus === 'PAID' ? '#10b981' : '#f59e0b'}">${selectedReceipt?.paymentStatus}</div>
                            </div>
                            <div>
                                <div class="grid-label">Shop / Hub</div>
                                <div class="grid-value">${selectedReceipt?.shopId === 2 || selectedReceipt?.shopId === '2' ? 'Diamond Cargo and Travels' : 'Royal Express Cargo'}</div>
                            </div>
                        </div>
                        <div class="amount-box">
                            <div class="amount-label">Total Paid Amount</div>
                            <div class="amount-value">OMR ${Number(selectedReceipt?.amount).toFixed(3)}</div>
                        </div>
                        <div class="footer">
                            Thank you for your business. Redefining global logistics with royal precision.
                        </div>
                    </div>
                    <script>
                        window.onload = function() {
                            window.print();
                            window.onafterprint = function() { window.close(); }
                        }
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    };

    useEffect(() => {
        fetchReceipts();
    }, [receiptViewModel]);

    const filteredReceipts = receipts.filter(r => {
        const matchesShop = shopFilter === 'ALL' || r.shopId?.toString() === shopFilter;
        if (!matchesShop) return false;

        const term = searchTerm.toLowerCase().trim();
        if (!term) return true;

        const receiptNo = (r.receiptNumber || '').toLowerCase();
        const trackingNo = (r.trackingNumber || '').toLowerCase();
        const shopName = r.shopId?.toString() === '2' ? 'diamond cargo' : 'royal express';
        const clientName = (r.clientName || r.userName || '').toLowerCase();
        const clientEmail = (r.userEmail || '').toLowerCase();
        const clientPhone = (r.clientPhone || '').toLowerCase();
        const cargoType = (r.shipment?.type || 'general cargo').toLowerCase();
        const origin = (r.shipment?.origin || '').toLowerCase();
        const dest = (r.shipment?.destination || '').toLowerCase();
        const amount = `omr ${Number(r.amount).toFixed(3)}`.toLowerCase();
        const payMethod = (r.paymentMethod || '').toLowerCase();
        const payStatus = (r.paymentStatus || '').toLowerCase();
        const createdDate = r.createdAt ? r.createdAt.replace('T', ' ').toLowerCase() : '';

        return receiptNo.includes(term) ||
               trackingNo.includes(term) ||
               shopName.includes(term) ||
               clientName.includes(term) ||
               clientEmail.includes(term) ||
               clientPhone.includes(term) ||
               cargoType.includes(term) ||
               origin.includes(term) ||
               dest.includes(term) ||
               amount.includes(term) ||
               payMethod.includes(term) ||
               payStatus.includes(term) ||
               createdDate.includes(term);
    }).sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
    });

    const totalPages = Math.ceil(filteredReceipts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedReceipts = filteredReceipts.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="w-full pb-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-1 uppercase tracking-tighter">Cargo Receipts</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium text-wrap">View, print, and track financial transactions and customer invoices.</p>
                </div>
                <Button 
                    size="sm" 
                    className="py-3 h-[42px] rounded-xl shadow-indigo-100 uppercase tracking-widest text-[10px] font-black"
                    onClick={() => { setReceiptToEdit(null); setIsCreateModalOpen(true); }}
                >
                    <Plus size={14} className="mr-1.5" />
                    Add Receipt
                </Button>
            </div>

            {/* Statistics Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-left">
                {/* Total Receipts */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className="p-3.5 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                        <FileText size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Receipts</p>
                        <p className="text-2xl font-black text-slate-900 dark:text-white leading-none mb-1.5">
                            {receipts.length}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                            Royal: {receipts.filter(r => r.shopId !== 2 && r.shopId !== '2').length} | Diamond: {receipts.filter(r => r.shopId === 2 || r.shopId === '2').length}
                        </p>
                    </div>
                </div>

                {/* Total Earnings */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                        <Coins size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Earnings</p>
                        <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 leading-none mb-1.5">
                            OMR {receipts.reduce((acc, r) => acc + Number(r.amount), 0).toFixed(3)}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                            Total accumulated revenue
                        </p>
                    </div>
                </div>

                {/* Shop Earnings Breakdown */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className="p-3.5 bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400 rounded-2xl">
                        <Award size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Earnings by Shop</p>
                        <div className="space-y-1">
                            <p className="text-[11px] font-bold text-slate-700 dark:text-slate-350">
                                Royal: <span className="font-extrabold text-slate-900 dark:text-white">OMR {receipts.filter(r => r.shopId !== 2 && r.shopId !== '2').reduce((acc, r) => acc + Number(r.amount), 0).toFixed(3)}</span>
                            </p>
                            <p className="text-[11px] font-bold text-slate-700 dark:text-slate-350">
                                Diamond: <span className="font-extrabold text-slate-900 dark:text-white">OMR {receipts.filter(r => r.shopId === 2 || r.shopId === '2').reduce((acc, r) => acc + Number(r.amount), 0).toFixed(3)}</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm transition-colors duration-300">
                <div className="p-4 border-b border-slate-50 dark:border-slate-800/50 flex flex-col sm:flex-row items-center gap-4 bg-slate-50/30 dark:bg-slate-900/30">
                    <div className="relative flex-1 max-w-sm w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search receipts..."
                            className="w-full bg-white dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-xl pl-11 pr-5 py-2.5 outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all text-xs font-medium text-slate-700 dark:text-slate-200"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative w-full sm:w-60">
                        <select
                            value={shopFilter}
                            onChange={(e) => setShopFilter(e.target.value)}
                            className="w-full bg-white dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 dark:focus:ring-indigo-950/20 transition-all text-xs font-bold text-slate-700 dark:text-slate-200 appearance-none font-bold"
                        >
                            <option value="ALL">All Shops / Hubs</option>
                            <option value="1">Royal Express Cargo</option>
                            <option value="2">Diamond Cargo and Travels</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 className="animate-spin text-indigo-600 mb-3" size={32} />
                            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Loading Receipts...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-red-50 shadow-sm text-center px-6">
                            <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-4 border border-rose-100 animate-bounce">
                                <ServerCrash size={28} />
                            </div>
                            <h3 className="text-sm font-black text-rose-600 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                            <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
                                Database Sync Failed. We encountered an error connecting to the secure backend server. Please verify network access.
                            </p>
                            <Button size="sm" onClick={fetchReceipts} className="shadow-rose-100 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                                Sync Database
                            </Button>
                        </div>
                    ) : filteredReceipts.length > 0 ? (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Receipt Number</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Tracking Number</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Type / Origin / Dest</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Amount</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedReceipts.map((receipt) => (
                                    <tr key={receipt.id} className="border-b border-slate-50 dark:border-slate-800 last:border-none hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-900 dark:text-white text-xs">{receipt.receiptNumber}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col min-w-[280px]">
                                                {/* Line 1: Shop / Hub */}
                                                <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-extrabold uppercase mb-1">
                                                    {getShopName(receipt.shopId)}
                                                </span>

                                                {/* Line 2: Tracking Number */}
                                                <div className="text-xs font-black text-slate-950 dark:text-white mb-0.5">
                                                    <span className="font-bold text-slate-800 dark:text-slate-350">{receipt.trackingNumber}</span>
                                                </div>

                                                {/* Line 3: Client Name (Below tracking id) */}
                                                {(receipt.clientName || receipt.userName) && (
                                                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-0.5">
                                                        Client: {receipt.clientName || receipt.userName}
                                                    </div>
                                                )}

                                                {/* Line 4: Phone Number */}
                                                {receipt.clientPhone && (
                                                    <div className="flex flex-wrap items-center mt-1">
                                                        <span className="text-[10px] font-extrabold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded-lg border border-indigo-100/50">
                                                            {receipt.clientPhone}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-700 dark:text-slate-300 text-xs">{receipt.shipment?.type || 'General Cargo'}</span>
                                                <span className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{receipt.shipment?.origin || 'N/A'} ➝ {receipt.shipment?.destination || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 font-black text-indigo-600 dark:text-indigo-400 text-xs">OMR {Number(receipt.amount).toFixed(3)}</td>
                                        <td className="px-6 py-5">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                                                receipt.paymentStatus === 'PAID' 
                                                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' 
                                                    : 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400'
                                            }`}>
                                                {receipt.paymentStatus}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col items-end gap-3 h-full justify-between">
                                                {receipt.createdAt && (
                                                    <span className="text-sm text-slate-500 dark:text-slate-400 font-black tracking-wider">
                                                        {receipt.createdAt.replace('T', ' ').substring(0, 16)}
                                                    </span>
                                                )}
                                                <div className="flex justify-end items-center gap-2 mt-auto">
                                                    <button 
                                                        onClick={() => { setSelectedReceipt(receipt); setIsReceiptModalOpen(true); }}
                                                        className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
                                                        title="View Receipt"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleEditReceipt(receipt)}
                                                        className="p-2 text-slate-400 hover:text-amber-600 dark:hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30 rounded-xl transition-all"
                                                        title="Edit Receipt"
                                                    >
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button 
                                                        onClick={() => setDeletingId(receipt.id)}
                                                        className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all"
                                                        title="Delete Receipt"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-slate-100 shadow-sm text-center px-6">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                                <Inbox size={28} />
                            </div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">No Receipts Found</h3>
                            <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
                                No financial cargo receipts exist or match the active search criteria. Verify query filters or log a new payment receipt.
                            </p>
                        </div>
                    )}
                </div>

                {totalPages > 0 && (
                    <div className="p-4 border-t border-slate-50 dark:border-slate-800/50 flex items-center justify-between bg-slate-50/30 dark:bg-slate-900/30">
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredReceipts.length)} of {filteredReceipts.length}
                        </p>
                        <div className="flex items-center gap-2">
                            <Button 
                                variant="secondary" 
                                size="sm" 
                                className="!px-2 !py-2 !rounded-xl"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            >
                                <ChevronLeft size={16} />
                            </Button>
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 px-2">
                                {currentPage} / {totalPages}
                            </span>
                            <Button 
                                variant="secondary" 
                                size="sm" 
                                className="!px-2 !py-2 !rounded-xl"
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            >
                                <ChevronRight size={16} />
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Printable and Preview Modal */}
            {/* Printable and Preview Modal */}
            <AnimatePresence>
                {isReceiptModalOpen && selectedReceipt && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-[32px] shadow-2xl w-full max-w-md max-h-[85vh] overflow-hidden border border-slate-100 flex flex-col"
                        >
                            <div className="flex items-center justify-between p-4 px-5 border-b border-slate-50">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                                        <FileText size={18} />
                                    </div>
                                    <div>
                                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-tight">Receipt Invoice</h2>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Payment confirmation</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsReceiptModalOpen(false)}
                                    className="p-1.5 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="p-4 px-5 overflow-y-auto flex-1 space-y-4" id="printable-receipt">
                                <div className="border border-slate-100 rounded-[24px] p-4 space-y-4">
                                    <div className="flex justify-between items-start border-b border-slate-50 pb-4">
                                        <div>
                                            <h3 className="text-xs font-black text-slate-900 uppercase tracking-tight flex items-center gap-1.5">
                                                <Award className="text-indigo-600" size={16} /> {getShopName(selectedReceipt.shopId)}
                                            </h3>
                                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                                                {selectedReceipt.shopId === 2 || selectedReceipt.shopId === '2' ? 'Muscat Al-Khud' : 'Muscat Al Maabilah'}, Oman
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                                                selectedReceipt.paymentStatus === 'PAID' 
                                                    ? 'bg-emerald-50 text-emerald-600' 
                                                     : 'bg-amber-50 text-amber-600'
                                            }`}>
                                                {selectedReceipt.paymentStatus}
                                            </span>
                                        </div>
                                    </div>

                                     <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                                         <div>
                                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><FileText size={10} /> Receipt Number</p>
                                             <p className="text-xs font-bold text-slate-800">{selectedReceipt.receiptNumber}</p>
                                         </div>
                                         <div>
                                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><Award size={10} /> Shop / Hub</p>
                                             <p className="text-xs font-bold text-slate-800">{getShopName(selectedReceipt.shopId)}</p>
                                         </div>
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><Calendar size={10} /> Date Created</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedReceipt.createdAt?.split(' ')[0]}</p>
                                        </div>
                                        <div>
                                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><Award size={10} /> Tracking Number</p>
                                             <p className="text-xs font-bold text-slate-800">{selectedReceipt.trackingNumber}</p>
                                         </div>
                                         <div>
                                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><CreditCard size={10} /> Payment Method</p>
                                             <p className="text-xs font-bold text-slate-800">{selectedReceipt.paymentMethod}</p>
                                         </div>
                                         {(selectedReceipt.clientName || selectedReceipt.userName) && (
                                             <div className="col-span-2">
                                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><FileText size={10} /> Client</p>
                                                 <p className="text-xs font-bold text-slate-800">{selectedReceipt.clientName || selectedReceipt.userName} {selectedReceipt.userEmail ? `(${selectedReceipt.userEmail})` : ''}</p>
                                             </div>
                                         )}
                                         {selectedReceipt.clientPhone && (
                                             <div className="col-span-2">
                                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><FileText size={10} /> Phone Number</p>
                                                 <p className="text-xs font-bold text-slate-800">{selectedReceipt.clientPhone}</p>
                                             </div>
                                         )}
                                         <div className="col-span-2">
                                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><MapPin size={10} /> Route Info</p>
                                             <p className="text-xs font-bold text-slate-800">{selectedReceipt.shipment?.origin || 'N/A'} ➝ {selectedReceipt.shipment?.destination || 'N/A'}</p>
                                         </div>
                                         <div className="col-span-2">
                                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><FileText size={10} /> Cargo Specifications</p>
                                             <p className="text-xs font-bold text-slate-800">{selectedReceipt.shipment?.type || 'N/A'} ({selectedReceipt.shipment?.weight || 0} KG)</p>
                                         </div>
                                    </div>

                                    <div className="bg-indigo-50/50 rounded-2xl p-4 border border-indigo-100/10 flex items-center justify-between">
                                        <div>
                                            <p className="text-[9px] font-black text-indigo-700 uppercase tracking-widest flex items-center gap-1"><Coins size={10} /> Paid Amount</p>
                                            <p className="text-xl font-black text-indigo-600 mt-0.5">OMR {Number(selectedReceipt.amount).toFixed(3)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 px-5 border-t border-slate-50 flex flex-col gap-3">
                                <div className="flex gap-3">
                                    <Button
                                        variant="secondary"
                                        onClick={() => setIsReceiptModalOpen(false)}
                                        className="flex-1 !rounded-2xl text-[10px] font-black uppercase tracking-widest"
                                    >
                                        Close
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        onClick={() => handleEditReceipt(selectedReceipt)}
                                        className="flex-1 !rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5"
                                    >
                                        <Edit2 size={13} />
                                        Edit
                                    </Button>
                                    <Button
                                        variant="primary"
                                        onClick={handlePrintReceipt}
                                        className="flex-1 !rounded-2xl shadow-xl shadow-indigo-100 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5"
                                    >
                                        <Printer size={13} className="mr-1" />
                                        Print
                                    </Button>
                                </div>
                                <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2">
                                    <button
                                        onClick={handleShareWhatsApp}
                                        className="py-2 px-3 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={handleShareEmail}
                                        className="py-2 px-3 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        Email
                                    </button>
                                    <button
                                        onClick={handleCopyDetails}
                                        className="py-2 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        {copied ? 'Copied!' : 'Copy Text'}
                                    </button>
                                    <button
                                        onClick={handleNativeShare}
                                        className="py-2 px-3 bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/20 dark:hover:bg-violet-950/40 text-violet-700 dark:text-violet-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        <Share2 size={13} className="text-violet-600 dark:text-violet-400" />
                                        Share Options
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <ConfirmationModal
                isOpen={deletingId !== null}
                onClose={() => setDeletingId(null)}
                onConfirm={handleDelete}
                title="Delete Receipt"
                message="Are you sure you want to delete this payment receipt? This will permanently delete the invoice transaction record from the system."
                confirmText="Yes, Delete"
                cancelText="Keep Record"
                type="danger"
                loading={deleteLoading}
            />

            <CreateReceiptModal
                isOpen={isCreateModalOpen}
                onClose={() => { setIsCreateModalOpen(false); setReceiptToEdit(null); }}
                onSuccess={fetchReceipts}
                receiptToEdit={receiptToEdit}
            />
        </div>
    );
};

export default AdminReceiptsScreen;
