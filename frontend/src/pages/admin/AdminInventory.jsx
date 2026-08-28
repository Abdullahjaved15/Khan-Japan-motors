import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Car, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  CheckCircle2, 
  ExternalLink, 
  X, 
  DollarSign, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import api from '../../config/api';
import { formatPKR } from '../../components/CarCard';

export default function AdminInventory() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mark as Sold Modal state
  const [soldModalCar, setSoldModalCar] = useState(null);
  const [soldPrice, setSoldPrice] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerCity, setBuyerCity] = useState('');
  const [saleNotes, setSaleNotes] = useState('');
  const [soldSubmitting, setSoldSubmitting] = useState(false);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (statusFilter !== 'all') params.append('status', statusFilter);
      params.append('limit', '50');

      const res = await api.get(`/cars?${params.toString()}`);
      if (res.data.success) {
        setCars(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching admin inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [statusFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchInventory();
  };

  const handleQuickStatusChange = async (carId, newStatus) => {
    if (newStatus === 'sold') {
      const car = cars.find(c => c._id === carId);
      setSoldModalCar(car);
      setSoldPrice(car?.price || '');
      return;
    }

    try {
      const res = await api.put(`/cars/${carId}`, { status: newStatus });
      if (res.data.success) {
        setCars(cars.map(c => c._id === carId ? { ...c, status: newStatus } : c));
      }
    } catch (err) {
      alert('Failed to update status: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleConfirmMarkSold = async (e) => {
    e.preventDefault();
    setSoldSubmitting(true);
    try {
      const res = await api.post(`/cars/${soldModalCar._id}/mark-sold`, {
        soldPrice: Number(soldPrice),
        customerName: buyerName,
        customerPhone: buyerPhone,
        customerCity: buyerCity,
        notes: saleNotes
      });
      if (res.data.success) {
        setSoldModalCar(null);
        setBuyerName('');
        setBuyerPhone('');
        setBuyerCity('');
        setSaleNotes('');
        fetchInventory();
      }
    } catch (err) {
      alert('Error marking sold: ' + (err.response?.data?.message || err.message));
    } finally {
      setSoldSubmitting(false);
    }
  };

  const handleDelete = async (carId, title) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${title}"?`)) return;
    try {
      const res = await api.delete(`/cars/${carId}`);
      if (res.data.success) {
        setCars(cars.filter(c => c._id !== carId));
      }
    } catch (err) {
      alert('Delete failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white font-display">Manage Vehicle Inventory</h1>
          <p className="text-xs text-slate-400">Total {cars.length} cars currently in system</p>
        </div>
        <Link
          to="/portal-x7q/add-car"
          className="px-4 py-2.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs shadow-red-sm flex items-center gap-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Vehicle</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-[#0F1016] border border-[#1E202B] flex flex-col sm:flex-row items-center justify-between gap-4">
        <form onSubmit={handleSearch} className="relative w-full sm:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, brand, model..."
            className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2 pl-9 text-xs text-white focus:outline-none focus:border-[#E10600]"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
        </form>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-slate-400">Filter status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
          >
            <option value="all">All Vehicles</option>
            <option value="available">Available Only</option>
            <option value="reserved">Reserved Only</option>
            <option value="sold">Sold Only</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-[#0F1016] border border-[#1E202B] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#0A0B10] text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-[#1E202B]">
              <tr>
                <th className="px-5 py-4">Vehicle</th>
                <th className="px-4 py-4">Year & Specs</th>
                <th className="px-4 py-4">Price (PKR)</th>
                <th className="px-4 py-4">Grade</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1C27]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                    Loading inventory records...
                  </td>
                </tr>
              ) : cars.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                    No cars found matching current filters.
                  </td>
                </tr>
              ) : (
                cars.map((car) => (
                  <tr key={car._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-10 rounded-lg overflow-hidden bg-black flex-shrink-0">
                          <img
                            src={car.images?.[0]?.url || '/logo.jpg'}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-white block max-w-xs truncate">{car.title}</span>
                          <span className="text-[11px] text-slate-500">{car.brand} {car.model}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <div className="space-y-0.5">
                        <span className="text-white font-medium">{car.year} · {car.engineCc}cc</span>
                        <span className="text-[11px] text-slate-500 block">{car.fuelType} · {(car.mileageKm || 0).toLocaleString()} km</span>
                      </div>
                    </td>

                    <td className="px-4 py-4 font-bold text-white">
                      {formatPKR(car.price)}
                    </td>

                    <td className="px-4 py-4">
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold text-[10px]">
                        Grade {car.auctionGrade || '4.5'}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <select
                        value={car.status}
                        onChange={(e) => handleQuickStatusChange(car._id, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold focus:outline-none cursor-pointer ${
                          car.status === 'available'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : car.status === 'reserved'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        <option value="available" className="bg-[#0F1016] text-white">Available</option>
                        <option value="reserved" className="bg-[#0F1016] text-white">Reserved</option>
                        <option value="sold" className="bg-[#0F1016] text-white">Mark as SOLD</option>
                      </select>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/car/${car._id}`}
                          target="_blank"
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                          title="View on public site"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to={`/portal-x7q/edit-car/${car._id}`}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                          title="Edit vehicle"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(car._id, car.title)}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                          title="Delete vehicle"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mark as Sold Modal */}
      {soldModalCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative w-full max-w-md bg-[#0F1016] border border-rose-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
            <button
              onClick={() => setSoldModalCar(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-rose-400 block">
                Finalize Sale & Mark SOLD
              </span>
              <h3 className="text-xl font-bold text-white font-display mt-0.5">
                {soldModalCar.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                This will activate the SOLD ribbon on the public site and create a Sale History record.
              </p>
            </div>

            <form onSubmit={handleConfirmMarkSold} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Final Sale Price (PKR) *</label>
                <input
                  type="number"
                  required
                  value={soldPrice}
                  onChange={(e) => setSoldPrice(e.target.value)}
                  className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Buyer / Customer Name *</label>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="e.g. Chaudhry Aslam"
                  className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Buyer Phone *</label>
                  <input
                    type="tel"
                    required
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Delivery City</label>
                  <input
                    type="text"
                    value={buyerCity}
                    onChange={(e) => setBuyerCity(e.target.value)}
                    placeholder="e.g. Lahore"
                    className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Sale Remarks / Notes</label>
                <textarea
                  rows={2}
                  value={saleNotes}
                  onChange={(e) => setSaleNotes(e.target.value)}
                  placeholder="Payment completed via bank transfer, token tax paid up to 2026..."
                  className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={soldSubmitting}
                  className="w-full py-3 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50"
                >
                  {soldSubmitting ? 'Saving Sale Record...' : 'Confirm Sale & Mark SOLD'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
