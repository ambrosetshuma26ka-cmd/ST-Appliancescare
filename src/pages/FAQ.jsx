import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, HelpCircle, Banknote, Wrench, ShieldCheck, MapPin, MessageCircle } from 'lucide-react';

const FAQ = () => {
  // State to track which question is open (null means all closed)
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      category: "Pricing & Payments",
      icon: <Banknote className="text-neon-green" />,
      questions: [
        {
          q: "How does the Call-Out Fee work?",
          a: "We charge a standard **R400 Call-Out Fee**. This covers the technician's travel, time, and advanced diagnostics to find the exact fault. \n\n**THE GOOD NEWS:** If you accept our repair quote, this fee is **waived completely**. You only pay for the repair!"
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept Cash, EFT (Instant), and Card Payments. Payment information may be provided on invoices or quotations."
        },
        {
          q: "Do you give quotes over the phone?",
          a: "We can give an *estimate* based on your description, but a final quote requires a physical inspection. Photos of the model number sent via WhatsApp help us give you a more accurate price range beforehand."
        }
      ]
    },
    {
      category: "Services & Warranty",
      icon: <Wrench className="text-neon-blue" />,
      questions: [
        {
          q: "Do you repair Gas Stoves?",
          a: "Yes! We are fully certified to repair both **Gas and Electric** stoves and ovens. We handle gas leaks, ignition problems, and element replacements."
        },
        {
          q: "Is there a warranty on repairs?",
          a: "Absolutely. We offer a **6-month guarantee** on all workmanship and parts. If the *same part* fails within that period, we replace it for free."
        },
        {
          q: "Do you fix small appliances?",
          a: "Yes, we repair microwaves, rice cookers, air fryers, and electric kettles. However, for smaller items, it is often more cost-effective to bring them to our workshop rather than booking a call-out."
        }
      ]
    },
    {
      category: "Coverage & Logistics",
      icon: <MapPin className="text-purple-500" />,
      questions: [
        {
          q: "What areas do you service?",
          a: "We cover the entire **Gauteng region**, including Johannesburg, Sandton, Midrand, Pretoria, Centurion, Roodepoort, and Edenvale."
        },
        {
          q: "How quickly can you come out?",
          a: "We strive for **Same-Day Service** if you book before 10:00 AM. Otherwise, we will schedule you for the very next available slot, usually within 24 hours."
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col w-full bg-slate-50 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <div className="relative aggressive-blue-bg py-20 overflow-hidden border-b-4 border-neon-green">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block p-4 bg-white/10 rounded-full mb-6 backdrop-blur-md border border-white/20">
             <HelpCircle size={48} className="text-neon-green" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            COMMON <span className="text-neon-green">QUESTIONS</span>
          </h1>
          <p className="text-xl text-blue-100 font-light">
            Everything you need to know about our process, pricing, and guarantees.
          </p>
        </div>
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="max-w-5xl mx-auto px-4 py-16 -mt-10 relative z-20">
        
        {/* Loop through Categories */}
        {faqs.map((section, catIndex) => (
          <div key={catIndex} className="mb-12">
            
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-6 ml-2">
              <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100">
                {section.icon}
              </div>
              <h2 className="text-2xl font-bold text-deep-blue">{section.category}</h2>
            </div>

            {/* Questions Grid */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              {section.questions.map((item, qIndex) => {
                // Generate a unique ID for the toggle state
                const globalIndex = `${catIndex}-${qIndex}`;
                const isOpen = openIndex === globalIndex;

                return (
                  <div key={qIndex} className="border-b border-gray-100 last:border-0">
                    <button 
                      onClick={() => toggleFAQ(globalIndex)}
                      className={`w-full text-left px-6 py-5 flex justify-between items-center transition-colors duration-300 ${isOpen ? 'bg-blue-50/50' : 'hover:bg-slate-50'}`}
                    >
                      <span className={`font-bold text-lg ${isOpen ? 'text-neon-blue' : 'text-slate-700'}`}>
                        {item.q}
                      </span>
                      {isOpen ? <ChevronUp className="text-neon-green" /> : <ChevronDown className="text-slate-400" />}
                    </button>
                    
                    {/* Animated Content */}
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="px-6 pb-6 pt-2 text-slate-600 leading-relaxed whitespace-pre-line border-l-4 border-neon-green ml-6 mb-4">
                        {item.a}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* 3. CALL-OUT FEE EXPLAINER BOX */}
        <div className="bg-deep-blue rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green opacity-10 blur-[80px] rounded-full"></div>
           
           <div className="relative z-10">
             <ShieldCheck size={48} className="text-neon-green mx-auto mb-6" />
             <h2 className="text-3xl font-bold text-white mb-4">Why is there a Call-Out Fee?</h2>
             <p className="text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
               Appliances are complex. The fee covers the technician's transport, insurance, and the expertise required to strip the machine and diagnose the issue accurately. 
             </p>
             <div className="inline-block bg-white/10 border border-white/20 rounded-xl px-8 py-4 backdrop-blur-md">
                <span className="text-white font-bold block mb-1">Remember:</span>
                <span className="text-neon-green font-bold text-lg">It is FREE if you accept the repair!</span>
             </div>
           </div>
        </div>

      </div>

      {/* 4. STILL HAVE QUESTIONS? */}
      <div className="bg-white py-16 border-t border-gray-100">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-deep-blue mb-6">Still have questions?</h2>
            <div className="flex justify-center gap-4">
               <Link to="/contact" className="px-8 py-3 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition">
                  Email Us
               </Link>
               <a href="https://wa.me/27614837013" className="px-8 py-3 bg-[#25D366] text-white font-bold rounded-lg hover:bg-[#20b858] transition flex items-center gap-2 shadow-lg shadow-green-200">
                  <MessageCircle size={20} />
                  WhatsApp Now
               </a>
            </div>
         </div>
      </div>

    </div>
  );
};

export default FAQ;