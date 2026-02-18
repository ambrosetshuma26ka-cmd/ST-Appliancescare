import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Swal from 'sweetalert2';
import axios from 'axios';
import L from 'leaflet';
import { Phone, Mail, MapPin, Upload, Search, Loader2, Banknote } from 'lucide-react';

// Fix Leaflet Default Icon Issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const Contact = () => {
  const brands = [
    'aeg', 'beko', 'bitzer', 'bosch', 'defy', 'electrolux', 
    'ge', 'haier', 'hisense', 'kic', 'lg', 'miele', 
    'oven', 'samsung', 'smeg', 'speedqueen', 'tecumesh', 'whirlpool'
  ];

  // Form State
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', 
    address: '', appliance: 'Washing Machine', 
    brand: '', message: '', file: null
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Map & Address State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [mapPosition, setMapPosition] = useState([-26.2041, 28.0473]); // JHB Default
  const [loadingAddress, setLoadingAddress] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, file: e.target.files[0] }));
  };

  // --- Address Auto-Complete Logic (OpenStreetMap Nominatim) ---
  const handleAddressSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setFormData(prev => ({ ...prev, address: query })); // Update form as they type

    if (query.length > 3) {
      setLoadingAddress(true);
      try {
        // Restricted to South Africa (countrycodes=za)
        const res = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&countrycodes=za&addressdetails=1&limit=5`);
        setSearchResults(res.data);
      } catch (error) {
        console.error("Map Error", error);
      }
      setLoadingAddress(false);
    } else {
      setSearchResults([]);
    }
  };

  const selectAddress = (result) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    setMapPosition([lat, lon]);
    setFormData(prev => ({ ...prev, address: result.display_name }));
    setSearchQuery(result.display_name);
    setSearchResults([]); // Clear dropdown
  };

  // Component to update map view when position changes
  const RecenterMap = ({ coords }) => {
    const map = useMap();
    useEffect(() => {
        map.setView(coords, map.getZoom());
    }, [coords]);
    return null;
  };

  // --- Form Submission ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const data = new FormData();
    Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
    });

    try {
      // POINT THIS TO YOUR XAMPP API URL
      // Assuming you drop the PHP file in the main folder of your cPanel
const response = await axios.post('https://stappliancescare.co.za/submit_contact.php', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.status === 'success') {
        Swal.fire({
            title: 'Request Sent!',
            text: 'We have received your repair request. Expect a call shortly.',
            icon: 'success',
            confirmButtonColor: '#10B981',
            background: '#020617',
            color: '#fff'
        });
        // Reset Form
        setFormData({ name: '', phone: '', email: '', address: '', appliance: 'Washing Machine', brand: '', message: '', file: null });
        setSearchQuery('');
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: 'Could not send request. Please check your connection.',
        icon: 'error',
        confirmButtonColor: '#d33'
      });
      console.error(error);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="flex flex-col w-full bg-slate-50 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <div className="bg-deep-blue py-16 text-center border-b-4 border-neon-green relative overflow-hidden">
        {/* Added carbon fibre effect here too for consistency */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
            CONTACT <span className="text-neon-green">SUPPORT</span>
            </h1>
            <p className="text-blue-200">Book a repair or get a quote in minutes.</p>
        </div>
      </div>

      {/* 2. PRICING BANNER (Inserted as requested) */}
      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 mb-8">
        <div className="bg-deep-blue text-white rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
           <div className="flex items-center gap-6">
              <div className="p-4 bg-neon-green/20 rounded-full text-neon-green">
                <Banknote size={32} />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold">Transparent Pricing</h3>
                <p className="text-blue-200 text-sm md:text-base">Standard Call-Out Fee</p>
              </div>
           </div>
           
           <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 bg-white/5 px-6 md:px-8 py-4 rounded-xl border border-white/10 w-full md:w-auto">
              <div className="text-center md:border-r md:border-gray-500 md:pr-6 w-full md:w-auto pb-4 md:pb-0 border-b border-gray-600 md:border-b-0">
                 <span className="block text-3xl md:text-4xl font-bold text-neon-green">R600</span>
              </div>
              <div className="text-center md:text-left">
                 <p className="font-bold text-white text-lg">Waived Completely</p>
                 <p className="text-sm text-gray-400">if you accept the repair quote.</p>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-2 gap-12">
        
        {/* LEFT COLUMN: INFO & MAP */}
        <div className="space-y-8">
            {/* Contact Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-neon-blue">
                    <Phone className="text-neon-blue mb-2" size={32} />
                    <h3 className="font-bold text-deep-blue">Call / WhatsApp</h3>
                    <p className="text-slate-600">+27 61 483 7013</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-neon-green">
                    <Mail className="text-neon-green mb-2" size={32} />
                    <h3 className="font-bold text-deep-blue">Email Support</h3>
                    <p className="text-slate-600 text-sm">support@st-appliances.co.za</p>
                </div>
            </div>

            {/* MAP SECTION */}
            <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-200 h-[400px] relative z-0">
                <MapContainer center={mapPosition} zoom={13} scrollWheelZoom={false} className="h-full w-full rounded-xl">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={mapPosition}>
                        <Popup>
                            Our Technicians cover this area <br /> and surrounding suburbs.
                        </Popup>
                    </Marker>
                    <RecenterMap coords={mapPosition} />
                </MapContainer>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-slate-500">
                <MapPin size={16} />
                <span>Map centered on selected address. We prioritize Gauteng service areas.</span>
            </div>
        </div>

        {/* RIGHT COLUMN: THE FORM */}
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 relative">
            <h2 className="text-3xl font-bold text-deep-blue mb-6">Book a Technician</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Your Name</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 outline-none focus:border-neon-blue focus:ring-2 focus:ring-blue-100 transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                        <input type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 outline-none focus:border-neon-blue focus:ring-2 focus:ring-blue-100 transition" />
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 outline-none focus:border-neon-blue focus:ring-2 focus:ring-blue-100 transition" />
                </div>

                {/* Address Search with Autocomplete */}
                <div className="relative">
                    <label className="block text-sm font-bold text-slate-700 mb-1">Physical Address</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            name="address" 
                            required 
                            placeholder="Start typing your address..." 
                            value={searchQuery} 
                            onChange={handleAddressSearch}
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 pl-10 outline-none focus:border-neon-blue focus:ring-2 focus:ring-blue-100 transition" 
                        />
                        {loadingAddress && <Loader2 className="absolute right-3 top-3.5 animate-spin text-neon-blue" size={18} />}
                    </div>

                    {/* Autocomplete Dropdown */}
                    {searchResults.length > 0 && (
                        <ul className="absolute z-50 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-xl max-h-60 overflow-y-auto">
                            {searchResults.map((result, idx) => (
                                <li 
                                    key={idx} 
                                    onClick={() => selectAddress(result)}
                                    className="px-4 py-3 hover:bg-blue-50 cursor-pointer text-sm text-slate-700 border-b border-gray-100 last:border-0"
                                >
                                    {result.display_name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Device Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Appliance Type</label>
                        <select name="appliance" value={formData.appliance} onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 outline-none focus:border-neon-blue">
                            <option>Washing Machine</option>
                            <option>Fridge / Freezer</option>
                            <option>Tumble Dryer</option>
                            <option>Stove / Oven</option>
                            <option>Dishwasher</option>
                            <option>TV</option>
                            <option>Microwave</option>
                            <option>Geyser</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Brand (Optional)</label>
                        <input type="text" name="brand" placeholder="e.g. Samsung" value={formData.brand} onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 outline-none focus:border-neon-blue" />
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Describe the Issue</label>
                    <textarea name="message" rows="3" value={formData.message} onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 outline-none focus:border-neon-blue" placeholder="e.g. It is making a loud noise during spin cycle"></textarea>
                </div>

                {/* File Upload */}
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center hover:bg-slate-50 transition cursor-pointer relative">
                    <input type="file" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <Upload className="mx-auto text-slate-400 mb-2" />
                    <p className="text-sm text-slate-500">
                        {formData.file ? <span className="text-neon-green font-bold">{formData.file.name}</span> : "Upload a photo of the appliance (Optional)"}
                    </p>
                </div>

                {/* Submit Button */}
                <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-deep-blue to-blue-800 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all flex justify-center items-center gap-2">
                    {isSubmitting ? (
                        <>Processing...</>
                    ) : (
                        <>Submit Request</>
                    )}
                </button>
            </form>
        </div>
      </div>

      {/* 3. BRAND STRIP (Including Speedqueen) */}
      <div className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">We Repair All Major Brands</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-70">
                {brands.map((brand) => (
                    <img 
                        key={brand}
                        src={`/assets/images/${brand}.png`} 
                        alt={brand} 
                        className="h-8 md:h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                        onError={(e) => {e.target.style.display='none'}}
                    />
                ))}
            </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;