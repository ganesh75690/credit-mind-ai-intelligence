/**
 * AI Model Training Data
 * 
 * This module provides sample training data for the CreditMind AI models.
 * In a production environment, this would be replaced with real historical data.
 */

class TrainingDataGenerator {
  constructor() {
    this.sampleSize = 10000;
    this.industries = [
      'technology', 'healthcare', 'finance', 'retail', 
      'manufacturing', 'services', 'education', 'government'
    ];
    this.employmentTypes = ['full-time', 'part-time', 'contract', 'self-employed'];
    this.loanTypes = ['personal', 'business', 'education', 'mortgage', 'auto'];
    this.creditGrades = ['A', 'B', 'C', 'D', 'F'];
  }

  /**
   * Generate comprehensive training dataset
   */
  generateTrainingDataset() {
    console.log('📊 Generating AI training dataset...');
    
    const dataset = {
      applications: this.generateLoanApplications(),
      outcomes: this.generateLoanOutcomes(),
      documents: this.generateDocumentData(),
      marketData: this.generateMarketData(),
      economicIndicators: this.generateEconomicIndicators(),
      benchmarks: this.generateIndustryBenchmarks()
    };

    console.log(`✅ Generated ${this.sampleSize} training records`);
    return dataset;
  }

  /**
   * Generate loan application training data
   */
  generateLoanApplications() {
    const applications = [];
    
    for (let i = 0; i < this.sampleSize; i++) {
      const application = {
        id: i + 1,
        applicationNumber: `LA-${2024}-${String(i + 1).padStart(4, '0')}`,
        applicant: this.generateApplicantProfile(),
        loan: this.generateLoanDetails(),
        employment: this.generateEmploymentData(),
        financial: this.generateFinancialData(),
        credit: this.generateCreditData(),
        risk: this.generateRiskFactors(),
        timestamp: this.generateTimestamp(),
        metadata: this.generateMetadata()
      };
      
      applications.push(application);
    }
    
    return applications;
  }

  /**
   * Generate applicant profile
   */
  generateApplicantProfile() {
    const ages = this.generateNormalDistribution(35, 12, 22, 65);
    const age = Math.round(ages);
    
    return {
      age,
      firstName: this.generateFirstName(),
      lastName: this.generateLastName(),
      email: this.generateEmail(),
      phone: this.generatePhoneNumber(),
      address: this.generateAddress(),
      dateOfBirth: this.generateDateOfBirth(age),
      maritalStatus: this.randomChoice(['single', 'married', 'divorced', 'widowed']),
      dependents: Math.floor(Math.random() * 5),
      education: this.randomChoice(['high_school', 'bachelor', 'master', 'phd']),
      industry: this.randomChoice(this.industries)
    };
  }

  /**
   * Generate loan details
   */
  generateLoanDetails() {
    const amounts = [10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 75000, 100000];
    const loanAmount = this.randomChoice(amounts);
    const loanType = this.randomChoice(this.loanTypes);
    
    return {
      amount: loanAmount,
      type: loanType,
      purpose: this.generateLoanPurpose(loanType),
      term: this.generateLoanTerm(loanAmount, loanType),
      requestedAt: new Date().toISOString(),
      collateral: this.generateCollateral(loanType, loanAmount),
      repaymentFrequency: 'monthly',
      requestedInterestRate: this.generateRequestedRate(loanAmount, loanType)
    };
  }

  /**
   * Generate employment data
   */
  generateEmploymentData() {
    const durations = this.generateNormalDistribution(5, 3, 0, 40);
    const duration = Math.max(0, Math.round(durations));
    const employmentType = this.randomChoice(this.employmentTypes);
    
    return {
      type: employmentType,
      duration: duration,
      employer: this.generateCompanyName(),
      position: this.generateJobTitle(),
      industry: this.randomChoice(this.industries),
      income: this.generateIncome(employmentType, duration),
      incomeFrequency: 'annual',
      jobLevel: this.generateJobLevel(duration),
      stability: this.calculateEmploymentStability(duration, employmentType)
    };
  }

