import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Flame, Sparkles, ChevronRight, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../config/api';

export default function PopularRankings() {
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRankings = async () => {
      try {
        const res = await api.get('/rankings');
        if (res.data.success) {
          setRankings(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching popular rankings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRankings();
  }, []);

  if (loading && rankings.length === 0) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-60 bg-[#14151D] rounded-lg animate-pulse" />
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="h-64 rounded-3xl bg-[#111218] border border-[#1E202B] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (rankings.length === 0) return null;

  // Split into Top 5 Featured and Remaining List (6+)
  const topRanked = rankings.slice(0, 5);
  const remainingRanked = rankings.slice(5);

  const getRankBadgeStyle = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-amber-400 to-amber-600 text-black border-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.4)]';
      case 2:
        return 'bg-gradient-to-r from-slate-200 to-slate-400 text-black border-slate-200 shadow-sm';
      case 3:
        return 'bg-gradient-to-r from-amber-700 to-amber-900 text-white border-amber-600 shadow-sm';
      default:
        return 'bg-[#E10600] text-white border-[#FF4D47] shadow-red-sm';
    }
  };

  return (
    <section className="space-y-6">
      
      {/* Section Title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] flex items-center gap-1.5 mb-1">
            <Flame className="w-3.5 h-3.5" />
            Customer Demand Index
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Popular Used Car Ranking
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Most requested Japanese imported models in the Pakistani market
          </p>
        </div>

        <Link
          to="/inventory"
          className="text-xs font-bold text-[#E10600] hover:text-[#FF2A22] flex items-center gap-1 group w-fit"
        >
          <span>Explore All Ranked Models</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Top 5 Featured Ranking Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {topRanked.map((item) => {
          const hasStock = (item.availableCount || 0) > 0;
          return (
            <Link
              key={item._id}
              to={`/inventory?brand=${encodeURIComponent(item.makerName)}&model=${encodeURIComponent(item.modelName)}`}
              className="group relative rounded-3xl bg-[#101117] border border-[#202230] hover:border-[#E10600]/60 p-4 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_30px_rgba(225,6,0,0.15)]"
            >
              {/* Rank Position Pill */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider border ${getRankBadgeStyle(item.rankPosition)}`}>
                  #{item.rankPosition}
                </span>

                {/* Live Stock Badge */}
                {hasStock ? (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {item.availableCount} In Stock
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 text-[10px] font-medium">
                    Order Import
                  </span>
                )}
              </div>

              {/* Vehicle Image */}
              <div className="relative h-32 w-full rounded-2xl overflow-hidden bg-[#08080C] my-2">
                <img
                  src={item.displayImage || item.imageUrl || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80'}
                  alt={item.modelName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101117] via-transparent to-transparent"></div>
              </div>

              {/* Model Info */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#E10600] uppercase tracking-wider block">
                  {item.makerName}
                </span>
                <h3 className="text-sm font-extrabold text-white group-hover:text-[#E10600] transition-colors line-clamp-1 font-display">
                  {item.modelName}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {item.tagline || 'Popular Japanese import'}
                </p>
              </div>

              {/* View Stock CTA */}
              <div className="pt-3 border-t border-[#1C1E2A] mt-3 flex items-center justify-between text-[11px] font-bold text-slate-300 group-hover:text-white">
                <span>View Available Units</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#E10600] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Secondary Numbered List (#6 to #10) */}
      {remainingRanked.length > 0 && (
        <div className="p-4 rounded-3xl bg-[#0D0E14] border border-[#1E202B]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {remainingRanked.map((item) => (
              <Link
                key={item._id}
                to={`/inventory?brand=${encodeURIComponent(item.makerName)}&model=${encodeURIComponent(item.modelName)}`}
                className="p-2.5 rounded-2xl bg-[#111218] hover:bg-[#161822] border border-[#1F212D] hover:border-[#E10600]/40 flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-white/5 font-black text-xs text-slate-400 flex items-center justify-center font-display group-hover:text-white">
                    #{item.rankPosition}
                  </span>
                  <div className="w-10 h-8 rounded-lg overflow-hidden bg-black flex-shrink-0">
                    <img
                      src={item.displayImage || item.imageUrl || '/logo.jpg'}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-[#E10600] transition-colors">
                      {item.makerName} {item.modelName}
                    </h4>
                    <span className="text-[10px] text-slate-500">{item.tagline || 'Japanese Model'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-right">
                  {(item.availableCount || 0) > 0 ? (
                    <span className="text-[10px] text-emerald-400 font-bold">
                      {item.availableCount} In Stock
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500 font-medium">
                      Order Import
                    </span>
                  )}
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-[#E10600]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

    </section>
  );
}
