import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Car, 
  BadgeDollarSign, 
  Inbox, 
  Users, 
  TrendingUp, 
  Eye, 
  ArrowUpRight, 
  ShieldCheck,
  CheckCircle2,
  Clock
} from 'lucide-react';
import api from '../../config/api';
import { formatPKR } from '../../components/CarCard';

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await api.get('/analytics/dashboard');
        if (res.data.success) {
          setMetrics(res.data.data);
        }
      } catch (err) {
        console.error('Error loading analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-xs text-slate-400">
        Loading showroom intelligence & metrics...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-[#E10600] uppercase tracking-widest block">
            Executive Summary
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Showroom Performance Dashboard
          </h1>
        </div>
        <Link
          to="/portal-x7q/add-car"
          className="px-4 py-2.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs shadow-red-sm w-fit"
        >
          + Add New Japanese Vehicle
        </Link>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0F1016] border border-[#1E202B] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Available Inventory</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <Car className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{metrics?.availableCars || 0}</div>
          <span className="text-[11px] text-slate-400 block">
            {metrics?.totalCars || 0} total units in catalog ({metrics?.soldCars || 0} sold)
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F1016] border border-[#1E202B] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Active Inventory Value</span>
            <div className="w-8 h-8 rounded-lg bg-[#E10600]/15 text-[#E10600] flex items-center justify-center">
              <BadgeDollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">{formatPKR(metrics?.totalInventoryValue || 0)}</div>
          <span className="text-[11px] text-slate-400 block">Current showroom asking valuation</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F1016] border border-[#1E202B] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Total Realized Sales</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">{formatPKR(metrics?.totalRevenue || 0)}</div>
          <span className="text-[11px] text-slate-400 block">{metrics?.totalSales || 0} vehicles delivered</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F1016] border border-[#1E202B] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Pending Deal Leads</span>
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{metrics?.pendingLeads || 0}</div>
          <Link to="/portal-x7q/deals" className="text-[11px] text-[#E10600] font-semibold hover:underline block">
            View active lead pipeline →
          </Link>
        </div>
      </div>

      {/* Grid: Most Viewed Cars & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Most Viewed Cars */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#E10600]" />
              Most Viewed Vehicles
            </h3>
            <Link to="/portal-x7q/inventory" className="text-xs text-[#E10600] hover:underline">
              All Cars
            </Link>
          </div>

          <div className="space-y-3">
            {metrics?.mostViewedCars?.map((car) => (
              <div
                key={car._id}
                className="p-3 rounded-2xl bg-[#08080C] border border-[#1B1D28] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-9 rounded-lg overflow-hidden bg-black flex-shrink-0">
                    <img
                      src={car.images?.[0]?.url || '/logo.jpg'}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white truncate max-w-[180px]">{car.title}</h4>
                    <span className="text-[10px] text-slate-400">{formatPKR(car.price)}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-white">{car.viewsCount || 0} views</span>
                  <span className={`block text-[10px] uppercase font-semibold ${
                    car.status === 'available' ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {car.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#E10600]" />
            Recent Activity & Inquiries
          </h3>

          <div className="space-y-3">
            {metrics?.recentActivities?.length === 0 ? (
              <p className="text-xs text-slate-500">No activity logged yet.</p>
            ) : (
              metrics?.recentActivities?.slice(0, 5).map((act) => (
                <div
                  key={act._id}
                  className="p-3 rounded-2xl bg-[#08080C] border border-[#1B1D28] text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{act.userName || 'Visitor'}</span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px]">{act.details}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
