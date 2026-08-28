import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Award, 
  Truck, 
  Flame,
  Star,
  Zap,
  PhoneCall
} from 'lucide-react';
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

  const defaultBanners = [
    {
      title: 'Direct Japanese Auction Imports',
      subtitle: '100% Genuine USS Tokyo & CAA Auction Sheets Verified · Nationwide Insured Doorstep Delivery Across Pakistan',
      badgeText: 'Grade 5.0 & 4.5 Verified Imports',
      imageUrl: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1600&q=85',
      linkUrl: '/inventory'
    },
    {
      title: 'Eco Hybrid & Fuel Savers',
      subtitle: 'Experience 25+ km/L fuel efficiency with Toyota Prius, Aqua, and Honda Vezel e:HEV with Free 1st-Month Service',
      badgeText: 'Fixed Oneprice Deals Available',
      imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=85',
      linkUrl: '/inventory?oneprice=true'
    },
    {
      title: 'Kei Cars & Compact Urban Cruisers',
      subtitle: 'Suzuki Alto Lapin, Daihatsu Mira e:S, and Nissan Dayz with pristine auction sheets & genuine low mileage',
      badgeText: 'Kei Car Specialists in Sahiwal',
      imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=85',
      linkUrl: '/inventory?fuelType=Petrol'
    }
  ];

  const slideList = banners.length > 0 ? banners : defaultBanners;
  const activeBanner = slideList[currentSlide] || slideList[0];

  return (
    <div className="space-y-6">
      
      {/* 1. Ultra-Luxurious Hero Banner Stage */}
      <div className="relative rounded-3xl overflow-hidden bg-[#07080C] border border-[#232638] shadow-[0_20px_60px_rgba(0,0,0,0.9)] min-h-[420px] sm:min-h-[480px] flex items-center">
        
        {/* Background Image Carousel with Cinematic Lighting Gradients */}
        <div className="absolute inset-0">
          <img
            key={activeBanner.imageUrl}
            src={activeBanner.imageUrl}
            alt={activeBanner.title}
            className="w-full h-full object-cover transition-all duration-1000 ease-out scale-105"
          />
          {/* Multi-layered dark gradients for readability & racing atmosphere */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080C] via-[#08080C]/90 via-55% to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/40 to-black/60"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#E10600]/30 via-transparent to-transparent"></div>
        </div>

        {/* Ambient Top Racing Red Light Strip */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E10600] to-transparent"></div>

        {/* Floating Top Right "Safe Trade Guarantee" Luxury Badge */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 hidden md:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0F1017]/90 backdrop-blur-xl border border-emerald-500/40 text-xs shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 border border-emerald-500/30">
            <ShieldCheck className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">
                Safe Trade Guarantee
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <span className="text-white text-[11px] font-bold block mt-0.5">
              100% Payment & Document Security
            </span>
          </div>
        </div>

        {/* Carousel Text & Content Layer */}
        <div className="relative z-10 max-w-2xl p-6 sm:p-12 lg:p-14 space-y-5 text-left">
          
          {/* Animated Pill Tagline */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-[#E10600]/50 text-xs font-bold text-slate-100 shadow-[0_0_15px_rgba(225,6,0,0.3)]">
            <span className="w-2 h-2 rounded-full bg-[#E10600] animate-ping" />
            <span className="tracking-wide uppercase text-[11px] text-[#FF4D47]">
              {activeBanner.badgeText || 'Direct Japanese Import'}
            </span>
          </div>

          {/* Bold Display Heading with Red Gradient Emphasis */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] font-display">
            {activeBanner.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg font-medium">
            {activeBanner.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to={activeBanner.linkUrl || '/inventory'}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#B00500] to-[#E10600] hover:from-[#E10600] hover:to-[#FF261E] text-white font-black text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_30px_rgba(225,6,0,0.55)] flex items-center gap-2 group hover:scale-[1.02]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="https://wa.me/923046638500?text=Hello%20Khan%20Japan%20Motors,%20I%20am%20interested%20in%20importing%20a%20Japanese%20car."
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3.5 rounded-xl bg-[#141520]/80 hover:bg-[#1A1C2B] text-slate-200 hover:text-white border border-[#27293C] hover:border-white/30 text-xs font-bold transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>Talk to Importer</span>
            </a>
          </div>

          {/* Micro Stat Badges */}
          <div className="pt-3 flex flex-wrap items-center gap-3 text-[11px] text-slate-300 font-semibold">
            <span className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              4.9/5 Rating
            </span>
            <span className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <Truck className="w-3.5 h-3.5 text-[#E10600]" />
              All-Pakistan Delivery
            </span>
            <span className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              USS Tokyo Verified
            </span>
          </div>
        </div>

        {/* Carousel Controls */}
        {slideList.length > 1 && (
          <>
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slideList.length) % slideList.length)}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E10600] text-white flex items-center justify-center border border-white/15 transition-all shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slideList.length)}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E10600] text-white flex items-center justify-center border border-white/15 transition-all shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Slide Indicator Bars */}
            <div className="absolute bottom-4 left-6 sm:left-14 z-20 flex items-center gap-2">
              {slideList.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-8 bg-[#E10600] shadow-[0_0_10px_rgba(225,6,0,0.8)]' : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* 2. Enhanced Welcome Credibility & Dealership Trust Strip */}
      <div className="relative rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-[#12131C] via-[#0E0F16] to-[#180C0C] border border-[#272A3C] shadow-xl overflow-hidden">
        {/* Subtle background red flare */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#E10600]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E10600]/30 to-[#E10600]/10 text-[#E10600] border border-[#E10600]/40 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(225,6,0,0.25)]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase text-[#E10600] tracking-widest block font-display">
                  Sahiwal Direct Importer
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[9px] font-extrabold border border-emerald-500/30">
                  VERIFIED DEALERSHIP
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-white font-display mt-0.5">
                {siteSettings?.welcomeHeading || 'Welcome to Khan Japan Motors!'}
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                {siteSettings?.trustStatement || 'Direct Importers of Top-Tier Japanese Vehicles in Sahiwal — Guaranteed Genuine Auction Sheets, Insured Nationwide Doorstep Delivery & Free 30-Day First-Month Service.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0 pt-2 lg:pt-0">
            <div className="px-3.5 py-2 rounded-xl bg-[#090A0E] border border-[#232638] text-slate-200 text-xs font-bold flex items-center gap-2 shadow-inner">
              <CheckCircle2 className="w-4 h-4 text-[#E10600]" />
              <span>Direct Port Clearance</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-[#090A0E] border border-[#232638] text-slate-200 text-xs font-bold flex items-center gap-2 shadow-inner">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>100% Legal Documentation</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
