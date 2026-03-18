const express = require('express');
const { db } = require('../database/init');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

// Get dashboard data for credit officer
router.get('/credit-officer', authenticateToken, authorizeRole(['credit_officer']), (req, res) => {
  try {
    const userId = req.user.id;
    const { period = '30' } = req.query; // days

    const queries = {
      // Basic statistics
      totalCases: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ?',
      pendingCases: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "pending"',
      underReviewCases: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "under_review"',
      approvedCases: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "approved"',
      rejectedCases: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "rejected"',
      
      // Recent activity
      recentCases: `SELECT id, application_number, applicant_name, loan_amount, status, created_at 
                   FROM loan_applications 
                   WHERE assigned_officer_id = ? AND created_at >= datetime("now", "-${period} days")
                   ORDER BY created_at DESC LIMIT 5`,
      
      // Performance metrics
      avgProcessingTime: `SELECT AVG(julianday(reviewed_at) - julianday(created_at)) as avg_days 
                         FROM loan_applications 
                         WHERE assigned_officer_id = ? AND reviewed_at IS NOT NULL`,
      
      approvalRate: `SELECT 
                      COUNT(CASE WHEN status = 'approved' THEN 1 END) * 100.0 / COUNT(*) as rate
                    FROM loan_applications 
                    WHERE assigned_officer_id = ? AND status IN ('approved', 'rejected')`,
      
      // Monthly trends
      monthlyTrend: `SELECT 
                       strftime('%Y-%m', created_at) as month,
                       COUNT(*) as total,
                       SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved,
                       SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected,
                       SUM(loan_amount) as total_loan_amount
                     FROM loan_applications 
                     WHERE assigned_officer_id = ? AND created_at >= datetime('now', '-6 months')
                     GROUP BY strftime('%Y-%m', created_at)
                     ORDER BY month`,
      
      // Loan type distribution
      loanTypeDistribution: `SELECT loan_type, COUNT(*) as count, AVG(loan_amount) as avg_amount
                              FROM loan_applications 
                              WHERE assigned_officer_id = ?
                              GROUP BY loan_type
                              ORDER BY count DESC`,
      
      // AI usage statistics
      aiUsage: `SELECT 
                 COUNT(*) as total_analyses,
                 analysis_type,
                 AVG(confidence_score) as avg_confidence
               FROM ai_analysis 
               WHERE created_by = ?
               GROUP BY analysis_type`
    };

    const results = {};
    const queryKeys = Object.keys(queries);
    let completedQueries = 0;

    queryKeys.forEach(key => {
      const query = queries[key];
      
      if (key === 'aiUsage') {
        db.all(query, [userId], (err, rows) => {
          if (err) {
            console.error(`Error in ${key} query:`, err);
            results[key] = [];
          } else {
            results[key] = rows;
          }
          
          completedQueries++;
          if (completedQueries === queryKeys.length) {
            sendDashboardResponse();
          }
        });
      } else {
        db.get(query, [userId], (err, row) => {
          if (err) {
            console.error(`Error in ${key} query:`, err);
            results[key] = key.includes('Cases') ? 0 : null;
          } else {
            results[key] = row;
          }
          
          completedQueries++;
          if (completedQueries === queryKeys.length) {
            sendDashboardResponse();
          }
        });
      }
    });

    function sendDashboardResponse() {
      const dashboardData = {
        overview: {
          totalCases: results.totalCases?.count || 0,
          pendingCases: results.pendingCases?.count || 0,
          underReviewCases: results.underReviewCases?.count || 0,
          approvedCases: results.approvedCases?.count || 0,
          rejectedCases: results.rejectedCases?.count || 0
        },
        performance: {
          avgProcessingTime: results.avgProcessingTime?.avg_days ? Math.round(results.avgProcessingTime.avg_days * 10) / 10 : 0,
          approvalRate: results.approvalRate?.rate ? Math.round(results.approvalRate.rate * 10) / 10 : 0
        },
        recentActivity: results.recentCases || [],
        monthlyTrends: results.monthlyTrend || [],
        loanTypeDistribution: results.loanTypeDistribution || [],
        aiUsage: results.aiUsage || []
      };

      res.json({
        success: true,
        dashboard: dashboardData
      });
    }

  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get dashboard data for application manager
router.get('/application-manager', authenticateToken, authorizeRole(['application_manager']), (req, res) => {
  try {
    const userId = req.user.id;
    const { period = '30' } = req.query; // days

    const queries = {
      // Basic statistics
      totalApplications: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_manager_id = ?',
      pendingApproval: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_manager_id = ? AND status = "under_review"',
      approvedApplications: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_manager_id = ? AND status = "approved"',
      rejectedApplications: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_manager_id = ? AND status = "rejected"',
      
      // Team performance
      teamStats: `SELECT 
                   u.first_name || ' ' || u.last_name as officer_name,
                   COUNT(la.id) as total_cases,
                   SUM(CASE WHEN la.status = 'approved' THEN 1 ELSE 0 END) as approved_cases,
                   AVG(CASE WHEN la.reviewed_at IS NOT NULL THEN julianday(la.reviewed_at) - julianday(la.created_at) END) as avg_processing_days
                 FROM users u
                 LEFT JOIN loan_applications la ON u.id = la.assigned_officer_id
                 WHERE u.role = 'credit_officer' AND u.is_active = 1
                 GROUP BY u.id
                 ORDER BY total_cases DESC`,
      
      // Recent applications
      recentApplications: `SELECT la.id, la.application_number, la.applicant_name, la.loan_amount, 
                           la.status, la.created_at, u.first_name || ' ' || u.last_name as officer_name
                           FROM loan_applications la
                           LEFT JOIN users u ON la.assigned_officer_id = u.id
                           WHERE la.assigned_manager_id = ? AND la.created_at >= datetime("now", "-${period} days")
                           ORDER BY la.created_at DESC LIMIT 10`,
      
      // Monthly application trends
      monthlyTrend: `SELECT 
                       strftime('%Y-%m', created_at) as month,
                       COUNT(*) as total,
                       SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved,
                       SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected,
                       SUM(loan_amount) as total_loan_amount
                     FROM loan_applications 
                     WHERE assigned_manager_id = ? AND created_at >= datetime('now', '-6 months')
                     GROUP BY strftime('%Y-%m', created_at)
                     ORDER BY month`,
      
      // Document processing status
      documentStatus: `SELECT 
                        COUNT(*) as total_documents,
                        SUM(CASE WHEN upload_status = 'completed' THEN 1 ELSE 0 END) as completed,
                        SUM(CASE WHEN upload_status = 'processing' THEN 1 ELSE 0 END) as processing,
                        SUM(CASE WHEN upload_status = 'failed' THEN 1 ELSE 0 END) as failed
                      FROM documents d
                      JOIN loan_applications la ON d.application_id = la.id
                      WHERE la.assigned_manager_id = ?`
    };

    const results = {};
    const queryKeys = Object.keys(queries);
    let completedQueries = 0;

    queryKeys.forEach(key => {
      const query = queries[key];
      
      if (key === 'teamStats' || key === 'recentApplications' || key === 'monthlyTrend') {
        db.all(query, [userId], (err, rows) => {
          if (err) {
            console.error(`Error in ${key} query:`, err);
            results[key] = [];
          } else {
            results[key] = rows;
          }
          
          completedQueries++;
          if (completedQueries === queryKeys.length) {
            sendDashboardResponse();
          }
        });
      } else {
        db.get(query, [userId], (err, row) => {
          if (err) {
            console.error(`Error in ${key} query:`, err);
            results[key] = key.includes('Applications') ? 0 : null;
          } else {
            results[key] = row;
          }
          
          completedQueries++;
          if (completedQueries === queryKeys.length) {
            sendDashboardResponse();
          }
        });
      }
    });

    function sendDashboardResponse() {
      const dashboardData = {
        overview: {
          totalApplications: results.totalApplications?.count || 0,
          pendingApproval: results.pendingApproval?.count || 0,
          approvedApplications: results.approvedApplications?.count || 0,
          rejectedApplications: results.rejectedApplications?.count || 0
        },
        teamPerformance: results.teamStats || [],
        recentActivity: results.recentApplications || [],
        monthlyTrends: results.monthlyTrend || [],
        documentProcessing: results.documentStatus || {
          total_documents: 0,
          completed: 0,
          processing: 0,
          failed: 0
        }
      };

      res.json({
        success: true,
        dashboard: dashboardData
      });
    }

  } catch (error) {
    console.error('Manager dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get system-wide statistics (for admin)
router.get('/system', authenticateToken, authorizeRole(['application_manager']), (req, res) => {
  try {
    const queries = {
      totalUsers: 'SELECT COUNT(*) as count FROM users WHERE is_active = 1',
      creditOfficers: 'SELECT COUNT(*) as count FROM users WHERE role = "credit_officer" AND is_active = 1',
      totalApplications: 'SELECT COUNT(*) as count FROM loan_applications',
      totalDocuments: 'SELECT COUNT(*) as count FROM documents',
      
      // Application status distribution
      statusDistribution: `SELECT status, COUNT(*) as count
                           FROM loan_applications
                           GROUP BY status`,
      
      // Recent activity
      recentActivity: `SELECT al.action, al.description, al.created_at,
                      u.first_name || ' ' || u.last_name as user_name,
                      la.application_number
                      FROM activity_logs al
                      JOIN users u ON al.user_id = u.id
                      LEFT JOIN loan_applications la ON al.application_id = la.id
                      ORDER BY al.created_at DESC LIMIT 20`,
      
      // AI performance
      aiPerformance: `SELECT 
                        analysis_type,
                        COUNT(*) as total_analyses,
                        AVG(confidence_score) as avg_confidence,
                        AVG(risk_score) as avg_risk_score
                      FROM ai_analysis
                      GROUP BY analysis_type`
    };

    const results = {};
    const queryKeys = Object.keys(queries);
    let completedQueries = 0;

    queryKeys.forEach(key => {
      const query = queries[key];
      
      if (key === 'statusDistribution' || key === 'recentActivity' || key === 'aiPerformance') {
        db.all(query, (err, rows) => {
          if (err) {
            console.error(`Error in ${key} query:`, err);
            results[key] = [];
          } else {
            results[key] = rows;
          }
          
          completedQueries++;
          if (completedQueries === queryKeys.length) {
            sendSystemDashboardResponse();
          }
        });
      } else {
        db.get(query, (err, row) => {
          if (err) {
            console.error(`Error in ${key} query:`, err);
            results[key] = 0;
          } else {
            results[key] = row;
          }
          
          completedQueries++;
          if (completedQueries === queryKeys.length) {
            sendSystemDashboardResponse();
          }
        });
      }
    });

    function sendSystemDashboardResponse() {
      const systemData = {
        overview: {
          totalUsers: results.totalUsers?.count || 0,
          creditOfficers: results.creditOfficers?.count || 0,
          totalApplications: results.totalApplications?.count || 0,
          totalDocuments: results.totalDocuments?.count || 0
        },
        applicationStatus: results.statusDistribution || [],
        recentActivity: results.recentActivity || [],
        aiPerformance: results.aiPerformance || []
      };

      res.json({
        success: true,
        systemDashboard: systemData
      });
    }

  } catch (error) {
    console.error('System dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
