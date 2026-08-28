import mongoose from 'mongoose';

const heroBannerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  badgeText: { type: String, default: 'Direct Japanese Import' },
  imageUrl: { type: String, required: true },
  linkUrl: { type: String, default: '/inventory' },
  sortOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model('HeroBanner', heroBannerSchema);
