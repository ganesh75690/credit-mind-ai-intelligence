const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { db } = require('../database/init');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Find user by email
    db.get('SELECT * FROM users WHERE email = ? AND is_active = 1', [email], async (err, user) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      // Generate and store OTP
      const otp = generateOTP();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      // Clear any existing OTPs for this email
      db.run('DELETE FROM otp_codes WHERE email = ?', [email]);

      // Store new OTP
      db.run(
        'INSERT INTO otp_codes (email, otp_code, expires_at) VALUES (?, ?, ?)',
        [email, otp, expiresAt.toISOString()],
        (err) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Failed to generate OTP'
            });
          }

          // In a real application, send OTP via email/SMS
          console.log(`🔐 OTP for ${email}: ${otp} (expires in 10 minutes)`);

          res.json({
            success: true,
            message: 'OTP sent successfully',
            userId: user.id,
            // Include OTP in demo mode only
            otp: process.env.NODE_ENV === 'development' ? otp : undefined
          });
        }
      );
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify OTP endpoint
router.post('/verify-otp', (req, res) => {
  try {
    const { email, otp, userId } = req.body;

    if (!email || !otp || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Email, OTP, and userId are required'
      });
    }

    // Find and validate OTP
    db.get(
      'SELECT * FROM otp_codes WHERE email = ? AND otp_code = ? AND is_used = 0 AND expires_at > datetime("now")',
      [email, otp],
      (err, otpRecord) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Database error'
          });
        }

        if (!otpRecord) {
          return res.status(401).json({
            success: false,
            message: 'Invalid or expired OTP'
          });
        }

        // Mark OTP as used
        db.run('UPDATE otp_codes SET is_used = 1 WHERE id = ?', [otpRecord.id]);

        // Get user details
        db.get('SELECT id, email, role, first_name, last_name, phone, department FROM users WHERE id = ?', [userId], (err, user) => {
          if (err || !user) {
            return res.status(500).json({
              success: false,
              message: 'User not found'
            });
          }

          // Generate JWT token
          const token = jwt.sign(
            { 
              id: user.id, 
              email: user.email, 
              role: user.role 
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
          );

          res.json({
            success: true,
            message: 'Authentication successful',
            token,
            user: {
              id: user.id,
              email: user.email,
              role: user.role,
              firstName: user.first_name,
              lastName: user.last_name,
              phone: user.phone,
              department: user.department
            }
          });
        });
      }
    );
  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Refresh token endpoint
router.post('/refresh', authenticateToken, (req, res) => {
  try {
    const user = req.user;

    // Generate new token
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      success: true,
      message: 'Token refreshed successfully',
      token
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Logout endpoint
router.post('/logout', authenticateToken, (req, res) => {
  // In a stateless JWT setup, logout is handled client-side
  // This endpoint can be used for logging or cleanup
  res.json({
    success: true,
    message: 'Logout successful'
  });
});

// Get current user profile
router.get('/profile', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;

    db.get(
      'SELECT id, email, role, first_name, last_name, phone, department, created_at FROM users WHERE id = ?',
      [userId],
      (err, user) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Database error'
          });
        }

        if (!user) {
          return res.status(404).json({
            success: false,
            message: 'User not found'
          });
        }

        res.json({
          success: true,
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            firstName: user.first_name,
            lastName: user.last_name,
            phone: user.phone,
            department: user.department,
            createdAt: user.created_at
          }
        });
      }
    );
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
