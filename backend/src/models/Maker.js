import mongoose from 'mongoose';

const makerSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  logoUrl: { type: String, required: true },
  models: [{ type: String, trim: true }],
  sortOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model('Maker', makerSchema);