  /**
   * Generate financial data
   */
  generateFinancialData() {
    const income = this.generateNormalDistribution(65000, 25000, 25000, 200000);
    const annualIncome = Math.round(income);
    
    return {
      annualIncome,
      monthlyIncome: annualIncome / 12,
      otherIncome: this.generateOtherIncome(),
      assets: this.generateAssets(annualIncome),
      liabilities: this.generateLiabilities(annualIncome),
      netWorth: 0, // Will be calculated
      debtToIncomeRatio: 0, // Will be calculated
      savingsRate: this.generateSavingsRate(annualIncome),
      bankingRelationship: this.generateBankingData()
    };
  }

  /**
   * Generate credit data
   */
  generateCreditData() {
    const creditScores = this.generateNormalDistribution(680, 80, 300, 850);
    const creditScore = Math.round(Math.max(300, Math.min(850, creditScores)));
    
    return {
      score: creditScore,
      grade: this.getCreditGrade(creditScore),
      history: this.generateCreditHistory(creditScore),
      utilization: this.generateCreditUtilization(creditScore),
      accounts: this.generateCreditAccounts(creditScore),
      inquiries: this.generateCreditInquiries(creditScore),
      derogatoryMarks: this.generateDerogatoryMarks(creditScore),
      publicRecords: this.generatePublicRecords(creditScore),
      bankruptcies: this.generateBankruptcies(creditScore),
      lastUpdated: this.generateRecentDate(30)
    };
  }

  /**
   * Generate risk factors
   */
  generateRiskFactors() {
    return {
      creditRisk: this.generateCreditRiskScore(),
      marketRisk: this.generateMarketRiskScore(),
      operationalRisk: this.generateOperationalRiskScore(),
      liquidityRisk: this.generateLiquidityRiskScore(),
      complianceRisk: this.generateComplianceRiskScore(),
      overallRisk: 0 // Will be calculated
    };
  }

  /**
   * Generate loan outcomes for training
   */
  generateLoanOutcomes() {
    const outcomes = [];
    
    for (let i = 0; i < this.sampleSize; i++) {
      const outcome = {
        applicationId: i + 1,
        decision: this.generateDecision(i),
        approvedAmount: this.generateApprovedAmount(i),
        actualInterestRate: this.generateActualRate(i),
        term: this.generateActualTerm(i),
        status: this.generateLoanStatus(i),
        performance: this.generateLoanPerformance(i),
        repaymentHistory: this.generateRepaymentHistory(i),
        default: this.generateDefaultOutcome(i),
        profitability: this.generateProfitability(i),
        timestamp: this.generateTimestamp()
      };
      
      outcomes.push(outcome);
    }
    
    return outcomes;
  }

  /**
   * Generate document data for training
   */
  generateDocumentData() {
    const documents = [];
    const documentTypes = [
      'identity_document', 'proof_of_income', 'employment_verification',
      'bank_statement', 'credit_report', 'tax_return', 'collateral_document'
    ];
    
    for (let i = 0; i < this.sampleSize; i++) {
      const applicationDocuments = [];
      
      // Generate 3-7 documents per application
      const numDocuments = Math.floor(Math.random() * 5) + 3;
      
      for (let j = 0; j < numDocuments; j++) {
        const docType = this.randomChoice(documentTypes);
        const document = {
          id: `${i}-${j}`,
          applicationId: i + 1,
          type: docType,
          name: this.generateDocumentName(docType),
          size: this.generateFileSize(),
          format: this.randomChoice(['PDF', 'DOC', 'DOCX', 'JPG', 'PNG']),
          quality: this.generateDocumentQuality(),
          extractedData: this.generateExtractedData(docType),
          verificationStatus: this.generateVerificationStatus(),
          uploadedAt: this.generateTimestamp()
        };
        
        applicationDocuments.push(document);
      }
      
      documents.push(...applicationDocuments);
    }
    
    return documents;
  }

  /**
   * Generate market data
   */
  generateMarketData() {
    const timeSeries = [];
    const startDate = new Date('2019-01-01');
    const endDate = new Date();
    
    for (let date = new Date(startDate); date <= endDate; date.setMonth(date.getMonth() + 1)) {
      const marketData = {
        date: date.toISOString().split('T')[0],
        economicIndicators: {
          gdpGrowth: this.generateNormalDistribution(2.5, 1.5, -2, 6),
          inflationRate: this.generateNormalDistribution(2.5, 1.0, 0, 8),
          unemploymentRate: this.generateNormalDistribution(4.5, 1.5, 2, 10),
          interestRate: this.generateNormalDistribution(4.0, 2.0, 0, 10),
          consumerConfidence: this.generateNormalDistribution(100, 15, 50, 150)
        },
        creditMarket: {
          averageCreditScore: this.generateNormalDistribution(680, 30, 600, 750),
          defaultRate: this.generateNormalDistribution(2.5, 1.0, 0.5, 8),
          loanVolume: this.generateNormalDistribution(1000000, 200000, 500000, 2000000),
          approvalRate: this.generateNormalDistribution(75, 10, 50, 90),
          averageInterestRate: this.generateNormalDistribution(6.5, 2.0, 3, 12)
        },
        industryPerformance: this.generateIndustryPerformance()
      };
      
      timeSeries.push(marketData);
    }
    
    return timeSeries;
  }

