import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ThermometerSnowflake, Zap, ArrowRight, ShieldAlert, CheckCircle, MapPin } from 'lucide-react';

const Home = () => {
  const brands = [
    'aeg', 'beko', 'bitzer', 'bosch', 'defy', 'electrolux', 
    'ge', 'haier', 'hisense', 'kic', 'lg', 'miele', 
    'samsung', 'smeg', 'speedqueen', 'tecumesh', 'whirlpool'
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      
      {/* 1. HERO SECTION - ROYAL BLUE */}
      {/* Changed bg-deep-blue to aggressive-blue-bg for that dynamic royal feel */}
      <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden aggressive-blue-bg">
        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 z-0"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1 border border-white/30 rounded-full bg-white/10 backdrop-blur-md mb-8 shadow-lg">
             <span className="text-neon-green font-bold tracking-widest text-xs md:text-sm uppercase drop-shadow-md">
               Serving Johannesburg & Pretoria
             </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-8 drop-shadow-2xl">
            EXPERT REPAIRS<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-cyan-300 filter drop-shadow-lg">
              ZERO HASSLE
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-blue-50 max-w-3xl mx-auto mb-12 font-light leading-relaxed drop-shadow-md">
            We specialize in fixing <strong className="text-white font-bold border-b-2 border-neon-green">Fridges, Washing Machines, Stoves & TVs</strong>. 
            Same-day service for urgent breakdowns.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-neon-green text-deep-blue font-bold text-lg rounded-xl hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,255,148,0.4)] flex items-center justify-center gap-2">
              <Wrench size={20} /> Book Repair Now
            </Link>
            <Link to="/services" className="w-full sm:w-auto px-8 py-4 border-2 border-white/20 text-white font-bold text-lg rounded-xl hover:bg-white/10 transition backdrop-blur-sm">
              View Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* 2. BRANDS MARQUEE - WHITE */}
      <div className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-slate-400 font-bold text-xs uppercase tracking-widest mb-8">Trusted by owners of</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-8 md:gap-x-16 items-center opacity-60">
            {brands.map((brand) => (
              <img 
                key={brand}
                src={`/assets/images/${brand}.png`} 
                alt={brand} 
                className="h-8 md:h-10 w-auto object-contain hover:opacity-100 hover:scale-110 transition-all duration-300 grayscale hover:grayscale-0"
                onError={(e) => {e.target.style.display='none'}}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 3. COMMON FAULTS - MINT GREEN SECTION (Readable) */}
      <div className="py-20 bg-soft-green border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-deep-blue">Is Your Appliance Acting Up?</h2>
                <p className="text-emerald-700 mt-2 font-medium">We diagnose and fix these common issues daily.</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
                <FaultCard title="Fridge Not Cooling" desc="Warm freezer? Clicking sounds? We check compressors and gas levels." />
                <FaultCard title="Washer Not Spinning" desc="Clothes wet? Loud noises? Usually a pump, belt, or motor issue." />
                <FaultCard title="Oven Not Heating" desc="Food taking forever? We replace faulty elements and thermostats." />
                <FaultCard title="TV Has No Picture" desc="Sound but no image? We repair backlight and power board faults." />
            </div>
        </div>
      </div>

      {/* 4. MAIN SERVICES GRID - WHITE */}
      <div id="services" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-100 pb-8">
            <div>
                <h2 className="text-4xl md:text-5xl font-bold text-deep-blue mb-2">Technical Services</h2>
                <div className="w-20 h-1.5 bg-neon-blue rounded-full"></div>
            </div>
            <Link to="/services" className="hidden md:flex items-center text-neon-blue font-bold hover:translate-x-2 transition-transform">
                View All Services <ArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<ThermometerSnowflake className="w-8 h-8 text-white" />}
              title="Cold Storage"
              desc="Comprehensive repair for domestic fridges, freezers, and commercial cold rooms."
              features={["Regassing", "Thermostats", "Compressors", "Seals"]}
              bg="bg-blue-600"
            />
            <ServiceCard 
              icon={<Wrench className="w-8 h-8 text-white" />}
              title="Washing & Drying"
              desc="Expert attention for top loaders, front loaders, tumble dryers and dishwashers."
              features={["Pumps", "PC Boards", "Bearings", "Motors"]}
              bg="bg-teal-600"
            />
            <ServiceCard 
              icon={<Zap className="w-8 h-8 text-white" />}
              title="Cooking & Power"
              desc="Safety-first repairs for gas stoves, electric ovens, microwaves and geysers."
              features={["Elements", "Ignition", "Wiring", "Magnetrons"]}
              bg="bg-indigo-600"
            />
          </div>
        </div>
      </div>

      {/* 5. PROCESS SECTION - ROYAL BLUE */}
      <div className="bg-royal-gradient py-20 text-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
         
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-bold text-center mb-16">How We Work</h2>
            <div className="grid md:grid-cols-3 gap-12 text-center">
                <ProcessStep number="1" title="Book a Visit" desc="Call or WhatsApp us. We schedule a time that suits you." />
                <ProcessStep number="2" title="Diagnosis" desc="Our tech inspects the appliance and gives you a quote." />
                <ProcessStep number="3" title="Repair" desc="If you accept, we fix it immediately using quality parts." />
            </div>
         </div>
      </div>

      {/* 6. SERVICE AREAS - MINT GREEN */}
      <div className="py-20 bg-soft-green border-t border-emerald-100">
          <div className="max-w-4xl mx-auto px-4 text-center">
              <MapPin className="w-12 h-12 text-tech-green mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-deep-blue mb-6">Areas We Cover</h2>
              <p className="text-emerald-800 mb-8 font-medium">Our technicians are on the road daily across Gauteng.</p>
              
              <div className="flex flex-wrap justify-center gap-3">
                  {["Sandton", "Midrand", "Randburg", "Roodepoort", "Centurion", "Pretoria East", "Fourways", "Rosebank", "Bedfordview", "Kempton Park"].map((area) => (
                      <span key={area} className="px-4 py-2 bg-white text-emerald-900 rounded-full text-sm font-bold border border-emerald-200 shadow-sm">
                          {area}
                      </span>
                  ))}
                  <span className="px-4 py-2 bg-deep-blue text-white rounded-full text-sm font-semibold border border-deep-blue">
                      + Surrounding Areas
                  </span>
              </div>
          </div>
      </div>

    </div>
  );
};

