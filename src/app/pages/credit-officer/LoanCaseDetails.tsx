import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  ArrowLeft,
  Building2,
  Users,
  Calendar,
  FileText,
  Briefcase,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  Mail,
  Shield,
  CreditCard,
  PiggyBank,
  BarChart3,
  Target,
  Award,
  User,
  Building,
  Globe,
  Edit,
  Save,
  X,
  Upload,
  Brain
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

// Mock case data
const mockCaseData = {
  id: 'APP-2024-001',
  sourceSystem: 'Bank LOS',
  applicationDate: '2024-01-15',
  receivedDate: '2024-01-15',
  status: 'in_progress',
  processingStage: 'AI Processing',
  assignedAnalyst: 'Rajesh Kumar',
  assignedBranch: 'Mumbai - Corporate Branch',
  relationshipManager: 'Anita Desai',
  priorityLevel: 'medium',
  lastUpdated: '2024-01-15 14:30:00',
  
  // Company Information
  companyName: 'Global Manufacturing Corp',
  cin: 'U74999MH2019PLC123456',
  pan: 'AAACG1234C',
  businessConstitution: 'Private Limited Company',
  industrySector: 'Manufacturing',
  subSector: 'Heavy Machinery',
  yearOfIncorporation: '2019',
  registeredAddress: '123, Industrial Area, MIDC, Mumbai, Maharashtra - 400070',
  operatingAddress: '123, Industrial Area, MIDC, Mumbai, Maharashtra - 400070',
  city: 'Mumbai',
  state: 'Maharashtra',
  country: 'India',
  
  // Promoter Information
  promoterName: 'Amit Patel',
  promoterPan: 'AAAPP1234F',
  promoterShareholding: '67%',
  promoterExperience: '15+ years in manufacturing',
  directorNames: ['Amit Patel', 'Rahul Sharma', 'Priya Nair'],
  keyManagement: ['Amit Patel (MD)', 'Rahul Sharma (CFO)', 'Priya Nair (COO)'],
  managementBackground: 'Experienced team with strong manufacturing and finance background',
  
  // Contact Information
  primaryContactPerson: 'Amit Patel',
  primaryContactPhone: '+91-9876543210',
  primaryContactEmail: 'amit.patel@globalmanufacturing.com',
  secondaryContactPerson: 'Rahul Sharma',
  secondaryContactPhone: '+91-9876543211',
  secondaryContactEmail: 'rahul.sharma@globalmanufacturing.com',
  companyWebsite: 'www.globalmanufacturing.com',
  companyPhone: '+91-22-12345678',
  companyEmail: 'info@globalmanufacturing.com',
  mailingAddress: '123, Industrial Area, MIDC, Mumbai, Maharashtra - 400070',
  communicationPreference: 'Email',
  
  // Loan Request Details
  loanType: 'Term Loan',
  loanCategory: 'Working Capital Finance',
  loanAmount: 25000000,
  loanTenure: '36 months',
  loanPurpose: 'Working capital requirements for expansion',
  collateralAvailable: 'Yes',
  collateralType: 'Immovable Property',
  processingBranch: 'Mumbai - Corporate Branch',
  applicationChannel: 'Branch',
  
  // Financial Snapshot
  annualRevenue: 150000000,
  netProfit: 12000000,
  ebitda: 25000000,
  totalAssets: 80000000,
  totalLiabilities: 35000000,
  netWorth: 45000000,
  existingBorrowings: 15000000,
  workingCapital: 20000000,
  cashFlow: 'Positive',
  
  // Banking Relationship
  primaryBank: 'State Bank of India',
  existingAccounts: ['Current Account', 'OD Account'],
  existingLenders: ['State Bank of India', 'HDFC Bank'],
  creditRating: 'BBB+',
  creditBureauScore: 750,
  creditBureauAgency: 'CIBIL',
  repaymentHistory: 'Good - No defaults',
  
  // Risk Overview
  riskCategory: 'Medium Risk',
  debtExposure: 'Moderate',
  creditUtilization: '65%',
  sectorRisk: 'Medium',
  complianceStatus: 'Compliant'
};

