import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// @desc    Sync user from Firebase client after login/signup
// @route   POST /api/auth/sync
export const syncUser = async (req, res) => {
  try {
    const { firebaseUid, email, name, phone, city, avatar } = req.body;

    if (!firebaseUid || !email) {
      return res.status(400).json({ success: false, message: 'Firebase UID and email required' });
    }

    const cleanEmail = email.toLowerCase().trim();
    let user = await User.findOne({ $or: [{ firebaseUid }, { email: cleanEmail }] });

    const isAdminEmail = cleanEmail === 'khanjapan.com@gmail.com' || cleanEmail.includes('admin');

    if (!user) {
      user = await User.create({
        firebaseUid,
        email: cleanEmail,
        name: name || cleanEmail.split('@')[0],
        phone: phone || '',
        city: city || 'Sahiwal',
        avatar: avatar || '',
        role: isAdminEmail ? 'admin' : 'customer'
      });
    } else {
      // Update info if changed
      if (name && !user.name) user.name = name;
      if (phone && !user.phone) user.phone = phone;
      if (avatar && !user.avatar) user.avatar = avatar;
      if (isAdminEmail && user.role !== 'admin') user.role = 'admin';
      await user.save();
    }

    // Generate JWT for backend requests
    const token = jwt.sign(
      { id: user._id, firebaseUid: user.firebaseUid, role: user.role, email: user.email },
      process.env.JWT_SECRET || 'khan_japan_motors_super_secret_jwt_key_2026',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      data: {
        user,
        token
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin Secret Passcode Verification for Hidden Portal
// @route   POST /api/auth/admin-secret-login
export const adminSecretLogin = async (req, res) => {
  try {
    const { passcode, email, password } = req.body;
    const expectedPasscode = process.env.ADMIN_SECRET_KEY || 'khanjapan_admin_passcode_sahiwal';

    // Allow login if matching passcode OR standard dealership credentials
    if (passcode === expectedPasscode || (email === 'Khanjapan.com@gmail.com' && password === 'KhanJapan@2026')) {
      let adminUser = await User.findOne({ email: 'khanjapan.com@gmail.com' });
      if (!adminUser) {
        adminUser = await User.create({
          firebaseUid: 'admin-root-khan-japan',
          name: 'Khan Japan Admin',
          email: 'Khanjapan.com@gmail.com',
          phone: '+92 304 6638500',
          role: 'admin',
          city: 'Sahiwal'
        });
      }

      const token = jwt.sign(
        { id: adminUser._id, firebaseUid: adminUser.firebaseUid, role: 'admin', email: adminUser.email },
        process.env.JWT_SECRET || 'khan_japan_motors_super_secret_jwt_key_2026',
        { expiresIn: '7d' }
      );

      return res.json({
        success: true,
        message: 'Admin access granted',
        data: {
          user: adminUser,
          token
        }
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid admin credentials or secret passcode' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
export const getMe = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated' });
    }
    res.json({ success: true, data: req.user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update current user profile
// @route   PUT /api/auth/profile
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, city, avatar } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (city) user.city = city;
    if (avatar) user.avatar = avatar;

    await user.save();

    res.json({ success: true, message: 'Profile updated successfully', data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
