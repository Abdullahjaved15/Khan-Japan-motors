import React, { useState, useEffect } from 'react';
import { 
  Inbox, 
  Search, 
  MessageSquare, 
  Phone, 
  Calendar, 
  Car, 
  CheckCircle2, 
  X, 
  Clock, 
  Tag, 
  FileText,
  BadgeDollarSign
} from 'lucide-react';
import api from '../../config/api';
import { formatPKR } from '../../components/CarCard';

export default function AdminDeals() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [activeDeal, setActiveDeal] = useState(null);
  const [internalNotes, setInternalNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.append('status', statusFilter);
      if (search) params.append('search', search);

      const res = await api.get(`/deals?${params.toString()}`);
      if (res.data.success) {
        setDeals(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, [statusFilter]);

  const handleUpdateStatus = async (dealId, newStatus) => {
    try {
      const res = await api.patch(`/deals/${dealId}`, { status: newStatus });
      if (res.data.success) {
        setDeals(deals.map(d => d._id === dealId ? { ...d, status: newStatus } : d));
        if (activeDeal && activeDeal._id === dealId) {
          setActiveDeal({ ...activeDeal, status: newStatus });
        }
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleSaveNotes = async (dealId) => {
    setUpdating(true);
    try {
      const res = await api.patch(`/deals/${dealId}`, { internalNotes });
      if (res.data.success) {
        setDeals(deals.map(d => d._id === dealId ? { ...d, internalNotes } : d));
        if (activeDeal) setActiveDeal({ ...activeDeal, internalNotes });
        alert('Notes saved successfully');
      }
    } catch (err) {
      alert('Failed to save notes');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white font-display">Customer Leads & Deal Requests</h1>
          <p className="text-xs text-slate-400">Incoming purchase offers, inspection appointments, and inquiries</p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#0F1016] border border-[#1E202B] rounded-xl text-xs">
          {['all', 'new', 'contacted', 'negotiating', 'won', 'lost'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg capitalize font-medium transition-all ${
                statusFilter === st ? 'bg-[#E10600] text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Leads List / Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Leads List */}
        <div className="lg:col-span-7 space-y-3">
          {loading ? (
            <div className="p-12 text-center text-xs text-slate-500">Loading incoming inquiries...</div>
          ) : deals.length === 0 ? (
            <div className="p-12 text-center bg-[#0F1016] border border-[#1E202B] rounded-3xl text-xs text-slate-400">
              No deal requests found in this view.
            </div>
          ) : (
            deals.map((deal) => (
              <div
                key={deal._id}
                onClick={() => {
                  setActiveDeal(deal);
                  setInternalNotes(deal.internalNotes || '');
                }}
                className={`p-5 rounded-2xl bg-[#0F1016] border cursor-pointer transition-all ${
                  activeDeal?._id === deal._id
                    ? 'border-[#E10600] shadow-[0_0_20px_rgba(225,6,0,0.2)]'
                    : 'border-[#1E202B] hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-sm font-bold text-white block">{deal.customerName}</span>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                      <span>{deal.customerPhone}</span>
                      <span>·</span>
                      <span className="text-slate-300 font-medium">{deal.carId?.title || 'Vehicle Inquiry'}</span>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold ${
                    deal.status === 'new' ? 'bg-sky-500/20 text-sky-400' :
                    deal.status === 'contacted' ? 'bg-amber-500/20 text-amber-400' :
                    deal.status === 'negotiating' ? 'bg-purple-500/20 text-purple-400' :
                    deal.status === 'won' ? 'bg-emerald-500/20 text-emerald-400' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {deal.status}
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-[#181A24] flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    Offer: <strong className="text-emerald-400 font-bold">{formatPKR(deal.offerPrice)}</strong>
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {new Date(deal.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Column: Lead Detail & Pipeline Controller */}
        <div className="lg:col-span-5 sticky top-28">
          {activeDeal ? (
            <div className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E10600]">
                  Lead Management
                </span>
                <h3 className="text-lg font-bold text-white font-display mt-0.5">
                  {activeDeal.customerName}
                </h3>
                <p className="text-xs text-slate-400">{activeDeal.customerEmail || 'No email provided'}</p>
              </div>

              {/* Vehicle Linked */}
              <div className="p-3.5 rounded-2xl bg-[#08080C] border border-[#1A1C26] flex items-center gap-3">
                <Car className="w-5 h-5 text-[#E10600] flex-shrink-0" />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">{activeDeal.carId?.title}</h4>
                  <span className="text-[11px] text-slate-400">Asking: {formatPKR(activeDeal.carId?.price)}</span>
                </div>
              </div>

              {/* Direct Actions */}
              <div className="flex gap-2">
                <a
                  href={`https://wa.me/${activeDeal.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Assalam o Alaikum ${activeDeal.customerName}, this is Khan Japan Motors Sahiwal regarding your inquiry on ${activeDeal.carId?.title}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Buyer</span>
                </a>
                <a
                  href={`tel:${activeDeal.customerPhone}`}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center justify-center"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Pipeline Status Buttons */}
              <div className="space-y-2">
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                  Update Deal Status Pipeline
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['new', 'contacted', 'negotiating', 'won', 'lost'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleUpdateStatus(activeDeal._id, st)}
                      className={`py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                        activeDeal.status === st
                          ? 'bg-[#E10600] text-white shadow-red-sm'
                          : 'bg-[#14151D] text-slate-400 hover:text-white border border-[#232532]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message from Customer */}
              {activeDeal.message && (
                <div className="p-3.5 rounded-2xl bg-[#08080C] border border-[#1A1C26] space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Customer Message</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{activeDeal.message}</p>
                </div>
              )}

              {/* Internal Notes */}
              <div className="space-y-2">
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                  Showroom Internal Notes
                </label>
                <textarea
                  rows={3}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Record customer preferences, negotiated price, delivery requests..."
                  className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
                />
                <button
                  type="button"
                  onClick={() => handleSaveNotes(activeDeal._id)}
                  disabled={updating}
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all"
                >
                  {updating ? 'Saving Notes...' : 'Save Internal Notes'}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center bg-[#0F1016] border border-[#1E202B] rounded-3xl text-xs text-slate-400">
              Select a lead from the list to view full details and manage pipeline.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
