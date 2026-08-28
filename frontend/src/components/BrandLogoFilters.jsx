import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import api from '../config/api';

export default function BrandLogoFilters({ onSelectBrand }) {
  const [makers, setMakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMakers = async () => {
      try {
        const res = await api.get('/makers');
        if (res.data.success) {
          setMakers(res.data.data);
        }
      } catch (err) {
        console.error('Error loading makers:', err);
      } finally {
        setLoading(false);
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

  if (loading && makers.length === 0) {
    return (
      <div className="grid grid-cols-3 sm:grid-cols-7 gap-3 animate-pulse">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <div key={n} className="h-20 rounded-2xl bg-[#111218] border border-[#1E202B]"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          Explore By Japanese Maker
        </span>
        <button
          onClick={() => navigate('/inventory')}
          className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
        >
          <span>All Makers</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Brand Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {makers.map((maker) => (
          <button
            key={maker._id}
            onClick={() => handleBrandClick(maker.name)}
            className="group relative p-3 rounded-2xl bg-[#101117] hover:bg-[#161722] border border-[#202230] hover:border-[#E10600]/60 transition-all duration-300 flex flex-col items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(225,6,0,0.18)]"
          >
            <div className="w-12 h-9 flex items-center justify-center filter brightness-90 group-hover:brightness-110 transition-all">
              <img
                src={maker.logoUrl}
                alt={maker.name}
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <span className="text-xs font-bold text-slate-200 group-hover:text-white tracking-wide">
              {maker.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
