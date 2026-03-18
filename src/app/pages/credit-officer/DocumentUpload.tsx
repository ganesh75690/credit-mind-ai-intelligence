import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Upload, FileText, CheckCircle, AlertCircle, X, ArrowRight, AlertTriangle, FileSpreadsheet, Users, Shield, Eye, Replace, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  category: string;
  documentType: string;
  uploadedAt: Date;
  status: 'uploaded' | 'missing' | 'ai-detected';
  aiConfidence?: number;
}

interface DocumentStep {
  id: string;
  title: string;
  icon: React.ElementType;
  documents: {
    id: string;
    title: string;
    description: string;
    required: boolean;
  }[];
}

const documentSteps: DocumentStep[] = [
  {
    id: 'company-documents',
    title: 'Company Documents',
    icon: FileText,
    documents: [
      { id: 'certificate-incorporation', title: 'Certificate of Incorporation', description: 'Company registration certificate', required: true },
      { id: 'pan', title: 'PAN', description: 'Permanent Account Number card', required: true },
      { id: 'moa-aoa', title: 'MOA/AOA', description: 'Memorandum and Articles of Association', required: true },
    ]
  },
  {
    id: 'financial-statements',
    title: 'Financial Statements',
    icon: FileSpreadsheet,
    documents: [
      { id: 'balance-sheet', title: 'Balance Sheet', description: 'Current balance sheet', required: true },
      { id: 'profit-loss', title: 'P&L Statement', description: 'Profit & Loss statement', required: true },
      { id: 'cash-flow', title: 'Cash Flow Statement', description: 'Cash flow statement', required: true },
      { id: 'annual-report', title: 'Annual Report', description: 'Latest annual report', required: true },
    ]
  },
  {
    id: 'tax-documents',
    title: 'Tax Documents',
    icon: Shield,
    documents: [
      { id: 'gst-returns', title: 'GST Returns', description: 'GST returns for last 2 years', required: true },
      { id: 'income-tax', title: 'Income Tax Returns', description: 'Income tax returns for last 3 years', required: true },
    ]
  },
  {
    id: 'credit-debt-data',
    title: 'Credit & Debt Data',
    icon: FileText,
    documents: [
      { id: 'bank-statements', title: 'Bank Statements', description: 'Last 6 months bank statements', required: true },
      { id: 'borrowing-profile', title: 'Borrowing Profile', description: 'Complete borrowing profile', required: true },
      { id: 'credit-bureau', title: 'Credit Bureau Report', description: 'Latest credit bureau report', required: false },
    ]
  },
  {
    id: 'ownership-details',
    title: 'Ownership Details',
    icon: Users,
    documents: [
      { id: 'shareholding', title: 'Shareholding Pattern', description: 'Current shareholding structure', required: true },
      { id: 'promoter-details', title: 'Promoter Details', description: 'Promoter information documents', required: true },
    ]
  },
  {
    id: 'project-documents',
    title: 'Project Documents',
    icon: FileText,
    documents: [
      { id: 'business-plan', title: 'Business Plan', description: 'Detailed business plan', required: true },
      { id: 'project-report', title: 'Project Report', description: 'Comprehensive project report', required: true },
    ]
  },
  {
    id: 'review-submit',
    title: 'Review & Submit',
    icon: CheckCircle,
    documents: []
  }
];

