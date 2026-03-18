/**
 * Risk Assessment AI Model
 * 
 * This model evaluates the risk associated with loan applications by analyzing
 * multiple factors including credit history, income stability, debt-to-income ratio,
 * employment history, and market conditions.
 */

class RiskAssessmentModel {
  constructor() {
    this.modelVersion = '2.1.0';
    this.isInitialized = false;
    this.riskFactors = {
      credit: 0.35,
      income: 0.25,
      employment: 0.20,
      debt: 0.15,
      market: 0.05
    };
    this.riskThresholds = {
      low: 30,
      medium: 70,
      high: 100
    };
  }

  async initialize() {
    console.log('⚠️ Initializing Risk Assessment Model...');
    
    try {
      await this.loadRiskModels();
      await this.loadMarketData();
      this.isInitialized = true;
      console.log('✅ Risk Assessment Model initialized');
    } catch (error) {
      console.error('❌ Failed to initialize Risk Assessment Model:', error);
      throw error;
    }
  }

  async loadRiskModels() {
    // Load pre-trained risk assessment models
    this.creditRiskModel = {
      weights: {
        paymentHistory: 0.35,
        creditUtilization: 0.30,
        creditHistoryLength: 0.15,
        creditMix: 0.10,
        newCredit: 0.10
      },
      thresholds: {
        excellent: 750,
        good: 700,
        fair: 650,
        poor: 600,
        veryPoor: 300
      }
    };

    this.incomeStabilityModel = {
      factors: {
        employmentDuration: 0.40,
        incomeConsistency: 0.30,
        industryStability: 0.20,
        jobLevel: 0.10
      }
    };

    this.debtAnalysisModel = {
      ratios: {
        debtToIncome: 0.43,
        creditUtilization: 0.30,
        loanToValue: 0.27
      },
      thresholds: {
        acceptableDTI: 0.43,
        warningDTI: 0.50,
        criticalDTI: 0.60
      }
    };
  }

  async loadMarketData() {
    // Load current market conditions and economic indicators
    this.marketConditions = {
      interestRate: 6.5, // Current market interest rate
      inflationRate: 2.8,
      unemploymentRate: 3.7,
      gdpGrowth: 2.1,
      housingMarketIndex: 112.5,
      economicOutlook: 'stable'
    };
  }

  /**
   * Assess risk for a loan application
   */
  async assessRisk(applicationData, documentAnalysis) {
    const startTime = Date.now();
    
    try {
      // Extract relevant data
      const applicantData = this.extractApplicantData(applicationData, documentAnalysis);
      
      // Calculate individual risk components
      const creditRisk = await this.assessCreditRisk(applicantData);
      const incomeRisk = await this.assessIncomeRisk(applicantData);
      const employmentRisk = await this.assessEmploymentRisk(applicantData);
      const debtRisk = await this.assessDebtRisk(applicantData);
      const marketRisk = await this.assessMarketRisk(applicantData);
      
      // Calculate overall risk score
      const overallRisk = this.calculateOverallRisk({
        creditRisk,
        incomeRisk,
        employmentRisk,
        debtRisk,
        marketRisk
      });
      
      // Generate risk assessment report
      const riskReport = this.generateRiskReport({
        applicantData,
        creditRisk,
        incomeRisk,
        employmentRisk,
        debtRisk,
        marketRisk,
        overallRisk
      });
      
      // Determine recommendation
      const recommendation = this.generateRecommendation(overallRisk);
      
      return {
        success: true,
        processingTime: Date.now() - startTime,
        riskScore: overallRisk.score,
        riskLevel: overallRisk.level,
        riskFactors: overallRisk.factors,
        recommendation,
        confidence: overallRisk.confidence,
        report: riskReport,
        mitigations: this.suggestRiskMitigations(overallRisk)
      };
      
    } catch (error) {
      console.error('Error in risk assessment:', error);
      throw error;
    }
  }

  /**
   * Extract applicant data from application and documents
   */
  extractApplicantData(applicationData, documentAnalysis) {
    const extracted = {
      ...applicationData,
      ...documentAnalysis.extractedData
    };

    // Process and normalize data
    if (extracted.income) {
      extracted.annualIncome = this.parseIncome(extracted.income);
    }
    
    if (extracted.creditScore) {
      extracted.creditScore = parseInt(extracted.creditScore);
    }

    return extracted;
  }

