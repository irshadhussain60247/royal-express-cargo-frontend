import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Globe, Award, Zap, ShieldCheck, MapPin, Phone, Clock, ExternalLink
} from 'lucide-react';

const stats = [
    { label: 'Countries Served', value: '120+' },
    { label: 'Shipments Delivered', value: '4.2M+' },
    { label: 'Global Hubs', value: '38' },
    { label: 'Satisfied Clients', value: '98%' },
];

const values = [
    { icon: ShieldCheck, title: 'Security First', desc: 'Every shipment is insured and tracked end-to-end with full transparency.' },
    { icon: Zap, title: 'Speed & Reliability', desc: 'Our express network guarantees the fastest delivery in every corridor.' },
    { icon: Globe, title: 'Global Reach', desc: 'With hubs in 38+ countries, your cargo is always within reach.' },
    { icon: Award, title: 'Award-Winning Service', desc: 'Recognized by the Global Logistics Council for 5 consecutive years.' },
];

const locations = [
    {
        id: 1,
        name: 'Royal Express Cargo',
        address: 'Al Maabilah, Muscat, Oman',
        phone: '+968 9622 9533',
        hours: 'Mon - Sat: 08:00 - 22:00',
        embedUrl: 'https://maps.google.com/maps?q=23.6600668,58.1302402&t=&z=15&ie=UTF8&iwloc=&output=embed',
        mapUrl: 'https://www.google.com/maps?q=23.6600668,58.1302402&z=17&hl=en'
    },
    {
        id: 2,
        name: 'Diamond Cargo and Travels',
        address: 'Al-Khud, Muscat, Oman',
        phone: '+968 9622 9533',
        hours: 'Mon - Fri: 09:00 - 18:00',
        embedUrl: 'https://maps.google.com/maps?q=23.6212,58.2054&t=&z=15&ie=UTF8&iwloc=&output=embed',
        mapUrl: 'https://www.google.com/maps?q=23.6212,58.2054&z=17&hl=en'
    }
];

const AboutUsScreen: React.FC = () => {
    const [selectedLoc, setSelectedLoc] = useState(locations[0]);

    return (
        <div className="pb-20">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
                <div className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-[9px] font-black uppercase tracking-widest mb-4 border border-indigo-100 dark:border-indigo-800 shadow-sm">
                    Est. 2008 • Muscat, Oman
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4 leading-tight uppercase tracking-tight">About <span className="text-indigo-600 dark:text-indigo-400">Royal Express</span></h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xl mx-auto leading-relaxed text-sm">Founded in Muscat, Royal Express Cargo has grown into one of the world's most trusted global logistics providers — serving 120+ countries with speed and precision.</p>
            </motion.div>

            {/* Interactive Map & Locations (Placed immediately after Header) */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-16">
                <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tight">Our Shop Locations</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column: Shop Cards */}
                    <div className="flex flex-col gap-4">
                        {locations.map((loc) => {
                            const isSelected = selectedLoc.id === loc.id;
                            return (
                                <motion.div
                                    key={loc.id}
                                    whileHover={{ y: -2 }}
                                    onClick={() => setSelectedLoc(loc)}
                                    className={`cursor-pointer p-5 rounded-2xl border transition-all duration-300 ${
                                        isSelected
                                            ? 'bg-indigo-500/10 dark:bg-indigo-400/5 border-indigo-500 dark:border-indigo-400 shadow-md shadow-indigo-500/5'
                                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900'
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <h3 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-tight">{loc.name}</h3>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                window.open(loc.mapUrl, '_blank');
                                            }}
                                            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors shrink-0"
                                            title="Open in Google Maps"
                                        >
                                            <ExternalLink size={16} />
                                        </button>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                                            <MapPin size={14} className="text-indigo-500 shrink-0" />
                                            <span>{loc.address}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                                            <Phone size={14} className="text-indigo-500 shrink-0" />
                                            <span>{loc.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                                            <Clock size={14} className="text-indigo-500 shrink-0" />
                                            <span>{loc.hours}</span>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-4 flex justify-end">
                                        <span className={`text-[10px] font-black uppercase tracking-wider ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}>
                                            {isSelected ? 'Currently Viewing' : 'Select to View'}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Right Column: Google Maps Embed Iframe */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden min-h-[350px] shadow-sm flex flex-col">
                        <div className="p-4 border-b border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-center px-6">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                                <MapPin size={12} className="text-indigo-500" /> Embedded Map View
                            </span>
                            <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                                {selectedLoc.name}
                            </span>
                        </div>
                        <div className="flex-1 w-full relative">
                            <iframe
                                title="Shop Location"
                                src={selectedLoc.embedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: '350px' }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
                {stats.map((s, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 text-center shadow-sm">
                        <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mb-0.5">{s.value}</p>
                        <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{s.label}</p>
                    </div>
                ))}
            </motion.div>

            {/* Core Values */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mb-16">
                <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tight">Our Core Values</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {values.map((v, i) => (
                        <motion.div key={i} whileHover={{ y: -2 }} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 flex gap-4 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
                            <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center shrink-0"><v.icon size={18} className="text-indigo-600 dark:text-indigo-400" /></div>
                            <div>
                                <p className="font-black text-slate-900 dark:text-white mb-0.5 text-sm">{v.title}</p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{v.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default AboutUsScreen;
