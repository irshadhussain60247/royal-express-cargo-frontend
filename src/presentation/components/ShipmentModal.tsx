import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package as PackageIcon, Loader2, Search, Plus, AlertCircle } from 'lucide-react';
import { Button } from './Button';
import { useAuth } from './AuthContext';
import { User, Package } from '../../domain/entities';

const COUNTRIES = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
    "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic",
    "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
    "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
    "Haiti", "Honduras", "Hungary",
    "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy",
    "Jamaica", "Japan", "Jordan",
    "Kazakhstan", "Kenya", "Kiribati", "Korea, North", "Korea, South", "Kosovo", "Kuwait", "Kyrgyzstan",
    "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
    "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway",
    "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar",
    "Romania", "Russia", "Rwanda",
    "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
    "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
    "Yemen",
    "Zambia", "Zimbabwe"
];

interface ShipmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    initialData?: Package | null;
}

const CountrySearch: React.FC<{
    label: string,
    value: string,
    onSelect: (val: string) => void,
    placeholder: string
}> = ({ label, value, onSelect, placeholder }) => {
    const [search, setSearch] = useState(value);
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

    const filteredCountries = COUNTRIES.filter(c =>
        c.toLowerCase().includes(search.toLowerCase())
    );

    const showAddOption = search && !COUNTRIES.some(c => c.toLowerCase() === search.toLowerCase());

    return (
        <div className="space-y-1 relative text-left" ref={containerRef}>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
            <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300">
                    <Search size={12} />
                </div>
                <input
                    required
                    value={search}
                    onFocus={() => setIsOpen(true)}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        onSelect(e.target.value);
                        setIsOpen(true);
                    }}
                    placeholder={placeholder}
                    className="w-full bg-slate-50 border-none rounded-xl pl-8 pr-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                />
            </div>

            <AnimatePresence>
                {isOpen && (search || isOpen) && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-[60] max-h-48 overflow-y-auto"
                    >
                        {filteredCountries.map(country => (
                            <button
                                key={country}
                                type="button"
                                onClick={() => {
                                    onSelect(country);
                                    setSearch(country);
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-bold text-slate-655 transition-colors border-b border-slate-50 last:border-none"
                            >
                                {country}
                            </button>
                        ))}

                        {showAddOption && (
                            <button
                                type="button"
                                onClick={() => {
                                    onSelect(search);
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-4 py-2 hover:bg-indigo-50 text-xs font-black text-indigo-600 transition-colors flex items-center justify-between"
                            >
                                <span>Add "{search}"</span>
                                <Plus size={12} />
                            </button>
                        )}

                        {filteredCountries.length === 0 && !showAddOption && (
                            <div className="px-4 py-3 text-[10px] font-bold text-slate-400 text-center uppercase tracking-widest">
                                No countries found
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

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
        <div className="space-y-1 relative text-left" ref={containerRef}>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
            <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300">
                    <Search size={12} />
                </div>
                <input
                    required
                    value={search}
                    onFocus={() => setIsOpen(true)}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setIsOpen(true);
                    }}
                    placeholder={fetchingUsers ? "Loading..." : placeholder}
                    disabled={fetchingUsers}
                    className="w-full bg-slate-50 border-none rounded-xl pl-8 pr-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                />
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-[60] max-h-48 overflow-y-auto"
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
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-bold text-slate-600 transition-colors border-b border-slate-50 last:border-none flex flex-col"
                            >
                                <span className="text-xs text-slate-700 font-bold">{u.email}</span>
                                {u.fullName && <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{u.fullName} (ID: {u.id})</span>}
                            </button>
                        ))}

                        {filteredUsers.length === 0 && (
                            <div className="px-4 py-3 text-[10px] font-bold text-slate-400 text-center uppercase tracking-widest">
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
        <div className="space-y-1 relative text-left" ref={containerRef}>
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
                    placeholder={fetchingUsers ? "Loading..." : placeholder}
                    disabled={fetchingUsers}
                    className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                />
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-[60] max-h-48 overflow-y-auto"
                    >
                        <button
                            type="button"
                            onClick={() => {
                                onSelectManual(search);
                                setIsOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-black text-indigo-600 transition-colors border-b border-slate-100 flex items-center justify-between"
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
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-bold text-slate-655 transition-colors border-b border-slate-50 last:border-none flex flex-col"
                            >
                                <span className="text-xs text-slate-700 font-bold">{u.fullName}</span>
                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{u.email}</span>
                            </button>
                        ))}

                        {filteredUsers.length === 0 && search && (
                            <div className="px-4 py-3 text-[10px] font-bold text-slate-400 text-center uppercase tracking-widest">
                                No matching registered users
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export const ShipmentModal: React.FC<ShipmentModalProps> = ({ isOpen, onClose, onSuccess, initialData }) => {
    const { packageViewModel, userViewModel } = useAuth();
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [fetchingUsers, setFetchingUsers] = useState(false);
    const isEditMode = !!initialData;
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    const [formData, setFormData] = useState({
        trackingNumber: '',
        status: 'PENDING',
        origin: '',
        destination: '',
        type: 'General Cargo',
        weight: '',
        eta: '',
        shippedDate: '',
        userId: '',
        clientName: '',
        clientPhone: '',
        message: 'your package will be reached on the selected date',
        createReceipt: true,
        amount: '',
        paymentMethod: 'Cash',
        paymentStatus: 'PAID',
        shopId: '1'
    });

    useEffect(() => {
        if (isOpen && initialData) {
            setFormData({
                trackingNumber: initialData.trackingNumber || '',
                status: initialData.status?.toUpperCase() || 'PENDING',
                origin: initialData.origin || '',
                destination: initialData.destination || '',
                type: initialData.type || 'General Cargo',
                weight: initialData.weight?.toString() || '',
                eta: initialData.eta || initialData.estimatedDelivery || '',
                shippedDate: initialData.shippedDate || '',
                userId: initialData.userId?.toString() || '',
                clientName: initialData.clientName || initialData.userName || '',
                clientPhone: initialData.clientPhone || '',
                message: initialData.message || 'your package will be reached on the selected date',
                createReceipt: false,
                amount: '',
                paymentMethod: 'Cash',
                paymentStatus: 'PAID',
                shopId: initialData.shopId?.toString() || '1'
            });
        } else if (isOpen && !initialData) {
            setFormData({
                trackingNumber: '',
                status: 'PENDING',
                origin: '',
                destination: '',
                type: 'General Cargo',
                weight: '',
                eta: '',
                shippedDate: '',
                userId: '',
                clientName: '',
                clientPhone: '',
                message: 'your package will be reached on the selected date',
                createReceipt: true,
                amount: '',
                paymentMethod: 'Cash',
                paymentStatus: 'PAID',
                shopId: '1'
            });
        }
        setFieldErrors({});
    }, [isOpen, initialData]);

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
        }
    }, [isOpen, userViewModel]);

    const validateForm = (): boolean => {
        const errors: Record<string, string> = {};
        if (!formData.trackingNumber.trim()) errors.trackingNumber = 'Tracking number is required.';
        if (!formData.origin.trim()) errors.origin = 'Origin country is required.';
        if (!formData.destination.trim()) errors.destination = 'Destination country is required.';
        if (!formData.weight || Number(formData.weight) <= 0) errors.weight = 'Weight must be greater than 0.';
        if (!isEditMode) {
            if (!formData.createReceipt) {
                errors.createReceipt = 'Payment receipt is compulsory. Please check the option.';
            } else {
                if (!formData.amount || Number(formData.amount) <= 0) errors.amount = 'Please enter a valid amount (> 0).';
            }
        }
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        try {
            const payload = {
                ...formData,
                userId: formData.userId ? Number(formData.userId) : undefined,
                createReceipt: formData.createReceipt,
                amount: formData.createReceipt ? Number(formData.amount) : undefined,
                paymentMethod: formData.createReceipt ? formData.paymentMethod : undefined,
                paymentStatus: formData.createReceipt ? formData.paymentStatus : undefined,
                shopId: formData.shopId ? Number(formData.shopId) : undefined
            };

            if (isEditMode && initialData?.id) {
                await packageViewModel.updatePackage(initialData.id, payload);
            } else {
                await packageViewModel.createPackage(payload);
            }

            onSuccess();
            onClose();
        } catch (error) {
            console.error('Failed to save shipment:', error);
            alert(`Failed to ${isEditMode ? 'update' : 'create'} shipment. Please try again.`);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
                        className="bg-white rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden border border-slate-100"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-slate-50">
                            <div className="flex items-center gap-2.5">
                                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                                    <PackageIcon size={16} />
                                </div>
                                <div>
                                    <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">
                                        {isEditMode ? 'Edit Shipment' : 'Add New Shipment'}
                                    </h2>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                                        {isEditMode ? 'Modify Logistics Records' : 'Initialize Global Logistics'}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 space-y-3">
                            {/* Row 1: Tracking Number, Client Name, Client Email (Select User) */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {/* Tracking Number */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tracking Number</label>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300">
                                            <PackageIcon size={12} />
                                        </div>
                                        <input
                                            name="trackingNumber"
                                            value={formData.trackingNumber}
                                            onChange={handleChange}
                                            placeholder="REX-2024-XXX"
                                            className="w-full bg-slate-50 rounded-xl pl-8 pr-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                            style={fieldErrors.trackingNumber ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                        />
                                    </div>
                                    {fieldErrors.trackingNumber && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.trackingNumber}</p>}
                                </div>

                                {/* Client Name */}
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

                                {/* Select User (Client Email) */}
                                <UserSearch
                                    label="Client Email (Select User)"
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
                                    placeholder="Search email..."
                                />
                            </div>

                            {/* Row 2: Phone Number, Current Status, Shop / Hub */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {/* Phone Number */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                    <input
                                        name="clientPhone"
                                        value={formData.clientPhone}
                                        onChange={handleChange}
                                        placeholder="e.g. +968 12345678"
                                        className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                    />
                                </div>

                                {/* Current Status */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Current Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none font-bold"
                                    >
                                        <option value="PENDING">PENDING</option>
                                        <option value="IN_TRANSIT">IN TRANSIT</option>
                                        <option value="DELIVERED">DELIVERED</option>
                                        <option value="CUSTOMS_HOLD">CUSTOMS HOLD</option>
                                    </select>
                                </div>

                                {/* Select Shop */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Shop / Hub</label>
                                    <select
                                        name="shopId"
                                        value={formData.shopId}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none font-bold"
                                    >
                                        <option value="1">Royal Express Cargo (Muscat Al Maabilah)</option>
                                        <option value="2">Diamond Cargo and Travels (Muscat Al-Khud)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                {/* Origin Country */}
                                <div>
                                    <CountrySearch
                                        label="Origin"
                                        value={formData.origin}
                                        onSelect={(val) => { setFormData(prev => ({ ...prev, origin: val })); setFieldErrors(prev => ({ ...prev, origin: '' })); }}
                                        placeholder="Origin country..."
                                    />
                                    {fieldErrors.origin && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.origin}</p>}
                                </div>

                                {/* Destination Country */}
                                <div>
                                    <CountrySearch
                                        label="Destination"
                                        value={formData.destination}
                                        onSelect={(val) => { setFormData(prev => ({ ...prev, destination: val })); setFieldErrors(prev => ({ ...prev, destination: '' })); }}
                                        placeholder="Destination..."
                                    />
                                    {fieldErrors.destination && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.destination}</p>}
                                </div>

                                {/* Cargo Type */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Cargo Type</label>
                                    <select
                                        name="type"
                                        value={formData.type}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none"
                                    >
                                        <option value="General Cargo">General Cargo</option>
                                        <option value="Perishable Goods">Perishable Goods</option>
                                        <option value="High-Value / Luxury">High-Value / Luxury</option>
                                        <option value="Dangerous Goods">Dangerous Goods</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                {/* Weight */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Weight (KG)</label>
                                    <input
                                        name="weight"
                                        type="number"
                                        min="0"
                                        value={formData.weight}
                                        onChange={handleChange}
                                        onKeyDown={(e) => {
                                            if (['e', 'E', '+', '-'].includes(e.key)) {
                                                e.preventDefault();
                                            }
                                        }}
                                        placeholder="50"
                                        className="w-full bg-slate-50 rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                        style={fieldErrors.weight ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                    />
                                    {fieldErrors.weight && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.weight}</p>}
                                </div>

                                {/* ETA */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ETA (Arrival)</label>
                                    <input
                                        name="eta"
                                        type="text"
                                        placeholder="e.g. 2-3 Days"
                                        value={formData.eta}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                    />
                                </div>

                                {/* Shipped Date */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Shipped Date</label>
                                    <input
                                        name="shippedDate"
                                        type="date"
                                        value={formData.shippedDate}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                    />
                                </div>
                            </div>

                            {/* Notification Message */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Notification Message</label>
                                <div className="relative">
                                    <div className="absolute left-3 top-3.5 text-slate-300">
                                        <PackageIcon size={12} />
                                    </div>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Enter update message for user..."
                                        rows={2}
                                        className="w-full bg-slate-50 border-none rounded-xl pl-8 pr-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none resize-none"
                                    />
                                </div>
                            </div>

                            {/* Receipt Option Section */}
                            {!isEditMode && (
                                <div className="border-t border-slate-100 pt-3 mt-1">
                                    <label className="flex items-center gap-2 cursor-pointer mb-2">
                                        <input
                                            type="checkbox"
                                            name="createReceipt"
                                            checked={formData.createReceipt}
                                            onChange={(e) => {
                                                setFormData(prev => ({ ...prev, createReceipt: e.target.checked }));
                                                setFieldErrors(prev => ({ ...prev, createReceipt: '', amount: '' }));
                                            }}
                                            className="w-3.5 h-3.5 text-indigo-600 border-slate-300 dark:border-slate-700 rounded focus:ring-indigo-500"
                                        />
                                        <span className="text-[10px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                            Generate Payment Receipt
                                        </span>
                                    </label>
                                    {fieldErrors.createReceipt && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginBottom: '4px' }}>⚠ {fieldErrors.createReceipt}</p>}

                                    {formData.createReceipt ? (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="grid grid-cols-3 gap-2 bg-slate-50/50 p-3 rounded-xl border border-slate-100"
                                        >
                                            <div className="space-y-1">
                                                <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Amount</label>
                                                <input
                                                    name="amount"
                                                    type="number"
                                                    min="0"
                                                    step="0.001"
                                                    value={formData.amount}
                                                    onChange={handleChange}
                                                    placeholder="0.000"
                                                    className="w-full bg-white rounded-lg px-2.5 py-1.5 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                                    style={fieldErrors.amount ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                                />
                                                {fieldErrors.amount && <p style={{ color: '#dc2626', fontSize: '10px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.amount}</p>}
                                            </div>

                                            <div className="space-y-1">
                                                <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Method</label>
                                                <select
                                                    name="paymentMethod"
                                                    value={formData.paymentMethod}
                                                    onChange={handleChange}
                                                    className="w-full bg-white border-none rounded-lg px-2 py-1.5 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none"
                                                >
                                                    <option value="Cash">Cash</option>
                                                    <option value="Card">Card</option>
                                                    <option value="Bank Transfer">Bank Transfer</option>
                                                </select>
                                            </div>

                                            <div className="space-y-1">
                                                <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Status</label>
                                                <select
                                                    name="paymentStatus"
                                                    value={formData.paymentStatus}
                                                    onChange={handleChange}
                                                    className="w-full bg-white border-none rounded-lg px-2 py-1.5 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none"
                                                >
                                                    <option value="PAID">PAID</option>
                                                    <option value="PENDING">PENDING</option>
                                                </select>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-xs font-bold flex items-start gap-1.5">
                                            <AlertCircle size={12} className="mt-0.5 shrink-0 text-rose-500" />
                                            <div>
                                                <p className="uppercase tracking-wider font-black text-[7px] text-rose-500 mb-0.5">Required</p>
                                                <p className="font-semibold text-rose-600 text-[9px] leading-tight">Payment receipt is compulsory! Please check the box and fill in payment details.</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="flex gap-2 pt-2">
                                <button
                                    type="button"
                                    className="flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all border border-slate-150"
                                    onClick={onClose}
                                >
                                    Cancel
                                </button>
                                <Button
                                    type="submit"
                                    className="flex-[2] !rounded-xl shadow-md text-[10px] font-black uppercase tracking-widest"
                                    disabled={loading || fetchingUsers}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="animate-spin mr-1" size={10} />
                                            Saving...
                                        </>
                                    ) : (
                                        isEditMode ? 'Save Changes' : 'Initialize'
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
