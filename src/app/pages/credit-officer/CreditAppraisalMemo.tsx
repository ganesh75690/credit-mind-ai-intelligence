import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  ArrowLeft,
  Download,
  Edit,
  Save,
  Send,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  X,
  DollarSign,
  Building,
  Users,
  Shield,
  FileText,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Brain,
  Eye,
  Calendar,
  Briefcase,
  Award,
  Scale,
  Clock,
  Star,
  ChevronRight,
  Info,
  AlertCircle,
  FolderOpen,
  UserCheck,
  MapPin,
  Phone,
  Mail,
  Globe,
  CreditCard
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';

const financialData = [
  { year: '2021', revenue: 450, profit: 45, ebitda: 78 },
  { year: '2022', revenue: 520, profit: 58, ebitda: 92 },
  { year: '2023', revenue: 680, profit: 82, ebitda: 125 },
  { year: '2024', revenue: 850, profit: 105, ebitda: 156 }
];

const balanceSheetData = [
  { category: 'Assets', value: 1200 },
  { category: 'Liabilities', value: 480 },
  { category: 'Net Worth', value: 720 }
];

const cashFlowData = [
  { month: 'Jan', flow: 45 },
  { month: 'Feb', flow: 52 },
  { month: 'Mar', flow: 48 },
  { month: 'Apr', flow: 65 },
  { month: 'May', flow: 58 },
  { month: 'Jun', flow: 72 }
];

const riskData = [
  { name: 'Risk Score', value: 35, fill: '#10B981' }
];

const COLORS = ['#0A2463', '#0891B2', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];

