import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Truck, 
  Wrench, 
  ArrowRight, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  Car, 
  Phone, 
  MessageSquare, 
  ChevronRight,
  BadgePercent,
  BarChart3,
  BookOpen
} from 'lucide-react';
import api from '../config/api';
import CarCard from '../components/CarCard';
import HeroCarousel from '../components/HeroCarousel';
import StructuredSearchBar from '../components/StructuredSearchBar';
import BrandLogoFilters from '../components/BrandLogoFilters';
import PopularRankings from '../components/PopularRankings';

export default function Home() {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [siteSettings, setSiteSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featuredRes, settingsRes] = await Promise.all([
          api.get('/cars/featured'),
          api.get('/settings')
        ]);

        if (featuredRes.data.success) {
          setFeaturedCars(featuredRes.data.data);
        }
        if (settingsRes.data.success) {
          setSiteSettings(settingsRes.data.data);
        }
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 pb-20">
      
      {/* 1. HERO ROTATING BANNER & WELCOME TRUST STRIP */}
      <HeroCarousel siteSettings={siteSettings} />

      {/* 2. QUICK-ACCESS TAB STRIP (Available Cars | Oneprice Cars | Sales Statistics | Car Catalogue) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          to="/inventory?status=available"
          className="p-4 rounded-2xl bg-[#101117] hover:bg-[#161822] border border-[#202230] hover:border-[#E10600]/60 transition-all flex items-center justify-between group shadow-sm hover:shadow-[0_10px_25px_rgba(225,6,0,0.15)] hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center font-bold">
              <Car className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-black text-white uppercase tracking-wider group-hover:text-[#E10600] transition-colors">
                Available Cars
              </h4>
              <span className="text-[11px] text-slate-400">Ready in Showroom</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
        </Link>

        <Link
          to="/inventory?oneprice=true"
          className="p-4 rounded-2xl bg-[#101117] hover:bg-[#161822] border border-[#202230] hover:border-[#E10600]/60 transition-all flex items-center justify-between group shadow-sm hover:shadow-[0_10px_25px_rgba(225,6,0,0.15)] hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold">
              <BadgePercent className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-black text-white uppercase tracking-wider group-hover:text-emerald-400 transition-colors">
                Oneprice Cars
              </h4>
              <span className="text-[11px] text-slate-400">Fixed / Best Price</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
        </Link>

        <Link
          to="/sales-statistics"
          className="p-4 rounded-2xl bg-[#101117] hover:bg-[#161822] border border-[#202230] hover:border-[#E10600]/60 transition-all flex items-center justify-between group shadow-sm hover:shadow-[0_10px_25px_rgba(225,6,0,0.15)] hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center font-bold">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-black text-white uppercase tracking-wider group-hover:text-amber-400 transition-colors">
                Sales Statistics
              </h4>
              <span className="text-[11px] text-slate-400">150+ Delivered</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
        </Link>

        <Link
          to="/inventory?status=all"
          className="p-4 rounded-2xl bg-[#101117] hover:bg-[#161822] border border-[#202230] hover:border-[#E10600]/60 transition-all flex items-center justify-between group shadow-sm hover:shadow-[0_10px_25px_rgba(225,6,0,0.15)] hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-black text-white uppercase tracking-wider group-hover:text-sky-400 transition-colors">
                Car Catalogue
              </h4>
              <span className="text-[11px] text-slate-400">Full Catalog View</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
        </Link>
      </div>

      {/* 3. STRUCTURED SEARCH BAR WIDGET */}
      <StructuredSearchBar />

      {/* 4. BRAND / MAKER LOGO QUICK FILTERS */}
      <BrandLogoFilters />

      {/* 5. POPULAR USED CAR RANKING SECTION */}
      <PopularRankings />

      {/* 6. FEATURED CARS SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Verified Japanese Units
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              Featured Showroom Inventory
            </h2>
          </div>
          <Link
            to="/inventory"
            className="text-xs font-bold text-[#E10600] hover:text-[#FF2A22] flex items-center gap-1 group w-fit"
          >
            <span>View All Available Cars</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-[#12131A] animate-pulse border border-[#20222D]"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </section>

      {/* 7. WHY KHAN JAPAN MOTORS (Trust Pillars) */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[#0C0D12] border border-[#1E202B] space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600]">
            The Khan Japan Guarantee
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Why Pakistani Buyers Choose Us
          </h2>
          <p className="text-xs text-slate-400">
            We eliminate the uncertainty of buying imported cars with 100% verified Japanese auction sheets, genuine mileage verification, and unmatched after-sales care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#111218] border border-[#20222D] hover:border-[#E10600]/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-display">All Pakistan Delivery</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Whether you are in Karachi, Islamabad, Peshawar, Multan, or Lahore, we arrange insured car-carrier transport right to your doorstep.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111218] border border-[#20222D] hover:border-[#E10600]/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Japanese Auction Sheet Verification</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Every unit comes with an original Japanese auction grade (4.0, 4.5, 5.0). We verify every sheet on live Japanese auction databases.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111218] border border-[#20222D] hover:border-[#E10600]/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Free 1st Month Service</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Enjoy complete peace of mind with our complimentary first month mechanical inspection, fluid top-up, and computerized scan.
            </p>
          </div>
        </div>
      </section>

      {/* 8. SHOWROOM LOCATION & DIRECT CONTACT STRIP */}
      <section className="rounded-3xl bg-gradient-to-r from-[#14151C] via-[#101117] to-[#1E0B0B] border border-[#2E1616] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] block">
            Visit Our Sahiwal Showroom
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white font-display">
            Looking for a Specific Japanese Model?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We can import custom auction cars directly from USS Tokyo, CAA, and TAA auctions according to your desired grade, color, and budget.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href="https://wa.me/923046638500?text=Hello%20Khan%20Japan%20Motors,%20I%20want%20to%20order%20a%20custom%20Japanese%20car%20import."
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp: +92 304 6638500</span>
            </a>
            <a
              href="tel:+923046638500"
              className="px-6 py-3 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs flex items-center gap-2 shadow-red-sm transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call Showroom Direct</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
