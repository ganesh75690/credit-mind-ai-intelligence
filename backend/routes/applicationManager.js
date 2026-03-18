const express = require('express');
const { db } = require('../database/init');
const { authenticateToken, authorizeRole, logActivity } = require('../middleware/auth');

const router = express.Router();

// Get all applications for application manager
router.get('/applications', authenticateToken, authorizeRole(['application_manager']), (req, res) => {
  try {
    const managerId = req.user.id;
    const { status, page = 1, limit = 10, search, officerId } = req.query;

    let query = `
      SELECT la.*, 
             u.first_name || ' ' || u.last_name as officer_name,
             COUNT(d.id) as document_count,
             MAX(aa.created_at) as last_activity
      FROM loan_applications la
      LEFT JOIN users u ON la.assigned_officer_id = u.id
      LEFT JOIN documents d ON la.id = d.application_id
      LEFT JOIN activity_logs aa ON la.id = aa.application_id
      WHERE la.assigned_manager_id = ?
    `;
    const params = [managerId];

    if (status) {
      query += ' AND la.status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (la.applicant_name LIKE ? OR la.application_number LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    if (officerId) {
      query += ' AND la.assigned_officer_id = ?';
      params.push(officerId);
    }

    query += ' GROUP BY la.id ORDER BY la.created_at DESC';

    // Pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    db.all(query, params, (err, applications) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      // Get total count for pagination
      let countQuery = 'SELECT COUNT(*) as total FROM loan_applications WHERE assigned_manager_id = ?';
      const countParams = [managerId];

      if (status) {
        countQuery += ' AND status = ?';
        countParams.push(status);
      }

      if (search) {
        countQuery += ' AND (applicant_name LIKE ? OR application_number LIKE ?)';
        countParams.push(`%${search}%`, `%${search}%`);
      }

      if (officerId) {
        countQuery += ' AND assigned_officer_id = ?';
        countParams.push(officerId);
      }

      db.get(countQuery, countParams, (err, countResult) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Database error'
          });
        }

        res.json({
          success: true,
          applications: applications.map(app => ({
            id: app.id,
            applicationNumber: app.application_number,
            applicantName: app.applicant_name,
            applicantEmail: app.applicant_email,
            applicantPhone: app.applicant_phone,
            loanAmount: app.loan_amount,
            loanType: app.loan_type,
            loanPurpose: app.loan_purpose,
            status: app.status,
            officerName: app.officer_name,
            documentCount: app.document_count,
            lastActivity: app.last_activity,
            createdAt: app.created_at,
            updatedAt: app.updated_at,
            submittedAt: app.submitted_at,
            reviewedAt: app.reviewed_at,
            approvedAt: app.approved_at
          })),
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: countResult.total,
            pages: Math.ceil(countResult.total / parseInt(limit))
          }
        });
      });
    });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get application details
