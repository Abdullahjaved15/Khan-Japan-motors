import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  PlusCircle, 
  Inbox, 
  BadgeDollarSign, 
  Users, 
  Settings, 
  LogOut, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { mongoUser, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Guard: if not admin, redirect or show login prompt
  if (!isAdmin) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#101117] border border-[#232532] rounded-3xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-white">Administrator Access Required</h2>
          <p className="text-xs text-slate-400">
            This area is restricted to authorized dealership personnel of Khan Japan Motors.
          </p>
          <Link
            to="/"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#E10600] text-white font-bold text-xs"
          >
            Return to Public Website
          </Link>
        </div>
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard Overview', path: '/portal-x7q', icon: LayoutDashboard, exact: true },
    { name: 'Manage Inventory', path: '/portal-x7q/inventory', icon: Car },
    { name: 'Add New Car', path: '/portal-x7q/add-car', icon: PlusCircle },
    { name: 'Makers & Brands', path: '/portal-x7q/makers', icon: Settings },
    { name: 'Hero Banners & Copy', path: '/portal-x7q/banners', icon: LayoutDashboard },
    { name: 'Popular Rankings', path: '/portal-x7q/rankings', icon: ShieldCheck },
    { name: 'Leads & Deal Requests', path: '/portal-x7q/deals', icon: Inbox },
    { name: 'Sales History Ledger', path: '/portal-x7q/sales', icon: BadgeDollarSign },
    { name: 'Customer Database', path: '/portal-x7q/customers', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-slate-100 flex flex-col md:flex-row">
      
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-[#0D0E14] border-r border-[#1C1E2A] p-5 flex flex-col justify-between flex-shrink-0">
        <div className="space-y-6">
          {/* Top Brand Tag */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-black border border-[#E10600]/40 overflow-hidden">
              <img src="/logo.jpg" alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-sm font-black text-white font-display">KHAN JAPAN</span>
              <span className="text-[10px] block font-bold text-[#E10600] uppercase tracking-wider">
                Admin Control Room
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = item.exact
                ? location.pathname === item.path
                : location.pathname.startsWith(item.path);
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.35)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-[#1C1E2A] space-y-2">
          <Link
            to="/"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock & Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl">
        <Outlet />
      </main>

    </div>
  );
}
