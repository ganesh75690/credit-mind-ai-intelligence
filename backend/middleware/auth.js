const jwt = require('jsonwebtoken');
const { db } = require('../database/init');

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }
    req.user = user;
    next();
  });
};

// Role-based authorization middleware
const authorizeRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions'
      });
    }

    next();
  };
};

// Log activity middleware
const logActivity = (action, description = '') => {
  return (req, res, next) => {
    const originalSend = res.send;
    
    res.send = function(data) {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        // Log successful activity
        const logData = {
          user_id: req.user?.id,
          application_id: req.params.caseId || req.body.applicationId,
          action: action,
          description: description || `${action} - ${req.method} ${req.originalUrl}`,
          ip_address: req.ip,
          user_agent: req.get('User-Agent')
        };

        db.run(
          'INSERT INTO activity_logs (user_id, application_id, action, description, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?)',
          [logData.user_id, logData.application_id, logData.action, logData.description, logData.ip_address, logData.user_agent],
          (err) => {
            if (err) console.error('Failed to log activity:', err);
          }
        );
      }
      
      originalSend.call(this, data);
    };
    
    next();
  };
};

module.exports = {
  authenticateToken,
  authorizeRole,
  logActivity
};
