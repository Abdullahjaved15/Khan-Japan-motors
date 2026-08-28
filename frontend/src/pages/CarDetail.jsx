import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Gauge, 
  Fuel, 
  Settings2, 
  MapPin, 
  ShieldCheck, 
  FileText, 
  Lock, 
  Eye, 
  Phone, 
  MessageSquare, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft, 
  Send,
  AlertCircle,
  Share2,
  ChevronRight
} from 'lucide-react';
import api from '../config/api';
import { useAuth } from '../context/AuthContext';
import CarCard, { formatPKR } from '../components/CarCard';
import DealStarterModal from '../components/DealStarterModal';

export default function CarDetail({ onOpenAuthModal }) {
  const { id } = useParams();
  const { mongoUser, isAdmin } = useAuth();

  const [car, setCar] = useState(null);
  const [similarCars, setSimilarCars] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [dealModalOpen, setDealModalOpen] = useState(false);

  // Guest Quick Inquiry Form
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [guestSubmitting, setGuestSubmitting] = useState(false);
  const [guestSuccess, setGuestSuccess] = useState(false);
  const [guestError, setGuestError] = useState('');

  const fetchCar = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/cars/${id}`);
      if (res.data.success) {
        setCar(res.data.data);
        setSimilarCars(res.data.similarCars || []);
      }
    } catch (err) {
      console.error('Error fetching car:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCar();
    window.scrollTo(0, 0);
  }, [id]);

  const handleStartDeal = () => {
    if (!mongoUser) {
      if (onOpenAuthModal) onOpenAuthModal('login');
      return;
    }
    setDealModalOpen(true);
  };

  const handleGuestSubmit = async (e) => {
    e.preventDefault();
    if (!guestName || !guestPhone) {
      setGuestError('Please enter your name and phone number');
      return;
    }
    setGuestSubmitting(true);
    setGuestError('');
    try {
      const res = await api.post('/deals', {
        carId: car._id,
        customerName: guestName,
        customerPhone: guestPhone,
        message: guestMessage || 'Interested in this vehicle details.',
        inquiryType: 'general_inquiry'
      });
      if (res.data.success) {
        setGuestSuccess(true);
        setGuestName('');
        setGuestPhone('');
        setGuestMessage('');
      }
    } catch (err) {
      setGuestError(err.response?.data?.message || 'Failed to submit inquiry');
    } finally {
      setGuestSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#E10600] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400">Loading Japanese car details...</p>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Car Not Found</h2>
        <p className="text-xs text-slate-400">The vehicle you are looking for may have been removed or updated.</p>
        <Link to="/inventory" className="inline-block px-5 py-2.5 rounded-xl bg-[#E10600] text-white font-bold text-xs">
          Return to Inventory
        </Link>
      </div>
    );
  }

  const isSold = car.status === 'sold';
  const isReserved = car.status === 'reserved';
  const images = car.images && car.images.length > 0
    ? car.images
    : [{ url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80' }];

  const whatsappMessage = encodeURIComponent(
    `Assalam o Alaikum Khan Japan Motors,\nI am interested in this car:\n*${car.title}*\nPrice: ${formatPKR(car.price)}\nLink: ${window.location.href}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/inventory" className="hover:text-white transition-colors">Inventory</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#E10600] font-semibold truncate max-w-xs">{car.title}</span>
      </div>

      {/* Main Vehicle Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Gallery & Specs Sheet */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Gallery View */}
          <div className="space-y-3">
            <div className="relative h-[360px] sm:h-[480px] w-full rounded-3xl overflow-hidden bg-[#0A0A0C] border border-[#232532] shadow-2xl">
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
                <div className="absolute top-4 left-4 z-20 px-4 py-1.5 rounded-xl bg-amber-500 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg">
                  RESERVED
                </div>
              )}

              <img
                src={images[activeImage]?.url || images[0]?.url}
                alt={car.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails Strip */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      activeImage === idx
                        ? 'border-[#E10600] shadow-[0_0_12px_rgba(225,6,0,0.5)]'
                        : 'border-[#222432] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Quick Specs Strip */}
          <div className="p-6 rounded-3xl bg-[#101117] border border-[#1E202B] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] block mb-1">
                  {car.condition || 'Fresh Import'} · {car.brand}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                  {car.title}
                </h1>
              </div>

              {car.auctionGrade && (
                <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Auction Grade {car.auctionGrade}</span>
                </div>
              )}
            </div>

            {/* Key Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#1C1E2A] text-xs">
              <div className="p-3 rounded-2xl bg-[#090A0E] border border-[#1D1F2A]">
                <span className="text-slate-400 text-[10px] uppercase font-semibold block">Model Year</span>
                <span className="text-white font-bold text-sm mt-0.5 block">{car.year}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#090A0E] border border-[#1D1F2A]">
                <span className="text-slate-400 text-[10px] uppercase font-semibold block">Mileage</span>
                <span className="text-white font-bold text-sm mt-0.5 block">{(car.mileageKm || 0).toLocaleString()} km</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#090A0E] border border-[#1D1F2A]">
                <span className="text-slate-400 text-[10px] uppercase font-semibold block">Engine Displacement</span>
                <span className="text-white font-bold text-sm mt-0.5 block">{car.engineCc} cc</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#090A0E] border border-[#1D1F2A]">
                <span className="text-slate-400 text-[10px] uppercase font-semibold block">Transmission</span>
                <span className="text-white font-bold text-sm mt-0.5 block">{car.transmission}</span>
              </div>
            </div>
          </div>

          {/* Full Specifications Table */}
          <div className="p-6 rounded-3xl bg-[#101117] border border-[#1E202B] space-y-4">
            <h3 className="text-base font-bold text-white font-display">Vehicle Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex justify-between p-2.5 rounded-xl bg-[#090A0E] border border-[#181A24]">
                <span className="text-slate-400">Make / Manufacturer</span>
                <span className="font-semibold text-white">{car.brand}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-[#090A0E] border border-[#181A24]">
                <span className="text-slate-400">Model</span>
                <span className="font-semibold text-white">{car.model}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-[#090A0E] border border-[#181A24]">
                <span className="text-slate-400">Fuel Type</span>
                <span className="font-semibold text-white">{car.fuelType}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-[#090A0E] border border-[#181A24]">
                <span className="text-slate-400">Body Type</span>
                <span className="font-semibold text-white">{car.bodyType}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-[#090A0E] border border-[#181A24]">
                <span className="text-slate-400">Exterior Color</span>
                <span className="font-semibold text-white">{car.color}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-[#090A0E] border border-[#181A24]">
                <span className="text-slate-400">Registration Status</span>
                <span className="font-semibold text-white">{car.registrationCity}</span>
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="pt-3 border-t border-[#1C1E2A] space-y-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Showroom Remarks & Overview
                </span>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {car.description}
                </p>
              </div>
            )}

            {/* Features Tags */}
            {car.features && car.features.length > 0 && (
              <div className="pt-3 border-t border-[#1C1E2A] space-y-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Key Features & Equipment
                </span>
                <div className="flex flex-wrap gap-2">
                  {car.features.map((f, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-[#181A24] border border-[#262838] text-[11px] text-slate-200 font-medium flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E10600]" />
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Documents Section */}
          <div className="p-6 rounded-3xl bg-[#101117] border border-[#1E202B] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white font-display">Vehicle Verification Documents</h3>
                <p className="text-xs text-slate-400 mt-0.5">Auction sheets and legal import paperwork</p>
              </div>
              <ShieldCheck className="w-5 h-5 text-[#E10600]" />
            </div>

            {car.documents && car.documents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {car.documents.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#090A0E] border border-[#1D1F2A] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white truncate max-w-[150px]">{doc.title}</h5>
                        <span className="text-[10px] text-slate-400 block">{doc.docType}</span>
                      </div>
                    </div>

                    {doc.isPublic ? (
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#E10600]" />
                        <span>View</span>
                      </a>
                    ) : (
                      <span
                        className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 text-[10px] font-semibold flex items-center gap-1 border border-amber-500/20"
                        title="Private document - only available to clients with active deal requests"
                      >
                        <Lock className="w-3 h-3" />
                        <span>Deal Locked</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#090A0E] border border-[#1D1F2A] text-xs text-slate-400 text-center">
                Auction sheet available upon request at showroom.
              </div>
            )}
          </div>

        </div>

        {/* Right Action Sidebar */}
        <div className="lg:col-span-4 space-y-6 sticky top-28">
          
          {/* Main Price & Deal Card */}
          <div className="p-6 rounded-3xl bg-[#111218] border border-[#232534] shadow-xl space-y-5">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                {isSold ? 'Final Sale Price' : 'Asking Showroom Price'}
              </span>
              <div className="text-3xl font-black text-white mt-1">
                {formatPKR(isSold && car.soldDetails?.soldPrice ? car.soldDetails.soldPrice : car.price)}
              </div>
              <span className="text-xs text-slate-400 mt-1 block">
                PKR {car.price.toLocaleString()} · Includes All Port Duties
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              {isSold ? (
                <div className="p-3.5 rounded-2xl bg-rose-950/40 border border-rose-900/50 text-center">
                  <span className="text-xs font-bold text-rose-300 block">This Vehicle Has Been Sold</span>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Contact us if you would like us to import another unit of this model.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleStartDeal}
                  className="w-full py-4 rounded-2xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-extrabold text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(225,6,0,0.5)] hover:shadow-[0_0_35px_rgba(225,6,0,0.8)] transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start a Deal / Reserve</span>
                </button>
              )}

              <a
                href={`https://wa.me/923046638500?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Contact via WhatsApp</span>
              </a>

              <a
                href="tel:+923046638500"
                className="w-full py-3 rounded-2xl bg-[#181A24] hover:bg-[#202230] text-slate-200 border border-[#2A2D3C] font-bold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-[#E10600]" />
                <span>Call +92 304 6638500</span>
              </a>
            </div>

            {/* Assurance Points */}
            <div className="pt-3 border-t border-[#1C1E2A] space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Free 1st Month Showroom Service</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Doorstep delivery available across Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Japanese Auction Grade</span>
              </div>
            </div>
          </div>

          {/* Quick Guest Inquiry Form (Zero Friction) */}
          {!isSold && (
            <div className="p-6 rounded-3xl bg-[#111218] border border-[#232534] space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Send className="w-3.5 h-3.5 text-[#E10600]" />
                Quick Inquiry (No Login Required)
              </h4>

              {guestSuccess ? (
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs text-center space-y-1">
                  <p className="font-bold">Inquiry Sent to Showroom!</p>
                  <p className="text-[11px] text-slate-300">Our representative will reach out to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleGuestSubmit} className="space-y-3">
                  {guestError && (
                    <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-[11px]">
                      {guestError}
                    </div>
                  )}

                  <div>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="Phone / WhatsApp Number *"
                      className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={2}
                      value={guestMessage}
                      onChange={(e) => setGuestMessage(e.target.value)}
                      placeholder="Your message (e.g. want to see auction sheet, best price)..."
                      className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={guestSubmitting}
                    className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50"
                  >
                    {guestSubmitting ? 'Sending...' : 'Send Quick Inquiry'}
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

      </div>

      {/* Similar Cars Section */}
      {similarCars.length > 0 && (
        <div className="pt-10 border-t border-[#1E202B] space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] block mb-1">
                More From Our Inventory
              </span>
              <h3 className="text-xl font-bold text-white font-display">Similar Japanese Vehicles</h3>
            </div>
            <Link to="/inventory" className="text-xs font-bold text-[#E10600] hover:underline">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarCars.map((c) => (
              <CarCard key={c._id} car={c} />
            ))}
          </div>
        </div>
      )}

      {/* Deal Starter Modal */}
      <DealStarterModal
        car={car}
        isOpen={dealModalOpen}
        onClose={() => setDealModalOpen(false)}
        onSuccess={() => fetchCar()}
      />

    </div>
  );
}
