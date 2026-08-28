import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  SlidersHorizontal, 
  Car, 
  Sparkles, 
  X, 
  ChevronDown, 
  Check,
  BadgePercent
} from 'lucide-react';
import api from '../config/api';
import CarCard, { formatPKR } from '../components/CarCard';
import StructuredSearchBar from '../components/StructuredSearchBar';

export default function Inventory() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Filters State
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || searchParams.get('maker') || 'all');
  const [model, setModel] = useState(searchParams.get('model') || 'all');
  const [status, setStatus] = useState(searchParams.get('status') || 'all');
  const [oneprice, setOneprice] = useState(searchParams.get('oneprice') === 'true');
  const [fuelType, setFuelType] = useState(searchParams.get('fuelType') || 'all');
  const [transmission, setTransmission] = useState(searchParams.get('transmission') || 'all');
  const [bodyType, setBodyType] = useState(searchParams.get('bodyType') || 'all');
  const [condition, setCondition] = useState(searchParams.get('condition') || 'all');
  const [yearFrom, setYearFrom] = useState(searchParams.get('yearFrom') || '');
  const [yearTo, setYearTo] = useState(searchParams.get('yearTo') || '');
  const [engineFrom, setEngineFrom] = useState(searchParams.get('engineFrom') || '');
  const [engineTo, setEngineTo] = useState(searchParams.get('engineTo') || '');
  const [priceMax, setPriceMax] = useState(searchParams.get('priceMax') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'createdAt');

  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state with URL params changes
  useEffect(() => {
    setBrand(searchParams.get('brand') || searchParams.get('maker') || 'all');
    setModel(searchParams.get('model') || 'all');
    setStatus(searchParams.get('status') || 'all');
    setOneprice(searchParams.get('oneprice') === 'true');
    setFuelType(searchParams.get('fuelType') || 'all');
    setYearFrom(searchParams.get('yearFrom') || '');
    setYearTo(searchParams.get('yearTo') || '');
    setEngineFrom(searchParams.get('engineFrom') || '');
    setEngineTo(searchParams.get('engineTo') || '');
  }, [searchParams]);

  const fetchCars = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (brand !== 'all') params.append('brand', brand);
      if (model !== 'all') params.append('model', model);
      if (status !== 'all') params.append('status', status);
      if (oneprice) params.append('oneprice', 'true');
      if (fuelType !== 'all') params.append('fuelType', fuelType);
      if (transmission !== 'all') params.append('transmission', transmission);
      if (bodyType !== 'all') params.append('bodyType', bodyType);
      if (condition !== 'all') params.append('condition', condition);
      if (yearFrom) params.append('yearFrom', yearFrom);
      if (yearTo) params.append('yearTo', yearTo);
      if (engineFrom) params.append('engineFrom', engineFrom);
      if (engineTo) params.append('engineTo', engineTo);
      if (priceMax) params.append('priceMax', priceMax);
      if (sortBy) params.append('sortBy', sortBy);

      const res = await api.get(`/cars?${params.toString()}`);
      if (res.data.success) {
        setCars(res.data.data);
        setTotalCount(res.data.pagination.total);
      }
    } catch (err) {
      console.error('Error fetching inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, [brand, model, status, oneprice, fuelType, transmission, bodyType, condition, yearFrom, yearTo, engineFrom, engineTo, priceMax, sortBy]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCars();
  };

  const handleResetFilters = () => {
    setSearch('');
    setBrand('all');
    setModel('all');
    setStatus('all');
    setOneprice(false);
    setFuelType('all');
    setTransmission('all');
    setBodyType('all');
    setCondition('all');
    setYearFrom('');
    setYearTo('');
    setEngineFrom('');
    setEngineTo('');
    setPriceMax('');
    setSortBy('createdAt');
    setSearchParams({});
  };

  const brandsList = ['all', 'Toyota', 'Honda', 'Suzuki', 'Daihatsu', 'Nissan', 'Mazda', 'Mitsubishi'];
  const fuelTypesList = ['all', 'Hybrid', 'Petrol', 'Electric', 'Plug-in Hybrid'];
  const bodyTypesList = ['all', 'SUV', 'Sedan', 'Hatchback', 'Crossover', 'Van/MPV'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1E202B] pb-6">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E10600] flex items-center gap-1.5 mb-1">
            <Car className="w-3.5 h-3.5" />
            Khan Japan Motors Showroom
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Japanese Used & Import Inventory
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Showing {totalCount} verified Japanese vehicles with original auction sheets
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
            className="px-4 py-2 rounded-xl bg-[#14151D] border border-[#272938] text-xs font-semibold text-white flex items-center gap-2 hover:border-[#E10600]/40 transition-colors"
          >
            <Filter className="w-4 h-4 text-[#E10600]" />
            <span>{showAdvancedSearch ? 'Hide Advanced Search' : 'Structured Search Bar'}</span>
          </button>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden px-4 py-2 rounded-xl bg-[#14151D] border border-[#272938] text-xs font-semibold text-white flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#E10600]" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline-block">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#14151D] border border-[#272938] text-xs text-white rounded-xl px-3 py-2 focus:border-[#E10600] focus:outline-none"
            >
              <option value="createdAt">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="year_desc">Year: Latest First</option>
              <option value="mileage_asc">Mileage: Lowest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Expandable Structured Search Bar */}
      {showAdvancedSearch && (
        <div className="animate-fade-in">
          <StructuredSearchBar
            initialFilters={{ brand, model, yearFrom, yearTo, engineFrom, engineTo }}
            onSearch={(params) => {
              setSearchParams(params);
            }}
          />
        </div>
      )}

      {/* Main Grid with Filter Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-[#0F1016] border border-[#1E202B] rounded-2xl p-5 space-y-6 sticky top-28">
          <div className="flex items-center justify-between border-b border-[#1E202B] pb-3">
            <span className="text-xs font-bold text-white flex items-center gap-2 uppercase tracking-wider">
              <Filter className="w-3.5 h-3.5 text-[#E10600]" />
              Filter Inventory
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[11px] text-slate-400 hover:text-[#E10600] flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Search Keyword */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Search by Model / Keyword
            </label>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g. Prado, Prius, Vezel..."
                className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3 py-2 text-xs text-white focus:outline-none pl-8"
              />
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
            </form>
          </div>

          {/* Oneprice Cars Toggle */}
          <div className="p-3 rounded-xl bg-[#12131C] border border-[#232534]">
            <label className="flex items-center gap-2.5 text-xs font-bold text-white cursor-pointer select-none">
              <input
                type="checkbox"
                checked={oneprice}
                onChange={(e) => setOneprice(e.target.checked)}
                className="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
              />
              <span className="flex items-center gap-1.5 text-emerald-400">
                <BadgePercent className="w-4 h-4" />
                Oneprice Fixed Price Only
              </span>
            </label>
          </div>

          {/* Availability / Sold Status Toggle */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Vehicle Status
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#08080C] rounded-xl border border-[#232532] text-xs">
              <button
                type="button"
                onClick={() => setStatus('all')}
                className={`py-1.5 rounded-lg font-medium transition-all ${
                  status === 'all' ? 'bg-[#E10600] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setStatus('available')}
                className={`py-1.5 rounded-lg font-medium transition-all ${
                  status === 'available' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Available
              </button>
              <button
                type="button"
                onClick={() => setStatus('sold')}
                className={`py-1.5 rounded-lg font-medium transition-all ${
                  status === 'sold' ? 'bg-rose-900 text-rose-200' : 'text-slate-400 hover:text-white'
                }`}
              >
                Sold
              </button>
            </div>
          </div>

          {/* Brand Selection */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Brand / Manufacturer
            </label>
            <div className="flex flex-wrap gap-1.5">
              {brandsList.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => { setBrand(b); setModel('all'); }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    brand.toLowerCase() === b.toLowerCase()
                      ? 'bg-[#E10600] text-white border border-[#E10600]'
                      : 'bg-[#14151D] text-slate-300 border border-[#232532] hover:border-slate-500'
                  }`}
                >
                  {b === 'all' ? 'All Brands' : b}
                </button>
              ))}
            </div>
          </div>

          {/* Fuel / Powertrain */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Powertrain
            </label>
            <div className="flex flex-wrap gap-1.5">
              {fuelTypesList.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFuelType(f)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    fuelType === f
                      ? 'bg-[#E10600] text-white border border-[#E10600]'
                      : 'bg-[#14151D] text-slate-300 border border-[#232532] hover:border-slate-500'
                  }`}
                >
                  {f === 'all' ? 'All' : f}
                </button>
              ))}
            </div>
          </div>

          {/* Body Type */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Body Type
            </label>
            <div className="flex flex-wrap gap-1.5">
              {bodyTypesList.map((bt) => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => setBodyType(bt)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    bodyType === bt
                      ? 'bg-[#E10600] text-white border border-[#E10600]'
                      : 'bg-[#14151D] text-slate-300 border border-[#232532] hover:border-slate-500'
                  }`}
                >
                  {bt === 'all' ? 'All' : bt}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Range */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                Max Budget (PKR)
              </label>
              {priceMax && (
                <span className="text-xs text-[#E10600] font-bold">
                  {formatPKR(Number(priceMax))}
                </span>
              )}
            </div>
            <input
              type="range"
              min="2000000"
              max="40000000"
              step="500000"
              value={priceMax || 40000000}
              onChange={(e) => setPriceMax(e.target.value)}
              className="w-full accent-[#E10600] bg-[#14151D] h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>20 Lacs</span>
              <span>4 Crore+</span>
            </div>
          </div>
        </aside>

        {/* Car Cards Grid */}
        <main className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-80 rounded-2xl bg-[#12131A] animate-pulse border border-[#20222D]"></div>
              ))}
            </div>
          ) : cars.length === 0 ? (
            <div className="text-center py-16 bg-[#101117] border border-[#1E202B] rounded-3xl p-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#E10600]/15 text-[#E10600] flex items-center justify-center mx-auto">
                <Car className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">No Vehicles Matched Your Search</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try adjusting your filters, budget, or brand selection. Alternatively, contact us to request a custom Japanese auction import.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Drawer Filter */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/80 backdrop-blur-sm lg:hidden animate-fade-in">
          <div className="relative w-full max-w-xs bg-[#0F1016] border-r border-[#1E202B] p-6 h-full overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-[#1E202B] pb-3">
              <span className="text-sm font-bold text-white">Filter Cars</span>
              <button onClick={() => setMobileFilterOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Filters Content */}
            <div className="p-3 rounded-xl bg-[#12131C] border border-[#232534]">
              <label className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <input
                  type="checkbox"
                  checked={oneprice}
                  onChange={(e) => setOneprice(e.target.checked)}
                  className="w-4 h-4 rounded accent-emerald-500"
                />
                <span>Oneprice Fixed Price</span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] text-xs text-white rounded-xl p-2.5"
              >
                <option value="all">All Vehicles</option>
                <option value="available">Available in Stock</option>
                <option value="sold">Sold Units</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Brand</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] text-xs text-white rounded-xl p-2.5"
              >
                {brandsList.map((b) => (
                  <option key={b} value={b}>
                    {b === 'all' ? 'All Brands' : b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 rounded-xl bg-[#E10600] text-white font-bold text-xs uppercase"
              >
                Apply Filters ({totalCount} cars)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
