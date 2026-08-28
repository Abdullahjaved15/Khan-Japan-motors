import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema({
  welcomeHeading: { type: String, default: 'Welcome to Khan Japan Motors!' },
  trustStatement: { 
    type: String, 
    default: 'Trusted Direct Importer of Premium Japanese Vehicles in Sahiwal — Nationwide Doorstep Delivery & Free First-Month Service.' 
  },
  safeTradeBadge: { 
    type: String, 
    default: 'Safe Trade Guarantee — 100% Authentic Auction Sheets, Verified Mileage & Clear Legal Documentation.' 
  },
  publicStatsEnabled: { type: Boolean, default: true },
  rankingMode: { 
    type: String, 
    enum: ['manual', 'auto_sales'], 
    default: 'manual' 
  }
}, {
  timestamps: true
});

export default mongoose.model('SiteSettings', siteSettingsSchema);
