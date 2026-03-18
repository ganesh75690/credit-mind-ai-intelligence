const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { db } = require('../database/init');
const { authenticateToken, authorizeRole, logActivity } = require('../middleware/auth');

const router = express.Router();

// Configure file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '..', 'uploads', 'documents');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images and documents (PDF, DOC, DOCX) are allowed'));
    }
  }
});

// Get all cases for credit officer
router.get('/cases', authenticateToken, authorizeRole(['credit_officer']), (req, res) => {
  try {
    const officerId = req.user.id;
    const { status, page = 1, limit = 10, search } = req.query;

    let query = `
      SELECT la.*, u.first_name, u.last_name as officer_name,
             COUNT(d.id) as document_count,
             MAX(aa.created_at) as last_activity
      FROM loan_applications la
      LEFT JOIN users u ON la.assigned_officer_id = u.id
      LEFT JOIN documents d ON la.id = d.application_id
      LEFT JOIN activity_logs aa ON la.id = aa.application_id
      WHERE la.assigned_officer_id = ?
    `;
    const params = [officerId];

    if (status) {
      query += ' AND la.status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (la.applicant_name LIKE ? OR la.application_number LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' GROUP BY la.id ORDER BY la.created_at DESC';

    // Pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    db.all(query, params, (err, cases) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      // Get total count for pagination
      let countQuery = 'SELECT COUNT(*) as total FROM loan_applications WHERE assigned_officer_id = ?';
      const countParams = [officerId];

      if (status) {
        countQuery += ' AND status = ?';
        countParams.push(status);
      }

      if (search) {
        countQuery += ' AND (applicant_name LIKE ? OR application_number LIKE ?)';
        countParams.push(`%${search}%`, `%${search}%`);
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
          cases: cases.map(case_ => ({
            id: case_.id,
            applicationNumber: case_.application_number,
            applicantName: case_.applicant_name,
            applicantEmail: case_.applicant_email,
            applicantPhone: case_.applicant_phone,
            loanAmount: case_.loan_amount,
            loanType: case_.loan_type,
            loanPurpose: case_.loan_purpose,
            status: case_.status,
            officerName: case_.officer_name,
            documentCount: case_.document_count,
            lastActivity: case_.last_activity,
            createdAt: case_.created_at,
            updatedAt: case_.updated_at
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
    console.error('Get cases error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get case details
router.get('/cases/:caseId', authenticateToken, authorizeRole(['credit_officer']), (req, res) => {
  try {
    const { caseId } = req.params;
    const officerId = req.user.id;

    // Get case details
    db.get(
      `SELECT la.*, u.first_name, u.last_name as officer_name,
              m.first_name as manager_first_name, m.last_name as manager_last_name
       FROM loan_applications la
       LEFT JOIN users u ON la.assigned_officer_id = u.id
       LEFT JOIN users m ON la.assigned_manager_id = m.id
       WHERE la.id = ? AND la.assigned_officer_id = ?`,
      [caseId, officerId],
      (err, case_) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Database error'
          });
        }

        if (!case_) {
          return res.status(404).json({
            success: false,
            message: 'Case not found'
          });
        }

        // Get documents for this case
        db.all(
          'SELECT * FROM documents WHERE application_id = ? ORDER BY created_at DESC',
          [caseId],
          (err, documents) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Database error'
              });
            }

            // Get AI analysis results
            db.all(
              'SELECT * FROM ai_analysis WHERE application_id = ? ORDER BY processed_at DESC',
              [caseId],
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
                  [caseId],
                  (err, memo) => {
                    if (err) {
                      return res.status(500).json({
                        success: false,
                        message: 'Database error'
                      });
                    }

                    res.json({
                      success: true,
                      case: {
                        id: case_.id,
                        applicationNumber: case_.application_number,
                        applicantName: case_.applicant_name,
                        applicantEmail: case_.applicant_email,
                        applicantPhone: case_.applicant_phone,
                        loanAmount: case_.loan_amount,
                        loanType: case_.loan_type,
                        loanPurpose: case_.loan_purpose,
                        status: case_.status,
                        officerName: case_.officer_name,
                        managerName: case_.manager_first_name ? `${case_.manager_first_name} ${case_.manager_last_name}` : null,
                        createdAt: case_.created_at,
                        updatedAt: case_.updated_at,
                        submittedAt: case_.submitted_at,
                        reviewedAt: case_.reviewed_at,
                        approvedAt: case_.approved_at
                      },
                      documents: documents.map(doc => ({
                        id: doc.id,
                        documentType: doc.document_type,
                        documentName: doc.document_name,
                        filePath: doc.file_path,
                        fileSize: doc.file_size,
                        mimeType: doc.mime_type,
                        uploadStatus: doc.upload_status,
                        extractedData: doc.extracted_data ? JSON.parse(doc.extracted_data) : null,
                        createdAt: doc.created_at
                      })),
                      aiAnalyses: aiAnalyses.map(analysis => ({
                        id: analysis.id,
                        analysisType: analysis.analysis_type,
                        confidenceScore: analysis.confidence_score,
                        riskScore: analysis.risk_score,
                        recommendation: analysis.recommendation,
                        findings: analysis.findings ? JSON.parse(analysis.findings) : null,
                        explanation: analysis.explanation,
                        modelVersion: analysis.model_version,
                        processedAt: analysis.processed_at
                      })),
                      creditMemo: memo ? {
                        id: memo.id,
                        memoContent: memo.memo_content,
                        creditScore: memo.credit_score,
                        recommendedAmount: memo.recommended_amount,
                        recommendedTenure: memo.recommended_tenure,
                        interestRate: memo.interest_rate,
                        riskRating: memo.risk_rating,
                        strengths: memo.strengths ? JSON.parse(memo.strengths) : null,
                        weaknesses: memo.weaknesses ? JSON.parse(memo.weaknesses) : null,
                        mitigationMeasures: memo.mitigation_measures ? JSON.parse(memo.mitigation_measures) : null,
                        status: memo.status,
                        createdAt: memo.created_at,
                        approvedAt: memo.approved_at
                      } : null
                    });
                  }
                );
              }
            );
          }
        );
      }
    );
  } catch (error) {
    console.error('Get case details error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Upload documents
router.post('/cases/:caseId/documents', authenticateToken, authorizeRole(['credit_officer']), upload.array('documents', 5), logActivity('Document Upload'), (req, res) => {
  try {
    const { caseId } = req.params;
    const officerId = req.user.id;
    const { documentType } = req.body;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded'
      });
    }

    // Verify case belongs to this officer
    db.get('SELECT id FROM loan_applications WHERE id = ? AND assigned_officer_id = ?', [caseId, officerId], (err, case_) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      if (!case_) {
        return res.status(404).json({
          success: false,
          message: 'Case not found or access denied'
        });
      }

      const uploadedDocuments = [];
      let completedUploads = 0;

      req.files.forEach((file, index) => {
        const documentData = {
          application_id: caseId,
          document_type: documentType || 'General',
          document_name: file.originalname,
          file_path: file.path,
          file_size: file.size,
          mime_type: file.mimetype,
          uploaded_by: officerId,
          upload_status: 'completed'
        };

        db.run(
          `INSERT INTO documents (application_id, document_type, document_name, file_path, file_size, mime_type, uploaded_by, upload_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            documentData.application_id,
            documentData.document_type,
            documentData.document_name,
            documentData.file_path,
            documentData.file_size,
            documentData.mime_type,
            documentData.uploaded_by,
            documentData.upload_status
          ],
          function(err) {
            if (err) {
              console.error(`Error uploading document ${index}:`, err);
              return;
            }

            uploadedDocuments.push({
              id: this.lastID,
              documentType: documentData.document_type,
              documentName: documentData.document_name,
              fileSize: documentData.file_size,
              uploadStatus: documentData.upload_status
            });

            completedUploads++;
            if (completedUploads === req.files.length) {
              res.json({
                success: true,
                message: `${uploadedDocuments.length} documents uploaded successfully`,
                documents: uploadedDocuments
              });
            }
          }
        );
      });
    });
  } catch (error) {
    console.error('Document upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update case status
router.patch('/cases/:caseId/status', authenticateToken, authorizeRole(['credit_officer']), logActivity('Status Update'), (req, res) => {
  try {
    const { caseId } = req.params;
    const { status } = req.body;
    const officerId = req.user.id;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    // Verify case belongs to this officer
    db.get('SELECT id FROM loan_applications WHERE id = ? AND assigned_officer_id = ?', [caseId, officerId], (err, case_) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error'
        });
      }

      if (!case_) {
        return res.status(404).json({
          success: false,
          message: 'Case not found or access denied'
        });
      }

      // Update status
      const updateFields = { status, updated_at: new Date().toISOString() };
      
      if (status === 'under_review') {
        updateFields.reviewed_at = new Date().toISOString();
      }

      const setClause = Object.keys(updateFields).map(key => `${key} = ?`).join(', ');
      const values = Object.values(updateFields);
      values.push(caseId);

      db.run(
        `UPDATE loan_applications SET ${setClause} WHERE id = ?`,
        values,
        function(err) {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Failed to update status'
            });
          }

          res.json({
            success: true,
            message: 'Case status updated successfully',
            status
          });
        }
      );
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get case statistics
router.get('/statistics', authenticateToken, authorizeRole(['credit_officer']), (req, res) => {
  try {
    const officerId = req.user.id;

    const queries = {
      total: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ?',
      pending: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "pending"',
      underReview: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "under_review"',
      approved: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "approved"',
      rejected: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND status = "rejected"',
      recent: 'SELECT COUNT(*) as count FROM loan_applications WHERE assigned_officer_id = ? AND created_at >= datetime("now", "-7 days")'
    };

    const results = {};
    let completedQueries = 0;
    const totalQueries = Object.keys(queries).length;

    Object.entries(queries).forEach(([key, query]) => {
      db.get(query, [officerId], (err, result) => {
        if (err) {
          console.error(`Error in ${key} query:`, err);
          results[key] = 0;
        } else {
          results[key] = result.count;
        }

        completedQueries++;
        if (completedQueries === totalQueries) {
          res.json({
            success: true,
            statistics: {
              totalCases: results.total,
              pendingCases: results.pending,
              underReviewCases: results.underReview,
              approvedCases: results.approved,
              rejectedCases: results.rejected,
              newCasesThisWeek: results.recent
            }
          });
        }
      });
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
