import mongoose from 'mongoose';

const dealRequestSchema = new mongoose.Schema({
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true, index: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerEmail: { type: String, default: '' },
  offerPrice: { type: Number },
  preferredContact: { 
    type: String, 
    enum: ['WhatsApp', 'Call', 'Email'], 
    default: 'WhatsApp' 
  },
  preferredVisitDate: { type: Date },
  message: { type: String, default: '' },
  inquiryType: {
    type: String,
    enum: ['deal_purchase', 'general_inquiry', 'inspection_request', 'finance_inquiry'],
    default: 'deal_purchase'
  },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'negotiating', 'won', 'lost'], 
    default: 'new',
    index: true
  },
  internalNotes: { type: String, default: '' },
  handledBy: { type: String, default: 'Khan Japan Motors Team' }
}, {
  timestamps: true
});

export default mongoose.model('DealRequest', dealRequestSchema);
