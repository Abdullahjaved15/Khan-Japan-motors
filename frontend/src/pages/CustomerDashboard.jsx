import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Car, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  Phone, 
  Sparkles, 
  MapPin, 
  LogOut,
  Edit2,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../config/api';
import { formatPKR } from '../components/CarCard';

export default function CustomerDashboard() {
  const { mongoUser, logout, updateUserProfile } = useAuth();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit profile state
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(mongoUser?.name || '');
  const [editPhone, setEditPhone] = useState(mongoUser?.phone || '');
  const [editCity, setEditCity] = useState(mongoUser?.city || 'Sahiwal');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    if (!mongoUser) {
      navigate('/');
      return;
    }

    const fetchMyDeals = async () => {
      try {
        const res = await api.get('/deals/my-deals');
        if (res.data.success) {
          setDeals(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching deals:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyDeals();
  }, [mongoUser]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMessage('');
    const res = await updateUserProfile({
      name: editName,
      phone: editPhone,
      city: editCity
    });
    setSavingProfile(false);
    if (res.success) {
      setProfileMessage('Profile updated successfully!');
      setIsEditing(false);
    } else {
      setProfileMessage(res.message || 'Failed to update profile');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-400 text-[11px] font-bold border border-sky-500/30">Deal Submitted</span>;
      case 'contacted':
        return <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400 text-[11px] font-bold border border-amber-500/30">Showroom Contacted</span>;
      case 'negotiating':
        return <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-400 text-[11px] font-bold border border-purple-500/30">In Negotiation</span>;
      case 'won':
        return <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 text-[11px] font-bold border border-emerald-500/30">Finalized / Purchased</span>;
      case 'lost':
        return <span className="px-2.5 py-1 rounded-lg bg-slate-500/15 text-slate-400 text-[11px] font-bold border border-slate-500/30">Closed</span>;
      default:
        return <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px]">{status}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#12131A] via-[#101117] to-[#1C0D0D] border border-[#232534] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 flex items-center justify-center text-2xl font-black font-display flex-shrink-0">
            {mongoUser?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white font-display">{mongoUser?.name}</h1>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                Registered Buyer
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {mongoUser?.email} · {mongoUser?.phone || 'No phone added'} · {mongoUser?.city || 'Sahiwal'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Edit Profile Section */}
      {isEditing && (
        <form onSubmit={handleSaveProfile} className="p-6 rounded-3xl bg-[#101117] border border-[#1E202B] space-y-4 max-w-xl">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Update Profile Information</h3>
          {profileMessage && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
              {profileMessage}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">WhatsApp Phone</label>
              <input
                type="text"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">City</label>
              <input
                type="text"
                value={editCity}
                onChange={(e) => setEditCity(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={savingProfile}
            className="px-5 py-2.5 rounded-xl bg-[#E10600] text-white font-bold text-xs"
          >
            {savingProfile ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      )}

      {/* My Deals List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white font-display">My Vehicle Deal Requests & Inquiries</h2>
            <p className="text-xs text-slate-400">Track current offers, test drive requests, and showroom updates</p>
          </div>
          <Link
            to="/inventory"
            className="px-4 py-2 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs shadow-red-sm"
          >
            Browse More Cars
          </Link>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs text-slate-400">Loading your deal records...</div>
        ) : deals.length === 0 ? (
          <div className="text-center py-16 bg-[#101117] border border-[#1E202B] rounded-3xl p-8 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mx-auto">
              <Car className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-white">No Active Deal Requests Yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Explore our inventory and click "Start a Deal" on any car to negotiate, reserve, or request an auction sheet.
            </p>
            <Link
              to="/inventory"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#E10600] text-white font-bold text-xs uppercase"
            >
              Explore Japanese Inventory
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {deals.map((deal) => (
              <div
                key={deal._id}
                className="p-5 rounded-2xl bg-[#101117] border border-[#1E202B] hover:border-[#E10600]/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-12 rounded-xl overflow-hidden bg-black flex-shrink-0">
                    <img
                      src={deal.carId?.coverImage || deal.carId?.images?.[0]?.url || '/logo.jpg'}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <Link
                      to={`/car/${deal.carId?._id}`}
                      className="text-sm font-bold text-white hover:text-[#E10600] transition-colors flex items-center gap-1.5"
                    >
                      <span>{deal.carId?.title || 'Japanese Vehicle'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-1">
                      <span>Submitted: {new Date(deal.createdAt).toLocaleDateString()}</span>
                      <span>·</span>
                      <span>Offer: <strong className="text-emerald-400">{formatPKR(deal.offerPrice)}</strong></span>
                      <span>·</span>
                      <span>Channel: {deal.preferredContact}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {getStatusBadge(deal.status)}
                  <a
                    href={`https://wa.me/923046638500?text=${encodeURIComponent(
                      `Hello Khan Japan Motors, checking on my deal for ${deal.carId?.title}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 transition-colors"
                    title="Follow up on WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