  /**
   * Assess credit risk component
   */
  async assessCreditRisk(applicantData) {
    const creditScore = applicantData.creditScore || 650; // Default score
    const model = this.creditRiskModel;
    
    let riskScore = 0;
    const factors = [];

    // Payment history (derived from credit score)
    const paymentHistoryScore = this.calculatePaymentHistoryRisk(creditScore);
    riskScore += paymentHistoryScore * model.weights.paymentHistory;
    factors.push({
      factor: 'Payment History',
      score: paymentHistoryScore,
      weight: model.weights.paymentHistory,
      description: this.getPaymentHistoryDescription(creditScore)
    });

    // Credit utilization (mock data)
    const utilizationRate = applicantData.creditUtilization || 0.3;
    const utilizationRisk = this.calculateUtilizationRisk(utilizationRate);
    riskScore += utilizationRisk * model.weights.creditUtilization;
    factors.push({
      factor: 'Credit Utilization',
      score: utilizationRisk,
      weight: model.weights.creditUtilization,
      description: `Current utilization: ${(utilizationRate * 100).toFixed(1)}%`
    });

    // Credit history length (mock data)
    const historyLength = applicantData.creditHistoryLength || 8; // years
    const historyRisk = this.calculateHistoryRisk(historyLength);
    riskScore += historyRisk * model.weights.creditHistoryLength;
    factors.push({
      factor: 'Credit History Length',
      score: historyRisk,
      weight: model.weights.creditHistoryLength,
      description: `${historyLength} years of credit history`
    });

    return {
      score: riskScore,
      factors,
      creditScore,
      grade: this.getCreditGrade(creditScore)
    };
  }

  /**
   * Assess income risk component
   */
  async assessIncomeRisk(applicantData) {
    const annualIncome = applicantData.annualIncome || 50000;
    const model = this.incomeStabilityModel;
    
    let riskScore = 0;
    const factors = [];

    // Income level assessment
    const incomeRisk = this.calculateIncomeRisk(annualIncome);
    riskScore += incomeRisk * 0.4;
    factors.push({
      factor: 'Income Level',
      score: incomeRisk,
      description: `Annual income: $${annualIncome.toLocaleString()}`
    });

    // Income consistency (mock data)
    const consistencyScore = applicantData.incomeConsistency || 0.8;
    const consistencyRisk = (1 - consistencyScore) * 100;
    riskScore += consistencyRisk * 0.3;
    factors.push({
      factor: 'Income Consistency',
      score: consistencyRisk,
      description: `Consistency score: ${(consistencyScore * 100).toFixed(1)}%`
    });

    // Industry stability (mock data)
    const industryStability = this.getIndustryStability(applicantData.industry || 'technology');
    const industryRisk = (1 - industryStability) * 100;
    riskScore += industryRisk * 0.2;
    factors.push({
      factor: 'Industry Stability',
      score: industryRisk,
      description: `Industry: ${applicantData.industry || 'Unknown'}`
    });

    // Job level (mock data)
    const jobLevel = applicantData.position || 'mid-level';
    const jobLevelRisk = this.calculateJobLevelRisk(jobLevel);
    riskScore += jobLevelRisk * 0.1;
    factors.push({
      factor: 'Job Level',
      score: jobLevelRisk,
      description: `Position: ${jobLevel}`
    });

    return {
      score: riskScore,
      factors,
      annualIncome,
      stabilityScore: 1 - (riskScore / 100)
    };
  }

  /**
   * Assess employment risk component
   */
  async assessEmploymentRisk(applicantData) {
    const factors = [];
    let riskScore = 0;

    // Employment duration
    const employmentDuration = applicantData.employmentDuration || 3; // years
    const durationRisk = this.calculateEmploymentDurationRisk(employmentDuration);
    riskScore += durationRisk * 0.6;
    factors.push({
      factor: 'Employment Duration',
      score: durationRisk,
      description: `${employmentDuration} years with current employer`
    });

    // Employment type
    const employmentType = applicantData.employmentType || 'full-time';
    const typeRisk = this.calculateEmploymentTypeRisk(employmentType);
    riskScore += typeRisk * 0.4;
    factors.push({
      factor: 'Employment Type',
      score: typeRisk,
      description: `Employment type: ${employmentType}`
    });

    return {
      score: riskScore,
      factors,
      duration: employmentDuration,
      type: employmentType
    };
  }

