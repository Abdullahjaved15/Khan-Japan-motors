import mongoose from 'mongoose';

const popularRankingSchema = new mongoose.Schema({
  rankPosition: { type: Number, required: true, unique: true },
  makerName: { type: String, required: true },
  modelName: { type: String, required: true },
  tagline: { type: String, default: '' },
  imageUrl: { type: String, default: '' },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model('PopularRanking', popularRankingSchema);
