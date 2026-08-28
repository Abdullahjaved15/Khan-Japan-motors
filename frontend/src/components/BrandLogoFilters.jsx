import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Sparkles, Flame } from 'lucide-react';
import api from '../config/api';
import { BrandIcon } from './BrandLogos';

export default function BrandLogoFilters({ onSelectBrand }) {
  const [makers, setMakers] = useState([
    { name: 'Toyota' },
    { name: 'Honda' },
    { name: 'Suzuki' },
    { name: 'Daihatsu' },
    { name: 'Nissan' },
    { name: 'Mazda' },
    { name: 'Mitsubishi' }
  ]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMakers = async () => {
      try {
        const res = await api.get('/makers');
        if (res.data.success && res.data.data.length > 0) {
          setMakers(res.data.data);
        }
      } catch (err) {
        console.error('Error loading makers:', err);
      }
    };
    fetchMakers();
  }, []);

  const handleBrandClick = (makerName) => {
    if (onSelectBrand) {
      onSelectBrand(makerName);
    } else {
      navigate(`/inventory?brand=${encodeURIComponent(makerName)}`);
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-black uppercase tracking-widest text-[#E10600] flex items-center gap-2 font-display">
          <Sparkles className="w-3.5 h-3.5" />
          Explore By Japanese Maker
        </span>
        <button
          onClick={() => navigate('/inventory')}
          className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors group"
        >
          <span>All Makers</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Brand Cards Grid with Razor-Sharp Vector Emblems */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {makers.map((maker) => (
          <button
            key={maker._id || maker.name}
            onClick={() => handleBrandClick(maker.name)}
            className="group relative p-3.5 rounded-2xl bg-gradient-to-b from-[#12131C] to-[#0D0E15] hover:from-[#1A1C28] hover:to-[#141520] border border-[#232638] hover:border-[#E10600] transition-all duration-300 flex flex-col items-center justify-center gap-2.5 hover:-translate-y-1.5 hover:shadow-[0_12px_28px_rgba(225,6,0,0.22)] shadow-lg cursor-pointer"
          >
            {/* Top Red Glow Accent */}
            <div className="absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/40 group-hover:via-[#E10600] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

            {/* Emblem Container */}
            <div className="w-12 h-10 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:scale-110 transition-all duration-300">
              <BrandIcon brand={maker.name} className="w-10 h-7 text-current" />
            </div>

            {/* Name */}
            <span className="text-xs font-extrabold text-slate-200 group-hover:text-white tracking-wide font-display">
              {maker.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