  /**
   * Assess debt risk component
   */
  async assessDebtRisk(applicantData) {
    const factors = [];
    let riskScore = 0;

    // Debt-to-income ratio
    const dti = applicantData.debtToIncomeRatio || 0.35;
    const dtiRisk = this.calculateDTIRisk(dti);
    riskScore += dtiRisk * 0.5;
    factors.push({
      factor: 'Debt-to-Income Ratio',
      score: dtiRisk,
      description: `DTI: ${(dti * 100).toFixed(1)}%`
    });

    // Existing loans
    const existingLoans = applicantData.existingLoans || 1;
    const loansRisk = this.calculateExistingLoansRisk(existingLoans);
    riskScore += loansRisk * 0.3;
    factors.push({
      factor: 'Existing Loans',
      score: loansRisk,
      description: `${existingLoans} existing loan(s)`
    });

    // Payment history
    const paymentHistory = applicantData.paymentHistory || 'good';
    const paymentRisk = this.calculatePaymentHistoryRiskScore(paymentHistory);
    riskScore += paymentRisk * 0.2;
    factors.push({
      factor: 'Payment History',
      score: paymentRisk,
      description: `Payment history: ${paymentHistory}`
    });

    return {
      score: riskScore,
      factors,
      dti,
      existingLoans,
      paymentHistory
    };
  }

  /**
   * Assess market risk component
   */
  async assessMarketRisk(applicantData) {
    const factors = [];
    let riskScore = 0;

    // Interest rate environment
    const interestRateRisk = this.calculateInterestRateRisk();
    riskScore += interestRateRisk * 0.3;
    factors.push({
      factor: 'Interest Rate Environment',
      score: interestRateRisk,
      description: `Current rate: ${this.marketConditions.interestRate}%`
    });

    // Economic outlook
    const economicRisk = this.calculateEconomicRisk();
    riskScore += economicRisk * 0.4;
    factors.push({
      factor: 'Economic Outlook',
      score: economicRisk,
      description: `Outlook: ${this.marketConditions.economicOutlook}`
    });

    // Industry-specific risk
    const industryRisk = this.calculateIndustryMarketRisk(applicantData.industry || 'general');
    riskScore += industryRisk * 0.3;
    factors.push({
      factor: 'Industry Market Risk',
      score: industryRisk,
      description: `Industry outlook: ${this.getIndustryOutlook(applicantData.industry)}`
    });

    return {
      score: riskScore,
      factors,
      marketConditions: this.marketConditions
    };
  }

  /**
   * Calculate overall risk score
   */
  calculateOverallRisk(riskComponents) {
    const weights = this.riskFactors;
    let totalScore = 0;
    const factors = [];

    for (const [component, data] of Object.entries(riskComponents)) {
      const weight = weights[component];
      const weightedScore = data.score * weight;
      totalScore += weightedScore;
      
      factors.push({
        component,
        score: data.score,
        weight,
        weightedScore,
        impact: this.getRiskImpact(data.score)
      });
    }

    const level = this.getRiskLevel(totalScore);
    const confidence = this.calculateRiskConfidence(riskComponents);

    return {
      score: Math.round(totalScore),
      level,
      confidence,
      factors
    };
  }

  /**
   * Generate comprehensive risk report
   */
  generateRiskReport(data) {
    return {
      summary: {
        overallRisk: data.overallRisk.level,
        riskScore: data.overallRisk.score,
        confidence: data.overallRisk.confidence,
        recommendation: data.recommendation
      },
      analysis: {
        credit: data.creditRisk,
        income: data.incomeRisk,
        employment: data.employmentRisk,
        debt: data.debtRisk,
        market: data.marketRisk
      },
      keyFindings: this.extractKeyFindings(data),
      riskFactors: data.overallRisk.factors,
      applicantProfile: data.applicantData
    };
  }

