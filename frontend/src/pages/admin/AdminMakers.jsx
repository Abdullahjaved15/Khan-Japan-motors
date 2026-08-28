import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, Save, X, Sparkles, Check } from 'lucide-react';
import api from '../../config/api';
import { BrandIcon } from '../../components/BrandLogos';

export default function AdminMakers() {
  const [makers, setMakers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [modelsInput, setModelsInput] = useState('');
  const [modelsList, setModelsList] = useState([]);
  const [sortOrder, setSortOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchMakers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/makers');
      if (res.data.success) {
        setMakers(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching makers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMakers();
  }, []);

  const handleAddModelTag = () => {
    if (modelsInput.trim() && !modelsList.includes(modelsInput.trim())) {
      setModelsList([...modelsList, modelsInput.trim()]);
      setModelsInput('');
    }
  };

  const handleRemoveModelTag = (m) => {
    setModelsList(modelsList.filter(item => item !== m));
  };

  const handleEditClick = (maker) => {
    setEditingId(maker._id);
    setName(maker.name);
    setLogoUrl(maker.logoUrl);
    setModelsList(maker.models || []);
    setSortOrder(maker.sortOrder || 0);
    setIsActive(maker.isActive !== false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetForm = () => {
    setEditingId(null);
    setName('');
    setLogoUrl('');
    setModelsList([]);
    setSortOrder(0);
    setIsActive(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !logoUrl) return alert('Name and Logo URL are required');

    setSubmitting(true);
    const payload = {
      name,
      logoUrl,
      models: modelsList,
      sortOrder: Number(sortOrder),
      isActive
    };

    try {
      if (editingId) {
        await api.put(`/makers/${editingId}`, payload);
      } else {
        await api.post('/makers', payload);
      }
      handleResetForm();
      fetchMakers();
    } catch (err) {
      alert('Failed to save maker: ' + (err.response?.data?.message || err.message));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, mName) => {
    if (!window.confirm(`Are you sure you want to delete ${mName}?`)) return;
    try {
      await api.delete(`/makers/${id}`);
      fetchMakers();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white font-display">Manage Makers & Brands</h1>
        <p className="text-xs text-slate-400">
          Configure maker logos shown on homepage quick-filters and associated vehicle models
        </p>
      </div>

      {/* Add / Edit Maker Form */}
      <form onSubmit={handleSubmit} className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
        <div className="flex items-center justify-between border-b border-[#1E202B] pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            {editingId ? 'Edit Maker / Brand' : 'Add New Japanese Maker'}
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Maker Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Toyota, Honda"
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Logo Image URL (White/Transparent PNG or SVG) *</label>
            <input
              type="text"
              required
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>
        </div>

        {/* Models list */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-300 mb-1">
            Associated Models (Feeds dropdowns in search bar)
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={modelsInput}
              onChange={(e) => setModelsInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddModelTag(); } }}
              placeholder="Type model (e.g. Prado, Prius, Vezel) and click Add"
              className="flex-1 bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddModelTag}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-xl"
            >
              + Add Model
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {modelsList.map(m => (
              <span key={m} className="px-2.5 py-1 rounded-lg bg-[#181A24] border border-[#262838] text-xs text-slate-200 flex items-center gap-1.5">
                <span>{m}</span>
                <button type="button" onClick={() => handleRemoveModelTag(m)} className="text-slate-500 hover:text-rose-400">×</button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#1E202B]">
          <div className="flex items-center gap-4">
            <div>
              <label className="text-[11px] text-slate-400 mr-2">Sort Order:</label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-16 bg-[#08080C] border border-[#232532] rounded-lg px-2 py-1 text-xs text-white"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 accent-[#E10600]"
              />
              <span>Active on Public Site</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs shadow-red-sm transition-all"
          >
            {submitting ? 'Saving...' : editingId ? 'Update Maker' : 'Create Maker'}
          </button>
        </div>
      </form>

      {/* Makers Table */}
      <div className="bg-[#0F1016] border border-[#1E202B] rounded-3xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-[#1E202B] flex justify-between items-center">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Active Makers ({makers.length})</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#08080C] text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-[#1E202B]">
              <tr>
                <th className="px-5 py-3.5">Logo</th>
                <th className="px-4 py-3.5">Brand Name</th>
                <th className="px-4 py-3.5">Associated Models</th>
                <th className="px-4 py-3.5">Sort</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181A24]">
              {loading ? (
                <tr><td colSpan={5} className="p-8 text-center text-slate-500">Loading makers...</td></tr>
              ) : makers.map((maker) => (
                <tr key={maker._id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-3">
                    <div className="w-10 h-7 bg-black/80 rounded-lg p-1 border border-[#222432] flex items-center justify-center text-slate-200">
                      <BrandIcon brand={maker.name} className="max-h-full max-w-full" />
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold text-white">{maker.name}</td>
                  <td className="px-4 py-3 text-slate-400 max-w-xs truncate">
                    {maker.models?.join(', ') || 'No models listed'}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{maker.sortOrder || 0}</td>
                  <td className="px-5 py-3 text-right space-x-2">
                    <button
                      onClick={() => handleEditClick(maker)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(maker._id, maker.name)}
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
