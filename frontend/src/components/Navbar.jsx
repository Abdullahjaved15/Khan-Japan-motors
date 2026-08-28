import React, { useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Car, 
  Phone, 
  ShieldCheck, 
  User, 
  LogOut, 
  KeyRound, 
  Menu, 
  X, 
  Compass, 
  MessageSquare, 
  CheckCircle2, 
  Lock,
  Flame
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onOpenAuthModal }) {
  const { mongoUser, isAdmin, logout, adminSecretLogin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminEmail, setAdminEmail] = useState('Khanjapan.com@gmail.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Hidden admin access: 3 clicks within 2 seconds on the logo
  const clickTimestamps = useRef([]);

  const handleLogoClick = (e) => {
    const now = Date.now();
    // Filter timestamps to only keep clicks from the last 2000ms
    clickTimestamps.current = [...clickTimestamps.current.filter(t => now - t < 2000), now];

    if (clickTimestamps.current.length >= 3) {
      e.preventDefault();
      clickTimestamps.current = [];
      setAdminModalOpen(true);
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setAdminLoading(true);
    setAdminError('');

    const res = await adminSecretLogin(adminPasscode, adminEmail, adminPassword);
    setAdminLoading(false);
    if (res.success) {
      setAdminModalOpen(false);
      setAdminPasscode('');
      navigate('/portal-x7q');
    } else {
      setAdminError(res.message || 'Incorrect passcode or admin credentials.');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#08080A]/90 backdrop-blur-md border-b border-[#1E202B]">
        {/* Top Contact Strip */}
        <div className="bg-[#0D0E12] border-b border-[#181A22] text-xs text-slate-400 py-1.5 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Direct Japanese Imports · Sahiwal, Pakistan
              </span>
              <span className="hidden md:inline-block text-slate-500">|</span>
              <span className="hidden md:inline-block text-slate-400">
                Nationwide Delivery · Free 1st Month Service
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a 
                href="https://wa.me/923046638500?text=Hi%20Khan%20Japan%20Motors,%20I%20am%20interested%20in%20your%20Japanese%20cars." 
                target="_blank" 
                rel="noreferrer"
                className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp: +92 304 6638500
              </a>
            </div>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo with Triple-Click Trigger */}
          <div className="flex items-center gap-3">
            <Link 
              to="/" 
              onClick={handleLogoClick}
              className="flex items-center gap-3 group select-none cursor-pointer"
              title="Khan Japan Motors"
            >
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-black border border-[#E10600]/40 group-hover:border-[#E10600] transition-all shadow-md group-hover:shadow-[0_0_15px_rgba(225,6,0,0.4)]">
                <img 
                  src="/logo.jpg" 
                  alt="Khan Japan Motors" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=100&q=80';
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5 font-display">
                  KHAN JAPAN <span className="text-[#E10600]">MOTORS</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                  Expert in Japanese Cars · Sahiwal
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                to="/portal-x7q"
                className="ml-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E10600] text-white flex items-center gap-1.5 shadow-red-sm hover:bg-[#FF1E16] transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Portal
              </Link>
            )}
          </nav>

          {/* Right Action Items */}
          <div className="hidden md:flex items-center gap-3">
            {mongoUser ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#14151B] border border-[#232532] text-sm text-slate-200 hover:border-[#E10600]/40 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-[#E10600]/20 text-[#E10600] font-bold flex items-center justify-center text-xs">
                    {mongoUser.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="font-medium text-xs max-w-[100px] truncate">{mongoUser.name}</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onOpenAuthModal && onOpenAuthModal('login')}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all flex items-center gap-2"
              >
                <User className="w-4 h-4 text-[#E10600]" />
                Sign In
              </button>
            )}

            <a
              href="tel:+923046638500"
              className="px-4 py-2 rounded-xl text-sm font-bold bg-[#E10600] hover:bg-[#FF1E16] text-white transition-all shadow-[0_0_15px_rgba(225,6,0,0.35)] hover:shadow-[0_0_20px_rgba(225,6,0,0.6)] flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#14151B] text-slate-300 hover:text-white border border-[#232532]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0A0E] border-b border-[#1E202B] px-4 pt-2 pb-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-base font-medium ${
                  location.pathname === link.path
                    ? 'text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 font-semibold'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {isAdmin && (
              <Link
                to="/portal-x7q"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-base font-semibold bg-[#E10600] text-white"
              >
                Admin Management Portal
              </Link>
            )}

            <div className="pt-4 border-t border-[#1E202B] flex flex-col gap-2">
              {mongoUser ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#14151B] border border-[#232532] text-sm text-white"
                  >
                    <span>My Dashboard & Deals</span>
                    <span className="text-xs text-[#E10600] font-semibold">{mongoUser.name}</span>
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuthModal && onOpenAuthModal('login');
                  }}
                  className="w-full py-2.5 rounded-xl text-center text-sm font-semibold bg-white/10 text-white"
                >
                  Sign In / Register
                </button>
              )}

              <a
                href="https://wa.me/923046638500"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-xl text-center text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Dealership
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Secret Admin Passcode Modal (Revealed by Triple-Click on Logo) */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-lg p-4 animate-fade-in">
          <div className="relative w-full max-w-md bg-[#0F1016] border border-[#E10600]/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(225,6,0,0.3)]">
            <button
              onClick={() => setAdminModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 border border-[#E10600] flex items-center justify-center text-[#E10600]">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">Authorized Staff Gateway</h3>
                <p className="text-xs text-slate-400">Khan Japan Motors Management</p>
              </div>
            </div>

            {adminError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                {adminError}
              </div>
            )}

            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Admin Passcode
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={adminPasscode}
                    onChange={(e) => setAdminPasscode(e.target.value)}
                    placeholder="Enter secret passcode..."
                    className="w-full bg-[#08080A] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#E10600]"
                    autoFocus
                  />
                  <Lock className="w-4 h-4 text-slate-500 absolute right-3.5 top-3" />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Default passcode: khanjapan_admin_passcode_sahiwal</p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={adminLoading}
                  className="w-full py-2.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-sm shadow-[0_0_20px_rgba(225,6,0,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {adminLoading ? 'Verifying Access...' : 'Unlock Admin Portal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
