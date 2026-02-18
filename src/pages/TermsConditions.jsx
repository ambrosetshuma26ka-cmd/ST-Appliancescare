import React from 'react';
import { FileText, ShieldAlert, Banknote, CheckCircle, AlertTriangle } from 'lucide-react';

const TermsConditions = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* HERO SECTION */}
      <div className="relative bg-deep-blue py-20 overflow-hidden border-b-4 border-neon-green">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <FileText className="w-16 h-16 text-neon-green mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            TERMS & <span className="text-neon-green">CONDITIONS</span>
          </h1>
          <p className="text-xl text-blue-200 font-light">
            Transparent rules for professional service.
          </p>
        </div>
      </div>

      {/* CONTENT CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-100">
            
            {/* 1. SERVICE CALL OUT FEE */}
            <Section title="1. Service Call-Out Fee & Assessment">
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl mb-6">
                    <div className="flex items-start gap-4">
                        <Banknote className="text-blue-600 w-8 h-8 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold text-blue-900 text-lg">Standard Fee: R600.00</h4>
                            <p className="text-blue-800 text-sm mt-1">
                                A standard call-out fee of <strong>R600.00</strong> is applicable to all bookings. This fee covers the technician's time, travel, and professional diagnostic assessment of the appliance.
                            </p>
                        </div>
                    </div>
                </div>
                <ul className="space-y-3 text-slate-600 list-disc pl-5">
                    <li>The call-out fee is <strong>payable immediately</strong> upon the technician's arrival or diagnosis.</li>
                    <li>
                        <span className="text-green-600 font-bold">FEE WAIVER:</span> If you accept the repair quote provided by the technician, the R600.00 call-out fee is <strong className="uppercase">waived completely</strong>. You only pay for the repair labor and parts.
                    </li>
                    <li>If the quote is rejected, or if the appliance is deemed unrepairable/uneconomical to repair, the R600.00 fee remains payable.</li>
                </ul>
            </Section>

            <Divider />

            {/* 2. QUOTATIONS */}
            <Section title="2. Quotations & Estimates">
                <p className="text-slate-600 mb-4">
                    All quotes are valid for 7 days from the date of issue. Quotes include labor and parts. While we strive for accuracy, additional faults may be discovered once work commences. In such cases, a revised quote will be issued for approval before proceeding.
                </p>
            </Section>

            <Divider />

            {/* 3. WARRANTY */}
            <Section title="3. Warranty Policy">
                <div className="flex items-center gap-3 mb-4">
                    <ShieldCheckBadge />
                    <span className="font-bold text-slate-800">6-Month Guarantee on Workmanship & Parts</span>
                </div>
                <p className="text-slate-600 mb-4">
                    We offer a 6-month warranty on all parts replaced and the specific labor associated with that repair.
                </p>
                <h4 className="font-bold text-slate-800 mb-2 text-sm uppercase">Warranty Exclusions:</h4>
                <ul className="space-y-2 text-slate-600 text-sm">
                    <li className="flex items-start gap-2"><AlertTriangle size={16} className="text-orange-500 mt-1" /> Damage caused by power surges, load shedding, or lightning.</li>
                    <li className="flex items-start gap-2"><AlertTriangle size={16} className="text-orange-500 mt-1" /> Tampering or repairs attempted by third parties after our service.</li>
                    <li className="flex items-start gap-2"><AlertTriangle size={16} className="text-orange-500 mt-1" /> Faults unrelated to the specific part/repair we performed.</li>
                </ul>
            </Section>

            <Divider />

            {/* 4. PAYMENTS */}
            <Section title="4. Payment Terms">
                <p className="text-slate-600">
                    Payment is strictly <strong>COD (Cash on Delivery)</strong> or <strong>Immediate EFT</strong> upon completion of the repair. We do not offer credit terms. Parts will not be released or installed without payment confirmation or arrangement.
                </p>
            </Section>

            <Divider />

            {/* 5. LIABILITY */}
            <Section title="5. Limitation of Liability">
                <p className="text-slate-600 mb-4">
                    While utmost care is taken, ST Appliances Care shall not be held liable for:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
                    <li>Loss of food due to fridge/freezer failure.</li>
                    <li>Damage to clothing due to washing machine faults.</li>
                    <li>Water damage resulting from pre-existing plumbing faults or appliance failure before our arrival.</li>
                    <li>Any consequential loss or damage arising from the appliance fault.</li>
                </ul>
            </Section>

        </div>
        
        <p className="text-center text-slate-400 mt-8 text-sm">
            Last Updated: February 2026 | ST Appliances Care
        </p>
    </div>
    </div>
  );
};

/* Sub-components for clean code */
const Section = ({ title, children }) => (
    <div className="mb-8">
        <h3 className="text-2xl font-bold text-deep-blue mb-4 flex items-center gap-2">
            {title}
        </h3>
        <div className="leading-relaxed">
            {children}
        </div>
    </div>
);

const Divider = () => <div className="h-px bg-gray-200 my-8"></div>;

const ShieldCheckBadge = () => (
    <div className="bg-green-100 p-2 rounded-full text-green-600">
        <CheckCircle size={20} />
    </div>
);

export default TermsConditions;