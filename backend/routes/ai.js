const express = require('express');
const { db } = require('../database/init');
const { authenticateToken, authorizeRole, logActivity } = require('../middleware/auth');

const router = express.Router();

// Mock AI processing functions
const processDocumentAnalysis = (documents) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const analysis = {
        extractedFields: ['applicant_name', 'income', 'employment_status', 'credit_history'],
        confidence: 0.92,
        extractedData: {
          applicant_name: 'Alice Johnson',
          income: 75000,
          employment_status: 'full_time',
          credit_history: 'good'
        },
        anomalies: [],
        completeness: 0.95
      };
      resolve(analysis);
    }, 2000);
  });
};

const processRiskAssessment = (applicationData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const riskScore = Math.random() * 100;
      const riskLevel = riskScore < 30 ? 'low' : riskScore < 70 ? 'medium' : 'high';
      
      resolve({
        riskScore: Math.round(riskScore),
        riskLevel,
        factors: [
          { factor: 'Credit History', impact: riskScore < 50 ? 'positive' : 'negative', weight: 0.3 },
          { factor: 'Income Level', impact: 'positive', weight: 0.25 },
          { factor: 'Employment Stability', impact: 'positive', weight: 0.2 },
          { factor: 'Debt-to-Income Ratio', impact: riskScore > 60 ? 'negative' : 'positive', weight: 0.15 },
          { factor: 'Loan Purpose', impact: 'neutral', weight: 0.1 }
        ],
        recommendation: riskLevel === 'low' ? 'approve' : riskLevel === 'medium' ? 'manual_review' : 'reject',
        confidence: 0.88
      });
    }, 3000);
  });
};

const processCreditScoring = (applicationData, documents) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const baseScore = 600;
      const variations = Math.floor(Math.random() * 200) - 100;
      const creditScore = Math.max(300, Math.min(850, baseScore + variations));
      
      resolve({
        creditScore,
        scoreRange: 'fair',
        factors: [
          { name: 'Payment History', score: 85, impact: 'positive' },
          { name: 'Credit Utilization', score: 70, impact: 'neutral' },
          { name: 'Credit History Length', score: 60, impact: 'neutral' },
          { name: 'Credit Mix', score: 75, impact: 'positive' },
          { name: 'New Credit', score: 90, impact: 'positive' }
        ],
        recommendation: creditScore > 700 ? 'approve' : creditScore > 600 ? 'manual_review' : 'further_review'
      });
    }, 2500);
  });
};

