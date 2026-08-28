import Car from '../models/Car.js';
import DealRequest from '../models/DealRequest.js';
import SaleHistory from '../models/SaleHistory.js';
import User from '../models/User.js';
import ActivityLog from '../models/ActivityLog.js';

// @desc    Get dashboard metrics & overview (Admin)
// @route   GET /api/analytics/dashboard
export const getDashboardMetrics = async (req, res) => {
  try {
    const totalCars = await Car.countDocuments();
    const availableCars = await Car.countDocuments({ status: 'available' });
    const reservedCars = await Car.countDocuments({ status: 'reserved' });
    const soldCars = await Car.countDocuments({ status: 'sold' });

    // Inventory value of available cars
    const inventoryValuation = await Car.aggregate([
      { $match: { status: 'available' } },
      { $group: { _id: null, totalValue: { $sum: '$price' } } }
    ]);

    // Total sales revenue and count
    const salesStats = await SaleHistory.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$salePrice' },
          totalSales: { $sum: 1 }
        }
      }
    ]);

    // Active leads
    const pendingLeads = await DealRequest.countDocuments({ status: { $in: ['new', 'contacted', 'negotiating'] } });
    const totalCustomers = await User.countDocuments({ role: 'customer' });

    // Most viewed cars
    const mostViewedCars = await Car.find()
      .sort({ viewsCount: -1 })
      .limit(5)
      .select('title brand model year price status viewsCount images');

    // Recent activity log
    const recentActivities = await ActivityLog.find()
      .sort({ timestamp: -1 })
      .limit(10);

    // Monthly sales breakdown (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);

    const monthlySales = await SaleHistory.aggregate([
      { $match: { saleDate: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$saleDate' },
            month: { $month: '$saleDate' }
          },
          revenue: { $sum: '$salePrice' },
          units: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      success: true,
      data: {
        totalCars,
        availableCars,
        reservedCars,
        soldCars,
        totalInventoryValue: inventoryValuation[0]?.totalValue || 0,
        totalRevenue: salesStats[0]?.totalRevenue || 0,
        totalSales: salesStats[0]?.totalSales || 0,
        pendingLeads,
        totalCustomers,
        mostViewedCars,
        recentActivities,
        monthlySales
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
