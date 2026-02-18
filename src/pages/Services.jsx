import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Zap, ThermometerSnowflake, ShieldCheck, Banknote, Droplets } from 'lucide-react';

const Services = () => {
  const brands = [
    'aeg', 'beko', 'bitzer', 'bosch', 'defy', 'electrolux', 
    'ge', 'haier', 'hisense', 'kic', 'lg', 'miele', 
    'oven', 'samsung', 'smeg', 'speedqueen', 'tecumesh', 'whirlpool'
  ];

  return (
    <div className="flex flex-col w-full bg-slate-50">
      
      {/* 1. HERO SECTION */}
      <div className="relative aggressive-blue-bg py-24 overflow-hidden border-b-4 border-neon-green">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl tracking-tight">
            TECHNICAL <span className="text-neon-green">MASTERY</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed">
            We don't just swap parts. We diagnose the <strong className="text-neon-green">root cause</strong> of every fault.
          </p>
        </div>
      </div>

      {/* 2. INFINITE BRAND SLIDER */}
      <div className="bg-white py-12 border-b border-gray-200 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 mb-6">
            <p className="text-center text-slate-400 font-bold text-xs uppercase tracking-[0.3em]">
                Authorized Service Agents For
            </p>
        </div>
        
        <div className="relative flex overflow-x-hidden group">
            <div className="absolute top-0 bottom-0 left-0 w-24 z-10 bg-gradient-to-r from-white to-transparent"></div>
            <div className="absolute top-0 bottom-0 right-0 w-24 z-10 bg-gradient-to-l from-white to-transparent"></div>

            <div className="flex animate-scroll whitespace-nowrap group-hover:[animation-play-state:paused]">
                {brands.map((brand, index) => (
                    <div key={`a-${index}`} className="mx-8 w-32 flex items-center justify-center">
                        <img 
                            src={`/assets/images/${brand}.png`} 
                            alt={brand} 
                            className="max-h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300"
                            onError={(e) => {e.target.style.display='none'}}
                        />
                    </div>
                ))}
                {brands.map((brand, index) => (
                    <div key={`b-${index}`} className="mx-8 w-32 flex items-center justify-center">
                        <img 
                            src={`/assets/images/${brand}.png`} 
                            alt={brand} 
                            className="max-h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300"
                            onError={(e) => {e.target.style.display='none'}}
                        />
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 3. PRICING BANNER */}
      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-deep-blue text-white rounded-2xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
           <div className="flex items-center gap-6">
              <div className="p-4 bg-neon-green/20 rounded-full text-neon-green">
                <Banknote size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Transparent Pricing</h3>
                <p className="text-blue-200">Standard Call-Out Fee</p>
              </div>
           </div>
           
           <div className="flex items-center gap-6 bg-white/5 px-8 py-4 rounded-xl border border-white/10">
              <div className="text-center border-r border-gray-500 pr-6">
                 <span className="block text-4xl font-bold text-neon-green">R600</span>
              </div>
              <div>
                 <p className="font-bold text-white text-lg">Waived Completely</p>
                 <p className="text-sm text-gray-400">if you accept the repair quote.</p>
              </div>
           </div>
        </div>
      </div>

      {/* 4. MAIN SERVICE CATEGORIES */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        
        {/*  */}
        
        {/* Category: Refrigeration */}
        <ServiceSection 
           title="Refrigeration & Cooling" 
           subtitle="Domestic & Commercial Cold Chain"
           icon={<ThermometerSnowflake className="text-white" />}
           color="bg-blue-600"
        >
           <ServiceCard 
             title="Fridges & Freezers" 
             list={[
                "Not cooling (Compressor failure)", 
                "Excessive ice buildup (Defrost heater)", 
                "Leaking water on floor", 
                "Regassing (R134a/R600a)", 
                "Thermostat & Sensor calibration",
                "Door seal replacements",
                "Constant clicking sounds (Relay)"
             ]}
             image="assets/images/fridge.png"
           />
           <ServiceCard 
             title="Cold Rooms" 
             list={[
                "Industrial Compressor Overhauls", 
                "Bitzer & Tecumseh Systems", 
                "Condenser fan motor repairs", 
                "Gas leak detection & repair",
                "Digital controller programming",
                "Insulation & Gasket sealing"
             ]}
             image="assets/images/coldroom.png"
           />
        </ServiceSection>

        {/*  */}

        {/* Category: Laundry */}
        <ServiceSection 
           title="Laundry Care" 
           subtitle="Washing & Drying Maintenance"
           icon={<Wrench className="text-white" />}
           color="bg-teal-600"
        >
           <ServiceCard 
             title="Washing Machines" 
             list={[
                "Drum not spinning (Carbon brushes)", 
                "Not draining (Blocked pump)", 
                "Loud bearings during spin cycle", 
                "Door lock jammed / Handle broken",
                "Water inlet valve failure",
                "PC Board / Logic errors"
             ]}
             image="assets/images/washingmachine.png"
           />
           <ServiceCard 
             title="Tumble Dryers" 
             list={[
                "Not heating (Element/Thermostat)", 
                "Drum not turning (Snapped belt)", 
                "Capacitor failure", 
                "Noisy operation",
                "Sensor cleaning & repair",
                "Overheating safety cut-out"
             ]}
             image="assets/images/tumble.png"
           />
        </ServiceSection>

        {/*  */}

        {/* Category: Cooking */}
        <ServiceSection 
           title="Cooking & Heating" 
           subtitle="Gas & Electric Certified"
           icon={<Zap className="text-white" />}
           color="bg-orange-600"
        >
           <ServiceCard 
             title="Stoves & Ovens" 
             list={[
                "Oven not heating (Bake/Grill element)", 
                "Fan motor replacement (Thermofan)", 
                "Gas ignition faults", 
                "Glass door replacement",
                "Selector switch burnout",
                "Temperature regulation issues"
             ]}
             image="assets/images/oven.png"
           />
           <ServiceCard 
             title="Microwaves" 
             list={[
                "Not heating (Magnetron failure)", 
                "Plate not spinning (Turntable motor)", 
                "Sparking inside (Waveguide cover)", 
                "Touchpad/Buttons not working",
                "Door latch & Safety switches",
                "High voltage fuse replacement"
             ]}
             image="assets/images/microwave.png"
           />
        </ServiceSection>

        {/*  */}

        {/* Category: Cleaning (Dishwashers) */}
        <ServiceSection 
           title="Kitchen Cleaning" 
           subtitle="Sanitation & Hydraulics"
           icon={<ShieldCheck className="text-white" />} // Used ShieldCheck as a proxy for 'Cleaning/Protection'
           color="bg-indigo-600"
        >
           <ServiceCard 
             title="Dishwashers" 
             list={[
                "Dishes not cleaning (Spray arms)", 
                "Water pooling at bottom (Drain pump)", 
                "White film on glass (Salt/Rinse aid)", 
                "Leaking from door",
                "Electronic control board failure",
                "Circulation motor blockage"
             ]}
             image="assets/images/dishwasher.png"
           />
           {/* Placeholder for visual balance or related service */}
           <div className="hidden md:flex flex-col justify-center items-center bg-indigo-50/50 rounded-3xl border border-dashed border-indigo-200 p-8 text-center">
                <h3 className="text-xl font-bold text-indigo-900 mb-2">Need Installation?</h3>
                <p className="text-indigo-600">We also install all new appliances professionally.</p>
           </div>
        </ServiceSection>

      </div>

      {/* 5. CTA BANNER */}
      <div className="bg-deep-blue py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-deep-blue to-blue-900"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to fix your appliance?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="bg-neon-green text-deep-blue px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,255,148,0.4)]">
                Book Technician Now
              </Link>
              <a href="https://wa.me/27614837013" className="border-2 border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
                Chat on WhatsApp
              </a>
            </div>
        </div>
      </div>

    </div>
  );
};

/* --- Reusable Components --- */

const ServiceSection = ({ title, subtitle, icon, color, children }) => (
  <div className="mb-24">
     <div className="flex items-center gap-6 mb-10 border-b border-gray-200 pb-4">
        <div className={`p-5 rounded-2xl shadow-xl shadow-gray-200 ${color} transform -rotate-3`}>
            {React.cloneElement(icon, { size: 32 })}
        </div>
        <div>
            <h2 className="text-3xl font-extrabold text-slate-800">{title}</h2>
            <p className="text-slate-500 font-medium text-lg">{subtitle}</p>
        </div>
     </div>
     <div className="grid md:grid-cols-2 gap-10">
        {children}
     </div>
  </div>
);

const ServiceCard = ({ title, list, image }) => (
  <div className="group bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl hover:border-neon-blue transition-all duration-300 overflow-hidden flex flex-col md:flex-row h-full">
     {/* Image Side */}
     <div className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden relative">
        <div className="absolute inset-0 bg-deep-blue/20 group-hover:bg-transparent transition-colors z-10"></div>
        <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
     </div>
     
     {/* Content Side */}
     <div className="p-8 md:w-3/5 flex flex-col justify-center bg-white">
        <h3 className="text-xl font-bold text-deep-blue mb-4 group-hover:text-neon-blue transition-colors">{title}</h3>
        <ul className="space-y-3">
            {list.map((item, idx) => (
                <li key={idx} className="flex items-start text-sm text-slate-600 font-medium">
                    <ShieldCheck className="w-5 h-5 text-neon-green mr-3 mt-0.5 flex-shrink-0" />
                    {item}
                </li>
            ))}
        </ul>
     </div>
  </div>
);

export default Services;