import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Gauge, 
  Fuel, 
  Settings2, 
  Calendar, 
  MapPin, 
  MessageSquare, 
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

// Format PKR into Lacs / Crores
export const formatPKR = (amount) => {
  if (!amount) return 'PKR 0';
  if (amount >= 10000000) {
    const crores = (amount / 10000000).toFixed(2);
    return `PKR ${crores} Crore`;
  }
  if (amount >= 100000) {
    const lacs = (amount / 100000).toFixed(2);
    return `PKR ${lacs} Lac`;
  }
  return `PKR ${amount.toLocaleString()}`;
};

export default function CarCard({ car }) {
  const isSold = car.status === 'sold';
  const isReserved = car.status === 'reserved';
  const coverImage = car.coverImage || (car.images && car.images[0]?.url) || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80';

  const whatsappMessage = encodeURIComponent(
    `Hello Khan Japan Motors, I am interested in this vehicle:\n*${car.title}*\nPrice: ${formatPKR(car.price)}\nLink: ${window.location.origin}/car/${car._id}`
  );

  return (
    <div className={`group relative rounded-2xl bg-[#111217] border transition-all duration-300 flex flex-col overflow-hidden ${
      isSold 
        ? 'border-[#2D1515] opacity-90 hover:border-[#E10600]/50' 
        : 'border-[#222430] hover:border-[#E10600]/60 hover:shadow-[0_10px_30px_rgba(225,6,0,0.15)] hover:-translate-y-1'
    }`}>
      
      {/* SOLD Diagonal Ribbon */}
      {isSold && (
        <div className="sold-ribbon-wrapper">
          <div className="sold-ribbon">
            SOLD
          </div>
        </div>
      )}

      {/* RESERVED Badge */}
      {isReserved && (
        <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-lg bg-amber-500/90 backdrop-blur-sm text-black font-extrabold text-xs tracking-wider uppercase shadow-md">
          RESERVED
        </div>
      )}

      {/* FEATURED / GRADE Badge */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {car.featured && !isSold && !isReserved && (
          <span className="px-2.5 py-1 rounded-md bg-[#E10600] text-white font-extrabold text-[10px] tracking-wider uppercase shadow-red-sm flex items-center gap-1 w-fit">
            <Sparkles className="w-3 h-3" />
            Featured
          </span>
        )}
        {car.isOnePrice && !isSold && (
          <span className="px-2 py-0.5 rounded-md bg-emerald-600/90 text-white font-bold text-[10px] shadow-sm w-fit uppercase tracking-wider">
            Fixed Price
          </span>
        )}
        {car.auctionGrade && (
          <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-amber-300 font-bold text-[10px] border border-amber-500/30 w-fit">
            Grade {car.auctionGrade}
          </span>
        )}
      </div>

      {/* Thumbnail */}
      <Link to={`/car/${car._id}`} className="relative h-52 w-full overflow-hidden bg-[#0A0A0C] block">
        <img
          src={coverImage}
          alt={car.title}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            isSold ? 'grayscale-[30%]' : ''
          }`}
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111217] via-transparent to-black/30"></div>
        
        {/* City & Condition Strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-slate-300 font-medium">
          <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-md">
            <MapPin className="w-3 h-3 text-[#E10600]" />
            {car.registrationCity || 'Unregistered'}
          </span>
          <span className="bg-[#E10600]/20 text-[#FF4D47] border border-[#E10600]/30 px-2 py-0.5 rounded-md font-semibold">
            {car.condition || 'Fresh Import'}
          </span>
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <Link to={`/car/${car._id}`}>
            <h3 className="text-base font-bold text-white group-hover:text-[#E10600] transition-colors line-clamp-1 font-display">
              {car.title}
            </h3>
          </Link>

          {/* Key Specs Pills Grid */}
          <div className="grid grid-cols-3 gap-2 my-3 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#181A22] border border-[#262835]">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{car.year}</span>
            </div>
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#181A22] border border-[#262835]">
              <Gauge className="w-3.5 h-3.5 text-slate-400" />
              <span>{(car.mileageKm || 0).toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#181A22] border border-[#262835]">
              <Fuel className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate">{car.fuelType}</span>
            </div>
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#181A22] border border-[#262835]">
              <Settings2 className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate">{car.transmission}</span>
            </div>
            <div className="col-span-2 flex items-center justify-between p-1.5 rounded-lg bg-[#181A22] border border-[#262835]">
              <span className="text-slate-400">Engine:</span>
              <span className="font-semibold text-white">{car.engineCc} cc</span>
            </div>
          </div>
        </div>

        {/* Price & Action Area */}
        <div className="pt-3 border-t border-[#1F212D] flex items-center justify-between gap-2 mt-auto">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
              {isSold ? 'Final Sold Price' : 'Asking Price'}
            </span>
            <span className="text-lg font-black text-white group-hover:text-[#FF2A22] transition-colors">
              {formatPKR(isSold && car.soldDetails?.soldPrice ? car.soldDetails.soldPrice : car.price)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* WhatsApp Quick Inquiry */}
            {!isSold && (
              <a
                href={`https://wa.me/923046638500?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 transition-all"
                title="WhatsApp Inquiry"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            )}

            {/* Main Action Button */}
            {isSold ? (
              <Link
                to={`/car/${car._id}`}
                className="px-3.5 py-2 rounded-xl bg-[#221010] text-rose-400/80 border border-rose-900/40 text-xs font-bold cursor-pointer hover:text-white transition-colors"
              >
                View Sold Details
              </Link>
            ) : (
              <Link
                to={`/car/${car._id}`}
                className="px-4 py-2 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(225,6,0,0.3)] flex items-center gap-1.5"
              >
                <span>View Car</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
