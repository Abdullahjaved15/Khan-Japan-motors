import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Truck, 
  Wrench, 
  Search, 
  ArrowRight, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  Star, 
  Car, 
  Phone, 
  MessageSquare, 
  ChevronRight,
  Award,
  Layers
} from 'lucide-react';
import api from '../config/api';
import CarCard from '../components/CarCard';

export default function Home() {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchBrand, setSearchBrand] = useState('all');
  const [searchFuel, setSearchFuel] = useState('all');
  const [searchPrice, setSearchPrice] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/cars/featured');
        if (res.data.success) {
          setFeaturedCars(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load featured cars:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchBrand !== 'all') params.append('brand', searchBrand);
    if (searchFuel !== 'all') params.append('fuelType', searchFuel);
    if (searchPrice !== 'all') {
      if (searchPrice === 'under_40') params.append('priceMax', '4000000');
      else if (searchPrice === '40_80') {
        params.append('priceMin', '4000000');
        params.append('priceMax', '8000000');
      } else if (searchPrice === 'above_80') {
        params.append('priceMin', '8000000');
      }
    }
    navigate(`/inventory?${params.toString()}`);
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-12 pb-20">
        {/* Ambient Dark Gradient & Radial Red Lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#E10600]/15 via-[#08080A] to-[#08080A] pointer-events-none"></div>
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] bg-[#E10600]/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-950/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181A24] border border-[#E10600]/30 text-xs font-semibold text-slate-300">
                <span className="w-2 h-2 rounded-full bg-[#E10600] animate-ping" />
                <span>SAHIWAL'S TRUSTED JAPANESE CAR DEALERSHIP</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] font-display">
                Drive Authentic <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#E10600]">
                  Japanese Excellence
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Specialists in authentic auction-sheet verified Japanese imports. From luxury Land Cruisers and eco-friendly Hybrids to fuel-saving Kei cars with <strong>free 1st-month service</strong> and <strong>nationwide delivery across Pakistan</strong>.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/inventory"
                  className="px-7 py-3.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-sm transition-all shadow-[0_0_25px_rgba(225,6,0,0.5)] hover:shadow-[0_0_35px_rgba(225,6,0,0.75)] flex items-center gap-2.5"
                >
                  <span>Explore Showroom Inventory</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/923046638500?text=Hello%20Khan%20Japan%20Motors,%20I%20want%20to%20inquire%20about%20your%20available%20cars."
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-[#14151D] hover:bg-[#1C1E2A] text-white border border-[#272938] font-bold text-sm transition-all flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Quick Trust Tickers */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400 border-t border-[#1C1E2A]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E10600]" />
                  <span>100% Genuine Auction Sheets</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E10600]" />
                  <span>Direct Port-to-Showroom</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E10600]" />
                  <span>Clear Customs & Excise</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#1E202B] to-[#0A0A0C] p-1 shadow-2xl border border-[#262838] group">
                <div className="relative rounded-[22px] overflow-hidden bg-[#0A0A0C] h-[380px] sm:h-[420px]">
                  <img
                    src="https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=80"
                    alt="Toyota Land Cruiser Prado - Khan Japan Motors"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-black/30"></div>

                  {/* Floating Highlight Card */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#111218]/90 backdrop-blur-md border border-white/10 shadow-xl">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#E10600] tracking-wider">
                          Showroom Spotlight
                        </span>
                        <h4 className="text-sm font-bold text-white mt-0.5">Toyota Prado TX-L Grade 5.0</h4>
                        <p className="text-xs text-slate-400">Fresh Japanese Import · Unregistered</p>
                      </div>
                      <Link
                        to="/inventory"
                        className="p-2.5 rounded-xl bg-[#E10600] text-white hover:bg-[#FF1E16] transition-colors"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Quick Search Floating Bar */}
          <div className="mt-12 p-4 sm:p-5 rounded-2xl bg-[#101117]/95 border border-[#232534] shadow-[0_15px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Brand / Make
                </label>
                <select
                  value={searchBrand}
                  onChange={(e) => setSearchBrand(e.target.value)}
                  className="w-full bg-[#08080C] border border-[#222430] text-xs text-white rounded-xl px-3.5 py-2.5 focus:border-[#E10600] focus:outline-none"
                >
                  <option value="all">All Brands (Toyota, Honda, Suzuki...)</option>
                  <option value="Toyota">Toyota</option>
                  <option value="Honda">Honda</option>
                  <option value="Suzuki">Suzuki</option>
                  <option value="Daihatsu">Daihatsu</option>
                  <option value="Nissan">Nissan</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Fuel / Powertrain
                </label>
                <select
                  value={searchFuel}
                  onChange={(e) => setSearchFuel(e.target.value)}
                  className="w-full bg-[#08080C] border border-[#222430] text-xs text-white rounded-xl px-3.5 py-2.5 focus:border-[#E10600] focus:outline-none"
                >
                  <option value="all">All Powertrains</option>
                  <option value="Hybrid">Hybrid (e:HEV / Synergy Drive)</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Electric">Electric / e-Power</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Budget (PKR)
                </label>
                <select
                  value={searchPrice}
                  onChange={(e) => setSearchPrice(e.target.value)}
                  className="w-full bg-[#08080C] border border-[#222430] text-xs text-white rounded-xl px-3.5 py-2.5 focus:border-[#E10600] focus:outline-none"
                >
                  <option value="all">Any Price</option>
                  <option value="under_40">Under 40 Lacs (Kei & Small Cars)</option>
                  <option value="40_80">40 Lacs – 80 Lacs (Prius, Vezel, Aqua)</option>
                  <option value="above_80">80 Lacs+ (Prado, Premio, SUVs)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider shadow-red-sm flex items-center justify-center gap-2 transition-all h-[38px]"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Inventory</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>

      {/* 2. FEATURED CARS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Hand-Picked Japanese Units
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

      {/* 3. WHY KHAN JAPAN MOTORS (Trust Pillars) */}
      <section className="bg-[#0C0D12] border-y border-[#181A24] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] mb-1 block">
              The Khan Japan Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              Why Pakistani Buyers Choose Us
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              We eliminate the uncertainty of buying imported cars with 100% verified Japanese auction sheets, genuine mileage verification, and unmatched after-sales care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#111218] border border-[#20222D] hover:border-[#E10600]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white font-display">All Over Pakistan Delivery</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Whether you are in Karachi, Islamabad, Peshawar, Multan, or Lahore, we arrange insured car-carrier transport right to your doorstep.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111218] border border-[#20222D] hover:border-[#E10600]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white font-display">Japanese Auction Sheet Verification</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Every unit comes with an original Japanese auction grade (4.0, 4.5, 5.0). We verify every sheet on live Japanese auction databases.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111218] border border-[#20222D] hover:border-[#E10600]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white font-display">Free 1st Month Service</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Enjoy complete peace of mind with our complimentary first month mechanical inspection, fluid top-up, and computerized scan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SHOWROOM LOCATION & DIRECT CONTACT STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#14151C] via-[#101117] to-[#1E0B0B] border border-[#2E1616] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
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
        </div>
      </section>

    </div>
  );
}