export default function LoanCaseDetails() {
  const navigate = useNavigate();
  const { caseId } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(mockCaseData);
  const [activeSection, setActiveSection] = useState('case-info');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      currencyDisplay: 'symbol'
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-300';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'attention_needed': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Save logic here
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(mockCaseData);
    setIsEditing(false);
  };

  // Section navigation data
  const sections = [
    { id: 'case-info', name: 'Case Information', icon: FileText },
    { id: 'company-info', name: 'Company Info', icon: Building2 },
    { id: 'promoter-info', name: 'Promoter Info', icon: Users },
    { id: 'contact-info', name: 'Contact Info', icon: Phone },
    { id: 'loan-details', name: 'Loan Details', icon: Briefcase },
    { id: 'financial', name: 'Financial', icon: BarChart3 },
    { id: 'banking', name: 'Banking', icon: CreditCard },
    { id: 'risk', name: 'Risk Overview', icon: Shield }
  ];

  // Scroll to section function
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // If no caseId is provided, show selection message
  if (!caseId) {
    return (
      <PageTransition animation="slide-bottom">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate('/dashboard/case-management')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Cases
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Briefcase className="w-8 h-8 text-blue-600" />
                  Loan Case Details
                </h1>
                <p className="text-gray-600 mt-1">Select any loan case to view from case management</p>
              </div>
            </div>
          </div>

          {/* Section Navigation Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex flex-wrap gap-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <Button
                    key={section.id}
                    variant={activeSection === section.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => scrollToSection(section.id)}
                    className={`flex items-center gap-2 ${
                      activeSection === section.id 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {section.name}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Selection Message */}
          <Card className="bg-white border border-gray-200 shadow-sm">
            <CardContent className="p-12 text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No Case Selected</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Please select a loan case from the Case Management page to view detailed information.
              </p>
              <Button 
                onClick={() => navigate('/dashboard/case-management')}
                className="flex items-center gap-2"
              >
                <Briefcase className="w-4 h-4" />
                Go to Case Management
              </Button>
            </CardContent>
          </Card>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate('/dashboard/case-management')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Cases
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Briefcase className="w-8 h-8 text-blue-600" />
                  Loan Case Details
                </h1>
                <p className="text-gray-600 mt-1">Application ID: {formData.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {!isEditing ? (
                <Button 
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit Case
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    onClick={handleCancel}
                    className="flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSave}
                    className="flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </Button>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge className={getStatusColor(formData.status)}>
              {formData.status.replace('_', ' ').toUpperCase()}
            </Badge>
            <Badge className={getPriorityColor(formData.priorityLevel)}>
              {formData.priorityLevel.toUpperCase()} PRIORITY
            </Badge>
            <span className="text-sm text-gray-600">
              Last Updated: {formData.lastUpdated}
            </span>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-wrap gap-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Button
                  key={section.id}
                  variant={activeSection === section.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => scrollToSection(section.id)}
                  className={`flex items-center gap-2 ${
                    activeSection === section.id 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {section.name}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Action Controls */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-wrap gap-3">
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={() => navigate(`/dashboard/documents/${caseId}`)}
            >
              <FileText className="w-4 h-4" />
              View Uploaded Documents
            </Button>
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={() => navigate(`/dashboard/documents/${caseId}`)}
            >
              <Upload className="w-4 h-4" />
              Proceed to Document Upload
            </Button>
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={() => navigate(`/dashboard/ai-processing/${caseId}`)}
            >
              <Brain className="w-4 h-4" />
              Start AI Processing
            </Button>
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={() => navigate('/dashboard/case-management')}
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Case Management
            </Button>
          </div>
        </div>

        {/* 1️⃣ Case Information */}
        <Card id="case-info" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              1️⃣ Case Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Application ID</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.id}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Application Source System</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.sourceSystem}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Application Date</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.applicationDate}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Application Received Date</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.receivedDate}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Case Status</Label>
                <div className="mt-1">
                  <Badge className={getStatusColor(formData.status)}>
                    {formData.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Current Processing Stage</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.processingStage}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Assigned Credit Analyst</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.assignedAnalyst}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Assigned Branch</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.assignedBranch}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Relationship Manager</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.relationshipManager}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Priority Level</Label>
                <div className="mt-1">
                  <Badge className={getPriorityColor(formData.priorityLevel)}>
                    {formData.priorityLevel.toUpperCase()}
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Last Updated Timestamp</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.lastUpdated}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2️⃣ Borrower / Company Information */}
        <Card id="company-info" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              2️⃣ Borrower / Company Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Company Name</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.companyName}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Corporate Identification Number (CIN)</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.cin}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Permanent Account Number (PAN)</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.pan}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Business Constitution Type</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.businessConstitution}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Industry Sector</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.industrySector}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Sub-Sector</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.subSector}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Year of Incorporation</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.yearOfIncorporation}</p>
              </div>
              <div className="lg:col-span-2">
                <Label className="text-sm font-medium text-gray-700">Registered Address</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.registeredAddress}</p>
              </div>
              <div className="lg:col-span-2">
                <Label className="text-sm font-medium text-gray-700">Business Operating Address</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.operatingAddress}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">City</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.city}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">State</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.state}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Country</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.country}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3️⃣ Promoter / Management Information */}
        <Card id="promoter-info" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              3️⃣ Promoter / Management Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Promoter Name</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.promoterName}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Promoter PAN</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.promoterPan}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Promoter Shareholding Percentage</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.promoterShareholding}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Promoter Experience</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.promoterExperience}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Director Names</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.directorNames.join(', ')}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Key Management Personnel</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.keyManagement.join(', ')}</p>
              </div>
              <div className="lg:col-span-3">
                <Label className="text-sm font-medium text-gray-700">Management Background Summary</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.managementBackground}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card id="contact-info" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Phone className="w-5 h-5 text-blue-600" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Primary Contact Person</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.primaryContactPerson}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Primary Contact Phone</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.primaryContactPhone}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Primary Contact Email</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.primaryContactEmail}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Secondary Contact Person</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.secondaryContactPerson}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Secondary Contact Phone</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.secondaryContactPhone}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Secondary Contact Email</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.secondaryContactEmail}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Company Website</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.companyWebsite}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Company Phone</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.companyPhone}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Company Email</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.companyEmail}</p>
              </div>
              <div className="lg:col-span-2">
                <Label className="text-sm font-medium text-gray-700">Mailing Address</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.mailingAddress}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Communication Preference</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.communicationPreference}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4️⃣ Loan Request Details */}
        <Card id="loan-details" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              4️⃣ Loan Request Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Loan Type</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.loanType}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Loan Product Category</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.loanCategory}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Loan Amount Requested</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.loanAmount)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Loan Tenure</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.loanTenure}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Purpose of Loan</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.loanPurpose}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Collateral Availability</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.collateralAvailable}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Collateral Type</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.collateralType}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Branch Processing the Loan</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.processingBranch}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Loan Application Channel</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.applicationChannel}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 5️⃣ Financial Snapshot */}
        <Card id="financial" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              5️⃣ Financial Snapshot
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Annual Revenue</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.annualRevenue)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Net Profit</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.netProfit)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">EBITDA</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.ebitda)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Total Assets</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.totalAssets)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Total Liabilities</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.totalLiabilities)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Net Worth</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.netWorth)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Existing Borrowings</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.existingBorrowings)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Working Capital Position</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formatCurrency(formData.workingCapital)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Cash Flow Status</Label>
                <div className="mt-1">
                  <Badge className={formData.cashFlow === 'Positive' ? 'bg-green-100 text-green-800 border-green-300' : 'bg-red-100 text-red-800 border-red-300'}>
                    {formData.cashFlow}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 6️⃣ Banking Relationship Information */}
        <Card id="banking" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-600" />
              6️⃣ Banking Relationship Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Primary Banking Relationship</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.primaryBank}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Existing Bank Accounts</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.existingAccounts.join(', ')}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Existing Lending Institutions</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.existingLenders.join(', ')}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Credit Rating (if available)</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.creditRating}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Credit Bureau Score</Label>
                <p className="text-sm text-gray-900 mt-1 font-semibold">{formData.creditBureauScore}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Credit Bureau Agency</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.creditBureauAgency}</p>
              </div>
              <div className="lg:col-span-3">
                <Label className="text-sm font-medium text-gray-700">Past Loan Repayment History</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.repaymentHistory}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 7️⃣ Risk Overview (Initial Bank Data) */}
        <Card id="risk" className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              7️⃣ Risk Overview (Initial Bank Data)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Preliminary Risk Category</Label>
                <div className="mt-1">
                  <Badge className={formData.riskCategory === 'Low Risk' ? 'bg-green-100 text-green-800 border-green-300' : formData.riskCategory === 'Medium Risk' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' : 'bg-red-100 text-red-800 border-red-300'}>
                    {formData.riskCategory}
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Existing Debt Exposure</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.debtExposure}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Credit Utilization Level</Label>
                <p className="text-sm text-gray-900 mt-1">{formData.creditUtilization}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Sector Risk Category</Label>
                <div className="mt-1">
                  <Badge className={formData.sectorRisk === 'Low' ? 'bg-green-100 text-green-800 border-green-300' : formData.sectorRisk === 'Medium' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' : 'bg-red-100 text-red-800 border-red-300'}>
                    {formData.sectorRisk}
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Compliance Status</Label>
                <div className="mt-1">
                  <Badge className={formData.complianceStatus === 'Compliant' ? 'bg-green-100 text-green-800 border-green-300' : 'bg-red-100 text-red-800 border-red-300'}>
                    {formData.complianceStatus}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
