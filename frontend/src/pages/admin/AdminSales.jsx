import React, { useState, useEffect } from 'react';
import { 
  BadgeDollarSign, 
  Download, 
  Search, 
  Calendar, 
  Car, 
  CheckCircle2, 
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';
import api from '../../config/api';
import { formatPKR } from '../../components/CarCard';

export default function AdminSales() {
  const [sales, setSales] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchSales = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);

      const res = await api.get(`/sales?${params.toString()}`);
      if (res.data.success) {
        setSales(res.data.data);
        setStats(res.data.stats);
      }
    } catch (err) {
      console.error('Error loading sales ledger:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const handleExportCSV = () => {
    if (sales.length === 0) return;

    const headers = ['Sale Date', 'Vehicle Title', 'Buyer Name', 'Phone', 'City', 'Sale Price (PKR)', 'Closed By', 'Notes'];
    const rows = sales.map(s => [
      new Date(s.saleDate).toLocaleDateString(),
      `"${s.carTitle || ''}"`,
      `"${s.customerName || ''}"`,
      `"${s.customerPhone || ''}"`,
      `"${s.customerCity || ''}"`,
      s.salePrice,
      `"${s.closedBy || 'Admin'}"`,
      `"${(s.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Khan_Japan_Motors_Sales_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white font-display">Sales History Ledger</h1>
          <p className="text-xs text-slate-400">Complete record of every vehicle delivered and revenue closed</p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all w-fit"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export Sales CSV</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0F1016] border border-[#1E202B] space-y-1">
          <span className="text-xs text-slate-400 font-medium">Total Realized Revenue</span>
          <div className="text-2xl font-black text-emerald-400">{formatPKR(stats?.totalRevenue || 0)}</div>
          <span className="text-[10px] text-slate-500 block">PKR {(stats?.totalRevenue || 0).toLocaleString()}</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F1016] border border-[#1E202B] space-y-1">
          <span className="text-xs text-slate-400 font-medium">Delivered Units</span>
          <div className="text-2xl font-black text-white">{stats?.totalUnitsSold || 0} Cars</div>
          <span className="text-[10px] text-slate-500 block">Successfully finalized transactions</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F1016] border border-[#1E202B] space-y-1">
          <span className="text-xs text-slate-400 font-medium">Average Sale Price</span>
          <div className="text-2xl font-black text-white">{formatPKR(stats?.avgSalePrice || 0)}</div>
          <span className="text-[10px] text-slate-500 block">Per vehicle delivered</span>
        </div>
      </div>

      {/* Sales Ledger Table */}
      <div className="bg-[#0F1016] border border-[#1E202B] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#0A0B10] text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-[#1E202B]">
              <tr>
                <th className="px-5 py-4">Date</th>
                <th className="px-4 py-4">Vehicle Delivered</th>
                <th className="px-4 py-4">Buyer Details</th>
                <th className="px-4 py-4">Destination</th>
                <th className="px-4 py-4">Sale Price</th>
                <th className="px-5 py-4">Closed By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1C27]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                    Loading sales records...
                  </td>
                </tr>
              ) : sales.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                    No sales recorded yet. Mark vehicles as SOLD to build ledger.
                  </td>
                </tr>
              ) : (
                sales.map((sale) => (
                  <tr key={sale._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4 text-slate-400">
                      {new Date(sale.saleDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-bold text-white block">{sale.carTitle}</span>
                      <span className="text-[11px] text-slate-500">{sale.carSpecs?.brand} {sale.carSpecs?.model}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-semibold text-white block">{sale.customerName}</span>
                      <span className="text-[11px] text-slate-400">{sale.customerPhone}</span>
                    </td>
                    <td className="px-4 py-4 text-slate-300">
                      {sale.customerCity || 'Sahiwal'}
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-black text-emerald-400 block">{formatPKR(sale.salePrice)}</span>
                      <span className="text-[10px] text-slate-500">PKR {sale.salePrice.toLocaleString()}</span>
                    </td>
                    <td className="px-5 py-4 text-slate-400">
                      {sale.closedBy || 'Khan Japan Admin'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
