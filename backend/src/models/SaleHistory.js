import mongoose from 'mongoose';

const saleHistorySchema = new mongoose.Schema({
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true, index: true },
  carTitle: { type: String, required: true },
  carSpecs: {
    brand: String,
    model: String,
    year: Number,
    chassisNo: String,
    color: String
  },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerEmail: { type: String, default: '' },
  customerCity: { type: String, default: '' },
  dealRequestId: { type: mongoose.Schema.Types.ObjectId, ref: 'DealRequest' },
  salePrice: { type: Number, required: true },
  originalPrice: { type: Number },
  saleDate: { type: Date, default: Date.now, index: true },
  paymentMethod: { type: String, default: 'Bank Transfer / Cash' },
  notes: { type: String, default: '' },
  closedBy: { type: String, default: 'Admin' }
}, {
  timestamps: true
});

export default mongoose.model('SaleHistory', saleHistorySchema);