export default function CreditAppraisalMemo() {
  const navigate = useNavigate();
  const { caseId } = useParams();
  const [analystNotes, setAnalystNotes] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Case details data
  const caseDetails = {
    caseId: caseId || 'CA2024-0842',
    applicationDate: '2024-03-01',
    lastUpdated: '2024-03-15',
    assignedOfficer: 'Rajesh Kumar',
    branch: 'Mumbai Main Branch',
    priority: 'High',
    status: 'Under Review',
    documentsUploaded: 18,
    documentsVerified: 16,
    aiScore: 85,
    recommendedAmount: 75,
    requestedAmount: 85
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => navigate(-1)}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-[#0A2463]">Credit Appraisal Memo (CAM)</h1>
                  <p className="text-sm text-gray-600">AI-Powered Credit Decision Report</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                  <Brain className="w-3 h-3 mr-1" />
                  CreditMind AI
                </Badge>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Analysis Complete
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* 1. Executive Summary */}
          <Card className="border-l-4 border-l-[#0A2463] shadow-lg">
            <CardHeader className="bg-gradient-to-r from-[#0A2463] to-[#0891B2] text-white">
              <CardTitle className="text-xl font-semibold flex items-center gap-2">
                <Star className="w-5 h-5" />
                Executive Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Company Name</p>
                  <p className="text-lg font-semibold text-gray-900">TechNova Solutions Pvt Ltd</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Loan Type</p>
                  <p className="text-lg font-semibold text-gray-900">Working Capital Facility</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Loan Amount Requested</p>
                  <p className="text-lg font-semibold text-gray-900">₹85 Crore</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Recommended Amount</p>
                  <p className="text-lg font-semibold text-gray-900">₹75 Crore</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Risk Rating</p>
                  <Badge className="bg-green-100 text-green-800 border-green-200">Low Risk</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Final Recommendation</p>
                  <Badge className="bg-green-100 text-green-800 border-green-200 text-base px-3 py-1">
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    APPROVE
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Case Details */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <FolderOpen className="w-5 h-5" />
                Case Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Case ID</p>
                  <p className="font-semibold text-gray-900">{caseDetails.caseId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Application Date</p>
                  <p className="font-semibold text-gray-900">{caseDetails.applicationDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Last Updated</p>
                  <p className="font-semibold text-gray-900">{caseDetails.lastUpdated}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Priority</p>
                  <Badge className={`${
                    caseDetails.priority === 'High' ? 'bg-red-100 text-red-800 border-red-200' :
                    caseDetails.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                    'bg-green-100 text-green-800 border-green-200'
                  }`}>
                    {caseDetails.priority}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Assigned Officer</p>
                  <p className="font-semibold text-gray-900">{caseDetails.assignedOfficer}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Branch</p>
                  <p className="font-semibold text-gray-900">{caseDetails.branch}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Status</p>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    {caseDetails.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">AI Score</p>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900">{caseDetails.aiScore}/100</p>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${caseDetails.aiScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Document Status */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Document Status
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-3 bg-white rounded border">
                    <div className="flex items-center gap-2">
                      <FolderOpen className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">Documents Uploaded</span>
                    </div>
                    <span className="font-semibold text-gray-900">{caseDetails.documentsUploaded}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded border">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-gray-700">Documents Verified</span>
                    </div>
                    <span className="font-semibold text-green-600">{caseDetails.documentsVerified}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded border">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm text-gray-700">Pending</span>
                    </div>
                    <span className="font-semibold text-yellow-600">
                      {caseDetails.documentsUploaded - caseDetails.documentsVerified}
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Contact Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-600">Phone</p>
                      <p className="text-sm font-medium text-gray-900">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-600">Email</p>
                      <p className="text-sm font-medium text-gray-900">contact@technova.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-600">Address</p>
                      <p className="text-sm font-medium text-gray-900">Mumbai, Maharashtra</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-600">Website</p>
                      <p className="text-sm font-medium text-gray-900">www.technova.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 2. Borrower Profile */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Building className="w-5 h-5" />
                Borrower Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Company Name</p>
                    <p className="font-medium text-gray-900">TechNova Solutions Pvt Ltd</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Industry / Sector</p>
                    <p className="font-medium text-gray-900">Information Technology - SaaS</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Year of Incorporation</p>
                    <p className="font-medium text-gray-900">2015</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Business Description</p>
                    <p className="text-sm text-gray-900">Leading provider of enterprise cloud solutions and AI-driven business analytics platforms.</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Key Products / Services</p>
                    <p className="text-sm text-gray-900">Cloud ERP, Business Intelligence, AI Analytics, Digital Transformation Consulting</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 3. Promoter & Management Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Users className="w-5 h-5" />
                Promoter & Management Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Promoter Name</p>
                  <p className="font-medium text-gray-900">Mr. Rajesh Kumar Sharma</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Experience</p>
                  <p className="font-medium text-gray-900">25+ years in Technology & Finance</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Ownership Structure</p>
                  <p className="font-medium text-gray-900">Promoter: 68% | Institutional: 22% | Public: 10%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Management Quality</p>
                  <Badge className="bg-green-100 text-green-800 border-green-200">Excellent</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Background Risk Indicators</p>
                  <Badge className="bg-green-100 text-green-800 border-green-200">Clear</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 4. Financial Performance Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Financial Performance Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-600 mb-1">Revenue (2024)</p>
                  <p className="text-2xl font-bold text-blue-900">₹850 Cr</p>
                  <p className="text-xs text-green-600">↑ 25% YoY</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-green-600 mb-1">Net Profit (2024)</p>
                  <p className="text-2xl font-bold text-green-900">₹105 Cr</p>
                  <p className="text-xs text-green-600">↑ 28% YoY</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm text-purple-600 mb-1">EBITDA (2024)</p>
                  <p className="text-2xl font-bold text-purple-900">₹156 Cr</p>
                  <p className="text-xs text-green-600">↑ 25% YoY</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm text-orange-600 mb-1">PAT Margin</p>
                  <p className="text-2xl font-bold text-orange-900">12.4%</p>
                  <p className="text-xs text-green-600">↑ 0.8% YoY</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={financialData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#0A2463" strokeWidth={2} name="Revenue" />
                  <Line type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2} name="Net Profit" />
                  <Line type="monotone" dataKey="ebitda" stroke="#F59E0B" strokeWidth={2} name="EBITDA" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* 5. Balance Sheet & Capital Structure */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Balance Sheet & Capital Structure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="grid grid-cols-1 gap-4 mb-6">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm text-gray-600">Total Assets</span>
                      <span className="font-semibold text-gray-900">₹1,200 Cr</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm text-gray-600">Total Liabilities</span>
                      <span className="font-semibold text-gray-900">₹480 Cr</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm text-gray-600">Net Worth</span>
                      <span className="font-semibold text-gray-900">₹720 Cr</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm text-gray-600">Debt-to-Equity Ratio</span>
                      <span className="font-semibold text-green-600">0.67:1</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm text-gray-600">Current Ratio</span>
                      <span className="font-semibold text-green-600">2.8:1</span>
                    </div>
                  </div>
                </div>
                <div>
                  <ResponsiveContainer width="100%" height={250}>
                    <RePieChart>
                      <Pie
                        data={balanceSheetData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, value }) => `${category}: ₹${value}Cr`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {balanceSheetData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 6. Cash Flow & Repayment Capacity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Cash Flow & Repayment Capacity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-600 mb-1">Operating Cash Flow (Annual)</p>
                    <p className="text-xl font-bold text-green-900">₹186 Cr</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-600 mb-1">Free Cash Flow (Annual)</p>
                    <p className="text-xl font-bold text-blue-900">₹142 Cr</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-purple-600 mb-1">Debt Servicing Capacity</p>
                    <p className="text-xl font-bold text-purple-900">3.2x</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm text-orange-600 mb-1">Interest Coverage Ratio</p>
                    <p className="text-xl font-bold text-orange-900">8.5x</p>
                  </div>
                </div>
                <div>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={cashFlowData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="flow" fill="#0A2463" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 7. Borrowing & Credit Profile */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Borrowing & Credit Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Existing Loans</p>
                  <p className="font-semibold text-gray-900">₹320 Cr</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Debt Exposure</p>
                  <p className="font-semibold text-gray-900">₹395 Cr</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Repayment History</p>
                  <Badge className="bg-green-100 text-green-800 border-green-200">Excellent</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Credit Rating</p>
                  <p className="font-semibold text-gray-900">AAA-</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Credit Bureau Score</p>
                  <p className="font-semibold text-gray-900">815</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Banking Relationships</p>
                  <p className="font-semibold text-gray-900">12 Banks</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 8. Collateral & Security Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Award className="w-5 h-5" />
                Collateral & Security Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Collateral Type</p>
                  <p className="font-semibold text-gray-900">Commercial Property</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Collateral Value</p>
                  <p className="font-semibold text-gray-900">₹125 Cr</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Coverage Ratio</p>
                  <p className="font-semibold text-green-600">1.67x</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Security Strength</p>
                  <Badge className="bg-green-100 text-green-800 border-green-200">Strong</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 9. External Intelligence & Market Risk */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Brain className="w-5 h-5" />
                External Intelligence & Market Risk (AI Research)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 rounded-lg border-l-4 border-l-green-500 bg-green-50">
                    <p className="text-sm font-semibold text-green-800 mb-1">Sector Risk</p>
                    <p className="text-sm text-gray-700">IT Sector showing strong growth, low volatility</p>
                  </div>
                  <div className="p-4 rounded-lg border-l-4 border-l-blue-500 bg-blue-50">
                    <p className="text-sm font-semibold text-blue-800 mb-1">Market Conditions</p>
                    <p className="text-sm text-gray-700">Favorable market conditions for SaaS businesses</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg border-l-4 border-l-green-500 bg-green-50">
                    <p className="text-sm font-semibold text-green-800 mb-1">Legal / Litigation Status</p>
                    <p className="text-sm text-gray-700">No pending litigations or regulatory issues</p>
                  </div>
                  <div className="p-4 rounded-lg border-l-4 border-l-yellow-500 bg-yellow-50">
                    <p className="text-sm font-semibold text-yellow-800 mb-1">Regulatory Risk Signals</p>
                    <p className="text-sm text-gray-700">Minor compliance observations, no major risks</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 10. AI Risk Assessment Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Target className="w-5 h-5" />
                AI Risk Assessment Panel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width={250} height={250}>
                    <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={riskData}>
                      <RadialBar dataKey="value" cornerRadius={10} fill="#10B981" />
                      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-3xl font-bold">
                        35
                      </text>
                      <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" className="text-sm text-gray-600">
                        Risk Score
                      </text>
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-600 mb-1">Risk Category</p>
                    <p className="text-xl font-bold text-green-900">Low Risk</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-600 mb-1">Default Probability</p>
                    <p className="text-xl font-bold text-blue-900">2.3%</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm text-orange-600 mb-1">Key Risk Drivers</p>
                    <ul className="text-sm text-gray-700 mt-2 space-y-1">
                      <li>• Market concentration risk</li>
                      <li>• Technology disruption potential</li>
                      <li>• Foreign exchange exposure</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 11. SWOT Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Brain className="w-5 h-5" />
                SWOT Analysis (AI Generated)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="font-semibold text-green-800 mb-2">Strengths</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Strong market position in SaaS</li>
                      <li>• Consistent revenue growth (&gt;25% CAGR)</li>
                      <li>• High customer retention rate (92%)</li>
                      <li>• Robust technology platform</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg">
                    <p className="font-semibold text-red-800 mb-2">Weaknesses</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• High customer concentration</li>
                      <li>• Limited geographic diversification</li>
                      <li>• Dependence on key personnel</li>
                    </ul>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="font-semibold text-blue-800 mb-2">Opportunities</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Growing digital transformation market</li>
                      <li>• International expansion potential</li>
                      <li>• AI/ML integration opportunities</li>
                      <li>• Strategic acquisition targets</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="font-semibold text-orange-800 mb-2">Threats</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Intense competition from global players</li>
                      <li>• Rapid technology changes</li>
                      <li>• Regulatory compliance costs</li>
                      <li>• Economic slowdown impact</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 12. AI Explainability Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Info className="w-5 h-5" />
                AI Explainability Section
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-l-green-500">
                  <p className="font-semibold text-green-800 mb-2">Decision: APPROVE</p>
                  <p className="text-sm text-gray-700">Based on comprehensive analysis, the AI recommends approval of ₹75 Crore working capital facility.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      Key Positive Factors
                    </p>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>Strong financial performance with consistent profitability</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>Excellent debt servicing capacity (3.2x coverage)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>Robust cash flow generation and liquidity position</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>Strong management team with proven track record</span>
                    </li>
                    </ul>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-600" />
                      Key Negative Factors
                    </p>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">•</span>
                        <span>High customer concentration (top 5 clients: 65%)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">•</span>
                        <span>Increasing competitive pressure in SaaS market</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">•</span>
                        <span>Technology disruption risk from emerging platforms</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="font-semibold text-blue-800 mb-2">Decision Justification</p>
                  <p className="text-sm text-gray-700">
                    The approval recommendation is based on the company's strong financial fundamentals, consistent growth trajectory, 
                    and excellent cash flow generation. While there are concentration risks, the overall credit profile remains strong 
                    with adequate collateral coverage and low default probability. The recommended amount of ₹75 Crore (vs requested 
                    ₹85 Crore) provides a conservative approach while meeting the company's genuine working capital requirements.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 13. Final Recommendation Panel */}
          <Card className="border-l-4 border-l-green-500 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
              <CardTitle className="text-xl font-semibold flex items-center gap-2">
                <Award className="w-6 h-6" />
                Final Recommendation
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="p-4 bg-green-50 rounded-lg text-center">
                  <p className="text-sm text-green-600 mb-1">Approved Loan Amount</p>
                  <p className="text-2xl font-bold text-green-900">₹75 Cr</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <p className="text-sm text-blue-600 mb-1">Recommended Interest Rate</p>
                  <p className="text-2xl font-bold text-blue-900">9.5%</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg text-center">
                  <p className="text-sm text-purple-600 mb-1">Loan Tenure</p>
                  <p className="text-2xl font-bold text-purple-900">5 Years</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg text-center">
                  <p className="text-sm text-orange-600 mb-1">Final Decision</p>
                  <Badge className="bg-green-100 text-green-800 border-green-200 text-base px-3 py-1">
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    APPROVE
                  </Badge>
                </div>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800 mb-2">Special Conditions</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Quarterly financial statements to be submitted</li>
                  <li>• Debt service coverage ratio to be maintained above 2.5x</li>
                  <li>• No additional borrowing without bank approval</li>
                  <li>• Annual audit by reputed CA firm</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* 14. Analyst Notes & Remarks */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#0A2463] flex items-center gap-2">
                <Edit className="w-5 h-5" />
                Analyst Notes & Remarks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Credit Analyst Comments</label>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setIsEditing(!isEditing)}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      {isEditing ? 'Save' : 'Edit'}
                    </Button>
                  </div>
                  <textarea
                    value={analystNotes}
                    onChange={(e) => setAnalystNotes(e.target.value)}
                    disabled={!isEditing}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2463] disabled:bg-gray-50"
                    rows={4}
                    placeholder="Enter analyst observations and additional notes..."
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <p className="font-semibold text-yellow-800 mb-2">Risk Observations</p>
                    <p className="text-sm text-gray-700">
                      Monitor customer concentration metrics closely. Recommend diversification strategy implementation within 18 months.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="font-semibold text-blue-800 mb-2">Additional Notes</p>
                    <p className="text-sm text-gray-700">
                      Company shows strong potential for international expansion. Consider future financing for growth capital.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 15. Action Controls */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-[#0A2463] hover:bg-[#0891B2] text-white px-6 py-3">
                  <Download className="w-4 h-4 mr-2" />
                  Download CAM Report (PDF)
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3">
                  <Send className="w-4 h-4 mr-2" />
                  Submit for Approval
                </Button>
                <Button variant="outline" className="border-[#0A2463] text-[#0A2463] hover:bg-[#0A2463] hover:text-white px-6 py-3">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
