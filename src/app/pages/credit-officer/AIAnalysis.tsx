import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { 
  ArrowLeft, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  FileText,
  Brain,
  Target,
  Shield,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Clock,
  Edit,
  Save,
  Eye,
  Download,
  RefreshCw,
  ChevronRight,
  Star,
  Users,
  Building,
  Briefcase,
  FileSpreadsheet,
  X
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';

interface ProcessingStatus {
  document: string;
  status: 'processed' | 'processing' | 'pending';
  progress: number;
}

interface DocumentClassification {
  fileName: string;
  detectedType: string;
  confidence: number;
}

interface FinancialData {
  revenue: number;
  netProfit: number;
  ebitda: number;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  operatingCashFlow: number;
  investingCashFlow: number;
  financingCashFlow: number;
}

interface RiskSignal {
  type: 'high' | 'medium' | 'low';
  message: string;
  icon: React.ElementType;
}

interface ExternalIntelligence {
  category: string;
  insights: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

interface DocumentAnalysis {
  id: string;
  fileName: string;
  documentType: string;
  confidence: number;
  verificationStatus: 'verified' | 'mismatch' | 'requires_review';
  riskScore: number;
  extractedData: {
    [key: string]: string | number;
  };
  aiInsights: string[];
  riskSignals: string[];
  explainableInsights: string[];
}

export default function AIAnalysis() {
  const navigate = useNavigate();
  const { caseId } = useParams<{ caseId?: string }>();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<DocumentAnalysis | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [financialData, setFinancialData] = useState<FinancialData>({
    revenue: 150000000,
    netProfit: 12000000,
    ebitda: 25000000,
    totalAssets: 80000000,
    totalLiabilities: 35000000,
    netWorth: 45000000,
    operatingCashFlow: 18000000,
    investingCashFlow: -5000000,
    financingCashFlow: 3000000
  });

  const [processingStatus, setProcessingStatus] = useState<ProcessingStatus[]>([
    { document: 'Annual Report', status: 'processed', progress: 100 },
    { document: 'Balance Sheet', status: 'processed', progress: 100 },
    { document: 'Borrowing Profile', status: 'processed', progress: 100 },
    { document: 'Shareholding Pattern', status: 'processed', progress: 100 }
  ]);

  const [documentClassifications] = useState<DocumentClassification[]>([
    { fileName: 'Annual_Report_2024.pdf', detectedType: 'Annual Report', confidence: 96 },
    { fileName: 'Balance_Sheet_Q3_2024.pdf', detectedType: 'Balance Sheet', confidence: 94 },
    { fileName: 'Business_Plan_Alpha_Tech.pdf', detectedType: 'Business Plan', confidence: 92 },
    { fileName: 'GST_Returns_2023_2024.pdf', detectedType: 'GST Returns', confidence: 89 }
  ]);

  const riskSignals: RiskSignal[] = [
    { type: 'high', message: 'High leverage ratio detected (2.8:1)', icon: AlertTriangle },
    { type: 'medium', message: 'Cash flow instability in Q2 2024', icon: AlertCircle },
    { type: 'low', message: 'Minor revenue inconsistencies', icon: Info }
  ];

  const externalIntelligence: ExternalIntelligence[] = [
    {
      category: 'News Analysis',
      insights: ['Positive market sentiment', 'Recent product launch success', 'Industry growth trend'],
      riskLevel: 'low'
    },
    {
      category: 'Promoter Background',
      insights: ['Experienced management team', 'Clean track record', 'Strong industry reputation'],
      riskLevel: 'low'
    },
    {
      category: 'Sector Risk Trends',
      insights: ['Technology sector volatility', 'Regulatory changes upcoming', 'Competitive pressure increasing'],
      riskLevel: 'medium'
    }
  ];

  const documentAnalyses: DocumentAnalysis[] = [
    {
      id: 'doc-1',
      fileName: 'Annual_Report_2024.pdf',
      documentType: 'Annual Report',
      confidence: 96,
      verificationStatus: 'verified',
      riskScore: 15,
      extractedData: {
        'Revenue': '₹15,00,00,000',
        'Net Profit': '₹1,20,00,000',
        'EBITDA': '₹2,50,00,000',
        'EPS': '₹12.50',
        'ROE': '18.5%'
      },
      aiInsights: [
        'Strong revenue growth of 15% YoY',
        'Healthy profit margins maintained',
        'Consistent dividend payout history'
      ],
      riskSignals: [
        'Revenue concentration in top 3 clients',
        'Seasonal business patterns detected'
      ],
      explainableInsights: [
        'AI confidence based on clear financial statements',
        'Risk score calculated from revenue concentration metrics',
        'Verification completed with GST data matching'
      ]
    },
    {
      id: 'doc-2',
      fileName: 'Balance_Sheet_Q3_2024.pdf',
      documentType: 'Balance Sheet',
      confidence: 94,
      verificationStatus: 'verified',
      riskScore: 25,
      extractedData: {
        'Total Assets': '₹8,00,00,000',
        'Total Liabilities': '₹3,50,00,000',
        'Net Worth': '₹4,50,00,000',
        'Current Ratio': '2.1',
        'Debt-to-Equity': '2.8:1'
      },
      aiInsights: [
        'Strong asset base with good liquidity',
        'Moderate leverage levels',
        'Healthy current ratio indicating good working capital'
      ],
      riskSignals: [
        'High debt-to-equity ratio above industry average',
        'Significant long-term debt burden'
      ],
      explainableInsights: [
        'Balance sheet structure analyzed for financial health',
        'Liquidity ratios compared to industry benchmarks',
        'Debt structure evaluated for repayment capacity'
      ]
    },
    {
      id: 'doc-3',
      fileName: 'Borrowing_Profile_Alpha_Tech.pdf',
      documentType: 'Borrowing Profile',
      confidence: 92,
      verificationStatus: 'mismatch',
      riskScore: 45,
      extractedData: {
        'Total Borrowings': '₹3,50,00,000',
        'Secured Loans': '₹2,80,00,000',
        'Unsecured Loans': '₹70,00,000',
        'Interest Coverage': '3.2x',
        'Credit Score': '720'
      },
      aiInsights: [
        'Diverse borrowing portfolio',
        'Good credit score maintained',
        'Adequate interest coverage ratio'
      ],
      riskSignals: [
        'Mismatch detected with bank statement data',
        'High concentration of secured debt',
        'Recent increase in short-term borrowings'
      ],
      explainableInsights: [
        'Borrowing patterns analyzed against cash flow',
        'Creditworthiness assessed through multiple factors',
        'Debt service capability evaluated'
      ]
    },
    {
      id: 'doc-4',
      fileName: 'Shareholding_Pattern_Alpha_Tech.pdf',
      documentType: 'Shareholding Pattern',
      confidence: 91,
      verificationStatus: 'verified',
      riskScore: 20,
      extractedData: {
        'Promoter Holding': '52%',
        'Public Holding': '35%',
        'Institutional': '10%',
        'Others': '3%',
        'Total Shares': '10,00,000'
      },
      aiInsights: [
        'Strong promoter confidence with majority holding',
        'Good institutional investor participation',
        'Stable shareholding pattern over last 2 years'
      ],
      riskSignals: [
        'High promoter concentration risk',
        'Limited public float affecting liquidity'
      ],
      explainableInsights: [
        'Ownership structure analyzed for governance risk',
        'Shareholder concentration assessed',
        'Promoter credibility verified through past records'
      ]
    },
    {
      id: 'doc-5',
      fileName: 'GST_Returns_2023_2024.pdf',
      documentType: 'GST Compliance',
      confidence: 89,
      verificationStatus: 'verified',
      riskScore: 10,
      extractedData: {
        'Total Turnover': '₹16,50,00,000',
        'Tax Paid': '₹2,47,50,000',
        'Returns Filed': '12',
        'Late Filings': '0',
        'Compliance Score': '95%'
      },
      aiInsights: [
        'Excellent GST compliance record',
        'Consistent monthly filing pattern',
        'No penalties or notices received'
      ],
      riskSignals: [
        'Minor variance between GST and reported revenue',
        'Seasonal business patterns affecting tax liability'
      ],
      explainableInsights: [
        'Compliance history verified through GST portal',
        'Tax payment patterns analyzed for consistency',
        'Revenue reconciliation completed with financial statements'
      ]
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      currencyDisplay: 'symbol'
    }).format(amount);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'high': return AlertTriangle;
      case 'medium': return AlertCircle;
      case 'low': return CheckCircle;
      default: return Info;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/dashboard/case-management')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Cases
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Brain className="w-6 h-6 text-blue-600" />
                  AI Analysis
                </h1>
                <p className="text-sm text-gray-600">Case ID: {caseId || 'Unknown'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh Analysis
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Document-wise AI Analysis Section */}
        <Card className="bg-white border border-gray-200 shadow-sm mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-600" />
              Document-wise AI Analysis
            </CardTitle>
            <p className="text-sm text-gray-600">Individual document analysis with AI insights and risk assessment</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {documentAnalyses.map((doc) => (
                <Card 
                  key={doc.id} 
                  className="bg-gray-50 border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => {
                    setSelectedDocument(doc);
                    setShowDetailModal(true);
                  }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{doc.documentType}</h3>
                        <p className="text-sm text-gray-600">{doc.fileName}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={
                          doc.confidence >= 90 ? 'bg-green-100 text-green-800' :
                          doc.confidence >= 80 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }>
                          {doc.confidence}% confidence
                        </Badge>
                        <Badge className={
                          doc.verificationStatus === 'verified' ? 'bg-green-100 text-green-800' :
                          doc.verificationStatus === 'mismatch' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }>
                          {doc.verificationStatus === 'verified' ? '✓ Verified' :
                           doc.verificationStatus === 'mismatch' ? '⚠ Mismatch' :
                           'ℹ Review Needed'}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    
                    {/* Risk Score */}
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                      <span className="text-sm font-medium text-gray-900">Risk Score</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              doc.riskScore <= 20 ? 'bg-green-500' :
                              doc.riskScore <= 40 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${Math.min(doc.riskScore, 100)}%` }}
                          />
                        </div>
                        <span className={`text-sm font-bold ${
                          doc.riskScore <= 20 ? 'text-green-600' :
                          doc.riskScore <= 40 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {doc.riskScore}
                        </span>
                      </div>
                    </div>

                    {/* Extracted Data */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <BarChart3 className="w-4 h-4" />
                        Extracted Financial Data
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(doc.extractedData).map(([key, value]) => (
                          <div key={key} className="bg-white p-2 rounded border border-gray-100">
                            <p className="text-xs text-gray-600">{key}</p>
                            <p className="text-sm font-medium text-gray-900">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <Brain className="w-4 h-4" />
                        AI Insights
                      </h4>
                      <ul className="space-y-1">
                        {doc.aiInsights.map((insight, i) => (
                          <li key={i} className="text-xs text-gray-600 flex items-start gap-1">
                            <ChevronRight className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                            {insight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Risk Signals */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4" />
                        Risk Signals
                      </h4>
                      <ul className="space-y-1">
                        {doc.riskSignals.map((signal, i) => (
                          <li key={i} className="text-xs text-gray-600 flex items-start gap-1">
                            <AlertCircle className="w-3 h-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                            {signal}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Explainable Insights */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        AI Explainability
                      </h4>
                      <div className="bg-blue-50 p-2 rounded border border-blue-100">
                        <ul className="space-y-1">
                          {doc.explainableInsights.map((insight, i) => (
                            <li key={i} className="text-xs text-blue-700 flex items-start gap-1">
                              <Info className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                              {insight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - 2 columns width */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 1. AI Processing Status Panel */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-600" />
                  AI Processing Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {processingStatus.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium text-gray-900">{item.document}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={item.progress} className="w-24 h-2" />
                        <span className="text-xs text-gray-600">{item.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 2. AI Document Classification & Detection */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Document Classification & Detection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {documentClassifications.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{doc.fileName}</p>
                        <p className="text-xs text-gray-600">Detected: {doc.detectedType}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={doc.confidence >= 90 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {doc.confidence}% confidence
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 3. Financial Data Extraction Dashboard */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Financial Data Extraction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Income Statement */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Income Statement</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Revenue</span>
                        <span className="text-sm font-medium text-gray-900">{formatCurrency(financialData.revenue)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Net Profit</span>
                        <span className="text-sm font-medium text-gray-900">{formatCurrency(financialData.netProfit)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">EBITDA</span>
                        <span className="text-sm font-medium text-gray-900">{formatCurrency(financialData.ebitda)}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Balance Sheet */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Balance Sheet</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Assets</span>
                        <span className="text-sm font-medium text-gray-900">{formatCurrency(financialData.totalAssets)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Liabilities</span>
                        <span className="text-sm font-medium text-gray-900">{formatCurrency(financialData.totalLiabilities)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Net Worth</span>
                        <span className="text-sm font-medium text-gray-900">{formatCurrency(financialData.netWorth)}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Cash Flow */}
                  <div className="md:col-span-2">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Cash Flow</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600">Operating</p>
                        <p className="text-sm font-medium text-gray-900">{formatCurrency(financialData.operatingCashFlow)}</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600">Investing</p>
                        <p className="text-sm font-medium text-gray-900">{formatCurrency(financialData.investingCashFlow)}</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600">Financing</p>
                        <p className="text-sm font-medium text-gray-900">{formatCurrency(financialData.financingCashFlow)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 4. Financial Data Unification & Cross-Verification */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Data Cross-Verification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-gray-900">GST Data vs Bank Statements</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Verified</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-600" />
                      <span className="text-sm font-medium text-gray-900">Revenue vs Reported Financials</span>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Mismatch Detected</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2">
                      <Info className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-gray-900">Borrowing Data Consistency</span>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Requires Review</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 5. Borrowing & Debt Analysis */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                  Borrowing & Debt Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Total Debt</p>
                    <p className="text-xl font-bold text-gray-900">₹3,50,00,000</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Debt-to-Equity Ratio</p>
                    <p className="text-xl font-bold text-gray-900">2.8:1</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Short-term Borrowings</p>
                    <p className="text-xl font-bold text-gray-900">₹1,20,00,000</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Long-term Borrowings</p>
                    <p className="text-xl font-bold text-gray-900">₹2,30,00,000</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - 1 column width */}
          <div className="space-y-6">
            
            {/* 6. AI Research Agent Panel */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  External Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {externalIntelligence.map((section, index) => (
                    <div key={index} className="border-l-2 border-gray-200 pl-3">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-gray-900">{section.category}</h4>
                        <Badge className={getRiskColor(section.riskLevel)}>
                          {section.riskLevel}
                        </Badge>
                      </div>
                      <ul className="space-y-1">
                        {section.insights.map((insight, i) => (
                          <li key={i} className="text-xs text-gray-600 flex items-start gap-1">
                            <ChevronRight className="w-3 h-3 text-gray-400 mt-0.5 flex-shrink-0" />
                            {insight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 7. Predictive Risk Intelligence */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Predictive Risk Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Default Probability</p>
                    <p className="text-3xl font-bold text-orange-600">12%</p>
                    <p className="text-xs text-gray-500 mt-1">Medium Risk</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Financial Stability Score</p>
                    <p className="text-3xl font-bold text-green-600">78/100</p>
                    <p className="text-xs text-gray-500 mt-1">Stable</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Risk Level</p>
                    <Badge className="bg-yellow-100 text-yellow-800 text-sm px-3 py-1">
                      Medium
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 8. AI Risk Signals & Alerts */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-blue-600" />
                  Risk Signals & Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {riskSignals.map((signal, index) => {
                    const Icon = signal.icon;
                    return (
                      <div key={index} className={`flex items-start gap-2 p-3 rounded-lg border ${getRiskColor(signal.type)}`}>
                        <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-900">{signal.message}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* 9. Financial Health Score & Summary */}
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Star className="w-5 h-5 text-blue-600" />
                  Financial Health Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-600 mb-2">Overall Financial Health Score</p>
                  <p className="text-4xl font-bold text-blue-600">72/100</p>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-1">Key Strengths</p>
                    <ul className="space-y-1">
                      <li className="text-xs text-gray-600 flex items-start gap-1">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        Strong revenue growth
                      </li>
                      <li className="text-xs text-gray-600 flex items-start gap-1">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        Positive cash flow
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-1">Key Weaknesses</p>
                    <ul className="space-y-1">
                      <li className="text-xs text-gray-600 flex items-start gap-1">
                        <AlertCircle className="w-3 h-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                        High leverage ratio
                      </li>
                      <li className="text-xs text-gray-600 flex items-start gap-1">
                        <AlertCircle className="w-3 h-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                        Revenue inconsistencies
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Section - Human-in-the-Loop & Explainability */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          
          {/* 10. Human-in-the-Loop Validation Panel */}
          <Card className="bg-white border border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Analyst Validation Panel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Extracted Values
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve Data
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Add Analyst Notes
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Override AI Suggestions
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 11. AI Explainability Panel */}
          <Card className="bg-white border border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Eye className="w-5 h-5 text-blue-600" />
                AI Explainability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-900 mb-1">Risk Score Assignment</p>
                  <p className="text-xs text-gray-600">Medium risk based on leverage ratio (2.8:1) and cash flow patterns</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-900 mb-1">Key Decision Factors</p>
                  <p className="text-xs text-gray-600">Revenue growth (+15%), debt service coverage (1.8x), industry volatility</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-900 mb-1">AI Reasoning</p>
                  <p className="text-xs text-gray-600">Financial metrics weighted 60%, external factors 30%, qualitative 20%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 12. Final Action Controls */}
        <Card className="bg-white border border-gray-200 shadow-sm mt-6">
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-3 justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
                <Target className="w-4 h-4" />
                Proceed to Risk Analysis
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4" />
                Generate CAM Report
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Document Detail Modal */}
      {showDetailModal && selectedDocument && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <FileText className="w-6 h-6 text-blue-600" />
                    {selectedDocument.documentType}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">{selectedDocument.fileName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={
                    selectedDocument.confidence >= 90 ? 'bg-green-100 text-green-800' :
                    selectedDocument.confidence >= 80 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }>
                    {selectedDocument.confidence}% AI Confidence
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowDetailModal(false)}
                    className="p-2"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              
              {/* Overview Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">Verification Status</span>
                  </div>
                  <Badge className={
                    selectedDocument.verificationStatus === 'verified' ? 'bg-green-100 text-green-800' :
                    selectedDocument.verificationStatus === 'mismatch' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }>
                    {selectedDocument.verificationStatus === 'verified' ? '✓ Verified' :
                     selectedDocument.verificationStatus === 'mismatch' ? '⚠ Mismatch Detected' :
                     'ℹ Requires Review'}
                  </Badge>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">Risk Assessment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${
                          selectedDocument.riskScore <= 20 ? 'bg-green-500' :
                          selectedDocument.riskScore <= 40 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(selectedDocument.riskScore, 100)}%` }}
                      />
                    </div>
                    <span className={`text-lg font-bold ${
                      selectedDocument.riskScore <= 20 ? 'text-green-600' :
                      selectedDocument.riskScore <= 40 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {selectedDocument.riskScore}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {selectedDocument.riskScore <= 20 ? 'Low Risk' :
                     selectedDocument.riskScore <= 40 ? 'Medium Risk' : 'High Risk'}
                  </p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">AI Processing</span>
                  </div>
                  <p className="text-sm text-gray-900">Completed</p>
                  <p className="text-xs text-gray-600">Advanced ML Analysis</p>
                </div>
              </div>

              {/* Extracted Financial Data */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    Extracted Financial Data
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(selectedDocument.extractedData).map(([key, value]) => (
                      <div key={key} className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                        <p className="text-sm text-gray-600 mb-1">{key}</p>
                        <p className="text-lg font-bold text-gray-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI Insights */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-blue-600" />
                    AI Insights & Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedDocument.aiInsights.map((insight, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-900">{insight}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Risk Signals */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-blue-600" />
                    Risk Signals & Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedDocument.riskSignals.map((signal, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-900">{signal}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI Explainability */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-blue-600" />
                    AI Explainability & Reasoning
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <div className="space-y-3">
                      {selectedDocument.explainableInsights.map((insight, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-blue-900">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Technical Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Technical Analysis Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Processing Information</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Document Type</span>
                          <span className="text-gray-900">{selectedDocument.documentType}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Processing Time</span>
                          <span className="text-gray-900">2.3 seconds</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">AI Model Version</span>
                          <span className="text-gray-900">v3.2.1</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Data Extraction Accuracy</span>
                          <span className="text-gray-900">{selectedDocument.confidence}%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Quality Metrics</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Document Clarity</span>
                          <span className="text-gray-900">Excellent</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Data Completeness</span>
                          <span className="text-gray-900">95%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Format Compliance</span>
                          <span className="text-gray-900">Standard</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Cross-Reference Match</span>
                          <span className="text-gray-900">
                            {selectedDocument.verificationStatus === 'verified' ? '98%' : 
                             selectedDocument.verificationStatus === 'mismatch' ? '72%' : '85%'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-xl">
              <div className="flex justify-between">
                <div className="flex gap-3">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export Analysis
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Edit className="w-4 h-4" />
                    Edit Data
                  </Button>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setShowDetailModal(false)}>
                    Close
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Approve Analysis
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
