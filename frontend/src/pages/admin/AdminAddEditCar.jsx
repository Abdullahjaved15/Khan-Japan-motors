import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  UploadCloud, 
  Trash2, 
  Check, 
  Sparkles, 
  FileText, 
  Eye, 
  Lock, 
  ArrowLeft, 
  Save, 
  Image, 
  Star,
  Plus
} from 'lucide-react';
import api from '../../config/api';

export default function AdminAddEditCar() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  // Specs form state
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('Toyota');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(2022);
  const [price, setPrice] = useState('');
  const [mileageKm, setMileageKm] = useState('');
  const [engineCc, setEngineCc] = useState(1500);
  const [transmission, setTransmission] = useState('Automatic');
  const [fuelType, setFuelType] = useState('Hybrid');
  const [bodyType, setBodyType] = useState('Hatchback');
  const [color, setColor] = useState('Pearl White');
  const [auctionGrade, setAuctionGrade] = useState('4.5');
  const [condition, setCondition] = useState('Fresh Import');
  const [registrationCity, setRegistrationCity] = useState('Unregistered');
  const [featured, setFeatured] = useState(false);
  const [isOnePrice, setIsOnePrice] = useState(false);
  const [status, setStatus] = useState('available');

  // Features list
  const [featureInput, setFeatureInput] = useState('');
  const [features, setFeatures] = useState([
    'Push Start', 'Keyless Entry', 'Lane Keep Assist', 'Dual Zone AC', 'Alloy Rims'
  ]);

  // Images & Documents state
  const [images, setImages] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // New Doc Form
  const [docTitle, setDocTitle] = useState('');
  const [docType, setDocType] = useState('Auction Sheet');
  const [docIsPublic, setDocIsPublic] = useState(true);

  useEffect(() => {
    if (isEdit) {
      const loadCar = async () => {
        try {
          const res = await api.get(`/cars/${id}`);
          if (res.data.success) {
            const c = res.data.data;
            setTitle(c.title);
            setBrand(c.brand);
            setModel(c.model);
            setYear(c.year);
            setPrice(c.price);
            setMileageKm(c.mileageKm);
            setEngineCc(c.engineCc);
            setTransmission(c.transmission);
            setFuelType(c.fuelType);
            setBodyType(c.bodyType);
            setColor(c.color);
            setAuctionGrade(c.auctionGrade || '4.5');
            setCondition(c.condition);
            setRegistrationCity(c.registrationCity);
            setDescription(c.description || '');
            setFeatured(c.featured || false);
            setIsOnePrice(c.isOnePrice || false);
            setStatus(c.status || 'available');
            setFeatures(c.features || []);
            setImages(c.images || []);
            setDocuments(c.documents || []);
          }
        } catch (err) {
          setError('Failed to load car details for editing');
        }
      };
      loadCar();
    }
  }, [id, isEdit]);

  // Auto-generate title if empty
  const handleAutoTitle = () => {
    if (brand && model && year) {
      setTitle(`${year} ${brand} ${model} ${engineCc}cc ${fuelType}`);
    }
  };

  const handleAddFeature = () => {
    if (featureInput.trim() && !features.includes(featureInput.trim())) {
      setFeatures([...features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (f) => {
    setFeatures(features.filter(item => item !== f));
  };

  // Upload Images to Cloudinary via backend
  const handleImageFilesSelected = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImages(true);
    setError('');

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }

    try {
      const res = await api.post('/upload/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        const newUploaded = res.data.data;
        setImages(prev => {
          const combined = [...prev, ...newUploaded];
          // Ensure first image is cover if none is cover
          if (!combined.some(img => img.isCover) && combined.length > 0) {
            combined[0].isCover = true;
          }
          return combined;
        });
      }
    } catch (err) {
      setError('Image upload failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setUploadingImages(false);
    }
  };

  const handleSetCoverImage = (index) => {
    setImages(images.map((img, idx) => ({
      ...img,
      isCover: idx === index
    })));
  };

  const handleRemoveImage = (index) => {
    setImages(images.filter((_, idx) => idx !== index));
  };

  // Upload Document to Cloudinary
  const handleDocFileSelected = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingDoc(true);
    setError('');

    const formData = new FormData();
    formData.append('document', file);
    formData.append('title', docTitle || file.name);
    formData.append('docType', docType);
    formData.append('isPublic', docIsPublic);

    try {
      const res = await api.post('/upload/document', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        setDocuments(prev => [...prev, res.data.data]);
        setDocTitle('');
      }
    } catch (err) {
      setError('Document upload failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setUploadingDoc(false);
    }
  };

  const handleRemoveDocument = (index) => {
    setDocuments(documents.filter((_, idx) => idx !== index));
  };

  // Submit Car Record
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !brand || !model || !price || !mileageKm) {
      setError('Please fill in all required specification fields');
      return;
    }

    setSubmitting(true);
    setError('');

    const payload = {
      title,
      brand,
      model,
      year: Number(year),
      price: Number(price),
      mileageKm: Number(mileageKm),
      engineCc: Number(engineCc),
      transmission,
      fuelType,
      bodyType,
      color,
      auctionGrade,
      condition,
      registrationCity,
      description,
      featured,
      isOnePrice,
      status,
      features,
      images,
      documents
    };

    try {
      let res;
      if (isEdit) {
        res = await api.put(`/cars/${id}`, payload);
      } else {
        res = await api.post('/cars', payload);
      }

      if (res.data.success) {
        navigate('/portal-x7q/inventory');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to save car');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/portal-x7q/inventory"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-white font-display">
              {isEdit ? 'Edit Vehicle Listing' : 'Add New Japanese Import'}
            </h1>
            <p className="text-xs text-slate-400">Complete specs, Cloudinary photos, and auction sheets</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAutoTitle}
          className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#E10600] text-xs font-semibold border border-[#E10600]/30"
        >
          Auto-Generate Title
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* 1. Basic Specifications */}
        <div className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            1. Core Vehicle Information
          </h3>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Listing Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 2022 Toyota Land Cruiser Prado TX-L 2.7L Petrol"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E10600]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Brand *</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="Toyota">Toyota</option>
                <option value="Honda">Honda</option>
                <option value="Suzuki">Suzuki</option>
                <option value="Daihatsu">Daihatsu</option>
                <option value="Nissan">Nissan</option>
                <option value="Mazda">Mazda</option>
                <option value="Mitsubishi">Mitsubishi</option>
                <option value="Lexus">Lexus</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Model Name *</label>
              <input
                type="text"
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. Prius, Vezel, Prado"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Model Year *</label>
              <input
                type="number"
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Asking Price (PKR) *</label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 7800000"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Mileage (km) *</label>
              <input
                type="number"
                required
                value={mileageKm}
                onChange={(e) => setMileageKm(e.target.value)}
                placeholder="e.g. 28000"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Engine CC *</label>
              <input
                type="number"
                required
                value={engineCc}
                onChange={(e) => setEngineCc(e.target.value)}
                placeholder="e.g. 660, 1500, 2700"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Powertrain</label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="Hybrid">Hybrid</option>
                <option value="Petrol">Petrol</option>
                <option value="Plug-in Hybrid">Plug-in Hybrid</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Transmission</label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="Automatic">Automatic</option>
                <option value="CVT">CVT</option>
                <option value="e-CVT">e-CVT</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Auction Grade</label>
              <select
                value={auctionGrade}
                onChange={(e) => setAuctionGrade(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="5.0">Grade 5.0 (Near New)</option>
                <option value="4.5">Grade 4.5 (Excellent)</option>
                <option value="4.0">Grade 4.0 (Good)</option>
                <option value="3.5">Grade 3.5 (Average)</option>
                <option value="RA">Grade RA (Repaired)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="Fresh Import">Fresh Import</option>
                <option value="Used (PK)">Used (PK)</option>
                <option value="Unregistered">Unregistered</option>
                <option value="Brand New">Brand New</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Body Type</label>
              <select
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="Hatchback">Hatchback</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Crossover">Crossover</option>
                <option value="Van/MPV">Van/MPV</option>
                <option value="Coupe">Coupe</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Color</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g. Attitude Black Mica"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Registration City</label>
              <input
                type="text"
                value={registrationCity}
                onChange={(e) => setRegistrationCity(e.target.value)}
                placeholder="e.g. Unregistered or Lahore"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Features & Description */}
        <div className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            2. Features & Description
          </h3>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Equipment Tags</label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddFeature(); } }}
                placeholder="Type feature (e.g. 360 Camera) and press Add"
                className="flex-1 bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-xl"
              >
                + Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {features.map((f) => (
                <span
                  key={f}
                  className="px-3 py-1 rounded-lg bg-[#181A24] border border-[#262838] text-xs text-slate-300 flex items-center gap-1.5"
                >
                  <span>{f}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(f)}
                    className="text-slate-500 hover:text-rose-400"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Description / Remarks</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Fresh auction import with 5.0 auction sheet, pristine condition, full Modelista bodykit..."
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#E10600] w-4 h-4 rounded"
              />
              <span>Mark as Featured on Homepage</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-emerald-400 cursor-pointer">
              <input
                type="checkbox"
                checked={isOnePrice}
                onChange={(e) => setIsOnePrice(e.target.checked)}
                className="accent-emerald-500 w-4 h-4 rounded"
              />
              <span className="font-semibold">Oneprice Car (Fixed Price / No Bargaining)</span>
            </label>
          </div>
        </div>

        {/* 3. Cloudinary Multi-Image Upload */}
        <div className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              3. Cloudinary Photo Gallery ({images.length} uploaded)
            </h3>
            {uploadingImages && (
              <span className="text-xs text-[#E10600] animate-pulse">Uploading to Cloudinary...</span>
            )}
          </div>

          {/* Upload Drop Area */}
          <div className="border-2 border-dashed border-[#232532] hover:border-[#E10600]/50 rounded-2xl p-6 text-center bg-[#090A0E] transition-colors relative">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageFilesSelected}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <UploadCloud className="w-8 h-8 text-[#E10600] mx-auto mb-2" />
            <p className="text-xs font-semibold text-white">Click or drag photos here to upload</p>
            <p className="text-[10px] text-slate-500 mt-1">Multi-image upload with Cloudinary automatic optimization</p>
          </div>

          {/* Uploaded Images Grid with Cover Tag */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-xl overflow-hidden bg-black border-2 group aspect-video ${
                    img.isCover ? 'border-[#E10600] shadow-[0_0_15px_rgba(225,6,0,0.4)]' : 'border-[#222432]'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                  
                  {img.isCover && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#E10600] text-white text-[9px] font-extrabold uppercase">
                      Cover Photo
                    </span>
                  )}

                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    {!img.isCover && (
                      <button
                        type="button"
                        onClick={() => handleSetCoverImage(idx)}
                        className="p-1.5 rounded-lg bg-emerald-600 text-white text-[10px] font-bold"
                        title="Set as cover image"
                      >
                        Make Cover
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="p-1.5 rounded-lg bg-rose-600 text-white text-[10px]"
                      title="Remove image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 4. Documents Upload with Public / Private Toggle */}
        <div className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            4. Vehicle Documents & Auction Sheets
          </h3>

          <div className="p-4 rounded-2xl bg-[#090A0E] border border-[#1E202B] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-1">Document Title</label>
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="e.g. USS Tokyo Auction Sheet Grade 4.5"
                  className="w-full bg-[#0F1016] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-1">Document Type</label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full bg-[#0F1016] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Auction Sheet">Auction Sheet</option>
                  <option value="Registration Book">Registration Book</option>
                  <option value="Inspection Report">Inspection Report</option>
                  <option value="Token Tax Proof">Token Tax Proof</option>
                  <option value="Import Document">Import Document</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-1">Privacy Status</label>
                <select
                  value={docIsPublic ? 'public' : 'private'}
                  onChange={(e) => setDocIsPublic(e.target.value === 'public')}
                  className="w-full bg-[#0F1016] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="public">Public (Visible to everyone)</option>
                  <option value="private">Private (Only clients with deal request)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer transition-colors flex items-center gap-2">
                <UploadCloud className="w-4 h-4 text-[#E10600]" />
                <span>{uploadingDoc ? 'Uploading...' : 'Select & Upload Document File'}</span>
                <input
                  type="file"
                  onChange={handleDocFileSelected}
                  className="hidden"
                  disabled={uploadingDoc}
                />
              </label>
            </div>
          </div>

          {/* Uploaded Documents List */}
          {documents.length > 0 && (
            <div className="space-y-2 pt-2">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#090A0E] border border-[#1E202B] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#E10600]" />
                    <span className="font-semibold text-white">{doc.title}</span>
                    <span className="text-slate-500">({doc.docType})</span>
                    {doc.isPublic ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                        Public
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 text-[10px] font-bold flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" />
                        Private Deal Locked
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveDocument(idx)}
                    className="text-rose-400 hover:text-rose-300 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <Link
            to="/portal-x7q/inventory"
            className="px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 rounded-2xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-extrabold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {submitting ? 'Saving Record...' : isEdit ? 'Update Vehicle' : 'Publish to Showroom'}
          </button>
        </div>

      </form>
    </div>
  );
}
