import mongoose from 'mongoose';

const activityLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  userName: { type: String },
  userEmail: { type: String },
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', index: true },
  carTitle: { type: String },
  eventType: { 
    type: String, 
    enum: ['car_viewed', 'inquiry_sent', 'deal_created', 'car_purchased', 'status_changed', 'user_registered'],
    required: true 
  },
  details: { type: String },
  ipAddress: { type: String },
  timestamp: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export default mongoose.model('ActivityLog', activityLogSchema);
