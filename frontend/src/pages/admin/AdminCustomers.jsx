import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Car, 
  Phone, 
  Mail, 
  Calendar, 
  MessageSquare, 
  Clock, 
  Eye, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import api from '../../config/api';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerProfile, setCustomerProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);

      const res = await api.get(`/sales/customers?${params.toString()}`);
      if (res.data.success) {
        setCustomers(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching customers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSelectCustomer = async (cust) => {
    setSelectedCustomer(cust);
    setLoadingProfile(true);
    try {
      const res = await api.get(`/sales/customers/${cust._id}`);
      if (res.data.success) {
        setCustomerProfile(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoadingProfile(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white font-display">Customer CRM Database</h1>
          <p className="text-xs text-slate-400">Registered buyers, deal history, and customer interactions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Customer Directory */}
        <div className="lg:col-span-7 space-y-3">
          {loading ? (
            <div className="p-12 text-center text-xs text-slate-500">Loading customer database...</div>
          ) : customers.length === 0 ? (
            <div className="p-12 text-center bg-[#0F1016] border border-[#1E202B] rounded-3xl text-xs text-slate-400">
              No registered customers found.
            </div>
          ) : (
            customers.map((cust) => (
              <div
                key={cust._id}
                onClick={() => handleSelectCustomer(cust)}
                className={`p-4 rounded-2xl bg-[#0F1016] border cursor-pointer transition-all ${
                  selectedCustomer?._id === cust._id
                    ? 'border-[#E10600] shadow-[0_0_20px_rgba(225,6,0,0.2)]'
                    : 'border-[#1E202B] hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] flex items-center justify-center font-bold text-sm">
                      {cust.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{cust.name}</h4>
                      <span className="text-[11px] text-slate-400">{cust.email} · {cust.phone || 'No phone'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-right text-xs">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 text-[10px] font-bold">
                        {cust.dealsCount || 0} Deals
                      </span>
                      {cust.purchasesCount > 0 && (
                        <span className="ml-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                          {cust.purchasesCount} Bought
                        </span>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right: Selected Customer Profile & Timeline */}
        <div className="lg:col-span-5 sticky top-28">
          {selectedCustomer ? (
            <div className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#E10600]/20 text-[#E10600] flex items-center justify-center text-xl font-bold font-display">
                  {selectedCustomer.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-display">{selectedCustomer.name}</h3>
                  <p className="text-xs text-slate-400">{selectedCustomer.email}</p>
                </div>
              </div>

              {/* Direct Quick WhatsApp */}
              {selectedCustomer.phone && (
                <a
                  href={`https://wa.me/${selectedCustomer.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp {selectedCustomer.phone}</span>
                </a>
              )}

              {/* Deal History */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Associated Deals & Inquiries ({customerProfile?.deals?.length || 0})
                </h4>
                {customerProfile?.deals?.length === 0 ? (
                  <p className="text-xs text-slate-500">No active deal requests.</p>
                ) : (
                  customerProfile?.deals?.map((d) => (
                    <div key={d._id} className="p-3 rounded-xl bg-[#08080C] border border-[#1B1D28] text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-white truncate max-w-[180px]">{d.carId?.title}</span>
                        <span className="text-[10px] uppercase font-bold text-[#E10600]">{d.status}</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Offer: PKR {(d.offerPrice || 0).toLocaleString()}</span>
                        <span>{new Date(d.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Purchase History */}
              <div className="space-y-3 pt-3 border-t border-[#1C1E2A]">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Delivered Vehicles ({customerProfile?.purchases?.length || 0})
                </h4>
                {customerProfile?.purchases?.length === 0 ? (
                  <p className="text-xs text-slate-500">No completed purchases recorded yet.</p>
                ) : (
                  customerProfile?.purchases?.map((p) => (
                    <div key={p._id} className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/30 text-xs space-y-1">
                      <span className="font-bold text-emerald-300 block">{p.carTitle}</span>
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Final: PKR {(p.salePrice || 0).toLocaleString()}</span>
                        <span>{new Date(p.saleDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          ) : (
            <div className="p-12 text-center bg-[#0F1016] border border-[#1E202B] rounded-3xl text-xs text-slate-400">
              Select a customer to view complete interaction timeline and vehicles.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