/* Sub-Components */
const ServiceCard = ({ icon, title, desc, features, bg }) => (
  <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:shadow-2xl hover:shadow-blue-200 transition-all duration-300 group">
    <div className={`w-16 h-16 ${bg} rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-deep-blue mb-3">{title}</h3>
    <p className="text-slate-500 mb-6 text-sm leading-relaxed">{desc}</p>
    <div className="space-y-2">
      {features.map((f, i) => (
        <div key={i} className="flex items-center text-sm font-semibold text-slate-600">
          <CheckCircle className="w-4 h-4 text-neon-green mr-2" />
          {f}
        </div>
      ))}
    </div>
  </div>
);

const FaultCard = ({ title, desc }) => (
    <div className="bg-white p-6 rounded-xl border border-emerald-100 shadow-sm hover:shadow-md hover:border-tech-green transition-all">
        <ShieldAlert className="text-red-500 mb-4 w-8 h-8" />
        <h3 className="font-bold text-deep-blue mb-2">{title}</h3>
        <p className="text-sm text-slate-600">{desc}</p>
    </div>
);

const ProcessStep = ({ number, title, desc }) => (
    <div className="flex flex-col items-center">
        <div className="w-16 h-16 rounded-full border-4 border-neon-green flex items-center justify-center text-2xl font-bold text-deep-blue bg-white shadow-[0_0_20px_#00FF94]">
            {number}
        </div>
        <h3 className="text-xl font-bold mb-2 mt-6">{title}</h3>
        <p className="text-blue-100 text-sm max-w-xs">{desc}</p>
    </div>
);

export default Home;