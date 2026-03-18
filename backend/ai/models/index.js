/**
 * CreditMind AI Models - Main Entry Point
 * 
 * This module provides access to all AI models used in the CreditMind system:
 * - Document Analysis Model
 * - Risk Assessment Model
 * - Credit Scoring Model
 * - Explainable AI Components
 * - Credit Intelligence Model
 */

const DocumentAnalysisModel = require('./documentAnalysis');
const RiskAssessmentModel = require('./riskAssessment');
const CreditScoringModel = require('./creditScoring');
const ExplainableAI = require('./explainableAI');
const CreditIntelligenceModel = require('./creditIntelligence');

class CreditMindAI {
  constructor() {
    this.documentAnalysis = new DocumentAnalysisModel();
    this.riskAssessment = new RiskAssessmentModel();
    this.creditScoring = new CreditScoringModel();
    this.explainableAI = new ExplainableAI();
    this.creditIntelligence = new CreditIntelligenceModel();
  }

  /**
   * Initialize all AI models
   */
  async initialize() {
    console.log('🤖 Initializing CreditMind AI Models...');
    
    try {
      await this.documentAnalysis.initialize();
      await this.riskAssessment.initialize();
      await this.creditScoring.initialize();
      await this.explainableAI.initialize();
      await this.creditIntelligence.initialize();
      
      console.log('✅ All AI models initialized successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to initialize AI models:', error);
      throw error;
    }
  }

  /**
   * Process complete loan application analysis
   */
  async processLoanApplication(applicationData, documents) {
    const startTime = Date.now();
    
    try {
      // Step 1: Document Analysis
      const documentResults = await this.documentAnalysis.analyzeDocuments(documents);
      
      // Step 2: Risk Assessment
      const riskAssessment = await this.riskAssessment.assessRisk(applicationData, documentResults);
      
      // Step 3: Credit Scoring
      const creditScore = await this.creditScoring.calculateScore(applicationData, documentResults, riskAssessment);
      
      // Step 4: Generate explanations
      const explanations = await this.explainableAI.generateExplanations({
        application: applicationData,
        documents: documentResults,
        risk: riskAssessment,
        credit: creditScore
      });
      
      // Step 5: Credit Intelligence
      const intelligence = await this.creditIntelligence.generateInsights(
        applicationData, 
        documentResults, 
        riskAssessment, 
        creditScore
      );
      
      const processingTime = Date.now() - startTime;
      
      return {
        success: true,
        processingTime,
        results: {
          documentAnalysis: documentResults,
          riskAssessment,
          creditScoring: creditScore,
          explanations,
          creditIntelligence: intelligence
        }
      };
      
    } catch (error) {
      console.error('Error in loan application processing:', error);
      return {
        success: false,
        error: error.message,
        processingTime: Date.now() - startTime
      };
    }
  }

  /**
   * Get model health status
   */
  async getHealthStatus() {
    return {
      documentAnalysis: await this.documentAnalysis.getHealth(),
      riskAssessment: await this.riskAssessment.getHealth(),
      creditScoring: await this.creditScoring.getHealth(),
      explainableAI: await this.explainableAI.getHealth(),
      creditIntelligence: await this.creditIntelligence.getHealth()
    };
  }

  /**
   * Get model versions and metadata
   */
  getModelInfo() {
    return {
      documentAnalysis: this.documentAnalysis.getModelInfo(),
      riskAssessment: this.riskAssessment.getModelInfo(),
      creditScoring: this.creditScoring.getModelInfo(),
      explainableAI: this.explainableAI.getModelInfo(),
      creditIntelligence: this.creditIntelligence.getModelInfo()
    };
  }
}

module.exports = CreditMindAI;
