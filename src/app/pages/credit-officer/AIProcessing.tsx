import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  Brain, 
  FileText, 
  CheckCircle2, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Edit3,
  Check,
  X,
  Activity,
  Target,
  DollarSign,
  Shield,
  AlertCircle,
  PieChart,
  BarChart3,
  Eye,
  Download,
  RefreshCw,
  Info,
  Zap,
  Clock,
  Search,
  Filter,
  ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import { Alert, AlertDescription } from '../../components/ui/alert';

export default function AIProcessing() {
  const navigate = useNavigate();
  const { caseId } = useParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState('');

  // Get case data based on caseId
  const getCaseData = () => {
    const cases = {
      'CA1': {
        id: 'CA1',
        customerName: 'Alpha Technologies Ltd',
        customerType: 'Corporate',
        loanAmount: 75000000,
        loanType: '1️⃣ Term Loan',
        loanCategory: 'Business Loan',
        status: 'pending_approval',
        priority: 'high',
        applicationDate: '2025-01-15',
        assignedTo: 'Rajesh Kumar',
        riskScore: 72,
        defaultProbability: 8.5,
        documentsSubmitted: 8,
        documentsRequired: 12,
        lastActivity: '2025-01-22T10:30:00',
        expectedCompletion: '2025-01-30',
        branch: 'Mumbai Main Branch',
        relationshipManager: 'Priya Sharma',
        industrySector: 'Technology',
        annualTurnover: 450000000,
        existingExposure: 25000000,
        creditHistory: 'Good',
        collateral: 'Commercial Property',
        processingStage: 'Credit Intelligence'
      },
      'CA2': {
        id: 'CA2',
        customerName: 'Beta Manufacturing Co',
        customerType: 'SME',
        loanAmount: 25000000,
        loanType: '2️⃣ Working Capital',
        loanCategory: 'Business Loan',
        status: 'under_review',
        priority: 'medium',
        applicationDate: '2025-01-18',
        assignedTo: 'Anita Patel',
        riskScore: 65,
        defaultProbability: 12.3,
        documentsSubmitted: 10,
        documentsRequired: 15,
        lastActivity: '2025-01-22T14:15:00',
        expectedCompletion: '2025-02-05',
        branch: 'Pune Branch',
        relationshipManager: 'Amit Verma',
        industrySector: 'Manufacturing',
        annualTurnover: 120000000,
        existingExposure: 8000000,
        creditHistory: 'Fair',
        collateral: 'Machinery',
        processingStage: 'AI Processing'
      },
      'CA3': {
        id: 'CA3',
        customerName: 'Gamma Retail Stores',
        customerType: 'Corporate',
        loanAmount: 50000000,
        loanType: '3️⃣ Overdraft',
        loanCategory: 'Business Loan',
        status: 'approved',
        priority: 'low',
        applicationDate: '2025-01-20',
        assignedTo: 'Rahul Mehta',
        riskScore: 78,
        defaultProbability: 5.2,
        documentsSubmitted: 12,
        documentsRequired: 12,
        lastActivity: '2025-01-22T16:45:00',
        expectedCompletion: '2025-01-25',
        branch: 'Delhi Branch',
        relationshipManager: 'Sonia Reddy',
        industrySector: 'Retail',
        annualTurnover: 280000000,
        existingExposure: 15000000,
        creditHistory: 'Excellent',
        collateral: 'Inventory',
        processingStage: 'Document Upload'
      }
    };
    return cases[caseId as keyof typeof cases] || null;
  };

  const caseData = getCaseData();

  const steps = [
    { id: 1, title: 'Document Processing', description: 'AI analyzes and extracts data from uploaded documents' },
    { id: 2, title: 'Data Classification', description: 'Categorize and verify document types' },
    { id: 3, title: 'Financial Extraction', description: 'Extract structured financial data' },
    { id: 4, title: 'Borrowing Analysis', description: 'Analyze borrowing patterns and obligations' },
    { id: 5, title: 'Risk Assessment', description: 'Identify potential risks and signals' },
    { id: 6, title: 'Final Review', description: 'Human verification and approval' }
  ];

  // Mock data for document processing
  const documentProcessing = [
    { name: 'Annual Report', status: 'processed', progress: 100 },
    { name: 'Balance Sheet', status: 'processed', progress: 100 },
    { name: 'Borrowing Profile', status: 'processed', progress: 100 },
    { name: 'Shareholding Pattern', status: 'processed', progress: 100 },
    { name: 'Cash Flow Statement', status: 'processing', progress: 75 },
    { name: 'Income Statement', status: 'queued', progress: 0 }
  ];

  const documentClassification = [
    { 
      fileName: 'ALM_Report_2025.pdf', 
      detectedType: 'Asset-Liability Management Report', 
      confidence: 96,
      size: '2.4 MB',
      uploadTime: '10:30 AM'
    },
    { 
      fileName: 'Annual_Financial_Statements_FY2023-24.pdf', 
      detectedType: 'Annual Financial Statement', 
      confidence: 98,
      size: '4.1 MB',
      uploadTime: '10:28 AM'
    },
    { 
      fileName: 'Borrowing_Profile_Q4_2024.pdf', 
      detectedType: 'Borrowing Profile Statement', 
      confidence: 94,
      size: '1.8 MB',
      uploadTime: '10:25 AM'
    },
    { 
      fileName: 'Shareholding_Pattern_2024.pdf', 
      detectedType: 'Shareholding Pattern Document', 
      confidence: 92,
      size: '1.2 MB',
      uploadTime: '10:22 AM'
    }
  ];

  const financialData = {
    incomeStatement: {
      revenue: { value: '₹847.5 Cr', confidence: 98, verified: true },
      netProfit: { value: '₹124.8 Cr', confidence: 96, verified: true },
      ebitda: { value: '₹186.3 Cr', confidence: 95, verified: false },
      operatingExpenses: { value: '₹523.7 Cr', confidence: 94, verified: true }
    },
    balanceSheet: {
      totalAssets: { value: '₹1,284.6 Cr', confidence: 97, verified: true },
      totalLiabilities: { value: '₹743.2 Cr', confidence: 96, verified: true },
      equity: { value: '₹541.4 Cr', confidence: 98, verified: true },
      currentAssets: { value: '₹487.3 Cr', confidence: 95, verified: false }
    },
    cashFlow: {
      operatingCashFlow: { value: '₹156.8 Cr', confidence: 96, verified: true },
      investingCashFlow: { value: '-₹89.4 Cr', confidence: 94, verified: false },
      financingCashFlow: { value: '-₹42.1 Cr', confidence: 93, verified: false },
      freeCashFlow: { value: '₹67.4 Cr', confidence: 92, verified: false }
    }
  };

  const borrowingAnalysis = {
    totalExistingDebt: { value: '₹743.2 Cr', confidence: 97, verified: true },
    shortTermBorrowings: { value: '₹234.8 Cr', confidence: 95, verified: true },
    longTermBorrowings: { value: '₹508.4 Cr', confidence: 96, verified: true },
    bankLoanObligations: { value: '₹412.7 Cr', confidence: 94, verified: false },
    interestCoverageRatio: { value: '3.2x', confidence: 91, verified: false }
  };

  const riskSignals = [
    { type: 'warning', signal: 'High debt-to-equity ratio detected', impact: 'Medium', confidence: 87 },
    { type: 'danger', signal: 'Cash flow volatility detected', impact: 'High', confidence: 92 },
    { type: 'success', signal: 'Revenue growth trend positive', impact: 'Low', confidence: 95 },
    { type: 'warning', signal: 'Increasing working capital requirements', impact: 'Medium', confidence: 84 },
    { type: 'info', signal: 'Strong liquidity position maintained', impact: 'Low', confidence: 89 }
  ];

  const financialHealthScore = 72;
  const aiInsights = [
    'Company demonstrates strong revenue growth with 18% YoY increase',
    'EBITDA margins improved by 2.3% compared to previous quarter',
    'Debt service coverage ratio remains above industry benchmark',
    'Cash conversion cycle shows improvement from 45 to 38 days',
    'Working capital management efficiency enhanced by 15%'
  ];

  const getRiskSignalColor = (type: string) => {
    switch (type) {
      case 'danger': return 'border-red-200 bg-red-50 text-red-800';
      case 'warning': return 'border-yellow-200 bg-yellow-50 text-yellow-800';
      case 'success': return 'border-green-200 bg-green-50 text-green-800';
      case 'info': return 'border-blue-200 bg-blue-50 text-blue-800';
      default: return 'border-gray-200 bg-gray-50 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'active';
    return 'pending';
  };

  const handleEditField = (fieldId: string, currentValue: string) => {
    setEditingField(fieldId);
    setTempValue(currentValue);
  };

  const handleSaveField = (fieldId: string) => {
    // Save logic here
    setEditingField(null);
    setTempValue('');
  };

  const handleCancelEdit = () => {
    setEditingField(null);
    setTempValue('');
  };

  const handleNextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6 bg-gray-50 min-h-screen p-6">
        {/* Page Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#0A2463] mb-2">AI Processing & Financial Data Extraction</h1>
              <p className="text-gray-600">Step-by-step intelligent document analysis and financial data extraction</p>
              {caseId && (
                <div className="mt-2">
                  <Badge variant="outline" className="text-blue-600 border-blue-200">
                    Case ID: {caseId}
                  </Badge>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Case Details Panel */}
        {caseData && (
          <Card className="shadow-sm border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Customer</p>
                  <p className="text-lg font-bold text-gray-900">{caseData.customerName}</p>
                  <p className="text-xs text-gray-500">{caseData.customerType} • {caseData.industrySector}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Loan Amount</p>
                  <p className="text-lg font-bold text-gray-900">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0
                    }).format(caseData.loanAmount)}
                  </p>
                  <p className="text-xs text-gray-500">{caseData.loanType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Risk Assessment</p>
                  <p className="text-lg font-bold text-gray-900">{caseData.riskScore}/100</p>
                  <p className="text-xs text-gray-500">Default Probability: {caseData.defaultProbability}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Documents Progress</p>
                  <p className="text-lg font-bold text-gray-900">{caseData.documentsSubmitted}/{caseData.documentsRequired}</p>
                  <p className="text-xs text-gray-500">Assigned to: {caseData.assignedTo}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Branch: {caseData.branch}</span>
                    <span>•</span>
                    <span>RM: {caseData.relationshipManager}</span>
                    <span>•</span>
                    <span>Applied: {new Date(caseData.applicationDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={caseData.priority === 'high' ? 'destructive' : caseData.priority === 'medium' ? 'default' : 'secondary'}>
                      {caseData.priority.charAt(0).toUpperCase() + caseData.priority.slice(1)} Priority
                    </Badge>
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      {caseData.processingStage}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step Progress Indicator */}
        <Card className="shadow-sm border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      getStepStatus(step.id) === 'completed' 
                        ? 'bg-green-600 text-white' 
                        : getStepStatus(step.id) === 'active'
                        ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {getStepStatus(step.id) === 'completed' ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        step.id
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <p className={`text-sm font-medium ${
                        getStepStatus(step.id) === 'active' ? 'text-blue-600' : 
                        getStepStatus(step.id) === 'completed' ? 'text-green-600' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 max-w-32">{step.description}</p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-px mx-4 ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Document Processing */}
        {currentStep === 1 && (
          <Card className="shadow-sm border-gray-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
              <CardTitle className="flex items-center gap-2 text-[#0A2463]">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                Document Processing
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Alert className="mb-6">
                <Brain className="h-4 w-4" />
                <AlertDescription>
                  Our AI engine is processing your documents using advanced OCR, NLP, and table extraction technologies to ensure accurate financial data extraction.
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {documentProcessing.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        doc.status === 'processed' ? 'bg-green-100' : 
                        doc.status === 'processing' ? 'bg-blue-100' : 'bg-gray-100'
                      }`}>
                        {doc.status === 'processed' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : doc.status === 'processing' ? (
                          <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
                        ) : (
                          <div className="w-2 h-2 bg-gray-400 rounded-full" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{doc.name}</p>
                        <p className="text-sm text-gray-500 capitalize">{doc.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{doc.progress}%</div>
                      {doc.progress > 0 && (
                        <Progress value={doc.progress} className="w-16 h-1 mt-1" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-6">
                <Button onClick={handleNextStep} className="flex items-center gap-2">
                  Continue to Classification
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Data Classification */}
        {currentStep === 2 && (
          <Card className="shadow-sm border-gray-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
              <CardTitle className="flex items-center gap-2 text-[#0A2463]">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                Document Classification
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Alert className="mb-6">
                <FileText className="h-4 w-4" />
                <AlertDescription>
                  AI has automatically classified your documents. Review and edit classifications if needed.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                {documentClassification.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <p className="font-medium text-gray-900">{doc.fileName}</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{doc.detectedType}</span>
                        <span>•</span>
                        <span>{doc.size}</span>
                        <span>•</span>
                        <span>{doc.uploadTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-medium text-gray-900">{doc.confidence}%</span>
                          <span className="text-xs text-gray-500">confidence</span>
                        </div>
                        <Progress value={doc.confidence} className="w-20 h-1 mt-1" />
                      </div>
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        <Edit3 className="w-3 h-3" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handlePrevStep} className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Previous
                </Button>
                <Button onClick={handleNextStep} className="flex items-center gap-2">
                  Continue to Financial Extraction
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Financial Extraction */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
                <CardTitle className="flex items-center gap-2 text-[#0A2463]">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  Financial Data Extraction
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Alert className="mb-6">
                  <BarChart3 className="h-4 w-4" />
                  <AlertDescription>
                    AI has extracted structured financial data from your documents. Review and verify the extracted values.
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Income Statement */}
                  <Card className="shadow-sm border-gray-200">
                    <CardHeader className="bg-gray-50 border-b">
                      <CardTitle className="flex items-center gap-2 text-gray-800">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        Income Statement
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {Object.entries(financialData.incomeStatement).map(([key, data]) => (
                          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="text-sm font-medium text-gray-900 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className={`w-2 h-2 rounded-full ${
                                  data.verified ? 'bg-green-500' : 'bg-yellow-500'
                                }`} />
                                <span className="text-xs text-gray-500">
                                  {data.verified ? 'Verified' : 'Pending'}
                                </span>
                                <span className="text-xs text-gray-400">• {data.confidence}%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {editingField === `income-${key}` ? (
                                <div className="flex items-center gap-1">
                                  <input
                                    type="text"
                                    value={tempValue}
                                    onChange={(e) => setTempValue(e.target.value)}
                                    className="w-20 px-2 py-1 text-sm border border-gray-300 rounded"
                                    aria-label={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                                    title={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                                  />
                                  <Button size="sm" onClick={() => handleSaveField(`income-${key}`)}>
                                    <Check className="w-3 h-3" />
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                                    <X className="w-3 h-3" />
                                  </Button>
                                </div>
                              ) : (
                                <>
                                  <span className="font-semibold text-gray-900">{data.value}</span>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleEditField(`income-${key}`, data.value)}
                                  >
                                    <Edit3 className="w-3 h-3" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Balance Sheet */}
                  <Card className="shadow-sm border-gray-200">
                    <CardHeader className="bg-gray-50 border-b">
                      <CardTitle className="flex items-center gap-2 text-gray-800">
                        <Shield className="w-5 h-5 text-green-600" />
                        Balance Sheet
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {Object.entries(financialData.balanceSheet).map(([key, data]) => (
                          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="text-sm font-medium text-gray-900 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className={`w-2 h-2 rounded-full ${
                                  data.verified ? 'bg-green-500' : 'bg-yellow-500'
                                }`} />
                                <span className="text-xs text-gray-500">
                                  {data.verified ? 'Verified' : 'Pending'}
                                </span>
                                <span className="text-xs text-gray-400">• {data.confidence}%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {editingField === `balance-${key}` ? (
                                <div className="flex items-center gap-1">
                                  <input
                                    type="text"
                                    value={tempValue}
                                    onChange={(e) => setTempValue(e.target.value)}
                                    className="w-20 px-2 py-1 text-sm border border-gray-300 rounded"
                                    aria-label={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                                    title={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                                  />
                                  <Button size="sm" onClick={() => handleSaveField(`balance-${key}`)}>
                                    <Check className="w-3 h-3" />
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                                    <X className="w-3 h-3" />
                                  </Button>
                                </div>
                              ) : (
                                <>
                                  <span className="font-semibold text-gray-900">{data.value}</span>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleEditField(`balance-${key}`, data.value)}
                                  >
                                    <Edit3 className="w-3 h-3" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Cash Flow Statement */}
                  <Card className="shadow-sm border-gray-200">
                    <CardHeader className="bg-gray-50 border-b">
                      <CardTitle className="flex items-center gap-2 text-gray-800">
                        <Activity className="w-5 h-5 text-purple-600" />
                        Cash Flow Statement
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {Object.entries(financialData.cashFlow).map(([key, data]) => (
                          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="text-sm font-medium text-gray-900 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className={`w-2 h-2 rounded-full ${
                                  data.verified ? 'bg-green-500' : 'bg-yellow-500'
                                }`} />
                                <span className="text-xs text-gray-500">
                                  {data.verified ? 'Verified' : 'Pending'}
                                </span>
                                <span className="text-xs text-gray-400">• {data.confidence}%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {editingField === `cashflow-${key}` ? (
                                <div className="flex items-center gap-1">
                                  <input
                                    type="text"
                                    value={tempValue}
                                    onChange={(e) => setTempValue(e.target.value)}
                                    className="w-20 px-2 py-1 text-sm border border-gray-300 rounded"
                                    aria-label={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                                    title={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                                  />
                                  <Button size="sm" onClick={() => handleSaveField(`cashflow-${key}`)}>
                                    <Check className="w-3 h-3" />
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                                    <X className="w-3 h-3" />
                                  </Button>
                                </div>
                              ) : (
                                <>
                                  <span className="font-semibold text-gray-900">{data.value}</span>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleEditField(`cashflow-${key}`, data.value)}
                                  >
                                    <Edit3 className="w-3 h-3" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={handlePrevStep} className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    Previous
                  </Button>
                  <Button onClick={handleNextStep} className="flex items-center gap-2">
                    Continue to Borrowing Analysis
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 4: Borrowing Analysis */}
        {currentStep === 4 && (
          <Card className="shadow-sm border-gray-200">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 border-b">
              <CardTitle className="flex items-center gap-2 text-[#0A2463]">
                <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
                Borrowing Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Alert className="mb-6">
                <DollarSign className="h-4 w-4" />
                <AlertDescription>
                  AI has extracted and analyzed borrowing information. Review the key metrics and obligations.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                {Object.entries(borrowingAnalysis).map(([key, data]) => (
                  <div key={key} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div>
                      <p className="text-sm font-medium text-gray-900 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className={`w-2 h-2 rounded-full ${
                          data.verified ? 'bg-green-500' : 'bg-yellow-500'
                        }`} />
                        <span className="text-xs text-gray-500">
                          {data.verified ? 'Verified' : 'Pending'}
                        </span>
                        <span className="text-xs text-gray-400">• {data.confidence}% confidence</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {editingField === `borrowing-${key}` ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            value={tempValue}
                            onChange={(e) => setTempValue(e.target.value)}
                            className="w-20 px-2 py-1 text-sm border border-gray-300 rounded"
                            aria-label={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                            title={`Edit ${key.replace(/([A-Z])/g, ' $1').trim()} value`}
                          />
                          <Button size="sm" onClick={() => handleSaveField(`borrowing-${key}`)}>
                            <Check className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <span className="font-semibold text-gray-900">{data.value}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditField(`borrowing-${key}`, data.value)}
                          >
                            <Edit3 className="w-3 h-3" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handlePrevStep} className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Previous
                </Button>
                <Button onClick={handleNextStep} className="flex items-center gap-2">
                  Continue to Risk Assessment
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Risk Assessment */}
        {currentStep === 5 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 border-b">
                <CardTitle className="flex items-center gap-2 text-[#0A2463]">
                  <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    5
                  </div>
                  Risk Signal Detection
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Alert className="mb-6">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    AI has identified potential risk signals based on the financial data analysis.
                  </AlertDescription>
                </Alert>

                <div className="space-y-3">
                  {riskSignals.map((risk, index) => (
                    <div key={index} className={`p-4 rounded-lg border ${getRiskSignalColor(risk.type)}`}>
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">
                          {risk.type === 'danger' && <AlertTriangle className="w-4 h-4" />}
                          {risk.type === 'warning' && <AlertCircle className="w-4 h-4" />}
                          {risk.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
                          {risk.type === 'info' && <Info className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-1">{risk.signal}</p>
                          <div className="flex items-center gap-3 text-xs">
                            <span className="font-medium">Impact: {risk.impact}</span>
                            <span>•</span>
                            <span>Confidence: {risk.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-gray-200">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b">
                <CardTitle className="flex items-center gap-2 text-[#0A2463]">
                  <Target className="w-5 h-5 text-purple-600" />
                  Financial Health Score
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className={`text-5xl font-bold ${getScoreColor(financialHealthScore)} mb-2`}>
                    {financialHealthScore}
                  </div>
                  <div className="text-sm text-gray-600">Overall Score (0-100)</div>
                  <Progress value={financialHealthScore} className="w-full h-3 mt-3" />
                </div>
                
                <div className="space-y-3">
                  <div className="text-sm font-medium text-gray-900 mb-2">AI-Generated Insights</div>
                  {aiInsights.slice(0, 3).map((insight, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                      <Zap className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-700 leading-relaxed">{insight}</p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between mt-6">
                  <Button variant="outline" onClick={handlePrevStep} className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    Previous
                  </Button>
                  <Button onClick={handleNextStep} className="flex items-center gap-2">
                    Continue to Final Review
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 6: Final Review */}
        {currentStep === 6 && (
          <Card className="shadow-sm border-gray-200">
            <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b">
              <CardTitle className="flex items-center gap-2 text-[#0A2463]">
                <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  6
                </div>
                Final Review & Approval
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Alert className="mb-6">
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>
                  Review the complete AI-generated analysis and approve for credit underwriting process.
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Financial Highlights</h4>
                  <div className="space-y-3">
                    {aiInsights.map((insight, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                        <Zap className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-700 leading-relaxed">{insight}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">Revenue Growth</span>
                      </div>
                      <p className="text-2xl font-bold text-green-700">+18%</p>
                      <p className="text-xs text-green-600">YoY increase</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">Profit Margin</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-700">14.7%</p>
                      <p className="text-xs text-blue-600">Industry above average</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <PieChart className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium text-purple-800">Debt Ratio</span>
                      </div>
                      <p className="text-2xl font-bold text-purple-700">0.58</p>
                      <p className="text-xs text-purple-600">Within acceptable range</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-4 h-4 text-orange-600" />
                        <span className="text-sm font-medium text-orange-800">Cash Flow</span>
                      </div>
                      <p className="text-2xl font-bold text-orange-700">₹67.4 Cr</p>
                      <p className="text-xs text-orange-600">Positive free cash flow</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handlePrevStep} className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Previous
                </Button>
                <div className="flex items-center gap-3">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Preview Report
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Approve Analysis
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" />
                    Continue to Credit Intelligence
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Footer */}
        <div className="flex justify-between items-center p-6 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => navigate('/dashboard/case-management')}>
              Back to Case Management
            </Button>
            <div className="text-sm text-gray-600">
              Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index + 1 === currentStep ? 'bg-blue-600' : 
                  index + 1 < currentStep ? 'bg-green-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
