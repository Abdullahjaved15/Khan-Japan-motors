import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, RotateCcw, Filter, ChevronDown } from 'lucide-react';
import api from '../config/api';

export default function StructuredSearchBar({ initialFilters = {}, onSearch }) {
  const [makers, setMakers] = useState([]);
  const [selectedMaker, setSelectedMaker] = useState(initialFilters.brand || initialFilters.maker || 'all');
  const [selectedModel, setSelectedModel] = useState(initialFilters.model || 'all');
  const [yearFrom, setYearFrom] = useState(initialFilters.yearFrom || '');
  const [yearTo, setYearTo] = useState(initialFilters.yearTo || '');
  const [engineFrom, setEngineFrom] = useState(initialFilters.engineFrom || '');
  const [engineTo, setEngineTo] = useState(initialFilters.engineTo || '');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMakers = async () => {
      try {
        const res = await api.get('/makers');
        if (res.data.success) {
          setMakers(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load makers for search bar:', err);
      }
    };
    fetchMakers();
  }, []);

  // Cascading models list based on selected maker
  const availableModels = selectedMaker !== 'all'
    ? makers.find(m => m.name.toLowerCase() === selectedMaker.toLowerCase())?.models || []
    : [];

  const handleMakerChange = (e) => {
    setSelectedMaker(e.target.value);
    setSelectedModel('all'); // Reset model when maker changes
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedMaker !== 'all') params.append('brand', selectedMaker);
    if (selectedModel !== 'all') params.append('model', selectedModel);
    if (yearFrom) params.append('yearFrom', yearFrom);
    if (yearTo) params.append('yearTo', yearTo);
    if (engineFrom) params.append('engineFrom', engineFrom);
    if (engineTo) params.append('engineTo', engineTo);

    if (onSearch) {
      onSearch(params);
    } else {
      navigate(`/inventory?${params.toString()}`);
    }
  };

  const handleReset = () => {
    setSelectedMaker('all');
    setSelectedModel('all');
    setYearFrom('');
    setYearTo('');
    setEngineFrom('');
    setEngineTo('');
  };

  const currentYear = new Date().getFullYear();
  const yearsList = Array.from({ length: 15 }, (_, i) => currentYear - i);

  const engineSizes = [
    { label: '660 cc (Kei Cars)', value: 660 },
    { label: '1000 cc', value: 1000 },
    { label: '1200 cc', value: 1200 },
    { label: '1500 cc', value: 1500 },
    { label: '1800 cc', value: 1800 },
    { label: '2000 cc', value: 2000 },
    { label: '2700 cc', value: 2700 },
    { label: '4000 cc+', value: 4000 }
  ];

  return (
    <div className="p-5 rounded-3xl bg-[#0F1017]/95 border border-[#232535] shadow-[0_15px_45px_rgba(0,0,0,0.85)] backdrop-blur-xl space-y-4">
      <div className="flex items-center justify-between border-b border-[#1E202C] pb-3">
        <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2 font-display">
          <Filter className="w-3.5 h-3.5 text-[#E10600]" />
          Search Japanese Vehicle Catalog
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="text-[11px] text-slate-400 hover:text-[#E10600] flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset Form
        </button>
      </div>

      <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {/* 1. Maker / Brand Dropdown */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Maker / Brand
          </label>
          <select
            value={selectedMaker}
            onChange={handleMakerChange}
            className="w-full bg-[#08080C] border border-[#232532] text-xs text-white rounded-xl px-3 py-2.5 focus:border-[#E10600] focus:outline-none cursor-pointer"
          >
            <option value="all">All Makers</option>
            {makers.map(m => (
              <option key={m._id} value={m.name}>{m.name}</option>
            ))}
          </select>
        </div>

        {/* 2. Model Dropdown (Cascading) */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Model
          </label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            disabled={selectedMaker === 'all'}
            className="w-full bg-[#08080C] border border-[#232532] text-xs text-white rounded-xl px-3 py-2.5 focus:border-[#E10600] focus:outline-none disabled:opacity-50 cursor-pointer"
          >
            <option value="all">{selectedMaker === 'all' ? 'Select Maker First' : 'All Models'}</option>
            {availableModels.map(model => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
        </div>

        {/* 3. Year From & Year To */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Year From
          </label>
          <select
            value={yearFrom}
            onChange={(e) => setYearFrom(e.target.value)}
            className="w-full bg-[#08080C] border border-[#232532] text-xs text-white rounded-xl px-3 py-2.5 focus:border-[#E10600] focus:outline-none cursor-pointer"
          >
            <option value="">Any Year</option>
            {yearsList.map(yr => (
              <option key={yr} value={yr}>{yr}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Year To
          </label>
          <select
            value={yearTo}
            onChange={(e) => setYearTo(e.target.value)}
            className="w-full bg-[#08080C] border border-[#232532] text-xs text-white rounded-xl px-3 py-2.5 focus:border-[#E10600] focus:outline-none cursor-pointer"
          >
            <option value="">Any Year</option>
            {yearsList.map(yr => (
              <option key={yr} value={yr}>{yr}</option>
            ))}
          </select>
        </div>

        {/* 4. Engine CC Range */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Engine CC From
          </label>
          <select
            value={engineFrom}
            onChange={(e) => setEngineFrom(e.target.value)}
            className="w-full bg-[#08080C] border border-[#232532] text-xs text-white rounded-xl px-3 py-2.5 focus:border-[#E10600] focus:outline-none cursor-pointer"
          >
            <option value="">Min Engine</option>
            {engineSizes.map(eng => (
              <option key={eng.value} value={eng.value}>{eng.label}</option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-extrabold text-xs uppercase tracking-wider shadow-red-sm flex items-center justify-center gap-2 transition-all h-[40px]"
          >
            <Search className="w-4 h-4" />
            <span>Search Inventory</span>
          </button>
        </div>
      </form>
    </div>
  );
}
