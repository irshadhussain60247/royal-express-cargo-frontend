import React, { createContext, useContext, useState, ReactNode } from 'react';

export const LEGAL_CONTENT = {
    privacy: {
        title: "Privacy Policy",
        content: `
            <div class="space-y-6 text-slate-600 dark:text-slate-400">
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">1. Data Sovereignty</h3>
                    <p>At Royal Express Cargo, we believe your data is your property. We collect only the essential information—such as contact details and shipping preferences—necessary to execute premium logistics operations with precision.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">2. Information Usage</h3>
                    <p>Your information is used exclusively for order fulfillment, real-time tracking updates, and personalized logistics consulting. We maintain a zero-tolerance policy towards unauthorized data sharing with third-party marketers.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">3. Enterprise-Grade Security</h3>
                    <p>All personal and shipment data is protected by AES-256 encryption. Our infrastructure undergoes regular security audits to ensure compliance with global data protection standards (GDPR and local maritime regulations).</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">4. Cookies & Analytics</h3>
                    <p>We use minimal, high-performance cookies to maintain your session and provide anonymous analytics to improve our global supply chain network's efficiency.</p>
                </section>
            </div>
        `
    },
    terms: {
        title: "Terms of Service",
        content: `
            <div class="space-y-6 text-slate-600 dark:text-slate-400">
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">1. Service Agreement</h3>
                    <p>By engaging with Royal Express Cargo, you enter into a partnership defined by excellence. We provide comprehensive logistics management, subject to global shipping regulations and our internal safety protocols.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">2. Cargo Liability</h3>
                    <p>While we handle every parcel with elite care, we offer various insurance tiers for high-value cargo. Our standard liability is governed by the Hague-Visby Rules for maritime and the Montreal Convention for air freight.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">3. Prohibited Goods</h3>
                    <p>Clients are responsible for ensuring all shipments comply with international law. We strictly prohibit the transport of hazardous materials without prior documentation and specialized handling agreements.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">4. Payment & Tariffs</h3>
                    <p>Our custom tariff structures are transparent and verifiable. Payments are due upon invoice issuance unless a prior corporate credit agreement is established.</p>
                </section>
            </div>
        `
    },
    security: {
        title: "Security Standards",
        content: `
            <div class="space-y-6 text-slate-600 dark:text-slate-400">
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">1. Physical Fortress</h3>
                    <p>Our global hubs are secured with 24/7 biometric access controls, thermal surveillance, and elite security personnel to ensure the safety of your high-value inventory.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">2. Digital Encryption</h3>
                    <p>All platform-level communications are hardened with TLS 1.3 encryption. We employ multi-factor authentication (MFA) across all staff and partner portals to prevent unauthorized access.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">3. Verifiable Custody</h3>
                    <p>Our proprietary Proof of Delivery (POD) system utilizes biometric signatures and GPS-stamped verification, ensuring an unbreakable chain of custody for every shipment.</p>
                </section>
                <section>
                    <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">4. Compliance Audits</h3>
                    <p>Royal Express Cargo maintains ISO 27001 and TAPA TSR compliance, undergoing quarterly external audits to maintain our status as an industry leader in secure logistics.</p>
                </section>
            </div>
        `
    }
};

type LegalDocType = keyof typeof LEGAL_CONTENT;

interface LegalContextType {
    selectedDoc: LegalDocType | null;
    setSelectedDoc: (doc: LegalDocType | null) => void;
}

const LegalContext = createContext<LegalContextType | undefined>(undefined);

export const LegalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [selectedDoc, setSelectedDoc] = useState<LegalDocType | null>(null);

    return (
        <LegalContext.Provider value={{ selectedDoc, setSelectedDoc }}>
            {children}
        </LegalContext.Provider>
    );
};

export const useLegal = () => {
    const context = useContext(LegalContext);
    if (context === undefined) {
        throw new Error('useLegal must be used within a LegalProvider');
    }
    return context;
};
