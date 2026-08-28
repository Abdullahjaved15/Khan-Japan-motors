import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Phone, 
  Calendar, 
  DollarSign, 
  Sparkles,
  Car
} from 'lucide-react';
import { formatPKR } from './CarCard';
import api from '../config/api';
import { useAuth } from '../context/AuthContext';

export default function DealStarterModal({ car, isOpen, onClose, onSuccess }) {
  const { mongoUser } = useAuth();

  const [customerName, setCustomerName] = useState(mongoUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState(mongoUser?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(mongoUser?.email || '');
  const [offerPrice, setOfferPrice] = useState(car?.price || '');
  const [preferredContact, setPreferredContact] = useState('WhatsApp');
  const [preferredVisitDate, setPreferredVisitDate] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !car) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      setError('Please provide your name and phone number for contact');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.post('/deals', {
        carId: car._id,
        customerName,
        customerPhone,
        customerEmail,
        offerPrice: Number(offerPrice) || car.price,
        preferredContact,
        preferredVisitDate: preferredVisitDate || null,
        message,
        inquiryType: 'deal_purchase'
      });

      if (res.data.success) {
        setIsSuccess(true);
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to submit deal request');
    } finally {
      setLoading(false);
    }
  };

  const whatsappLink = `https://wa.me/923046638500?text=${encodeURIComponent(
    `Assalam o Alaikum Khan Japan Motors,\nI just initiated a deal on:\n*${car.title}*\nOffer: ${formatPKR(Number(offerPrice) || car.price)}\nMy Name: ${customerName}\nPhone: ${customerPhone}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0F1016] border border-[#232532] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Top Accent Gradient */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#E10600] to-[#FF4D47]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white font-display">Deal Request Submitted!</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-white font-semibold">{customerName}</span>. Your deal request for <span className="text-[#E10600] font-semibold">{car.title}</span> has been logged with our dealership team in Sahiwal.
            </p>

            <div className="p-4 rounded-2xl bg-[#090A0E] border border-[#1E202B] text-xs text-slate-400 text-left space-y-2">
              <div className="flex justify-between">
                <span>Vehicle:</span>
                <span className="text-white font-medium">{car.title}</span>
              </div>
              <div className="flex justify-between">
                <span>Your Offer Price:</span>
                <span className="text-emerald-400 font-bold">{formatPKR(Number(offerPrice) || car.price)}</span>
              </div>
              <div className="flex justify-between">
                <span>Contact Preference:</span>
                <span className="text-white font-medium">{preferredContact}</span>
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Notify on WhatsApp Now
              </a>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Modal Title & Selected Car Card */}
            <div className="mb-6">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E10600] mb-1 block">
                Official Deal Reservation
              </span>
              <h3 className="text-xl font-extrabold text-white font-display">
                Start a Purchase Deal
              </h3>
              
              {/* Selected Car Capsule */}
              <div className="mt-4 p-3.5 rounded-2xl bg-[#090A0E] border border-[#1E202B] flex items-center gap-3.5">
                <div className="w-16 h-12 rounded-xl overflow-hidden bg-black flex-shrink-0">
                  <img
                    src={car.coverImage || car.images?.[0]?.url || '/logo.jpg'}
                    alt={car.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">{car.title}</h4>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
                    <span>{car.year}</span>
                    <span>·</span>
                    <span>{car.fuelType}</span>
                    <span>·</span>
                    <span className="text-[#E10600] font-bold">{formatPKR(car.price)}</span>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    WhatsApp / Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+92 300 1234567"
                    className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Your Offer Price (PKR)
                  </label>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    placeholder="Enter offer price"
                    className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Preferred Contact Channel
                  </label>
                  <select
                    value={preferredContact}
                    onChange={(e) => setPreferredContact(e.target.value)}
                    className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="WhatsApp">WhatsApp (Recommended)</option>
                    <option value="Call">Direct Phone Call</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Preferred Visit / Test Drive Date (Optional)
                </label>
                <input
                  type="date"
                  value={preferredVisitDate}
                  onChange={(e) => setPreferredVisitDate(e.target.value)}
                  className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Special Notes / Delivery Inquiries
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Need delivery to Lahore, would like to inspect Japanese auction sheet, etc..."
                  className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(225,6,0,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {loading ? 'Submitting Deal Request...' : 'Confirm & Send Deal to Showroom'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