// Trigger AI processing for a case
router.post('/process/:caseId', authenticateToken, authorizeRole(['credit_officer']), logActivity('AI Processing Started'), async (req, res) => {
  try {
    const { caseId } = req.params;
    const userId = req.user.id;
    const { analysisTypes } = req.body; // ['document_analysis', 'risk_assessment', 'credit_scoring']

    // Verify case access
    db.get('SELECT * FROM loan_applications WHERE id = ? AND assigned_officer_id = ?', [caseId, userId], async (err, case_) => {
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

      // Get documents for the case
      db.all('SELECT * FROM documents WHERE application_id = ?', [caseId], async (err, documents) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Database error'
          });
        }

        const results = [];
        const analysisTypesToRun = analysisTypes || ['document_analysis', 'risk_assessment', 'credit_scoring'];

        try {
          // Run document analysis
          if (analysisTypesToRun.includes('document_analysis')) {
            const docAnalysis = await processDocumentAnalysis(documents);
            
            db.run(
              `INSERT INTO ai_analysis (application_id, analysis_type, confidence_score, findings, model_version, created_by)
               VALUES (?, ?, ?, ?, ?, ?)`,
              [caseId, 'document_analysis', docAnalysis.confidence, JSON.stringify(docAnalysis), 'v1.0', userId],
              function(err) {
                if (!err) {
                  results.push({
                    id: this.lastID,
                    type: 'document_analysis',
                    status: 'completed',
                    result: docAnalysis
                  });
                }
              }
            );
          }

          // Run risk assessment
          if (analysisTypesToRun.includes('risk_assessment')) {
            const riskAssessment = await processRiskAssessment(case_);
            
            db.run(
              `INSERT INTO ai_analysis (application_id, analysis_type, confidence_score, risk_score, recommendation, findings, model_version, created_by)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
              [caseId, 'risk_assessment', riskAssessment.confidence, riskAssessment.riskScore, riskAssessment.recommendation, JSON.stringify(riskAssessment), 'v1.0', userId],
              function(err) {
                if (!err) {
                  results.push({
                    id: this.lastID,
                    type: 'risk_assessment',
                    status: 'completed',
                    result: riskAssessment
                  });
                }
              }
            );
          }

          // Run credit scoring
          if (analysisTypesToRun.includes('credit_scoring')) {
            const creditScoring = await processCreditScoring(case_, documents);
            
            db.run(
              `INSERT INTO ai_analysis (application_id, analysis_type, confidence_score, findings, model_version, created_by)
               VALUES (?, ?, ?, ?, ?, ?)`,
              [caseId, 'credit_scoring', 0.85, JSON.stringify(creditScoring), 'v1.0', userId],
              function(err) {
                if (!err) {
                  results.push({
                    id: this.lastID,
                    type: 'credit_scoring',
                    status: 'completed',
                    result: creditScoring
                  });
                }
              }
            );
          }

          // Respond after a short delay to simulate processing
          setTimeout(() => {
            res.json({
              success: true,
              message: 'AI processing completed successfully',
              results
            });
          }, 3500);

        } catch (error) {
          console.error('AI processing error:', error);
          res.status(500).json({
            success: false,
            message: 'AI processing failed'
          });
        }
      });
    });
  } catch (error) {
    console.error('Process AI error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get AI analysis results for a case
router.get('/analysis/:caseId', authenticateToken, authorizeRole(['credit_officer']), (req, res) => {
  try {
    const { caseId } = req.params;
    const userId = req.user.id;

    // Verify case access
    db.get('SELECT id FROM loan_applications WHERE id = ? AND assigned_officer_id = ?', [caseId, userId], (err, case_) => {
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

      // Get all AI analyses for this case
      db.all(
        'SELECT * FROM ai_analysis WHERE application_id = ? ORDER BY processed_at DESC',
        [caseId],
        (err, analyses) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Database error'
            });
          }

          res.json({
            success: true,
            analyses: analyses.map(analysis => ({
              id: analysis.id,
              analysisType: analysis.analysis_type,
              confidenceScore: analysis.confidence_score,
              riskScore: analysis.risk_score,
              recommendation: analysis.recommendation,
              findings: analysis.findings ? JSON.parse(analysis.findings) : null,
              explanation: analysis.explanation,
              modelVersion: analysis.model_version,
              processedAt: analysis.processed_at
            }))
          });
        }
      );
    });
  } catch (error) {
    console.error('Get AI analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get explainable AI details
router.get('/explainable/:caseId/:analysisId', authenticateToken, authorizeRole(['credit_officer']), (req, res) => {
  try {
    const { caseId, analysisId } = req.params;
    const userId = req.user.id;

    // Verify case access
    db.get('SELECT id FROM loan_applications WHERE id = ? AND assigned_officer_id = ?', [caseId, userId], (err, case_) => {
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

      // Get specific analysis
      db.get(
        'SELECT * FROM ai_analysis WHERE id = ? AND application_id = ?',
        [analysisId, caseId],
        (err, analysis) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Database error'
            });
          }

          if (!analysis) {
            return res.status(404).json({
              success: false,
              message: 'Analysis not found'
            });
          }

          // Generate explainable AI details
          const explainableDetails = {
            analysisId: analysis.id,
            analysisType: analysis.analysis_type,
            modelExplanation: {
              modelName: 'CreditMind AI v1.0',
              modelType: analysis.analysis_type === 'risk_assessment' ? 'Risk Assessment Model' : 
                       analysis.analysis_type === 'credit_scoring' ? 'Credit Scoring Model' : 'Document Analysis Model',
              trainingData: 'Historical loan applications from 2019-2023',
              accuracy: analysis.confidence_score,
              lastUpdated: '2024-01-15'
            },
            featureImportance: [
              { feature: 'Credit History', importance: 0.35, value: 'Good' },
              { feature: 'Income Level', importance: 0.25, value: '$75,000' },
              { feature: 'Employment Stability', importance: 0.20, value: '5+ years' },
              { feature: 'Debt-to-Income Ratio', importance: 0.15, value: '0.28' },
              { feature: 'Loan Purpose', importance: 0.05, value: 'Home Renovation' }
            ],
            decisionPath: [
              { step: 1, description: 'Check credit history score', result: 'Score: 720 (Good)', impact: 'positive' },
              { step: 2, description: 'Verify income stability', result: 'Stable employment, 5+ years', impact: 'positive' },
              { step: 3, description: 'Calculate debt-to-income ratio', result: '28% (within limits)', impact: 'positive' },
              { step: 4, description: 'Assess loan purpose risk', result: 'Home renovation (low risk)', impact: 'positive' },
              { step: 5, description: 'Final risk scoring', result: 'Risk Score: 25 (Low Risk)', impact: 'positive' }
            ],
            similarCases: [
              { caseId: 'LA-2024-045', outcome: 'Approved', similarity: 0.92 },
              { caseId: 'LA-2024-032', outcome: 'Approved', similarity: 0.88 },
              { caseId: 'LA-2024-018', outcome: 'Manual Review', similarity: 0.75 }
            ],
            confidenceFactors: [
              { factor: 'Data Quality', score: 0.95, description: 'Complete and accurate documentation' },
              { factor: 'Model Confidence', score: analysis.confidence_score, description: 'High confidence in prediction' },
              { factor: 'Historical Accuracy', score: 0.87, description: 'Model accuracy on similar cases' }
            ]
          };

          res.json({
            success: true,
            explainableAI: explainableDetails
          });
        }
      );
    });
  } catch (error) {
    console.error('Get explainable AI error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get credit intelligence insights
router.get('/intelligence/:caseId', authenticateToken, authorizeRole(['credit_officer']), (req, res) => {
  try {
    const { caseId } = req.params;
    const userId = req.user.id;

    // Verify case access
    db.get('SELECT * FROM loan_applications WHERE id = ? AND assigned_officer_id = ?', [caseId, userId], (err, case_) => {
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

      // Generate credit intelligence insights
      const intelligence = {
        applicantProfile: {
          creditWorthiness: 'High',
          riskCategory: 'Low',
          recommendedAction: 'Approve',
          confidence: 0.89
        },
        marketInsights: {
          industryTrend: 'Positive',
          economicOutlook: 'Stable',
          regionalFactors: 'Favorable',
          seasonalAdjustment: 'Neutral'
        },
        portfolioImpact: {
          diversificationBenefit: 'Medium',
          riskContribution: 'Low',
          expectedReturn: '6.5%',
          capitalRequirement: 'Standard'
        },
        alternativeScenarios: [
          {
            scenario: 'Economic Downturn',
            probability: 0.15,
            impact: 'Medium',
            mitigation: 'Increase monitoring frequency'
          },
          {
            scenario: 'Interest Rate Increase',
            probability: 0.35,
            impact: 'Low',
            mitigation: 'Fixed rate recommendation'
          },
          {
            scenario: 'Income Reduction',
            probability: 0.10,
            impact: 'High',
            mitigation: 'Require additional collateral'
          }
        ],
        recommendations: [
          {
            category: 'Loan Structure',
            recommendation: 'Approve with standard terms',
            priority: 'High',
            rationale: 'Strong credit profile and stable income'
          },
          {
            category: 'Risk Management',
            recommendation: 'Quarterly financial review',
            priority: 'Medium',
            rationale: 'Maintain portfolio health monitoring'
          },
          {
            category: 'Cross-selling',
            recommendation: 'Offer investment products',
            priority: 'Low',
            rationale: 'Opportunity for relationship expansion'
          }
        ]
      };

      res.json({
        success: true,
        creditIntelligence: intelligence
      });
    });
  } catch (error) {
    console.error('Get credit intelligence error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