router.get('/applications/:applicationId', authenticateToken, authorizeRole(['application_manager']), (req, res) => {
  try {
    const { applicationId } = req.params;
    const managerId = req.user.id;

    // Get application details
    db.get(
      `SELECT la.*, 
              u.first_name || ' ' || u.last_name as officer_name,
              m.first_name || ' ' || m.last_name as manager_name
       FROM loan_applications la
       LEFT JOIN users u ON la.assigned_officer_id = u.id
       LEFT JOIN users m ON la.assigned_manager_id = m.id
       WHERE la.id = ? AND la.assigned_manager_id = ?`,
      [applicationId, managerId],
      (err, application) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Database error'
          });
        }

        if (!application) {
          return res.status(404).json({
            success: false,
            message: 'Application not found'
          });
        }

        // Get documents
        db.all(
          'SELECT * FROM documents WHERE application_id = ? ORDER BY created_at DESC',
          [applicationId],
          (err, documents) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Database error'
              });
            }

            // Get AI analyses
            db.all(
              'SELECT * FROM ai_analysis WHERE application_id = ? ORDER BY processed_at DESC',
              [applicationId],
              (err, aiAnalyses) => {
                if (err) {
                  return res.status(500).json({
                    success: false,
                    message: 'Database error'
                  });
                }

                // Get credit appraisal memo
                db.get(
                  'SELECT * FROM credit_appraisal_memos WHERE application_id = ?',
                  [applicationId],
                  (err, memo) => {
                    if (err) {
                      return res.status(500).json({
                        success: false,
                        message: 'Database error'
                      });
                    }

                    // Get activity logs
                    db.all(
                      `SELECT al.*, u.first_name || ' ' || u.last_name as user_name
                       FROM activity_logs al
                       JOIN users u ON al.user_id = u.id
                       WHERE al.application_id = ?
                       ORDER BY al.created_at DESC LIMIT 20`,
                      [applicationId],
                      (err, activities) => {
                        if (err) {
                          return res.status(500).json({
                            success: false,
                            message: 'Database error'
                          });
                        }

                        res.json({
                          success: true,
                          application: {
                            id: application.id,
                            applicationNumber: application.application_number,
                            applicantName: application.applicant_name,
                            applicantEmail: application.applicant_email,
                            applicantPhone: application.applicant_phone,
                            loanAmount: application.loan_amount,
                            loanType: application.loan_type,
                            loanPurpose: application.loan_purpose,
                            status: application.status,
                            officerName: application.officer_name,
                            managerName: application.manager_name,
                            createdAt: application.created_at,
                            updatedAt: application.updated_at,
                            submittedAt: application.submitted_at,
                            reviewedAt: application.reviewed_at,
                            approvedAt: application.approved_at
                          },
                          documents: documents.map(doc => ({
                            id: doc.id,
                            documentType: doc.document_type,
                            documentName: doc.document_name,
                            fileSize: doc.file_size,
                            uploadStatus: doc.upload_status,
                            createdAt: doc.created_at
                          })),
                          aiAnalyses: aiAnalyses.map(analysis => ({
                            id: analysis.id,
                            analysisType: analysis.analysis_type,
                            confidenceScore: analysis.confidence_score,
                            riskScore: analysis.risk_score,
                            recommendation: analysis.recommendation,
                            processedAt: analysis.processed_at
                          })),
                          creditMemo: memo ? {
                            id: memo.id,
                            creditScore: memo.credit_score,
                            recommendedAmount: memo.recommended_amount,
                            recommendedTenure: memo.recommended_tenure,
                            interestRate: memo.interest_rate,
                            riskRating: memo.risk_rating,
                            status: memo.status,
                            createdAt: memo.created_at,
                            approvedAt: memo.approved_at
                          } : null,
                          activities: activities.map(activity => ({
                            id: activity.id,
                            action: activity.action,
                            description: activity.description,
                            userName: activity.user_name,
                            createdAt: activity.created_at
                          }))
                        });
                      }
                    );
                  }
                );
              }
            );
          }
        );
      }
    );
  } catch (error) {
    console.error('Get application details error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get documents for an application
router.get('/applications/:applicationId/documents', authenticateToken, authorizeRole(['application_manager']), (req, res) => {
  try {
    const { applicationId } = req.params;
    const managerId = req.user.id;

    // Verify application access
    db.get('SELECT id FROM loan_applications WHERE id = ? AND assigned_manager_id = ?', [applicationId, managerId], (err, application) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      if (!application) {
        return res.status(404).json({
          success: false,
          message: 'Application not found or access denied'
        });
      }

      // Get documents
      db.all(
        `SELECT d.*, u.first_name || ' ' || u.last_name as uploaded_by_name
         FROM documents d
         JOIN users u ON d.uploaded_by = u.id
         WHERE d.application_id = ?
         ORDER BY d.created_at DESC`,
        [applicationId],
        (err, documents) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Database error'
            });
          }

          res.json({
            success: true,
            documents: documents.map(doc => ({
              id: doc.id,
              documentType: doc.document_type,
              documentName: doc.document_name,
              filePath: doc.file_path,
              fileSize: doc.file_size,
              mimeType: doc.mime_type,
              uploadStatus: doc.upload_status,
              uploadedByName: doc.uploaded_by_name,
              extractedData: doc.extracted_data ? JSON.parse(doc.extracted_data) : null,
              createdAt: doc.created_at
            }))
          });
        }
      );
    });
  } catch (error) {
    console.error('Get documents error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Approve or reject application
router.patch('/applications/:applicationId/decision', authenticateToken, authorizeRole(['application_manager']), logActivity('Application Decision'), (req, res) => {
  try {
    const { applicationId } = req.params;
    const { decision, comments } = req.body;
    const managerId = req.user.id;

    if (!decision || !['approve', 'reject'].includes(decision)) {
      return res.status(400).json({
        success: false,
        message: 'Valid decision (approve/reject) is required'
      });
    }

    // Verify application access
    db.get('SELECT * FROM loan_applications WHERE id = ? AND assigned_manager_id = ?', [applicationId, managerId], (err, application) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      if (!application) {
        return res.status(404).json({
          success: false,
          message: 'Application not found or access denied'
        });
      }

      if (application.status !== 'under_review') {
        return res.status(400).json({
          success: false,
          message: 'Application must be under review to make a decision'
        });
      }

      // Update application status
      const newStatus = decision === 'approve' ? 'approved' : 'rejected';
      const updatedAt = new Date().toISOString();
      const approvedAt = decision === 'approve' ? updatedAt : null;

      db.run(
        'UPDATE loan_applications SET status = ?, updated_at = ?, approved_at = ? WHERE id = ?',
        [newStatus, updatedAt, approvedAt, applicationId],
        function(err) {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Failed to update application'
            });
          }

          // Log the decision
          db.run(
            'INSERT INTO activity_logs (user_id, application_id, action, description, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?)',
            [managerId, applicationId, `Application ${decision}`, `Application ${decision}d. ${comments || ''}`, req.ip, req.get('User-Agent')],
            (err) => {
              if (err) {
                console.error('Failed to log activity:', err);
              }
            }
          );

          res.json({
            success: true,
            message: `Application ${decision}d successfully`,
            status: newStatus,
            decision
          });
        }
      );
    });
  } catch (error) {
    console.error('Application decision error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get team performance
router.get('/team-performance', authenticateToken, authorizeRole(['application_manager']), (req, res) => {
  try {
    const managerId = req.user.id;
    const { period = '30' } = req.query; // days

    const query = `
      SELECT 
        u.id,
        u.first_name,
        u.last_name,
        u.email,
        COUNT(la.id) as total_applications,
        SUM(CASE WHEN la.status = 'approved' THEN 1 ELSE 0 END) as approved_count,
        SUM(CASE WHEN la.status = 'rejected' THEN 1 ELSE 0 END) as rejected_count,
        SUM(CASE WHEN la.status = 'pending' THEN 1 ELSE 0 END) as pending_count,
        SUM(CASE WHEN la.status = 'under_review' THEN 1 ELSE 0 END) as under_review_count,
        AVG(CASE WHEN la.reviewed_at IS NOT NULL THEN julianday(la.reviewed_at) - julianday(la.created_at) END) as avg_processing_days,
        SUM(la.loan_amount) as total_loan_value,
        AVG(la.loan_amount) as avg_loan_amount
      FROM users u
      LEFT JOIN loan_applications la ON u.id = la.assigned_officer_id AND la.created_at >= datetime('now', '-${period} days')
      WHERE u.role = 'credit_officer' AND u.is_active = 1
      GROUP BY u.id
      ORDER BY total_applications DESC
    `;

    db.all(query, [managerId], (err, teamStats) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      res.json({
        success: true,
        teamPerformance: teamStats.map(stat => ({
          id: stat.id,
          firstName: stat.first_name,
          lastName: stat.last_name,
          email: stat.email,
          totalApplications: stat.total_applications || 0,
          approvedCount: stat.approved_count || 0,
          rejectedCount: stat.rejected_count || 0,
          pendingCount: stat.pending_count || 0,
          underReviewCount: stat.under_review_count || 0,
          avgProcessingDays: stat.avg_processing_days ? Math.round(stat.avg_processing_days * 10) / 10 : 0,
          approvalRate: stat.total_applications > 0 ? Math.round((stat.approved_count / stat.total_applications) * 1000) / 10 : 0,
          totalLoanValue: stat.total_loan_value || 0,
          avgLoanAmount: stat.avg_loan_amount ? Math.round(stat.avg_loan_amount) : 0
        }))
      });
    });
  } catch (error) {
    console.error('Team performance error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get reports data
router.get('/reports', authenticateToken, authorizeRole(['application_manager']), (req, res) => {
  try {
    const managerId = req.user.id;
    const { startDate, endDate, reportType } = req.query;

    let dateFilter = '';
    const params = [managerId];

    if (startDate && endDate) {
      dateFilter = 'AND la.created_at BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    let query = '';
    
    switch (reportType) {
      case 'approval_rates':
        query = `
          SELECT 
            DATE(la.created_at) as date,
            COUNT(*) as total,
            SUM(CASE WHEN la.status = 'approved' THEN 1 ELSE 0 END) as approved,
            SUM(CASE WHEN la.status = 'rejected' THEN 1 ELSE 0 END) as rejected,
            ROUND(SUM(CASE WHEN la.status = 'approved' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as approval_rate
          FROM loan_applications la
          WHERE la.assigned_manager_id = ? ${dateFilter}
          GROUP BY DATE(la.created_at)
          ORDER BY date
        `;
        break;
        
      case 'loan_amounts':
        query = `
          SELECT 
            loan_type,
            COUNT(*) as count,
            SUM(loan_amount) as total_amount,
            AVG(loan_amount) as avg_amount,
            MIN(loan_amount) as min_amount,
            MAX(loan_amount) as max_amount
          FROM loan_applications
          WHERE assigned_manager_id = ? ${dateFilter}
          GROUP BY loan_type
          ORDER BY total_amount DESC
        `;
        break;
        
      case 'processing_times':
        query = `
          SELECT 
            u.first_name || ' ' || u.last_name as officer_name,
            COUNT(*) as total_cases,
            AVG(julianday(la.reviewed_at) - julianday(la.created_at)) as avg_processing_days,
            MIN(julianday(la.reviewed_at) - julianday(la.created_at)) as min_processing_days,
            MAX(julianday(la.reviewed_at) - julianday(la.created_at)) as max_processing_days
          FROM loan_applications la
          JOIN users u ON la.assigned_officer_id = u.id
          WHERE la.assigned_manager_id = ? AND la.reviewed_at IS NOT NULL ${dateFilter}
          GROUP BY u.id
          ORDER BY avg_processing_days
        `;
        break;
        
      default:
        query = `
          SELECT 
            DATE(la.created_at) as date,
            COUNT(*) as applications,
            SUM(loan_amount) as total_loan_amount
          FROM loan_applications la
          WHERE la.assigned_manager_id = ? ${dateFilter}
          GROUP BY DATE(la.created_at)
          ORDER BY date DESC
        `;
    }

    db.all(query, params, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      res.json({
        success: true,
        reportType: reportType || 'summary',
        data: results,
        period: { startDate, endDate }
      });
    });
  } catch (error) {
    console.error('Reports error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
