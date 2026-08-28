import mongoose from 'mongoose';

const carImageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  public_id: { type: String },
  isCover: { type: Boolean, default: false },
  sortOrder: { type: Number, default: 0 }
});

const carDocumentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  docType: { 
    type: String, 
    enum: ['Registration Book', 'Auction Sheet', 'Inspection Report', 'Token Tax Proof', 'Import Document', 'Other'],
    default: 'Auction Sheet'
  },
  fileUrl: { type: String, required: true },
  public_id: { type: String },
  isPublic: { type: Boolean, default: true },
  uploadedAt: { type: Date, default: Date.now }
});

const carSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  brand: { type: String, required: true, index: true },
  model: { type: String, required: true, index: true },
  year: { type: Number, required: true, index: true },
  registrationCity: { type: String, default: 'Unregistered' },
  mileageKm: { type: Number, required: true },
  engineCc: { type: Number, required: true },
  transmission: { 
    type: String, 
    enum: ['Automatic', 'Manual', 'CVT', 'e-CVT'], 
    default: 'Automatic' 
  },
  fuelType: { 
    type: String, 
    enum: ['Petrol', 'Hybrid', 'Plug-in Hybrid', 'Diesel', 'Electric'], 
    default: 'Petrol' 
  },
  bodyType: { 
    type: String, 
    enum: ['Sedan', 'SUV', 'Hatchback', 'Crossover', 'Van/MPV', 'Coupe', 'Pickup'], 
    default: 'Hatchback' 
  },
  color: { type: String, default: 'Pearl White' },
  auctionGrade: { type: String, default: '4.5' },
  condition: { 
    type: String, 
    enum: ['Fresh Import', 'Used (PK)', 'Unregistered', 'Brand New'], 
    default: 'Fresh Import' 
  },
  price: { type: Number, required: true, index: true },
  description: { type: String, default: '' },
  features: [{ type: String }],
  
  status: { 
    type: String, 
    enum: ['available', 'reserved', 'sold'], 
    default: 'available',
    index: true
  },
  featured: { type: Boolean, default: false, index: true },
  isOnePrice: { type: Boolean, default: false, index: true },
  
  images: [carImageSchema],
  documents: [carDocumentSchema],
  
  soldDetails: {
    soldAt: { type: Date },
    soldPrice: { type: Number },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    customerName: { type: String },
    customerPhone: { type: String },
    notes: { type: String }
  },

  viewsCount: { type: Number, default: 0 },
  createdBy: { type: String, default: 'Admin' }
}, {
  timestamps: true
});

// Virtual for cover image
carSchema.virtual('coverImage').get(function() {
  if (this.images && this.images.length > 0) {
    const cover = this.images.find(img => img.isCover);
    return cover ? cover.url : this.images[0].url;
  }
  return 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
});

carSchema.set('toJSON', { virtuals: true });
carSchema.set('toObject', { virtuals: true });

export default mongoose.model('Car', carSchema);
