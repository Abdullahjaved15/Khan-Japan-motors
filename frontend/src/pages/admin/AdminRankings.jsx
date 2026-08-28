import React, { useState, useEffect } from 'react';
import { Trophy, Plus, Trash2, Edit, Save, Flame, Sparkles } from 'lucide-react';
import api from '../../config/api';

export default function AdminRankings() {
  const [rankings, setRankings] = useState([]);
  const [makers, setMakers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingId, setEditingId] = useState(null);
  const [rankPosition, setRankPosition] = useState(1);
  const [makerName, setMakerName] = useState('Toyota');
  const [modelName, setModelName] = useState('');
  const [tagline, setTagline] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchRankingsAndMakers = async () => {
    setLoading(true);
    try {
      const [rankRes, makersRes] = await Promise.all([
        api.get('/admin/rankings'),
        api.get('/makers')
      ]);

      if (rankRes.data.success) {
        setRankings(rankRes.data.data);
      }
      if (makersRes.data.success) {
        setMakers(makersRes.data.data);
        if (makersRes.data.data.length > 0 && !makerName) {
          setMakerName(makersRes.data.data[0].name);
        }
      }
    } catch (err) {
      console.error('Error loading rankings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRankingsAndMakers();
  }, []);

  const selectedMakerObj = makers.find(m => m.name.toLowerCase() === makerName.toLowerCase());

  const handleEdit = (r) => {
    setEditingId(r._id);
    setRankPosition(r.rankPosition);
    setMakerName(r.makerName);
    setModelName(r.modelName);
    setTagline(r.tagline || '');
    setImageUrl(r.imageUrl || '');
    setIsActive(r.isActive !== false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetForm = () => {
    setEditingId(null);
    setRankPosition(rankings.length + 1);
    setModelName('');
    setTagline('');
    setImageUrl('');
    setIsActive(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!makerName || !modelName) return alert('Maker and Model are required');

    setSubmitting(true);
    const payload = {
      rankPosition: Number(rankPosition),
      makerName,
      modelName,
      tagline,
      imageUrl,
      isActive
    };

    try {
      if (editingId) {
        await api.put(`/rankings/${editingId}`, payload);
      } else {
        await api.post('/rankings', payload);
      }
      handleResetForm();
      fetchRankingsAndMakers();
    } catch (err) {
      alert('Error saving ranking: ' + (err.response?.data?.message || err.message));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, mName) => {
    if (!window.confirm(`Delete ranking entry for ${mName}?`)) return;
    try {
      await api.delete(`/rankings/${id}`);
      fetchRankingsAndMakers();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white font-display">Manage Popular Used Car Rankings</h1>
        <p className="text-xs text-slate-400">
          Curate the top trending Japanese models shown in the Homepage ranking index (#1 to #10)
        </p>
      </div>

      {/* Add / Edit Ranking Form */}
      <form onSubmit={handleSubmit} className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
        <div className="flex items-center justify-between border-b border-[#1E202B] pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#E10600]" />
            {editingId ? 'Edit Model Ranking' : 'Add Model to Ranking Index'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={handleResetForm}
              className="text-xs text-slate-400 hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Rank Position (#)</label>
            <input
              type="number"
              min="1"
              max="50"
              required
              value={rankPosition}
              onChange={(e) => setRankPosition(e.target.value)}
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Maker / Brand *</label>
            <select
              value={makerName}
              onChange={(e) => setMakerName(e.target.value)}
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
            >
              {makers.map(m => (
                <option key={m._id} value={m.name}>{m.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Model Name *</label>
            <input
              type="text"
              required
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              placeholder="e.g. Land Cruiser Prado, Vezel"
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Marketing Tagline</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. Most Wanted Luxury SUV"
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-300 mb-1">
            Custom Model Photo URL (Leave blank to auto-pull cover from current showroom inventory)
          </label>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://images.unsplash..."
            className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
          />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#1E202B]">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 accent-[#E10600]"
            />
            <span>Active in Homepage Ranking</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs shadow-red-sm transition-all"
          >
            {submitting ? 'Saving...' : editingId ? 'Update Ranking' : 'Save to Ranking'}
          </button>
        </div>
      </form>

      {/* Rankings List */}
      <div className="bg-[#0F1016] border border-[#1E202B] rounded-3xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-[#1E202B] flex justify-between items-center">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Ranked Models ({rankings.length})</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#08080C] text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-[#1E202B]">
              <tr>
                <th className="px-5 py-3.5">Rank</th>
                <th className="px-4 py-3.5">Maker</th>
                <th className="px-4 py-3.5">Model</th>
                <th className="px-4 py-3.5">Tagline</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181A24]">
              {loading ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-500">Loading rankings...</td></tr>
              ) : rankings.map((r) => (
                <tr key={r._id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-3 font-black text-white text-sm">#{r.rankPosition}</td>
                  <td className="px-4 py-3 font-semibold text-white">{r.makerName}</td>
                  <td className="px-4 py-3 font-bold text-white">{r.modelName}</td>
                  <td className="px-4 py-3 text-slate-400">{r.tagline || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      r.isActive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {r.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(r)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(r._id, `${r.makerName} ${r.modelName}`)}
                      className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