export default function DocumentUpload() {
  const navigate = useNavigate();
  const { caseId } = useParams<{ caseId?: string }>();
  const [currentStep, setCurrentStep] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState<{ [key: string]: boolean }>({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [animatingCard, setAnimatingCard] = useState<string | null>(null);

  // Add demo documents function
  const addDemoDocuments = () => {
    const demoFiles: UploadedFile[] = [
      // Company Documents
      {
        id: 'demo-1',
        name: 'Certificate_of_Incorporation_Alpha_Tech.pdf',
        size: 245760,
        type: 'application/pdf',
        category: 'company-documents',
        documentType: 'certificate-incorporation',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      {
        id: 'demo-2',
        name: 'PAN_Card_Alpha_Technologies.pdf',
        size: 131072,
        type: 'application/pdf',
        category: 'company-documents',
        documentType: 'pan',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 92
      },
      {
        id: 'demo-3',
        name: 'MOA_AOA_Alpha_Tech.pdf',
        size: 524288,
        type: 'application/pdf',
        category: 'company-documents',
        documentType: 'moa-aoa',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      // Financial Statements
      {
        id: 'demo-4',
        name: 'Balance_Sheet_Q3_2024.pdf',
        size: 327680,
        type: 'application/pdf',
        category: 'financial-statements',
        documentType: 'balance-sheet',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 88
      },
      {
        id: 'demo-5',
        name: 'Profit_Loss_Statement_2024.pdf',
        size: 294912,
        type: 'application/pdf',
        category: 'financial-statements',
        documentType: 'profit-loss',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      {
        id: 'demo-6',
        name: 'Cash_Flow_Statement_2024.pdf',
        size: 262144,
        type: 'application/pdf',
        category: 'financial-statements',
        documentType: 'cash-flow',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 95
      },
      {
        id: 'demo-20',
        name: 'Annual_Report_2024.pdf',
        size: 458752,
        type: 'application/pdf',
        category: 'financial-statements',
        documentType: 'annual-report',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      // Bank Statements
      {
        id: 'demo-7',
        name: 'Bank_Statement_Oct_2024.pdf',
        size: 393216,
        type: 'application/pdf',
        category: 'bank-statements',
        documentType: 'bank-statement',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      {
        id: 'demo-8',
        name: 'Bank_Statement_Nov_2024.pdf',
        size: 401408,
        type: 'application/pdf',
        category: 'bank-statements',
        documentType: 'bank-statement',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 91
      },
      // Collateral Documents
      {
        id: 'demo-9',
        name: 'Property_Valuation_Report.pdf',
        size: 2097152,
        type: 'application/pdf',
        category: 'collateral-documents',
        documentType: 'property-valuation',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      {
        id: 'demo-10',
        name: 'Title_Deed_Property.pdf',
        size: 1572864,
        type: 'application/pdf',
        category: 'collateral-documents',
        documentType: 'title-deed',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 87
      },
      // KYC Documents
      {
        id: 'demo-11',
        name: 'Director_KYC_Priya_Sharma.pdf',
        size: 98304,
        type: 'application/pdf',
        category: 'kyc-documents',
        documentType: 'director-kyc',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      {
        id: 'demo-12',
        name: 'Aadhaar_Card_Director.pdf',
        size: 65536,
        type: 'application/pdf',
        category: 'kyc-documents',
        documentType: 'aadhaar',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 94
      },
      // Tax Documents
      {
        id: 'demo-13',
        name: 'GST_Returns_2023_2024.pdf',
        size: 786432,
        type: 'application/pdf',
        category: 'tax-documents',
        documentType: 'gst-returns',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      {
        id: 'demo-14',
        name: 'Income_Tax_Returns_2021_2023.pdf',
        size: 1048576,
        type: 'application/pdf',
        category: 'tax-documents',
        documentType: 'income-tax',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 89
      },
      // Credit & Debt Data
      {
        id: 'demo-15',
        name: 'Bank_Statements_July_Dec_2024.pdf',
        size: 1572864,
        type: 'application/pdf',
        category: 'credit-debt-data',
        documentType: 'bank-statements',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      {
        id: 'demo-16',
        name: 'Borrowing_Profile_Alpha_Tech.pdf',
        size: 524288,
        type: 'application/pdf',
        category: 'credit-debt-data',
        documentType: 'borrowing-profile',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 93
      },
      {
        id: 'demo-17',
        name: 'Credit_Bureau_Report_2024.pdf',
        size: 393216,
        type: 'application/pdf',
        category: 'credit-debt-data',
        documentType: 'credit-bureau',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      // Ownership Details
      {
        id: 'demo-18',
        name: 'Shareholding_Pattern_Alpha_Tech.pdf',
        size: 655360,
        type: 'application/pdf',
        category: 'ownership-details',
        documentType: 'shareholding',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 91
      },
      {
        id: 'demo-19',
        name: 'Promoter_Details_Complete.pdf',
        size: 851968,
        type: 'application/pdf',
        category: 'ownership-details',
        documentType: 'promoter-details',
        uploadedAt: new Date(),
        status: 'uploaded'
      },
      // Project Documents
      {
        id: 'demo-21',
        name: 'Business_Plan_Alpha_Technologies_2024.pdf',
        size: 1310720,
        type: 'application/pdf',
        category: 'project-documents',
        documentType: 'business-plan',
        uploadedAt: new Date(),
        status: 'ai-detected',
        aiConfidence: 96
      },
      {
        id: 'demo-22',
        name: 'Project_Report_Comprehensive_2024.pdf',
        size: 2097152,
        type: 'application/pdf',
        category: 'project-documents',
        documentType: 'project-report',
        uploadedAt: new Date(),
        status: 'uploaded'
      }
    ];
    
    setUploadedFiles(demoFiles);
  };

  // Load demo documents on component mount
  useEffect(() => {
    addDemoDocuments();
  }, []);

  // Simple case data based on caseId
  const caseData = caseId ? {
    id: caseId,
    customerName: caseId === 'CA1' ? 'Alpha Technologies Ltd' : 
                   caseId === 'CA2' ? 'Beta Solutions Pvt Ltd' : 
                   caseId === 'CA3' ? 'Gamma Industries' : 'Unknown Company',
    loanAmount: caseId === 'CA1' ? 75000000 : 
                 caseId === 'CA2' ? 50000000 : 
                 caseId === 'CA3' ? 100000000 : 0,
    loanType: caseId === 'CA1' ? '1️⃣ Term Loan' : 
               caseId === 'CA2' ? '2️⃣ Working Capital' : 
               caseId === 'CA3' ? '1️⃣ Term Loan' : 'Unknown',
    status: caseId === 'CA1' ? 'pending_approval' : 
             caseId === 'CA2' ? 'under_review' : 
             caseId === 'CA3' ? 'pending_approval' : 'unknown',
    riskScore: caseId === 'CA1' ? 72 : 
               caseId === 'CA2' ? 68 : 
               caseId === 'CA3' ? 78 : 0,
    assignedTo: caseId === 'CA1' ? 'Rajesh Kumar' : 
                 caseId === 'CA2' ? 'Priya Sharma' : 
                 caseId === 'CA3' ? 'Amit Patel' : 'Unassigned',
    documentsSubmitted: 0,
    documentsRequired: 12
  } : null;

  const handleFileUpload = (files: FileList | null, documentId: string, documentTitle: string) => {
    if (!files || files.length === 0) return;

    // Trigger card animation
    setAnimatingCard(documentId);
    setTimeout(() => setAnimatingCard(null), 600);

    const file = files[0];
    const newFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      category: documentSteps[currentStep].id,
      documentType: documentId,
      uploadedAt: new Date(),
      status: Math.random() > 0.5 ? 'ai-detected' : 'uploaded',
      aiConfidence: Math.random() > 0.5 ? Math.floor(Math.random() * 20) + 80 : undefined
    };

    setUploadedFiles(prev => {
      const filtered = prev.filter(f => f.documentType !== documentId);
      return [...filtered, newFile];
    });
  };

  const handleDragOver = (e: React.DragEvent, documentId: string) => {
    e.preventDefault();
    setDragActive(prev => ({ ...prev, [documentId]: true }));
  };

  const handleDragLeave = (e: React.DragEvent, documentId: string) => {
    e.preventDefault();
    setDragActive(prev => ({ ...prev, [documentId]: false }));
  };

  const handleDrop = (e: React.DragEvent, documentId: string, documentTitle: string) => {
    e.preventDefault();
    setDragActive(prev => ({ ...prev, [documentId]: false }));
    handleFileUpload(e.dataTransfer.files, documentId, documentTitle);
  };

  const removeFile = (documentId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.documentType !== documentId));
  };

  const getFileForDocument = (documentId: string) => {
    return uploadedFiles.find(f => f.documentType === documentId);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStepStatus = (stepIndex: number) => {
    if (stepIndex === currentStep) return 'active';
    if (stepIndex < currentStep) return 'completed';
    return 'pending';
  };

  const getRequiredDocumentsCount = () => {
    const step = documentSteps[currentStep];
    return step.documents.filter(doc => doc.required).length;
  };

  const getUploadedDocumentsCount = () => {
    const step = documentSteps[currentStep];
    return step.documents.filter(doc => getFileForDocument(doc.id)).length;
  };

  const canProceedToNext = () => {
    // Allow proceeding to next step without requiring document upload
    return true;
  };

  const getCompletionPercentage = () => {
    const totalRequired = documentSteps.slice(0, -1).reduce((acc, step) => 
      acc + step.documents.filter(doc => doc.required).length, 0
    );
    const totalUploaded = documentSteps.slice(0, -1).reduce((acc, step) => 
      acc + step.documents.filter(doc => doc.required && getFileForDocument(doc.id)).length, 0
    );
    return totalRequired > 0 ? Math.round((totalUploaded / totalRequired) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/dashboard')}
                className="text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Document Upload</h1>
                <p className="text-sm text-gray-600">
                  {caseId ? `Case ID: ${caseId}` : 'Upload required documents for analysis'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-sm transition-all duration-200 hover:scale-105">
                {getCompletionPercentage()}% Complete
              </Badge>
              <div className="flex items-center space-x-2 text-sm text-gray-600 transition-all duration-300">
                <Brain className="w-4 h-4 animate-pulse-slow" />
                <span>AI Assistance Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            {documentSteps.map((step, index) => {
              const status = getStepStatus(index);
              const Icon = step.icon;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 transform hover:scale-110 ${
                      status === 'active' 
                        ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-200' 
                        : status === 'completed'
                        ? 'border-green-600 bg-green-600 text-white shadow-lg shadow-green-200'
                        : 'border-gray-300 bg-white text-gray-400 hover:border-gray-400'
                    }`}>
                      {status === 'completed' ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-medium">{index + 1}</span>
                      )}
                    </div>
                    <span className={`mt-2 text-sm font-medium transition-all duration-200 ${
                      status === 'active' ? 'text-blue-600 font-semibold' : 
                      status === 'completed' ? 'text-green-600' : 'text-gray-400'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < documentSteps.length - 1 && (
                    <div className={`flex-1 h-px mx-4 transition-all duration-500 ${
                      status === 'completed' ? 'bg-green-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!caseId ? (
          /* No case selected message */
          <div className="flex items-center justify-center min-h-96">
            <Card className="max-w-md w-full transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Please Select a Case</h3>
                <p className="text-gray-600 mb-6">
                  Please go to the Case Management section and select a case to upload documents.
                </p>
                <Button
                  onClick={() => navigate('/dashboard/case-management')}
                  className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                >
                  Go to Case Management
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <>
            {/* Case Details Card */}
            {caseData && (
              <Card className="mb-6 border-blue-200 shadow-sm transition-all duration-300 hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900">Case Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Case ID</p>
                      <p className="text-lg font-bold text-gray-900">{caseData.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Customer</p>
                      <p className="text-lg font-bold text-gray-900">{caseData.customerName}</p>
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
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Documents Progress</p>
                      <p className="text-lg font-bold text-gray-900">
                        {caseData.documentsSubmitted}/{caseData.documentsRequired}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                    <div>
                      <p className="text-sm text-gray-600">Loan Type</p>
                      <p className="text-sm font-medium text-gray-900">{caseData.loanType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <Badge className={`text-xs font-medium px-2 py-1 ${
                        caseData.status === 'approved' ? 'bg-green-100 text-green-700 border-green-300' :
                        caseData.status === 'pending_approval' ? 'bg-yellow-100 text-yellow-700 border-yellow-300' :
                        caseData.status === 'under_review' ? 'bg-blue-100 text-blue-700 border-blue-300' :
                        'bg-gray-100 text-gray-700 border-gray-300'
                      }`}>
                        {caseData.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Risk Score</p>
                      <p className="text-sm font-medium text-gray-900">{caseData.riskScore}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Assigned To</p>
                      <p className="text-sm font-medium text-gray-900">{caseData.assignedTo}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep < documentSteps.length - 1 ? (
              <>
                {/* Step Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {React.createElement(documentSteps[currentStep].icon, { className: "w-6 h-6 mr-2 inline" })}
                        {documentSteps[currentStep].title}
                      </h2>
                      <p className="text-sm text-gray-600 mt-1">
                        Upload {getUploadedDocumentsCount()} of {getRequiredDocumentsCount()} required documents
                      </p>
                    </div>
                    <Badge variant={canProceedToNext() ? "default" : "secondary"}>
                      {canProceedToNext() ? "Ready to Proceed" : "Documents Missing"}
                    </Badge>
                  </div>
                </div>

                {/* Document Upload Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {documentSteps[currentStep].documents.map((doc) => {
                    const uploadedFile = getFileForDocument(doc.id);
                    const isDragActive = dragActive[doc.id];
                    
                    return (
                      <Card 
                        key={doc.id} 
                        className={`hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] ${
                          animatingCard === doc.id ? 'scale-105 shadow-xl border-blue-300' : ''
                        }`}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base font-medium">{doc.title}</CardTitle>
                            <div className="flex items-center space-x-2">
                              {uploadedFile?.status === 'ai-detected' && uploadedFile.aiConfidence && (
                                <Badge variant="secondary" className="text-xs">
                                  <Brain className="w-3 h-3 mr-1" />
                                  AI {uploadedFile.aiConfidence}%
                                </Badge>
                              )}
                              {uploadedFile ? (
                                <Badge variant="default" className="text-xs">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  {uploadedFile.status === 'ai-detected' ? 'AI Detected' : 'Uploaded'}
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="text-xs">
                                  {doc.required ? 'Required' : 'Optional'}
                                </Badge>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">{doc.description}</p>
                        </CardHeader>
                        
                        <CardContent>
                          {!uploadedFile ? (
                            <div
                              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 transform ${
                                isDragActive 
                                  ? 'border-blue-500 bg-blue-50 scale-[1.02] shadow-md' 
                                  : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                              }`}
                              onDragOver={(e) => handleDragOver(e, doc.id)}
                              onDragLeave={(e) => handleDragLeave(e, doc.id)}
                              onDrop={(e) => handleDrop(e, doc.id, doc.title)}
                            >
                              <Upload className="w-8 h-8 mx-auto mb-3 text-gray-400" />
                              <p className="text-sm text-gray-600 mb-2">
                                Drag and drop your file here, or
                              </p>
                              <input
                                type="file"
                                id={`file-${doc.id}`}
                                className="hidden"
                                accept=".pdf,.xlsx,.xls,.csv"
                                aria-label={`Upload ${doc.title} document`}
                                title={`Upload ${doc.title} document (PDF, Excel, CSV)`}
                                onChange={(e) => handleFileUpload(e.target.files, doc.id, doc.title)}
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => document.getElementById(`file-${doc.id}`)?.click()}
                                aria-label={`Browse files to upload ${doc.title} document`}
                                className="transition-all duration-200 hover:scale-105 hover:shadow-sm"
                              >
                                Browse Files
                              </Button>
                              <p className="text-xs text-gray-500 mt-3">
                                Accepted formats: PDF, Excel, CSV
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-3 animate-fadeIn">
                              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg transition-all duration-300 hover:bg-gray-100">
                                <div className="flex items-center space-x-3">
                                  <FileText className="w-8 h-8 text-blue-600" />
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">{uploadedFile.name}</p>
                                    <p className="text-xs text-gray-600">
                                      {formatFileSize(uploadedFile.size)} • {uploadedFile.uploadedAt.toLocaleTimeString()}
                                    </p>
                                    {uploadedFile.status === 'ai-detected' && uploadedFile.aiConfidence && (
                                      <p className="text-xs text-blue-600 mt-1">
                                        <Brain className="w-3 h-3 inline mr-1" />
                                        AI detected {doc.title} – {uploadedFile.aiConfidence}% confidence
                                      </p>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-gray-600 hover:text-gray-900"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-gray-600 hover:text-gray-900"
                                    onClick={() => document.getElementById(`file-${doc.id}`)?.click()}
                                  >
                                    <Replace className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-red-600 hover:text-red-700"
                                    onClick={() => removeFile(doc.id)}
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </>
            ) : (
              /* Review & Submit Step */
              <div className="max-w-4xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-center">
                      <CheckCircle className="w-8 h-8 text-green-600 mr-2 inline" />
                      Review & Submit
                    </CardTitle>
                    <p className="text-center text-gray-600">
                      Review all uploaded documents before submitting for AI analysis
                    </p>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    {documentSteps.slice(0, -1).map((step) => (
                      <div key={step.id} className="border-b border-gray-200 pb-4 last:border-0">
                        <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                          {React.createElement(step.icon, { className: "w-5 h-5 mr-2" })}
                          {step.title}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {step.documents.map((doc) => {
                            const uploadedFile = getFileForDocument(doc.id);
                            return (
                              <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  {uploadedFile ? (
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                  ) : (
                                    <AlertCircle className="w-5 h-5 text-red-600" />
                                  )}
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                                    <p className="text-xs text-gray-600">
                                      {uploadedFile ? uploadedFile.name : 'Not uploaded'}
                                    </p>
                                  </div>
                                </div>
                                {uploadedFile && (
                                  <Badge variant="secondary" className="text-xs">
                                    {uploadedFile.status === 'ai-detected' ? 'AI Detected' : 'Uploaded'}
                                  </Badge>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                    
                    <div className="pt-6">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                        <div className="flex items-center space-x-2 text-blue-800">
                          <Brain className="w-5 h-5" />
                          <span className="font-medium">AI Analysis Ready</span>
                        </div>
                        <p className="text-sm text-blue-700 mt-1">
                          Your documents will be analyzed using advanced AI for risk assessment and compliance checking.
                        </p>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button
                          size="lg"
                          className="bg-blue-600 hover:bg-blue-700 text-white px-8"
                          onClick={() => navigate('/dashboard')}
                        >
                          Submit for AI Analysis
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Navigation Buttons */}
            {currentStep < documentSteps.length - 1 && (
              <div className="flex justify-between items-center mt-8">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous Step
                </Button>
                
                <Button
                  onClick={() => setCurrentStep(prev => Math.min(documentSteps.length - 1, prev + 1))}
                  disabled={!canProceedToNext()}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Next Step
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
