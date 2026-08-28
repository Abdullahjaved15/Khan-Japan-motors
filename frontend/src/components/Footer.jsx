import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Car, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  Wrench, 
  FileText, 
  MessageSquare,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#060608] border-t border-[#181A24] text-slate-400 text-sm">
      {/* Trust Highlights Strip */}
      <div className="border-b border-[#14161F] py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#0D0E14] border border-[#1C1E2A]">
            <div className="w-11 h-11 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">All Pakistan Delivery</h4>
              <p className="text-xs text-slate-400 mt-0.5">Direct transport to your doorstep in any city</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#0D0E14] border border-[#1C1E2A]">
            <div className="w-11 h-11 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Japanese Auction Sheets</h4>
              <p className="text-xs text-slate-400 mt-0.5">100% verified original grade reports</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#0D0E14] border border-[#1C1E2A]">
            <div className="w-11 h-11 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center flex-shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Free 1st Month Service</h4>
              <p className="text-xs text-slate-400 mt-0.5">Complimentary mechanical & fluid checkup</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#0D0E14] border border-[#1C1E2A]">
            <div className="w-11 h-11 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Clear Documents</h4>
              <p className="text-xs text-slate-400 mt-0.5">Complete custom clearance & transfer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-black border border-[#E10600]/40">
                <img src="/logo.jpg" alt="Khan Japan Motors" className="w-full h-full object-cover" />
              </div>
              <span className="font-extrabold text-xl text-white font-display">
                KHAN JAPAN <span className="text-[#E10600]">MOTORS</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Sahiwal's premier dealership for authentic Japanese imported vehicles. Offering auction-grade Toyota, Honda, Suzuki, Daihatsu, and Nissan vehicles with complete transparency.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/923046638500"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-2 hover:bg-emerald-600/30 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp Us
              </a>
              <a
                href="tel:+923046638500"
                className="px-3.5 py-2 rounded-xl bg-[#E10600]/20 text-white border border-[#E10600]/40 text-xs font-semibold flex items-center gap-2 hover:bg-[#E10600]/30 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E10600]" />
                +92 304 6638500
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">Explore</h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E10600]" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/inventory" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E10600]" />
                  Browse Inventory
                </Link>
              </li>
              <li>
                <Link to="/inventory?status=available" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E10600]" />
                  Available Cars
                </Link>
              </li>
              <li>
                <Link to="/inventory?status=sold" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E10600]" />
                  Sold Track Record
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E10600]" />
                  About Dealership
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Brands */}
          <div>
            <h5 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">Japanese Brands</h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/inventory?brand=Toyota" className="hover:text-white transition-colors">
                  Toyota (Prado, Prius, Aqua)
                </Link>
              </li>
              <li>
                <Link to="/inventory?brand=Honda" className="hover:text-white transition-colors">
                  Honda (Vezel, Fit, Grace)
                </Link>
              </li>
              <li>
                <Link to="/inventory?brand=Suzuki" className="hover:text-white transition-colors">
                  Suzuki (Alto, Hustler, Wagon R)
                </Link>
              </li>
              <li>
                <Link to="/inventory?brand=Daihatsu" className="hover:text-white transition-colors">
                  Daihatsu (Mira, Move, Cast)
                </Link>
              </li>
              <li>
                <Link to="/inventory?brand=Nissan" className="hover:text-white transition-colors">
                  Nissan (Note e-Power, Dayz)
                </Link>
              </li>
            </ul>
          </div>

          {/* Dealership Info */}
          <div>
            <h5 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">Showroom Details</h5>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E10600] flex-shrink-0 mt-0.5" />
                <span>Khan Japan Motors Showroom, Sahiwal, Punjab, Pakistan</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E10600] flex-shrink-0" />
                <span>+92 304 6638500</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E10600] flex-shrink-0" />
                <span>Khanjapan.com@gmail.com</span>
              </div>
              <div className="pt-2 text-[11px] text-slate-500">
                Open Monday – Saturday: 10:00 AM – 9:00 PM
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bottom Bar */}
      <div className="border-t border-[#14161F] py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Khan Japan Motors (khanjapan.com). All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Designed for Premium Japanese Car Buyers</span>
            <span>·</span>
            <span>Sahiwal, Punjab, Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