  /**
   * Generate economic indicators
   */
  generateEconomicIndicators() {
    return {
      current: {
        gdpGrowth: 2.1,
        inflationRate: 2.8,
        unemploymentRate: 3.7,
        interestRate: 6.5,
        consumerConfidence: 108.5,
        housingMarketIndex: 112.3,
        stockMarketIndex: 4500,
        exchangeRate: 1.08
      },
      trends: {
        gdpGrowth: 'stable',
        inflationRate: 'increasing',
        unemploymentRate: 'decreasing',
        interestRate: 'increasing',
        consumerConfidence: 'stable'
      },
      forecasts: {
        nextQuarter: {
          gdpGrowth: 2.3,
          inflationRate: 3.0,
          unemploymentRate: 3.6
        },
        nextYear: {
          gdpGrowth: 2.5,
          inflationRate: 2.9,
          unemploymentRate: 3.8
        }
      }
    };
  }

  /**
   * Generate industry benchmarks
   */
  generateIndustryBenchmarks() {
    const benchmarks = {};
    
    for (const industry of this.industries) {
      benchmarks[industry] = {
        creditScores: {
          average: this.generateNormalDistribution(680, 50, 600, 750),
          median: this.generateNormalDistribution(690, 45, 620, 760),
          stdDev: this.generateNormalDistribution(50, 10, 30, 70),
          distribution: this.generateScoreDistribution()
        },
        defaultRates: this.generateNormalDistribution(2.5, 1.5, 0.5, 8),
        approvalRates: this.generateNormalDistribution(75, 15, 50, 90),
        averageLoanAmount: this.generateNormalDistribution(45000, 20000, 10000, 100000),
        averageInterestRate: this.generateNormalDistribution(6.5, 2.0, 3, 12),
        repaymentRates: this.generateNormalDistribution(95, 5, 80, 99),
        profitability: this.generateNormalDistribution(8, 3, 2, 15)
      };
    }
    
    return benchmarks;
  }

  // Helper methods for data generation
  generateNormalDistribution(mean, stdDev, min, max) {
    let u = 0, v = 0;
    while(u === 0) u = Math.random(); //Converting [0,1) to (0,1)
    while(v === 0) v = Math.random();
    let num = Math.sqrt( -2.0 * Math.log( u ) ) * Math.cos( 2.0 * Math.PI * v );
    num = num * stdDev + mean;
    
    if (min !== undefined && max !== undefined) {
      num = Math.max(min, Math.min(max, num));
    }
    
    return num;
  }

  randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  generateFirstName() {
    const names = ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 
                   'Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica'];
    return this.randomChoice(names);
  }

  generateLastName() {
    const names = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 
                   'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas'];
    return this.randomChoice(names);
  }

  generateEmail() {
    const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'company.com'];
    const domain = this.randomChoice(domains);
    const username = Math.random().toString(36).substring(2, 8);
    return `${username}@${domain}`;
  }

  generatePhoneNumber() {
    const areaCode = Math.floor(Math.random() * 900) + 100;
    const prefix = Math.floor(Math.random() * 900) + 100;
    const lineNumber = Math.floor(Math.random() * 9000) + 1000;
    return `(${areaCode}) ${prefix}-${lineNumber}`;
  }

  generateAddress() {
    const streets = ['Main St', 'Oak Ave', 'Elm St', 'Maple Dr', 'Cedar Ln', 'Pine Rd', 'Washington Blvd'];
    const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio'];
    const states = ['NY', 'CA', 'IL', 'TX', 'AZ', 'PA', 'FL'];
    
    const number = Math.floor(Math.random() * 9999) + 1;
    const street = this.randomChoice(streets);
    const city = this.randomChoice(cities);
    const state = this.randomChoice(states);
    const zip = Math.floor(Math.random() * 90000) + 10000;
    
    return `${number} ${street}, ${city}, ${state} ${zip}`;
  }

  generateDateOfBirth(age) {
    const currentYear = new Date().getFullYear();
    const birthYear = currentYear - age;
    const month = Math.floor(Math.random() * 12) + 1;
    const day = Math.floor(Math.random() * 28) + 1;
    return `${birthYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  generateLoanPurpose(loanType) {
    const purposes = {
      personal: ['Debt consolidation', 'Home improvement', 'Vacation', 'Medical expenses', 'Wedding'],
      business: ['Working capital', 'Equipment purchase', 'Expansion', 'Inventory', 'Marketing'],
      education: ['Tuition', 'Living expenses', 'Books', 'Equipment', 'Research'],
      mortgage: ['Home purchase', 'Refinance', 'Home equity', 'Construction'],
      auto: ['New car', 'Used car', 'Lease buyout', 'Refinance']
    };
    
    return this.randomChoice(purposes[loanType] || purposes.personal);
  }

  generateLoanTerm(amount, type) {
    if (type === 'mortgage') return this.randomChoice([15, 30]);
    if (type === 'auto') return this.randomChoice([36, 48, 60, 72]);
    if (type === 'business') return this.randomChoice([12, 24, 36, 48, 60, 84, 120]);
    return this.randomChoice([12, 24, 36, 48, 60]);
  }

  generateCollateral(type, amount) {
    if (type === 'mortgage') return { type: 'Real Estate', value: amount * 1.2 };
    if (type === 'auto') return { type: 'Vehicle', value: amount * 0.8 };
    return { type: 'None', value: 0 };
  }

  generateRequestedRate(amount, type) {
    const baseRate = 6.5;
    const riskAdjustment = Math.random() * 4 - 2; // -2% to +2%
    return Math.max(3, Math.min(15, baseRate + riskAdjustment));
  }

  generateCompanyName() {
    const prefixes = ['Advanced', 'Digital', 'Global', 'Innovative', 'Premier', 'Strategic', 'Tech'];
    const cores = ['Solutions', 'Systems', 'Technologies', 'Services', 'Consulting', 'Group', 'Corp'];
    const suffixes = ['Inc', 'LLC', 'Corp', 'Ltd', 'Co'];
    
    return `${this.randomChoice(prefixes)} ${this.randomChoice(cores)} ${this.randomChoice(suffixes)}`;
  }

  generateJobTitle() {
    const titles = [
      'Software Engineer', 'Project Manager', 'Business Analyst', 'Marketing Manager',
      'Sales Representative', 'Accountant', 'HR Manager', 'Operations Manager',
      'Data Scientist', 'Product Manager', 'UX Designer', 'Financial Analyst'
    ];
    return this.randomChoice(titles);
  }

  generateIncome(type, duration) {
    const baseIncome = this.generateNormalDistribution(65000, 25000, 25000, 200000);
    
    // Adjust based on employment type and duration
    let multiplier = 1.0;
    if (type === 'full-time') multiplier = 1.2;
    if (type === 'part-time') multiplier = 0.6;
    if (type === 'contract') multiplier = 1.1;
    if (type === 'self-employed') multiplier = 0.9;
    
    if (duration < 1) multiplier *= 0.8;
    if (duration > 5) multiplier *= 1.1;
    
    return Math.round(baseIncome * multiplier);
  }

  generateOtherIncome() {
    if (Math.random() < 0.3) return 0; // 30% have no other income
    return this.generateNormalDistribution(10000, 8000, 1000, 50000);
  }

  generateAssets(income) {
    const assetRatio = this.generateNormalDistribution(2.5, 1.5, 0.5, 10);
    return {
      realEstate: income * assetRatio * 0.6,
      vehicles: income * assetRatio * 0.15,
      investments: income * assetRatio * 0.2,
      other: income * assetRatio * 0.05,
      total: income * assetRatio
    };
  }

  generateLiabilities(income) {
    const debtRatio = this.generateNormalDistribution(0.4, 0.2, 0, 1.5);
    return {
      mortgage: Math.random() < 0.4 ? income * debtRatio * 0.5 : 0,
      autoLoan: Math.random() < 0.6 ? income * debtRatio * 0.2 : 0,
      creditCards: income * debtRatio * 0.1,
      studentLoans: Math.random() < 0.3 ? income * debtRatio * 0.15 : 0,
      other: income * debtRatio * 0.05,
      total: income * debtRatio
    };
  }

  generateSavingsRate(income) {
    const savings = this.generateNormalDistribution(0.08, 0.05, 0, 0.3);
    return Math.max(0, Math.min(0.3, savings));
  }

  generateBankingData() {
    return {
      accountTypes: ['checking', 'savings'],
      averageBalance: this.generateNormalDistribution(15000, 10000, 1000, 100000),
      overdraftFrequency: Math.floor(Math.random() * 5),
      directDeposit: Math.random() < 0.8,
      onlineBanking: Math.random() < 0.9,
      mobileBanking: Math.random() < 0.85
    };
  }

  getCreditGrade(score) {
    if (score >= 750) return 'A';
    if (score >= 700) return 'B';
    if (score >= 650) return 'C';
    if (score >= 600) return 'D';
    return 'F';
  }

  generateCreditHistory(score) {
    const historyLength = this.generateNormalDistribution(8, 4, 0, 30);
    return {
      length: Math.max(0, Math.round(historyLength)),
      paymentHistory: this.generatePaymentHistory(score),
      oldestAccount: Math.max(0, historyLength - 2),
      newestAccount: Math.max(0, historyLength / 3)
    };
  }

  generatePaymentHistory(score) {
    if (score >= 750) return 'excellent';
    if (score >= 700) return 'good';
    if (score >= 650) return 'fair';
    if (score >= 600) return 'poor';
    return 'very_poor';
  }

  generateCreditUtilization(score) {
    const baseUtilization = this.generateNormalDistribution(0.3, 0.2, 0, 1);
    // Higher credit scores tend to have lower utilization
    const scoreAdjustment = (750 - score) / 1000;
    return Math.max(0, Math.min(1, baseUtilization + scoreAdjustment));
  }

  generateCreditAccounts(score) {
    const baseAccounts = this.generateNormalDistribution(8, 4, 1, 20);
    return {
      total: Math.max(1, Math.round(baseAccounts)),
      open: Math.max(1, Math.round(baseAccounts * 0.8)),
      closed: Math.round(baseAccounts * 0.2),
      types: ['credit_cards', 'auto_loans', 'student_loans', 'mortgage', 'personal_loans']
    };
  }

  generateCreditInquiries(score) {
    // Higher credit scores have fewer recent inquiries
    const baseInquiries = this.generateNormalDistribution(3, 2, 0, 15);
    const scoreAdjustment = (750 - score) / 100;
    return Math.max(0, Math.round(baseInquiries + scoreAdjustment));
  }

  generateDerogatoryMarks(score) {
    if (score >= 750) return 0;
    if (score >= 700) return Math.random() < 0.1 ? 1 : 0;
    if (score >= 650) return Math.random() < 0.2 ? Math.floor(Math.random() * 3) + 1 : 0;
    if (score >= 600) return Math.random() < 0.4 ? Math.floor(Math.random() * 5) + 1 : 0;
    return Math.floor(Math.random() * 8) + 1;
  }

  generatePublicRecords(score) {
    if (score >= 700) return Math.random() < 0.02 ? 1 : 0;
    if (score >= 600) return Math.random() < 0.05 ? 1 : 0;
    return Math.random() < 0.1 ? Math.floor(Math.random() * 3) + 1 : 0;
  }

  generateBankruptcies(score) {
    if (score >= 650) return 0;
    if (score >= 600) return Math.random() < 0.05 ? 1 : 0;
    return Math.random() < 0.15 ? 1 : 0;
  }

  generateCreditRiskScore() {
    return this.generateNormalDistribution(50, 20, 0, 100);
  }

  generateMarketRiskScore() {
    return this.generateNormalDistribution(30, 15, 0, 100);
  }

  generateOperationalRiskScore() {
    return this.generateNormalDistribution(20, 10, 0, 100);
  }

  generateLiquidityRiskScore() {
    return this.generateNormalDistribution(25, 12, 0, 100);
  }

  generateComplianceRiskScore() {
    return this.generateNormalDistribution(15, 8, 0, 100);
  }

  generateJobLevel(duration) {
    if (duration >= 10) return 'senior';
    if (duration >= 5) return 'mid-level';
    if (duration >= 2) return 'junior';
    return 'entry-level';
  }

  calculateEmploymentStability(duration, type) {
    let stability = 0.5; // Base stability
    
    if (type === 'full-time') stability += 0.3;
    if (type === 'part-time') stability += 0.1;
    if (type === 'contract') stability -= 0.1;
    if (type === 'self-employed') stability -= 0.2;
    
    if (duration >= 5) stability += 0.2;
    if (duration >= 2) stability += 0.1;
    if (duration < 1) stability -= 0.2;
    
    return Math.max(0, Math.min(1, stability));
  }

  generateDecision(index) {
    // Generate correlated decisions based on application data
    const random = Math.random();
    if (random < 0.65) return 'approve';
    if (random < 0.85) return 'manual_review';
    return 'reject';
  }

  generateApprovedAmount(index) {
    const decision = this.generateDecision(index);
    if (decision === 'reject') return 0;
    if (decision === 'manual_review') {
      const amounts = [10000, 15000, 20000, 25000];
      return this.randomChoice(amounts);
    }
    const amounts = [30000, 40000, 50000, 60000, 75000];
    return this.randomChoice(amounts);
  }

  generateActualRate(index) {
    const decision = this.generateDecision(index);
    if (decision === 'reject') return 0;
    const baseRate = 6.5;
    const riskAdjustment = Math.random() * 4 - 2;
    return Math.max(3, Math.min(15, baseRate + riskAdjustment));
  }

  generateActualTerm(index) {
    const decision = this.generateDecision(index);
    if (decision === 'reject') return 0;
    return this.randomChoice([12, 24, 36, 48, 60]);
  }

  generateLoanStatus(index) {
    const decision = this.generateDecision(index);
    if (decision === 'reject') return 'rejected';
    
    const random = Math.random();
    if (random < 0.7) return 'active';
    if (random < 0.85) return 'completed';
    if (random < 0.95) return 'delinquent';
    return 'defaulted';
  }

  generateLoanPerformance(index) {
    return {
      onTimePayments: Math.floor(Math.random() * 100),
      latePayments: Math.floor(Math.random() * 10),
      missedPayments: Math.floor(Math.random() * 5),
      currentBalance: this.generateNormalDistribution(25000, 15000, 0, 100000),
      totalPaid: this.generateNormalDistribution(15000, 10000, 0, 80000),
      remainingTerm: Math.floor(Math.random() * 60)
    };
  }

  generateRepaymentHistory(index) {
    const history = [];
    const months = Math.floor(Math.random() * 36) + 1;
    
    for (let i = 0; i < months; i++) {
      history.push({
        month: i + 1,
        dueDate: this.generatePastDate(i),
        paidDate: this.generatePastDate(i - 5),
        amount: this.generateNormalDistribution(800, 300, 200, 2000),
        status: this.randomChoice(['on_time', 'late', 'missed']),
        daysLate: Math.random() < 0.1 ? Math.floor(Math.random() * 30) : 0
      });
    }
    
    return history;
  }

  generateDefaultOutcome(index) {
    const status = this.generateLoanStatus(index);
    return {
      isDefault: status === 'defaulted',
      defaultAmount: status === 'defaulted' ? this.generateNormalDistribution(15000, 10000, 1000, 50000) : 0,
      recoveryAmount: status === 'defaulted' ? this.generateNormalDistribution(5000, 3000, 0, 20000) : 0,
      defaultDate: status === 'defaulted' ? this.generatePastDate(6) : null,
      recoveryDate: status === 'defaulted' ? this.generatePastDate(3) : null
    };
  }

  generateProfitability(index) {
    const decision = this.generateDecision(index);
    if (decision === 'reject') return { revenue: 0, cost: 50, profit: -50 };
    
    const revenue = this.generateNormalDistribution(5000, 2000, 1000, 15000);
    const cost = this.generateNormalDistribution(1000, 500, 200, 3000);
    
    return {
      revenue,
      cost,
      profit: revenue - cost,
      margin: (revenue - cost) / revenue,
      roi: (revenue - cost) / cost
    };
  }

  generateDocumentName(type) {
    const names = {
      identity_document: ['Driver License', 'Passport', 'National ID', 'SSN Card'],
      proof_of_income: ['Payslip', 'Salary Statement', 'Income Certificate', 'Tax Return'],
      employment_verification: ['Employment Letter', 'Work Certificate', 'Offer Letter'],
      bank_statement: ['Account Statement', 'Transaction History', 'Balance Summary'],
      credit_report: ['Credit Report', 'Credit Bureau Report', 'Credit Score Report'],
      tax_return: ['Tax Return 2023', 'Tax Return 2022', 'Tax Return 2021'],
      collateral_document: ['Property Deed', 'Vehicle Title', 'Asset Valuation']
    };
    
    return this.randomChoice(names[type] || ['Document']);
  }

  generateFileSize() {
    return Math.floor(Math.random() * 9000000) + 1000000; // 1MB to 10MB
  }

  generateDocumentQuality() {
    const scores = this.generateNormalDistribution(0.85, 0.15, 0.3, 1.0);
    return Math.max(0.3, Math.min(1.0, scores));
  }

  generateExtractedData(type) {
    const data = {
      identity_document: {
        name: this.generateFirstName() + ' ' + this.generateLastName(),
        dateOfBirth: this.generateDateOfBirth(35),
        idNumber: Math.random().toString(36).substring(2, 10).toUpperCase(),
        address: this.generateAddress()
      },
      proof_of_income: {
        employer: this.generateCompanyName(),
        position: this.generateJobTitle(),
        income: this.generateNormalDistribution(65000, 25000, 25000, 200000),
        payPeriod: 'monthly'
      },
      employment_verification: {
        employer: this.generateCompanyName(),
        startDate: this.generatePastDate(365 * 3),
        position: this.generateJobTitle(),
        employmentType: 'full-time',
        salary: this.generateNormalDistribution(65000, 25000, 25000, 200000)
      },
      bank_statement: {
        accountNumber: Math.random().toString(36).substring(2, 12),
        balance: this.generateNormalDistribution(15000, 10000, 1000, 100000),
        transactions: Math.floor(Math.random() * 50) + 10
      },
      credit_report: {
        creditScore: Math.floor(this.generateNormalDistribution(680, 80, 300, 850)),
        accounts: Math.floor(Math.random() * 15) + 1,
        inquiries: Math.floor(Math.random() * 10),
        derogatoryMarks: Math.floor(Math.random() * 5)
      },
      tax_return: {
        year: 2023,
        income: this.generateNormalDistribution(65000, 25000, 25000, 200000),
        taxPaid: this.generateNormalDistribution(10000, 5000, 2000, 30000),
        refund: this.generateNormalDistribution(2000, 1500, 0, 8000)
      },
      collateral_document: {
        type: 'Real Estate',
        value: this.generateNormalDistribution(300000, 150000, 100000, 1000000),
        address: this.generateAddress()
      }
    };
    
    return data[type] || {};
  }

  generateVerificationStatus() {
    return this.randomChoice(['verified', 'pending', 'failed', 'manual_review']);
  }

  generateIndustryPerformance() {
    const performance = {};
    for (const industry of this.industries) {
      performance[industry] = {
        growth: this.generateNormalDistribution(0.05, 0.03, -0.1, 0.15),
        profitability: this.generateNormalDistribution(0.08, 0.04, 0.02, 0.20),
        risk: this.generateNormalDistribution(0.03, 0.02, 0.005, 0.10),
        outlook: this.randomChoice(['positive', 'stable', 'concerning'])
      };
    }
    return performance;
  }

  generateScoreDistribution() {
    return {
      excellent: 0.15,
      good: 0.25,
      fair: 0.35,
      poor: 0.20,
      veryPoor: 0.05
    };
  }

  generateTimestamp() {
    const start = new Date('2020-01-01');
    const end = new Date();
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return date.toISOString();
  }

  generateRecentDate(daysAgo) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
    return date.toISOString();
  }

  generatePastDate(monthsAgo) {
    const date = new Date();
    date.setMonth(date.getMonth() - monthsAgo);
    return date.toISOString();
  }

  generateMetadata() {
    return {
      source: 'application',
      version: '1.0',
      processedAt: new Date().toISOString(),
      quality: this.generateNormalDistribution(0.9, 0.1, 0.5, 1.0),
      completeness: this.generateNormalDistribution(0.85, 0.15, 0.3, 1.0)
    };
  }
}

module.exports = TrainingDataGenerator;
