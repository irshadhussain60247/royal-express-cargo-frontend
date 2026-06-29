import React, { useEffect, useState } from 'react';
import { UserPlus, Search, MoreHorizontal, Loader2, Edit2, Trash2, Filter, Users, ShieldCheck, X, ServerCrash, Inbox } from 'lucide-react';
import { Button } from '../components/Button';
import { useAuth } from '../components/AuthContext';
import { User as UserEntity } from '../../domain/entities';
import { motion, AnimatePresence } from 'framer-motion';
import { ConfirmationModal } from '../components/ConfirmationModal';

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    initialData?: UserEntity | null;
}

const UserModal: React.FC<UserModalProps> = ({ isOpen, onClose, onSuccess, initialData }) => {
    const { userViewModel } = useAuth();
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('USER');
    const [shopId, setShopId] = useState('1');
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; password?: string }>({});

    const isEditMode = !!initialData;

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setName(initialData.fullName || '');
                setEmail(initialData.email || '');
                setPassword('');
                setRole(initialData.role?.toUpperCase() || 'USER');
                setShopId(initialData.shopId ? initialData.shopId.toString() : '1');
            } else {
                setName('');
                setEmail('');
                setPassword('');
                setRole('USER');
                setShopId('1');
            }
            setError('');
            setFieldErrors({});
        }
    }, [isOpen, initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Inline validation
        const errors: { name?: string; email?: string; password?: string } = {};
        if (!name.trim()) errors.name = 'Full name is required.';
        if (!email.trim()) errors.email = 'Email address is required.';
        else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = 'Please enter a valid email address.';
        if (!isEditMode && !password) errors.password = 'Password is required for new users.';
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }
        setFieldErrors({});

        setLoading(true);
        setError('');

        try {
            const payload = {
                name,
                email,
                role,
                password: password || undefined,
                shopId: role === 'SUB_ADMIN' ? Number(shopId) : null
            };

            if (isEditMode && initialData?.id) {
                await userViewModel.updateUser(initialData.id, payload);
            } else {
                await userViewModel.createUser(payload);
            }

            onSuccess();
            onClose();
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Failed to save user');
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
                        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-100 text-left"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-slate-50">
                            <h2 className="text-sm font-black text-slate-900 uppercase tracking-tight">
                                {isEditMode ? 'Edit User Details' : 'Add New User'}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 space-y-3">
                            {error && (
                                <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-xs font-bold">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                <input
                                    value={name}
                                    onChange={(e) => { setName(e.target.value); if (fieldErrors.name) setFieldErrors(p => ({ ...p, name: '' })); }}
                                    placeholder="Enter full name..."
                                    className="w-full bg-slate-50 rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                    style={fieldErrors.name ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                />
                                {fieldErrors.name && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.name}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); if (fieldErrors.email) setFieldErrors(p => ({ ...p, email: '' })); }}
                                    placeholder="Enter email address..."
                                    className="w-full bg-slate-50 rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                    style={fieldErrors.email ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                />
                                {fieldErrors.email && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.email}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                    {isEditMode ? 'Password (leave blank to keep current)' : 'Password'}
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); if (fieldErrors.password) setFieldErrors(p => ({ ...p, password: '' })); }}
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                                    style={fieldErrors.password ? { border: '1.5px solid #ef4444', backgroundColor: '#fff1f2' } : { border: '1.5px solid transparent' }}
                                />
                                {fieldErrors.password && <p style={{ color: '#dc2626', fontSize: '11px', fontWeight: 700, marginLeft: '4px', marginTop: '2px' }}>⚠ {fieldErrors.password}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Role</label>
                                    <select
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none"
                                    >
                                        <option value="USER">USER</option>
                                        <option value="SUB_ADMIN">SUB ADMIN</option>
                                        <option value="ADMIN">ADMIN</option>
                                        <option value="SUPER_ADMIN">SUPER ADMIN</option>
                                        <option value="GUEST">GUEST</option>
                                    </select>
                                </div>

                                {role === 'SUB_ADMIN' && (
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Shop / Hub</label>
                                        <select
                                            value={shopId}
                                            onChange={(e) => setShopId(e.target.value)}
                                            className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none"
                                        >
                                            <option value="1">Royal Express Cargo (Muscat Al Maabilah)</option>
                                            <option value="2">Diamond Cargo and Travels (Muscat Al-Khud)</option>
                                        </select>
                                    </div>
                                )}
                            </div>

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
                                    disabled={loading}
                                >
                                    {loading ? 'Saving...' : isEditMode ? 'Save Changes' : 'Add User'}
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

const AdminUsersScreen: React.FC = () => {
    const { userViewModel } = useAuth();
    const [users, setUsers] = useState<UserEntity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState<'ALL' | 'ADMIN' | 'USER'>('ALL');
    const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
    const [userToDelete, setUserToDelete] = useState<string | number | null>(null);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<UserEntity | null>(null);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await userViewModel.getUsers();
            setUsers(data);
        } catch (error) {
            console.error('Failed to fetch users:', error);
            setError('Database Sync Failed. We encountered an error connecting to the secure backend server. Please verify network access.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [userViewModel]);

    const handleDelete = async () => {
        if (!userToDelete) return;

        try {
            setDeleteLoading(true);
            await userViewModel.deleteUser(userToDelete);
            await fetchUsers();
            setUserToDelete(null);
            setActiveMenuId(null);
        } catch (error) {
            alert('Failed to delete user. Please try again.');
        } finally {
            setDeleteLoading(false);
        }
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             u.role.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesRole = filterRole === 'ALL' || 
                           (filterRole === 'ADMIN' 
                                ? u.role.toUpperCase().includes('ADMIN') 
                                : u.role.toUpperCase() === filterRole);
        
        return matchesSearch && matchesRole;
    });

    return (
        <div className="w-full pb-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 uppercase tracking-tighter">Admin Users</h1>
                    <p className="text-sm text-slate-500 font-medium text-wrap">Directory of administrators, agents, and global customers.</p>
                </div>
                <Button 
                    onClick={() => { setUserToEdit(null); setIsAddModalOpen(true); }}
                    className="shadow-indigo-200 py-2.5 px-6 !rounded-xl text-[11px] uppercase tracking-widest font-black"
                >
                    <UserPlus size={18} className="mr-2" />
                    Add User
                </Button>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm">
                <div className="p-5 border-b border-slate-50 flex flex-col sm:flex-row items-center justify-between bg-slate-50/30 gap-4">
                    <div className="relative flex-1 max-w-sm w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search directory..."
                            className="w-full bg-white border border-slate-100 rounded-xl pl-12 pr-5 py-3 outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center bg-white border border-slate-100 rounded-xl p-1 shadow-sm shrink-0">
                        <button 
                            onClick={() => setFilterRole('ALL')}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all font-black text-[10px] uppercase tracking-widest ${filterRole === 'ALL' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-indigo-600'}`}
                        >
                            <Filter size={14} />
                            All
                        </button>
                        <button 
                            onClick={() => setFilterRole('ADMIN')}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all font-black text-[10px] uppercase tracking-widest ${filterRole === 'ADMIN' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-indigo-600'}`}
                        >
                            <ShieldCheck size={14} />
                            Admins
                        </button>
                        <button 
                            onClick={() => setFilterRole('USER')}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all font-black text-[10px] uppercase tracking-widest ${filterRole === 'USER' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-indigo-600'}`}
                        >
                            <Users size={14} />
                            Users
                        </button>
                    </div>
                </div>

                <div className="max-h-[550px] overflow-y-auto overflow-x-auto">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-16 bg-white">
                            <Loader2 className="animate-spin text-indigo-600 mb-3" size={32} />
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Accessing Directory...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-[40px] border border-red-50 shadow-sm text-center px-6">
                            <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-4 border border-rose-100 animate-bounce">
                                <ServerCrash size={28} />
                            </div>
                            <h3 className="text-sm font-black text-rose-600 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                            <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">{error}</p>
                            <Button size="sm" onClick={fetchUsers} className="shadow-rose-100 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                                Sync Database
                            </Button>
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-[40px] border border-slate-100 shadow-sm text-center px-6">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                                <Inbox size={28} />
                            </div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">No Users Found</h3>
                            <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
                                No registered members match the active role or search filters. Add a new user or adjust search criteria.
                            </p>
                            <Button size="sm" onClick={() => { setUserToEdit(null); setIsAddModalOpen(true); }} className="shadow-indigo-100 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                                Add User
                            </Button>
                        </div>
                    ) : (
                        <table className="w-full text-left">
                            <thead className="sticky top-0 bg-white z-10">
                                <tr className="bg-slate-50/50">
                                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Member</th>
                                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Role</th>
                                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">ID</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredUsers.map((u, index) => (
                                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-2">
                                            <div className="flex items-center gap-4">
                                                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-sm group-hover:scale-105 transition-transform">
                                                    {u.fullName.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate-900 leading-tight">{u.fullName}</p>
                                                    <p className="text-xs font-medium text-slate-400">{u.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-2">
                                            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                                                {u.role.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-sm"></div>
                                                <span className="text-xs font-bold text-slate-600">Active</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-2 text-xs font-bold text-slate-400">
                                            {u.id}
                                        </td>
                                        <td className="px-6 py-2 text-right relative">
                                            {!u.role.toUpperCase().includes('SUPER_ADMIN') && (
                                                <>
                                                    <button 
                                                        onClick={() => setActiveMenuId(activeMenuId === u.id ? null : u.id)}
                                                        className={`p-1.5 rounded-lg transition-all ${activeMenuId === u.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-100'}`}
                                                    >
                                                        <MoreHorizontal size={18} />
                                                    </button>

                                                    <AnimatePresence>
                                                        {activeMenuId === u.id && (
                                                            <>
                                                                <div 
                                                                    className="fixed inset-0 z-10" 
                                                                    onClick={() => setActiveMenuId(null)}
                                                                />
                                                                <motion.div
                                                                    initial={{ opacity: 0, scale: 0.95, y: index > filteredUsers.length - 3 && filteredUsers.length > 2 ? -10 : 10 }}
                                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                                    exit={{ opacity: 0, scale: 0.95, y: index > filteredUsers.length - 3 && filteredUsers.length > 2 ? -10 : 10 }}
                                                                    className={`absolute right-6 ${index > filteredUsers.length - 3 && filteredUsers.length > 2 ? 'bottom-full mb-2' : 'top-14'} w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-20 overflow-hidden text-left`}
                                                                >
                                                                    <button 
                                                                        className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-indigo-600 transition-all group"
                                                                        onClick={() => { setUserToEdit(u); setIsAddModalOpen(true); setActiveMenuId(null); }}
                                                                    >
                                                                        <div className="p-2 bg-slate-50 group-hover:bg-indigo-50 rounded-lg transition-colors">
                                                                            <Edit2 size={16} />
                                                                        </div>
                                                                        <span className="font-bold text-[11px] uppercase tracking-widest text-slate-900">Edit Details</span>
                                                                    </button>
                                                                    <button 
                                                                        className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-red-50 text-slate-600 hover:text-red-600 transition-all group"
                                                                        onClick={() => { setUserToDelete(u.id); setActiveMenuId(null); }}
                                                                    >
                                                                        <div className="p-2 bg-slate-50 group-hover:bg-red-100 rounded-lg transition-colors text-slate-300 group-hover:text-red-500">
                                                                            <Trash2 size={16} />
                                                                        </div>
                                                                        <span className="font-bold text-[11px] uppercase tracking-widest text-red-600">Delete User</span>
                                                                    </button>
                                                                </motion.div>
                                                            </>
                                                        )}
                                                    </AnimatePresence>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            <ConfirmationModal
                isOpen={userToDelete !== null}
                onClose={() => setUserToDelete(null)}
                onConfirm={handleDelete}
                title="Remove Member"
                message="Are you sure you want to remove this member from the directory? This action will permanently revoke their access."
                confirmText="Yes, Remove"
                cancelText="Keep Member"
                type="danger"
                loading={deleteLoading}
            />

            <UserModal
                isOpen={isAddModalOpen}
                onClose={() => { setIsAddModalOpen(false); setUserToEdit(null); }}
                onSuccess={fetchUsers}
                initialData={userToEdit}
            />
        </div>
    );
};

export default AdminUsersScreen;
