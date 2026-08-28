import React, { useState, useEffect } from 'react';
import { 
  Sliders, 
  UploadCloud, 
  Trash2, 
  Edit, 
  Plus, 
  Save, 
  ShieldCheck, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import api from '../../config/api';

export default function AdminBannersSettings() {
  // Banners state
  const [banners, setBanners] = useState([]);
  const [loadingBanners, setLoadingBanners] = useState(true);

  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [bannerBadge, setBannerBadge] = useState('Fresh 5.0 Auction Import');
  const [bannerImageUrl, setBannerImageUrl] = useState('');
  const [bannerLinkUrl, setBannerLinkUrl] = useState('/inventory');
  const [bannerSort, setBannerSort] = useState(0);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingBanner, setSavingBanner] = useState(false);

  // Settings state
  const [welcomeHeading, setWelcomeHeading] = useState('');
  const [trustStatement, setTrustStatement] = useState('');
  const [safeTradeBadge, setSafeTradeBadge] = useState('');
  const [publicStatsEnabled, setPublicStatsEnabled] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState('');

  const fetchContent = async () => {
    try {
      const [bannersRes, settingsRes] = await Promise.all([
        api.get('/admin/banners'),
        api.get('/settings')
      ]);

      if (bannersRes.data.success) {
        setBanners(bannersRes.data.data);
      }
      if (settingsRes.data.success) {
        const s = settingsRes.data.data;
        setWelcomeHeading(s.welcomeHeading || '');
        setTrustStatement(s.trustStatement || '');
        setSafeTradeBadge(s.safeTradeBadge || '');
        setPublicStatsEnabled(s.publicStatsEnabled !== false);
      }
    } catch (err) {
      console.error('Error fetching admin banners & settings:', err);
    } finally {
      setLoadingBanners(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append('images', file);

    try {
      const res = await api.post('/upload/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success && res.data.data.length > 0) {
        setBannerImageUrl(res.data.data[0].url);
      }
    } catch (err) {
      alert('Failed to upload image to Cloudinary');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleCreateBanner = async (e) => {
    e.preventDefault();
    if (!bannerTitle || !bannerImageUrl) return alert('Title and Image are required');

    setSavingBanner(true);
    try {
      await api.post('/banners', {
        title: bannerTitle,
        subtitle: bannerSubtitle,
        badgeText: bannerBadge,
        imageUrl: bannerImageUrl,
        linkUrl: bannerLinkUrl,
        sortOrder: Number(bannerSort),
        isActive: true
      });
      setBannerTitle('');
      setBannerSubtitle('');
      setBannerImageUrl('');
      fetchContent();
    } catch (err) {
      alert('Error creating banner');
    } finally {
      setSavingBanner(false);
    }
  };

  const handleDeleteBanner = async (id) => {
    if (!window.confirm('Delete this banner slide?')) return;
    try {
      await api.delete(`/banners/${id}`);
      fetchContent();
    } catch (err) {
      alert('Delete failed');
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsMessage('');
    try {
      await api.put('/settings', {
        welcomeHeading,
        trustStatement,
        safeTradeBadge,
        publicStatsEnabled
      });
      setSettingsMessage('Site settings and trust copy saved successfully!');
    } catch (err) {
      alert('Failed to save settings');
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="space-y-10 max-w-5xl">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white font-display">Hero Banners & Trust Settings</h1>
        <p className="text-xs text-slate-400">
          Manage rotating promotional carousel banners, Safe Trade badge copy, and public credibility blurbs
        </p>
      </div>

      {/* 1. Hero Banner Manager */}
      <div className="space-y-6">
        <h2 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
          <Sliders className="w-4 h-4 text-[#E10600]" />
          Hero Rotating Banners ({banners.length})
        </h2>

        {/* Add Banner Form */}
        <form onSubmit={handleCreateBanner} className="p-6 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Add New Banner Slide</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Slide Title *</label>
              <input
                type="text"
                required
                value={bannerTitle}
                onChange={(e) => setBannerTitle(e.target.value)}
                placeholder="e.g. Direct Japanese Auction Imports"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Badge Tagline</label>
              <input
                type="text"
                value={bannerBadge}
                onChange={(e) => setBannerBadge(e.target.value)}
                placeholder="e.g. Grade 5.0 Auction Verified"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Subtitle / Marketing Description</label>
            <input
              type="text"
              value={bannerSubtitle}
              onChange={(e) => setBannerSubtitle(e.target.value)}
              placeholder="e.g. 100% Genuine USS Tokyo auction sheets with nationwide delivery..."
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Destination URL</label>
              <input
                type="text"
                value={bannerLinkUrl}
                onChange={(e) => setBannerLinkUrl(e.target.value)}
                placeholder="/inventory or /inventory?oneprice=true"
                className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Background Image URL *</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={bannerImageUrl}
                  onChange={(e) => setBannerImageUrl(e.target.value)}
                  placeholder="https://images.unsplash..."
                  className="flex-1 bg-[#08080C] border border-[#232532] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
                <label className="px-3 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-1.5 flex-shrink-0">
                  <UploadCloud className="w-3.5 h-3.5 text-[#E10600]" />
                  <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingBanner}
              className="px-6 py-2.5 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs shadow-red-sm transition-all"
            >
              {savingBanner ? 'Adding Slide...' : '+ Add Slide to Hero Carousel'}
            </button>
          </div>
        </form>

        {/* Existing Banners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {banners.map((b) => (
            <div key={b._id} className="relative rounded-2xl overflow-hidden bg-[#0A0A0C] border border-[#222432] group">
              <div className="h-36 w-full overflow-hidden">
                <img src={b.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="p-3.5 space-y-1">
                <span className="text-[10px] font-bold text-[#E10600] uppercase tracking-wider block">{b.badgeText}</span>
                <h4 className="text-xs font-bold text-white truncate">{b.title}</h4>
                <p className="text-[11px] text-slate-400 truncate">{b.subtitle}</p>
              </div>
              <button
                onClick={() => handleDeleteBanner(b._id)}
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-rose-600 text-white transition-colors"
                title="Remove banner"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Site Copy & Safe Trade Badge Settings */}
      <form onSubmit={handleSaveSettings} className="p-6 sm:p-8 rounded-3xl bg-[#0F1016] border border-[#1E202B] space-y-6">
        <div>
          <h2 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
            <ShieldCheck className="w-4 h-4 text-[#E10600]" />
            Homepage Welcome & Safe Trade Copy
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Control the trust messaging displayed to buyers without coding</p>
        </div>

        {settingsMessage && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
            {settingsMessage}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Welcome Heading</label>
            <input
              type="text"
              value={welcomeHeading}
              onChange={(e) => setWelcomeHeading(e.target.value)}
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Dealership Trust Statement Blurb</label>
            <textarea
              rows={2}
              value={trustStatement}
              onChange={(e) => setTrustStatement(e.target.value)}
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Safe Trade Badge Text</label>
            <input
              type="text"
              value={safeTradeBadge}
              onChange={(e) => setSafeTradeBadge(e.target.value)}
              className="w-full bg-[#08080C] border border-[#232532] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E10600]"
            />
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={publicStatsEnabled}
                onChange={(e) => setPublicStatsEnabled(e.target.checked)}
                className="w-4 h-4 accent-[#E10600] rounded"
              />
              <span>Enable Public Sales Statistics Tab on Homepage</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-[#1E202B]">
          <button
            type="submit"
            disabled={savingSettings}
            className="px-6 py-3 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider shadow-red-sm transition-all"
          >
            {savingSettings ? 'Saving Settings...' : 'Save Site Settings'}
          </button>
        </div>
      </form>

    </div>
  );
}
