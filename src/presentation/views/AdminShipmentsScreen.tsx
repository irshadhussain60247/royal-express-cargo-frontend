import React, { useState, useEffect } from 'react';
import {
    Package as PackageIcon,
    Search,
    MapPin,
    Calendar,
    Loader2,
    Plus,
    Edit2,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Eye,
    X,
    Printer,
    Share2,
    FileText,
    Award,
    ServerCrash,
    Inbox
} from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Package } from '../../domain/entities';
import { motion, AnimatePresence } from 'framer-motion';
import { ShipmentModal } from '../components/ShipmentModal';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal';

const AdminShipmentsScreen: React.FC = () => {
    const { packageViewModel } = useAuth();
    const [packages, setPackages] = useState<Package[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, filterStatus]);

    // Modal states
    const [isShipmentModalOpen, setIsShipmentModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedShipment, setSelectedShipment] = useState<Package | null>(null);
    const [selectedViewShipment, setSelectedViewShipment] = useState<Package | null>(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchPackages = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await packageViewModel.getPackages();
            setPackages(data);
        } catch (err: any) {
            console.error('Failed to fetch packages:', err);
            setError('Failed to connect to global cargo database.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPackages();
    }, [packageViewModel]);

    const handleAddShipment = () => {
        setSelectedShipment(null);
        setIsShipmentModalOpen(true);
    };

    const handleEditShipment = (pkg: Package) => {
        setSelectedShipment(pkg);
        setIsShipmentModalOpen(true);
    };

    const handleDeleteShipment = (pkg: Package) => {
        setSelectedShipment(pkg);
        setIsDeleteModalOpen(true);
    };

    const getShipmentShareText = (pkg: Package) => {
        const shopName = pkg.shopId?.toString() === '2' ? 'Diamond Cargo and Travels' : 'Royal Express Cargo';
        const clientName = pkg.clientName || pkg.userName;
        const clientLine = clientName ? `*Client:* ${clientName}${pkg.userEmail ? ` (${pkg.userEmail})` : ''}\n` : '';
        const phoneLine = pkg.clientPhone ? `*Phone:* ${pkg.clientPhone}\n` : '';
        const etaLine = pkg.estimatedDelivery || pkg.eta ? `*ETA:* ${pkg.estimatedDelivery || pkg.eta}\n` : '';
        const shippedLine = pkg.shippedDate ? `*Shipped Date:* ${pkg.shippedDate}\n` : '';
        return `*${shopName} - Shipment Tracking Details*\n\n` +
            `*Tracking Number:* ${pkg.trackingNumber}\n` +
            clientLine +
            phoneLine +
            `*Status:* ${pkg.status.replace('_', ' ').toUpperCase()}\n` +
            `*Origin:* ${pkg.origin}\n` +
            `*Destination:* ${pkg.destination}\n` +
            `*Cargo Type:* ${pkg.type || 'General Cargo'}\n` +
            `*Weight:* ${pkg.weight} KG\n` +
            etaLine +
            shippedLine +
            `*Last Updated:* ${pkg.createdAt ? pkg.createdAt.replace('T', ' ').substring(0, 16) : 'N/A'}\n\n` +
            `Redefining global logistics with royal precision.`;
    };

    const handleShareWhatsApp = (pkg: Package) => {
        const text = encodeURIComponent(getShipmentShareText(pkg));
        window.open(`https://wa.me/?text=${text}`, '_blank');
    };

    const handleShareEmail = (pkg: Package) => {
        const subject = encodeURIComponent(`Shipment Tracking - ${pkg.trackingNumber}`);
        const body = encodeURIComponent(getShipmentShareText(pkg).replace(/\*/g, ''));
        window.open(`mailto:?subject=${subject}&body=${body}`, '_self');
    };

    const handleCopyDetails = (pkg: Package) => {
        navigator.clipboard.writeText(getShipmentShareText(pkg));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleNativeShare = async (pkg: Package) => {
        const text = getShipmentShareText(pkg);
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Shipment Tracking - ${pkg.trackingNumber}`,
                    text: text,
                });
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            handleCopyDetails(pkg);
        }
    };

    const handlePrintShipment = (pkg: Package) => {
        const printWindow = window.open('', '_blank');
        if (!printWindow) return;

        const shopName = pkg.shopId?.toString() === '2' ? 'Diamond Cargo <span>and Travels</span>' : 'Royal Express <span>Cargo</span>';
        const shopFullName = pkg.shopId?.toString() === '2' ? 'Diamond Cargo and Travels' : 'Royal Express Cargo';
        const locationText = pkg.shopId?.toString() === '2' ? 'Muscat Al-Khud' : 'Muscat Al Maabilah';

        printWindow.document.write(`
            <html>
                <head>
                    <title>Print Shipment - ${pkg.trackingNumber}</title>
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
                        .status-box { background: #f8fafc; border-radius: 16px; padding: 20px; text-align: center; margin-bottom: 30px; border: 1px solid #f1f5f9; }
                        .status-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b; font-weight: bold; }
                        .status-value { font-size: 24px; font-weight: 900; color: #4f46e5; margin-top: 5px; text-transform: uppercase; }
                        .footer { text-align: center; font-size: 11px; color: #94a3b8; font-weight: 600; margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 20px; }
                        @media print {
                            body { padding: 0; background: none; }
                            .receipt-card { border: none; box-shadow: none; padding: 20px; }
                        }
                    </style>
                </head>
                <body>
                    <div class="receipt-card">
                        <div class="header">
                            <div class="brand">${shopName}</div>
                            <div class="title">Shipment Tracking Invoice</div>
                        </div>
                        <div class="grid">
                            <div>
                                <div class="grid-label">Tracking Number</div>
                                <div class="grid-value">${pkg.trackingNumber}</div>
                            </div>
                            <div>
                                <div class="grid-label">Date Created</div>
                                <div class="grid-value">${pkg.createdAt?.split('T')[0] || 'N/A'}</div>
                            </div>
                            <div>
                                <div class="grid-label">Shop / Hub</div>
                                <div class="grid-value">${shopFullName} (${locationText})</div>
                            </div>
                            <div>
                                <div class="grid-label">Cargo Type</div>
                                <div class="grid-value">${pkg.type || 'General Cargo'}</div>
                            </div>
                            ${(pkg.clientName || pkg.userName) ? `
                            <div style="grid-column: span 2;">
                                <div class="grid-label">Client</div>
                                <div class="grid-value">
                                    ${pkg.clientName || pkg.userName} 
                                    ${pkg.userEmail ? `(${pkg.userEmail})` : ''}
                                </div>
                            </div>
                            ` : ''}
                            ${pkg.clientPhone ? `
                            <div style="grid-column: span 2;">
                                <div class="grid-label">Phone Number</div>
                                <div class="grid-value">${pkg.clientPhone}</div>
                            </div>
                            ` : ''}
                            <div>
                                <div class="grid-label">Origin Country</div>
                                <div class="grid-value">${pkg.origin}</div>
                            </div>
                            <div>
                                <div class="grid-label">Destination Country</div>
                                <div class="grid-value">${pkg.destination}</div>
                            </div>
                            <div>
                                <div class="grid-label">Weight</div>
                                <div class="grid-value">${pkg.weight} KG</div>
                            </div>
                            <div>
                                <div class="grid-label">ETA</div>
                                <div class="grid-value">${pkg.estimatedDelivery || pkg.eta || 'N/A'}</div>
                            </div>
                            ${pkg.shippedDate ? `
                            <div>
                                <div class="grid-label">Shipped Date</div>
                                <div class="grid-value">${pkg.shippedDate}</div>
                            </div>
                            ` : ''}
                        </div>
                        <div class="status-box">
                            <div class="status-label">Current Shipment Status</div>
                            <div class="status-value">${pkg.status.replace('_', ' ')}</div>
                        </div>
                        <div class="footer">
                            Thank you for choosing us. Redefining global logistics with royal precision.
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

    const filteredPackages = packages.filter(pkg => {
        const matchesStatus = filterStatus === 'All' || pkg.status.toLowerCase() === filterStatus.toLowerCase();
        if (!matchesStatus) return false;

        const term = searchTerm.toLowerCase().trim();
        if (!term) return true;

        const shopName = pkg.shopId?.toString() === '2' ? 'diamond cargo' : 'royal express';
        const clientName = (pkg.clientName || pkg.userName || '').toLowerCase();
        const clientEmail = (pkg.userEmail || '').toLowerCase();
        const clientPhone = (pkg.clientPhone || '').toLowerCase();
        const tracking = pkg.trackingNumber.toLowerCase();
        const origin = pkg.origin.toLowerCase();
        const dest = pkg.destination.toLowerCase();
        const status = pkg.status.toLowerCase().replace('_', ' ');
        const type = (pkg.type || 'general cargo').toLowerCase();
        const weight = `${pkg.weight} kg`.toLowerCase();
        const eta = (pkg.eta || pkg.estimatedDelivery || '').toLowerCase();
        const shippedDate = (pkg.shippedDate || '').toLowerCase();
        const createdDate = pkg.createdAt ? pkg.createdAt.replace('T', ' ').toLowerCase() : '';

        return tracking.includes(term) ||
            origin.includes(term) ||
            dest.includes(term) ||
            shopName.includes(term) ||
            clientName.includes(term) ||
            clientEmail.includes(term) ||
            clientPhone.includes(term) ||
            status.includes(term) ||
            type.includes(term) ||
            weight.includes(term) ||
            eta.includes(term) ||
            shippedDate.includes(term) ||
            createdDate.includes(term);
    }).sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
    });

    const totalPages = Math.ceil(filteredPackages.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedPackages = filteredPackages.slice(startIndex, startIndex + itemsPerPage);

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'delivered': return 'text-emerald-500 bg-emerald-50 border-emerald-100';
            case 'in_transit': return 'text-indigo-500 bg-indigo-50 border-indigo-100';
            case 'pending': return 'text-amber-500 bg-amber-50 border-amber-100';
            case 'customs_hold': return 'text-rose-500 bg-rose-50 border-rose-100';
            default: return 'text-slate-500 bg-slate-50 border-slate-100';
        }
    };

    return (
        <div className="w-full pb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Admin Shipments</h1>
                    <p className="text-slate-500 font-medium">Monitor and manage all global cargo movements.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Tracking ID, route..."
                            className="bg-white border border-slate-100 rounded-2xl pl-12 pr-6 py-3.5 outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium w-full md:w-80 shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button
                        size="sm"
                        className="py-3.5 h-[54px] rounded-2xl shadow-indigo-100"
                        onClick={handleAddShipment}
                    >
                        <Plus size={18} className="mr-2" />
                        Add Shipment
                    </Button>
                </div>
            </div>

            <ShipmentModal
                isOpen={isShipmentModalOpen}
                onClose={() => setIsShipmentModalOpen(false)}
                onSuccess={fetchPackages}
                initialData={selectedShipment}
            />

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false);
                    setSelectedShipment(null);
                }}
                onConfirm={fetchPackages}
                shipment={selectedShipment}
            />

            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 hide-scrollbar">
                {['All', 'Pending', 'In_Transit', 'Delivered', 'Customs_Hold'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border-2 ${filterStatus === status
                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100'
                                : 'bg-white border-slate-50 text-slate-400 hover:border-slate-100 hover:text-slate-600'
                            }`}
                    >
                        {status.replace('_', ' ')}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-slate-50">
                        <Loader2 className="animate-spin text-indigo-600 mb-4" size={40} />
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">Syncing Global Database...</p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-red-50 shadow-sm text-center px-6">
                        <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-4 border border-rose-100 animate-bounce">
                            <ServerCrash size={28} />
                        </div>
                        <h3 className="text-sm font-black text-rose-600 uppercase tracking-wider mb-1.5">Database Sync Failed</h3>
                        <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">{error}</p>
                        <Button size="sm" onClick={fetchPackages} className="shadow-rose-100 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                            Sync Database
                        </Button>
                    </div>
                ) : filteredPackages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-slate-100 shadow-sm text-center px-6">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                            <Inbox size={28} />
                        </div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">No Shipments Found</h3>
                        <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
                            No cargo tracking records found matching active status or filters. Check query parameters or add a new shipment.
                        </p>
                        <Button size="sm" onClick={handleAddShipment} className="shadow-indigo-100 uppercase tracking-widest text-[10px] font-black py-2.5 px-6">
                            Add Shipment
                        </Button>
                    </div>
                ) : (
                    <AnimatePresence mode="popLayout">
                        {paginatedPackages.map((pkg) => (
                            <motion.div
                                key={pkg.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="hover:shadow-xl hover:shadow-indigo-100/30 transition-all border-transparent hover:border-indigo-100 !p-6">
                                    <div className="flex flex-col lg:flex-row items-center gap-8">
                                        <div className="flex items-center gap-5 w-full lg:w-2/5">
                                            <div className={`p-4 rounded-2xl border ${getStatusColor(pkg.status)} shrink-0`}>
                                                <PackageIcon size={24} />
                                            </div>
                                            <div className="flex flex-col h-full justify-center min-w-0">
                                                <div className="text-sm font-black text-slate-900 truncate">
                                                    Tracking No: {pkg.trackingNumber}
                                                </div>
                                                {(pkg.clientName || pkg.userName) && (
                                                    <div className="text-xs font-bold text-slate-600 truncate mt-1">
                                                        Client: {pkg.clientName || pkg.userName}
                                                    </div>
                                                )}
                                                {pkg.clientPhone && (
                                                    <div className="mt-1">
                                                        <span className="text-[11px] font-extrabold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded-lg border border-indigo-100/50">
                                                            {pkg.clientPhone}
                                                        </span>
                                                    </div>
                                                )}
                                                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${getStatusColor(pkg.status)}`}>
                                                        {pkg.status.replace('_', ' ')}
                                                    </span>
                                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border border-slate-100 bg-slate-50 text-slate-500">
                                                        {pkg.shopId?.toString() === '2' ? 'Diamond Cargo' : 'Royal Express'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex-1 space-y-4 w-full">
                                            {/* Route & Cargo Type */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                                                        <MapPin size={16} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Origin</p>
                                                        <p className="text-sm font-bold text-slate-700">{pkg.origin}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                                                        <MapPin size={16} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Destination</p>
                                                        <p className="text-sm font-bold text-slate-700">{pkg.destination}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                                                        <PackageIcon size={16} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Cargo Type</p>
                                                        <p className="text-sm font-bold text-slate-700">{pkg.type || 'General Cargo'}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Details (Weight, ETA, Shipped Date) */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full border-t border-slate-50 pt-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400 font-black text-[10px] w-8 h-8 flex items-center justify-center">
                                                        KG
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Weight</p>
                                                        <p className="text-sm font-bold text-slate-700">{pkg.weight} KG</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                                                        <Calendar size={16} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">ETA</p>
                                                        <p className="text-sm font-bold text-slate-700">{pkg.estimatedDelivery || pkg.eta || 'Calculating...'}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                                                        <Calendar size={16} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Shipped Date</p>
                                                        <p className="text-sm font-bold text-slate-700">{pkg.shippedDate || 'TBD'}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="w-full lg:w-auto flex flex-col items-end gap-3 border-t lg:border-t-0 lg:border-l border-slate-50 pt-6 lg:pt-0 lg:pl-6 shrink-0">
                                            {pkg.createdAt && (
                                                <p className="text-sm font-black text-slate-500 tracking-wider">
                                                    {pkg.createdAt.replace('T', ' ').substring(0, 16)}
                                                </p>
                                            )}
                                            <div className="flex items-center justify-end gap-2 mt-auto">
                                                <button
                                                    onClick={() => { setSelectedViewShipment(pkg); setIsViewModalOpen(true); }}
                                                    className="p-3 bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all shadow-sm"
                                                    title="View Shipment"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleEditShipment(pkg)}
                                                    className="p-3 bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all shadow-sm"
                                                    title="Edit Shipment"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteShipment(pkg)}
                                                    className="p-3 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-all shadow-sm"
                                                    title="Delete Shipment"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 0 && (
                <div className="flex items-center justify-between border-t border-slate-100 pt-6 mt-8">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                        Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredPackages.length)} of {filteredPackages.length} shipments
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            className="p-2 bg-white hover:bg-slate-50 border border-slate-100 rounded-xl text-slate-500 disabled:opacity-40 disabled:hover:bg-white transition-all shadow-sm"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`w-8 h-8 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${currentPage === page
                                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100'
                                        : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:text-slate-600 shadow-sm'
                                    }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            className="p-2 bg-white hover:bg-slate-50 border border-slate-100 rounded-xl text-slate-500 disabled:opacity-40 disabled:hover:bg-white transition-all shadow-sm"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}

            {/* View Shipment Details Modal */}
            <AnimatePresence>
                {isViewModalOpen && selectedViewShipment && (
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
                                        <PackageIcon size={18} />
                                    </div>
                                    <div>
                                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-tight">Shipment Details</h2>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Cargo Information</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsViewModalOpen(false)}
                                    className="p-1.5 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="p-4 px-5 overflow-y-auto flex-1 space-y-4">
                                <div className="border border-slate-100 rounded-[24px] p-4 space-y-4">
                                    <div className="flex justify-between items-start border-b border-slate-50 pb-4">
                                        <div>
                                            <h3 className="text-xs font-black text-slate-900 uppercase tracking-tight flex items-center gap-1.5">
                                                <Award className="text-indigo-600" size={16} /> {selectedViewShipment.shopId?.toString() === '2' ? 'Diamond Cargo and Travels' : 'Royal Express Cargo'}
                                            </h3>
                                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                                                {selectedViewShipment.shopId?.toString() === '2' ? 'Muscat Al-Khud' : 'Muscat Al Maabilah'}, Oman
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${getStatusColor(selectedViewShipment.status)}`}>
                                                {selectedViewShipment.status.replace('_', ' ')}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-left">
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><FileText size={10} /> Tracking Number</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.trackingNumber}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><Calendar size={10} /> Date Created</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.createdAt?.split('T')[0] || 'N/A'}</p>
                                        </div>
                                        {(selectedViewShipment.clientName || selectedViewShipment.userName) && (
                                            <div className="col-span-2">
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><FileText size={10} /> Client</p>
                                                <p className="text-xs font-bold text-slate-800">
                                                    {selectedViewShipment.clientName || selectedViewShipment.userName}
                                                    {selectedViewShipment.userEmail ? ` (${selectedViewShipment.userEmail})` : ''}
                                                </p>
                                            </div>
                                        )}
                                        {selectedViewShipment.clientPhone && (
                                            <div className="col-span-2">
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><FileText size={10} /> Phone Number</p>
                                                <p className="text-xs font-bold text-slate-800">{selectedViewShipment.clientPhone}</p>
                                            </div>
                                        )}
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><MapPin size={10} /> Origin</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.origin}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><MapPin size={10} /> Destination</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.destination}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><PackageIcon size={10} /> Cargo Type</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.type || 'General Cargo'}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1">KG Weight</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.weight} KG</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><Calendar size={10} /> ETA</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.estimatedDelivery || selectedViewShipment.eta || 'Calculating...'}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 flex items-center gap-1"><Calendar size={10} /> Shipped Date</p>
                                            <p className="text-xs font-bold text-slate-800">{selectedViewShipment.shippedDate || 'TBD'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 px-5 border-t border-slate-50 flex flex-col gap-3">
                                <div className="flex gap-3">
                                    <Button
                                        variant="secondary"
                                        onClick={() => setIsViewModalOpen(false)}
                                        className="flex-1 !rounded-2xl text-[10px] font-black uppercase tracking-widest"
                                    >
                                        Close
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        onClick={() => {
                                            setIsViewModalOpen(false);
                                            handleEditShipment(selectedViewShipment);
                                        }}
                                        className="flex-1 !rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5"
                                    >
                                        <Edit2 size={13} />
                                        Edit
                                    </Button>
                                    <Button
                                        variant="primary"
                                        onClick={() => handlePrintShipment(selectedViewShipment)}
                                        className="flex-1 !rounded-2xl shadow-xl shadow-indigo-100 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5"
                                    >
                                        <Printer size={13} className="mr-1" />
                                        Print
                                    </Button>
                                </div>
                                <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2">
                                    <button
                                        onClick={() => handleShareWhatsApp(selectedViewShipment)}
                                        className="py-2 px-3 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={() => handleShareEmail(selectedViewShipment)}
                                        className="py-2 px-3 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        Email
                                    </button>
                                    <button
                                        onClick={() => handleCopyDetails(selectedViewShipment)}
                                        className="py-2 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        {copied ? 'Copied!' : 'Copy Text'}
                                    </button>
                                    <button
                                        onClick={() => handleNativeShare(selectedViewShipment)}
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
        </div>
    );
};

export default AdminShipmentsScreen;