  /**
   * Generate recommendation based on risk assessment
   */
  generateRecommendation(overallRisk) {
    const { score, level, confidence } = overallRisk;
    
    if (level === 'low' && confidence > 0.8) {
      return {
        action: 'approve',
        confidence: confidence,
        reasoning: 'Low risk profile with high confidence in assessment',
        conditions: []
      };
    } else if (level === 'medium' || confidence < 0.8) {
      return {
        action: 'manual_review',
        confidence: confidence,
        reasoning: 'Medium risk or low confidence requires human review',
        conditions: [
          'Verify income documentation',
          'Check employment stability',
          'Review existing debt obligations'
        ]
      };
    } else {
      return {
        action: 'reject',
        confidence: confidence,
        reasoning: 'High risk profile exceeds acceptable thresholds',
        conditions: [
          'Improve credit score',
          'Reduce debt-to-income ratio',
          'Increase income stability'
        ]
      };
    }
  }

  /**
   * Suggest risk mitigation strategies
   */
  suggestRiskMitigations(overallRisk) {
    const mitigations = [];
    
    for (const factor of overallRisk.factors) {
      if (factor.score > 50) {
        switch (factor.component) {
          case 'credit':
            mitigations.push({
              type: 'credit_improvement',
              description: 'Recommend credit counseling and payment history improvement',
              priority: 'high'
            });
            break;
          case 'income':
            mitigations.push({
              type: 'income_verification',
              description: 'Request additional income documentation',
              priority: 'medium'
            });
            break;
          case 'debt':
            mitigations.push({
              type: 'debt_reduction',
              description: 'Recommend debt consolidation plan',
              priority: 'high'
            });
            break;
        }
      }
    }
    
    return mitigations;
  }

  // Helper methods for risk calculations
  calculatePaymentHistoryRisk(creditScore) {
    if (creditScore >= 750) return 5;
    if (creditScore >= 700) return 15;
    if (creditScore >= 650) return 30;
    if (creditScore >= 600) return 50;
    return 70;
  }

  calculateUtilizationRisk(utilization) {
    if (utilization <= 0.1) return 5;
    if (utilization <= 0.3) return 15;
    if (utilization <= 0.5) return 35;
    if (utilization <= 0.7) return 60;
    return 80;
  }

  calculateHistoryRisk(years) {
    if (years >= 10) return 5;
    if (years >= 7) return 15;
    if (years >= 5) return 25;
    if (years >= 2) return 40;
    return 60;
  }

  calculateIncomeRisk(income) {
    if (income >= 100000) return 5;
    if (income >= 75000) return 15;
    if (income >= 50000) return 25;
    if (income >= 35000) return 40;
    return 60;
  }

  calculateEmploymentDurationRisk(years) {
    if (years >= 5) return 5;
    if (years >= 3) return 20;
    if (years >= 1) return 40;
    return 70;
  }

  calculateEmploymentTypeRisk(type) {
    const risks = {
      'full-time': 5,
      'part-time': 30,
      'contract': 50,
      'self-employed': 40,
      'unemployed': 90
    };
    return risks[type] || 50;
  }

  calculateDTIRisk(dti) {
    if (dti <= 0.28) return 5;
    if (dti <= 0.36) return 15;
    if (dti <= 0.43) return 30;
    if (dti <= 0.50) return 50;
    return 75;
  }

  calculateExistingLoansRisk(loans) {
    if (loans === 0) return 0;
    if (loans === 1) return 10;
    if (loans === 2) return 25;
    if (loans === 3) return 45;
    return 65;
  }

  calculatePaymentHistoryRiskScore(history) {
    const scores = {
      'excellent': 5,
      'good': 15,
      'fair': 35,
      'poor': 60,
      'very_poor': 85
    };
    return scores[history] || 50;
  }

  calculateInterestRateRisk() {
    const rate = this.marketConditions.interestRate;
    if (rate <= 4) return 10;
    if (rate <= 6) return 25;
    if (rate <= 8) return 45;
    return 65;
  }

  calculateEconomicRisk() {
    const outlook = this.marketConditions.economicOutlook;
    const risks = {
      'excellent': 5,
      'good': 15,
      'stable': 25,
      'concerning': 45,
      'recession': 75
    };
    return risks[outlook] || 35;
  }

  calculateIndustryMarketRisk(industry) {
    const riskMap = {
      'healthcare': 10,
      'technology': 20,
      'government': 5,
      'education': 15,
      'retail': 35,
      'hospitality': 50,
      'construction': 40,
      'general': 25
    };
    return riskMap[industry] || 25;
  }

