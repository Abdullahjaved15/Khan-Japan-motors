import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, default: '' },
  role: { 
    type: String, 
    enum: ['customer', 'admin'], 
    default: 'customer',
    index: true 
  },
  city: { type: String, default: 'Sahiwal' },
  avatar: { type: String, default: '' },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model('User', userSchema);
