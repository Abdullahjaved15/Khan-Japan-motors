import admin from '../config/firebase.js';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Helper to decode token or lookup user
export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const adminPasscode = req.headers['x-admin-key'];

    // Direct admin secret override for secret portal
    if (adminPasscode && adminPasscode === (process.env.ADMIN_SECRET_KEY || 'khanjapan_admin_passcode_sahiwal')) {
      let adminUser = await User.findOne({ role: 'admin' });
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
      req.user = adminUser;
      return next();
    }

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required. Missing Bearer token.' });
    }

    const token = authHeader.split('Bearer ')[1];

    let decodedToken = null;

    // Try Firebase verifyIdToken
    try {
      if (admin && admin.auth) {
        decodedToken = await admin.auth().verifyIdToken(token);
      }
    } catch (fbErr) {
      // If Firebase Admin direct token verification fails (e.g. offline dev or mock token), try JWT fallback
      try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET || 'khan_japan_motors_super_secret_jwt_key_2026');
      } catch (jwtErr) {
        // As a last fallback, decode payload if it's a firebase JWT structure
        try {
          const payloadBase64 = token.split('.')[1];
          if (payloadBase64) {
            decodedToken = JSON.parse(Buffer.from(payloadBase64, 'base64').toString('utf8'));
          }
        } catch (e) {
          return res.status(401).json({ success: false, message: 'Invalid token: ' + fbErr.message });
        }
      }
    }

    if (!decodedToken || (!decodedToken.uid && !decodedToken.user_id && !decodedToken.id)) {
      return res.status(401).json({ success: false, message: 'Invalid token payload' });
    }

    const firebaseUid = decodedToken.uid || decodedToken.user_id || decodedToken.id || decodedToken.sub;
    const email = decodedToken.email || 'user@khanjapan.com';
    const name = decodedToken.name || decodedToken.displayName || email.split('@')[0];

    // Find or automatically synchronize user in MongoDB
    let user = await User.findOne({ $or: [{ firebaseUid }, { email: email.toLowerCase() }] });
    if (!user) {
      // Check if this is the dealership's admin email
      const isAdminEmail = email.toLowerCase() === 'khanjapan.com@gmail.com' || email.toLowerCase().includes('admin');
      user = await User.create({
        firebaseUid,
        name,
        email: email.toLowerCase(),
        phone: decodedToken.phone_number || '',
        role: isAdminEmail ? 'admin' : 'customer'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('[Auth Middleware Error]', error);
    return res.status(401).json({ success: false, message: 'Authentication failed: ' + error.message });
  }
};

// Admin Guard
export const requireAdmin = async (req, res, next) => {
  const adminPasscode = req.headers['x-admin-key'];
  if (adminPasscode && adminPasscode === (process.env.ADMIN_SECRET_KEY || 'khanjapan_admin_passcode_sahiwal')) {
    let adminUser = await User.findOne({ role: 'admin' });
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
    req.user = adminUser;
    return next();
  }

  // Otherwise check through requireAuth
  requireAuth(req, res, () => {
    if (req.user && req.user.role === 'admin') {
      return next();
    }
    return res.status(403).json({ success: false, message: 'Access denied. Administrator privileges required.' });
  });
};

// Optional Auth (for tracking guest views vs registered user views)
export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }
    const token = authHeader.split('Bearer ')[1];
    let decodedToken = null;
    try {
      if (admin && admin.auth) {
        decodedToken = await admin.auth().verifyIdToken(token);
      }
    } catch {
      try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET || 'khan_japan_motors_super_secret_jwt_key_2026');
      } catch {}
    }

    if (decodedToken) {
      const firebaseUid = decodedToken.uid || decodedToken.user_id;
      const user = await User.findOne({ firebaseUid });
      if (user) req.user = user;
    }
    next();
  } catch {
    next();
  }
};
