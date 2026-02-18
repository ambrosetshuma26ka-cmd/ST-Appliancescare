import React from 'react';
import { Lock, Eye, Server, Shield } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* HERO */}
      <div className="relative bg-deep-blue py-20 overflow-hidden border-b-4 border-neon-blue">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <Shield className="w-16 h-16 text-neon-blue mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            PRIVACY <span className="text-neon-blue">POLICY</span>
          </h1>
          <p className="text-xl text-blue-200 font-light">
            Compliance with the POPI Act.
          </p>
        </div>
      </div>

      {/* DOCUMENT */}
      <div className="max-w-4xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-100">
            
            <p className="text-slate-500 mb-8 italic">
                ST Appliances Care ("we", "us", or "our") is committed to protecting your personal information in accordance with the Protection of Personal Information Act (POPIA) of South Africa.
            </p>

            <PolicySection icon={<Eye />} title="1. Information We Collect">
                <p className="text-slate-600 mb-2">We collect only the information reasonably necessary to provide our repair services:</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-1">
                    <li><strong>Personal Identifiers:</strong> Name, Surname.</li>
                    <li><strong>Contact Details:</strong> Phone number, Email address (e.g., info@stappliancescare.co.za).</li>
                    <li><strong>Location Data:</strong> Physical address for technician call-outs.</li>
                    <li><strong>Device Info:</strong> Appliance details (Brand, Model, Fault description).</li>
                </ul>
            </PolicySection>

            <PolicySection icon={<Server />} title="2. How We Use Your Information">
                <p className="text-slate-600">Your data is processed for the following specific purposes:</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-2 mt-2">
                    <li>To schedule appointments and dispatch technicians to your premises.</li>
                    <li>To issue quotations, invoices, and warranty documents.</li>
                    <li>To communicate regarding the status of your repair.</li>
                    <li>To improve our website functionality via anonymous analytics.</li>
                </ul>
            </PolicySection>

            <PolicySection icon={<Lock />} title="3. Data Security & Retention">
                <p className="text-slate-600">
                    We employ reasonable technical and organizational measures to secure your personal information against unauthorized access, loss, or damage. We retain your service records for a period reasonably necessary to honor warranties and comply with tax laws (SARS requirements).
                </p>
            </PolicySection>

            <PolicySection icon={<Shield />} title="4. Sharing of Information">
                <p className="text-slate-600">
                    We <strong>do not</strong> sell your personal information. Data is only shared with:
                </p>
                <ul className="list-disc pl-5 text-slate-600 mt-2">
                    <li><strong>Our Technicians:</strong> Strictly for the purpose of fulfilling the service request.</li>
                    <li><strong>Legal Authorities:</strong> If required by law or subpoena.</li>
                </ul>
            </PolicySection>

            <div className="mt-12 p-6 bg-slate-100 rounded-xl">
                <h4 className="font-bold text-deep-blue mb-2">Contact Information Officer</h4>
                <p className="text-slate-600 text-sm">
                    If you have questions about this policy or wish to exercise your rights to access/delete your data, please contact us at:<br/>
                    <strong className="text-neon-blue">info@stappliancescare.co.za</strong>
                </p>
            </div>

        </div>
      </div>
    </div>
  );
};

const PolicySection = ({ icon, title, children }) => (
    <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
            <div className="text-neon-blue">{React.cloneElement(icon, { size: 28 })}</div>
            <h2 className="text-xl font-bold text-slate-800 uppercase tracking-wide">{title}</h2>
        </div>
        <div className="pl-10 leading-relaxed text-sm md:text-base">
            {children}
        </div>
    </div>
);

export default PrivacyPolicy;