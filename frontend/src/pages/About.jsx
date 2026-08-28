import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Truck, 
  Wrench, 
  Award, 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero Strip */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600]">
          About Khan Japan Motors
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white font-display">
          Sahiwal's Pioneer in Certified Japanese Imports
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Founded with a passion for Japanese engineering and uncompromising integrity, Khan Japan Motors provides automotive buyers with authentic Japanese auction-graded vehicles, fully transparent documentation, and nationwide delivery.
        </p>
      </div>

      {/* Story & Values Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-2xl font-bold text-white font-display">
            Direct Access to Premier Japanese Auctions
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We bypass middlemen and unverified third parties by participating directly in premier Japanese auction houses including USS Tokyo, USS Nagoya, CAA, and TAA. Every vehicle brought to our Sahiwal showroom is thoroughly inspected, verified for genuine mileage, and imported with complete legal custom duties.
          </p>
          <div className="space-y-3 text-xs text-slate-200">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111218] border border-[#20222D]">
              <CheckCircle2 className="w-4 h-4 text-[#E10600] flex-shrink-0" />
              <span>Original Japanese Auction Sheet guaranteed with every car</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111218] border border-[#20222D]">
              <CheckCircle2 className="w-4 h-4 text-[#E10600] flex-shrink-0" />
              <span>Non-accidental & genuine low mileage units only</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111218] border border-[#20222D]">
              <CheckCircle2 className="w-4 h-4 text-[#E10600] flex-shrink-0" />
              <span>Complete legal tax clearance and excise support</span>
            </div>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden bg-black border border-[#232532] shadow-2xl h-[380px]">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
            alt="Khan Japan Motors Showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-white font-bold text-base block font-display">Khan Japan Motors Showroom</span>
            <span className="text-xs text-slate-400">Sahiwal, Punjab, Pakistan</span>
          </div>
        </div>
      </div>

      {/* Core Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
        <div className="p-6 rounded-2xl bg-[#101117] border border-[#1E202B]">
          <Truck className="w-8 h-8 text-[#E10600] mb-3" />
          <h4 className="text-white font-bold text-sm">Nationwide Delivery</h4>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
            Fast, secure vehicle carrier transport to Lahore, Islamabad, Karachi, Multan, Faisalabad, Peshawar, and remote districts.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-[#101117] border border-[#1E202B]">
          <Wrench className="w-8 h-8 text-[#E10600] mb-3" />
          <h4 className="text-white font-bold text-sm">Free 1st Month Service</h4>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
            Every customer gets a free 30-day comprehensive checkup, fluid scan, and computerized diagnostic check at our facility.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-[#101117] border border-[#1E202B]">
          <ShieldCheck className="w-8 h-8 text-[#E10600] mb-3" />
          <h4 className="text-white font-bold text-sm">Transparent Deals</h4>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
            No hidden fees or altered documents. What you see on the auction sheet is what you get in your garage.
          </p>
        </div>
      </div>

    </div>
  );
}
