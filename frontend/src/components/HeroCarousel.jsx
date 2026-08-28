import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ChevronLeft, ChevronRight, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import api from '../config/api';

export default function HeroCarousel({ siteSettings }) {
  const [banners, setBanners] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await api.get('/banners');
        if (res.data.success && res.data.data.length > 0) {
          setBanners(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching hero banners:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  // Auto-advance carousel every 6 seconds
  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const activeBanner = banners[currentSlide] || {
    title: 'Direct Japanese Auction Imports',
    subtitle: '100% Genuine USS Tokyo & CAA Auction Sheets Verified · Nationwide Delivery Across Pakistan',
    badgeText: 'Grade 5.0 & 4.5 Auction Verified',
    imageUrl: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1600&q=80',
    linkUrl: '/inventory'
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Main Hero Carousel Container */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0A0A0C] border border-[#232534] shadow-2xl h-[380px] sm:h-[460px] flex items-center">
        {/* Background Image with Dark & Red Automotive Gradients */}
        <div className="absolute inset-0">
          <img
            key={activeBanner.imageUrl}
            src={activeBanner.imageUrl}
            alt={activeBanner.title}
            className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/85 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-black/40"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#E10600]/20 via-transparent to-transparent"></div>
        </div>

        {/* Floating "Safe Trade Guarantee" Badge (Top Right) */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-black/80 backdrop-blur-md border border-emerald-500/30 text-xs shadow-xl">
          <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase text-emerald-400 block tracking-wider">
              Safe Trade Guarantee
            </span>
            <span className="text-white text-[11px] font-medium">100% Payment & Document Security</span>
          </div>
        </div>

        {/* Carousel Content */}
        <div className="relative z-10 max-w-2xl p-6 sm:p-12 space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181A24]/90 backdrop-blur-md border border-[#E10600]/40 text-xs font-bold text-slate-200">
            <span className="w-2 h-2 rounded-full bg-[#E10600] animate-ping" />
            <span>{activeBanner.badgeText || 'Direct Japanese Import'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1] font-display">
            {activeBanner.title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg">
            {activeBanner.subtitle}
          </p>

          <div className="pt-2 flex items-center gap-4">
            <Link
              to={activeBanner.linkUrl || '/inventory'}
              className="px-6 py-3 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(225,6,0,0.5)] flex items-center gap-2"
            >
              <span>Explore This Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Carousel Controls & Indicators */}
        {banners.length > 1 && (
          <>
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-6 sm:left-12 z-20 flex items-center gap-2">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    currentSlide === idx ? 'w-6 bg-[#E10600]' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* 2. Welcome Credibility & Trust Strip */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0D0E14] border border-[#1E202B] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white font-display">
              {siteSettings?.welcomeHeading || 'Welcome to Khan Japan Motors!'}
            </h3>
            <p className="text-slate-400 mt-0.5 max-w-2xl">
              {siteSettings?.trustStatement || 'Trusted Importer of Japanese Vehicles in Sahiwal — Nationwide Delivery, Free 1st-Month Service & 100% Verified Auction Sheets.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="px-3 py-1.5 rounded-xl bg-[#151722] border border-[#262838] text-slate-300 text-[11px] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E10600]" />
            Direct Port-to-Showroom
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-[#151722] border border-[#262838] text-slate-300 text-[11px] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E10600]" />
            Legal Customs Clear
          </span>
        </div>
      </div>

    </div>
  );
}