  getIndustryStability(industry) {
    const stability = {
      'healthcare': 0.9,
      'technology': 0.8,
      'government': 0.95,
      'education': 0.85,
      'retail': 0.6,
      'hospitality': 0.5,
      'construction': 0.7,
      'general': 0.75
    };
    return stability[industry] || 0.75;
  }

  getIndustryOutlook(industry) {
    const outlooks = {
      'healthcare': 'positive',
      'technology': 'positive',
      'government': 'stable',
      'education': 'stable',
      'retail': 'moderate',
      'hospitality': 'challenged',
      'construction': 'moderate',
      'general': 'stable'
    };
    return outlooks[industry] || 'stable';
  }

  getRiskLevel(score) {
    if (score <= this.riskThresholds.low) return 'low';
    if (score <= this.riskThresholds.medium) return 'medium';
    return 'high';
  }

  getRiskImpact(score) {
    if (score <= 25) return 'low';
    if (score <= 50) return 'medium';
    if (score <= 75) return 'high';
    return 'critical';
  }

  getCreditGrade(score) {
    if (score >= 750) return 'A';
    if (score >= 700) return 'B';
    if (score >= 650) return 'C';
    if (score >= 600) return 'D';
    return 'F';
  }

  getPaymentHistoryDescription(score) {
    if (score >= 750) return 'Excellent payment history';
    if (score >= 700) return 'Good payment history';
    if (score >= 650) return 'Fair payment history';
    if (score >= 600) return 'Poor payment history';
    return 'Very poor payment history';
  }

  calculateRiskConfidence(riskComponents) {
    // Calculate confidence based on data completeness and consistency
    let confidence = 0.8; // Base confidence
    
    // Reduce confidence if key data is missing
    if (!riskComponents.creditRisk.creditScore) confidence -= 0.2;
    if (!riskComponents.incomeRisk.annualIncome) confidence -= 0.15;
    if (!riskComponents.employmentRisk.duration) confidence -= 0.1;
    
    return Math.max(0.3, confidence);
  }

  extractKeyFindings(data) {
    const findings = [];
    
    // Credit findings
    if (data.creditRisk.creditScore < 650) {
      findings.push({
        type: 'concern',
        category: 'credit',
        message: `Credit score of ${data.creditRisk.creditScore} is below preferred threshold`
      });
    }
    
    // Income findings
    if (data.incomeRisk.annualIncome < 50000) {
      findings.push({
        type: 'warning',
        category: 'income',
        message: 'Income level may be insufficient for requested loan amount'
      });
    }
    
    // Debt findings
    if (data.debtRisk.dti > 0.43) {
      findings.push({
        type: 'concern',
        category: 'debt',
        message: `Debt-to-income ratio of ${(data.debtRisk.dti * 100).toFixed(1)}% exceeds recommended limit`
      });
    }
    
    return findings;
  }

  parseIncome(incomeString) {
    // Parse income from various formats
    const cleaned = incomeString.toString().replace(/[^0-9.]/g, '');
    const value = parseFloat(cleaned);
    
    // Convert to annual if appears to be monthly
    if (value < 10000) {
      return value * 12;
    }
    return value;
  }

  calculateJobLevelRisk(jobLevel) {
    const risks = {
      'executive': 5,
      'senior': 10,
      'mid-level': 20,
      'junior': 35,
      'entry-level': 50,
      'unemployed': 90
    };
    return risks[jobLevel] || 30;
  }

  /**
   * Get model health status
   */
  async getHealth() {
    return {
      status: this.isInitialized ? 'healthy' : 'unhealthy',
      version: this.modelVersion,
      initialized: this.isInitialized,
      uptime: process.uptime(),
      marketDataAge: this.marketDataAge || 'unknown'
    };
  }

  /**
   * Get model information
   */
  getModelInfo() {
    return {
      name: 'Risk Assessment Model',
      version: this.modelVersion,
      description: 'Comprehensive risk evaluation for loan applications',
      capabilities: [
        'Credit risk analysis',
        'Income stability assessment',
        'Employment risk evaluation',
        'Debt burden analysis',
        'Market condition assessment',
        'Risk mitigation recommendations'
      ],
      riskFactors: this.riskFactors,
      thresholds: this.riskThresholds
    };
  }
}

module.exports = RiskAssessmentModel;
