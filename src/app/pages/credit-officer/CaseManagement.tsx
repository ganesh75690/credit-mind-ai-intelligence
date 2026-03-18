import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  Eye, 
  FileText, 
  TrendingUp,
  Building2,
  Users,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  ChevronRight,
  Briefcase
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

// Mock data for enterprise banking cases
const mockCases = [
  {
    id: 'APP-2024-001',
    companyName: 'Global Manufacturing Corp',
    customerName: 'Amit Patel',
    sector: 'Manufacturing',
    industry: 'Heavy Machinery',
    loanAmount: 25000000,
    loanType: 'Term Loan',
    sourceSystem: 'Bank LOS',
    assignedAnalyst: 'Rajesh Kumar',
    documentStatus: 'complete',
    processingStage: 'AI Processing',
    caseStatus: 'in_progress',
    riskLevel: 'medium',
    applicationDate: '2024-01-15',
    expectedCompletion: '2024-01-25'
  },
  {
    id: 'APP-2024-002',
    companyName: 'TechStart Solutions Ltd',
    customerName: 'Neha Reddy',
    sector: 'Technology',
    industry: 'Software Development',
    loanAmount: 15000000,
    loanType: 'Working Capital',
    sourceSystem: 'Branch System',
    assignedAnalyst: 'Priya Sharma',
    documentStatus: 'pending',
    processingStage: 'Documents Upload',
    caseStatus: 'pending',
    riskLevel: 'high',
    applicationDate: '2024-01-16',
    expectedCompletion: '2024-01-28'
  },
  {
    id: 'APP-2024-003',
    companyName: 'Metro Retail Chain',
    customerName: 'Vikram Singh',
    sector: 'Retail',
    industry: 'Consumer Goods',
    loanAmount: 35000000,
    loanType: 'Cash Credit',
    sourceSystem: 'Bank LOS',
    assignedAnalyst: 'Rajesh Kumar',
    documentStatus: 'complete',
    processingStage: 'Financial Extraction',
    caseStatus: 'in_progress',
    riskLevel: 'low',
    applicationDate: '2024-01-14',
    expectedCompletion: '2024-01-24'
  },
  {
    id: 'APP-2024-004',
    companyName: 'Infrastructure Partners LLC',
    customerName: 'Anjali Gupta',
    sector: 'Construction',
    industry: 'Civil Engineering',
    loanAmount: 50000000,
    loanType: 'Term Loan',
    sourceSystem: 'Bank LOS',
    assignedAnalyst: 'Priya Sharma',
    documentStatus: 'complete',
    processingStage: 'Risk Analysis',
    caseStatus: 'in_progress',
    riskLevel: 'medium',
    applicationDate: '2024-01-13',
    expectedCompletion: '2024-01-23'
  },
  {
    id: 'APP-2024-005',
    companyName: 'Healthcare Plus Group',
    customerName: 'Rahul Sharma',
    sector: 'Healthcare',
    industry: 'Medical Services',
    loanAmount: 20000000,
    loanType: 'Working Capital',
    sourceSystem: 'Branch System',
    assignedAnalyst: 'Rajesh Kumar',
    documentStatus: 'complete',
    processingStage: 'Completed',
    caseStatus: 'completed',
    riskLevel: 'low',
    applicationDate: '2024-01-12',
    expectedCompletion: '2024-01-20'
  },
  {
    id: 'APP-2024-006',
    companyName: 'Energy Solutions Inc',
    customerName: 'Priya Nair',
    sector: 'Energy',
    industry: 'Renewable Energy',
    loanAmount: 45000000,
    loanType: 'Project Finance',
    sourceSystem: 'Bank LOS',
    assignedAnalyst: 'Priya Sharma',
    documentStatus: 'pending',
    processingStage: 'Documents Upload',
    caseStatus: 'attention_needed',
    riskLevel: 'high',
    applicationDate: '2024-01-17',
    expectedCompletion: '2024-01-30'
  }
];

export default function CaseManagement() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAnalyst, setFilterAnalyst] = useState('all');
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterLoanType, setFilterLoanType] = useState('all');
  const [filterStage, setFilterStage] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [exportPeriod, setExportPeriod] = useState('all');
  const [exportFromDate, setExportFromDate] = useState('');
  const [exportToDate, setExportToDate] = useState('');
  const [exportFormat, setExportFormat] = useState('csv');

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    const total = mockCases.length;
    const inProgress = mockCases.filter(c => c.caseStatus === 'in_progress').length;
    const pending = mockCases.filter(c => c.caseStatus === 'pending').length;
    const completed = mockCases.filter(c => c.caseStatus === 'completed').length;
    const attention = mockCases.filter(c => c.caseStatus === 'attention_needed').length;

    return { total, inProgress, pending, completed, attention };
  }, []);

  // Filter cases based on search and filters
  const filteredCases = useMemo(() => {
    return mockCases.filter(case_ => {
      const matchesSearch = searchTerm === '' || 
        case_.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        case_.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesAnalyst = filterAnalyst === 'all' || case_.assignedAnalyst === filterAnalyst;
      const matchesRisk = filterRisk === 'all' || case_.riskLevel === filterRisk;
      const matchesLoanType = filterLoanType === 'all' || case_.loanType === filterLoanType;
      const matchesStage = filterStage === 'all' || case_.processingStage === filterStage;
      const matchesStatus = filterStatus === 'all' || case_.caseStatus === filterStatus;

      return matchesSearch && matchesAnalyst && matchesRisk && matchesLoanType && matchesStage && matchesStatus;
    });
  }, [searchTerm, filterAnalyst, filterRisk, filterLoanType, filterStage, filterStatus]);

  // Helper functions for styling
  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Documents Upload': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'AI Processing': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Financial Extraction': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Risk Analysis': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'CAM Generation': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'completed': return 'bg-green-100 text-green-800 border-green-300';
      case 'attention_needed': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-50 text-green-700 border-green-200';
      case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'high': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      currencyDisplay: 'symbol'
    }).format(amount);
  };

  const uniqueAnalysts = [...new Set(mockCases.map(c => c.assignedAnalyst))];

  // Export functionality
  const handleExport = () => {
    // Filter cases based on selected period
    let exportData = filteredCases;
    
    if (exportPeriod !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      exportData = exportData.filter(case_ => {
        const caseDate = new Date(case_.applicationDate);
        
        switch (exportPeriod) {
          case 'today':
            return caseDate >= today;
          case 'week':
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            return caseDate >= weekAgo;
          case 'month':
            const monthAgo = new Date(today);
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            return caseDate >= monthAgo;
          case 'quarter':
            const quarterAgo = new Date(today);
            quarterAgo.setMonth(quarterAgo.getMonth() - 3);
            return caseDate >= quarterAgo;
          case 'year':
            const yearAgo = new Date(today);
            yearAgo.setFullYear(yearAgo.getFullYear() - 1);
            return caseDate >= yearAgo;
          case 'custom':
            if (!exportFromDate || !exportToDate) return false;
            const fromDate = new Date(exportFromDate);
            const toDate = new Date(exportToDate);
            toDate.setHours(23, 59, 59, 999); // Include end date
            return caseDate >= fromDate && caseDate <= toDate;
          default:
            return true;
        }
      });
    }
    
    if (exportFormat === 'csv') {
      // Create CSV content
      const headers = ['Application ID', 'Company Name', 'Customer/Owner', 'Loan Type', 'Loan Amount', 'Date Added', 'Source System', 'Assigned Analyst', 'Document Status', 'Processing Stage', 'Case Status'];
      const csvContent = [
        headers.join(','),
        ...exportData.map(case_ => [
          case_.id,
          case_.companyName,
          case_.customerName,
          case_.loanType,
          formatCurrency(case_.loanAmount),
          case_.applicationDate,
          case_.sourceSystem,
          case_.assignedAnalyst,
          case_.documentStatus,
          case_.processingStage,
          case_.caseStatus
        ].join(','))
      ].join('\n');
      
      // Create and download CSV file
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `loan_cases_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } else if (exportFormat === 'pdf') {
      // Create PDF content (simplified version - in production, use a library like jsPDF)
      const headers = ['Application ID', 'Company Name', 'Customer/Owner', 'Loan Type', 'Loan Amount', 'Date Added', 'Source System', 'Assigned Analyst', 'Document Status', 'Processing Stage', 'Case Status'];
      
      // Create HTML content for PDF
      let htmlContent = `
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #0A2463; }
            table { border-collapse: collapse; width: 100%; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; padding: 10px; background-color: #f9f9f9; border-radius: 5px; }
          </style>
        </head>
        <body>
          <h1>Loan Cases Report</h1>
          <div class="summary">
            <p><strong>Generated:</strong> ${new Date().toLocaleDateString()}</p>
            <p><strong>Total Cases:</strong> ${exportData.length}</p>
            <p><strong>Date Period:</strong> ${exportPeriod === 'custom' ? `${exportFromDate} to ${exportToDate}` : exportPeriod}</p>
          </div>
          <table>
            <thead>
              <tr>
                ${headers.map(header => `<th>${header}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${exportData.map(case_ => `
                <tr>
                  <td>${case_.id}</td>
                  <td>${case_.companyName}</td>
                  <td>${case_.customerName}</td>
                  <td>${case_.loanType}</td>
                  <td>${formatCurrency(case_.loanAmount)}</td>
                  <td>${case_.applicationDate}</td>
                  <td>${case_.sourceSystem}</td>
                  <td>${case_.assignedAnalyst}</td>
                  <td>${case_.documentStatus}</td>
                  <td>${case_.processingStage}</td>
                  <td>${case_.caseStatus}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
        </html>
      `;
      
      // Create and download PDF file (using print to PDF approach)
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `loan_cases_${new Date().toISOString().split('T')[0]}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      // Note: For true PDF generation, you would need a library like jsPDF
      // This HTML file can be printed to PDF from the browser
    }
    
    setShowExportDialog(false);
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Briefcase className="w-8 h-8 text-blue-600" />
                Case Management
              </h1>
              <p className="text-gray-600 mt-1">AI-Powered Credit Underwriting System</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowExportDialog(true)}>
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>
        </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Cases</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{summaryStats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600 mt-1">{summaryStats.inProgress}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600 mt-1">{summaryStats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600 mt-1">{summaryStats.completed}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Attention Needed</p>
                <p className="text-2xl font-bold text-red-600 mt-1">{summaryStats.attention}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white border border-gray-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="search" className="text-sm font-medium text-gray-700 mb-2">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="search"
                  type="text"
                  placeholder="Search by Application ID or Company Name..."
                  value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="loanType" className="text-sm font-medium text-gray-700 mb-2">Loan Type</Label>
              <Select value={filterLoanType} onValueChange={setFilterLoanType}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Term Loan">Term Loan</SelectItem>
                  <SelectItem value="Working Capital">Working Capital</SelectItem>
                  <SelectItem value="Cash Credit">Cash Credit</SelectItem>
                  <SelectItem value="Project Finance">Project Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="analyst" className="text-sm font-medium text-gray-700 mb-2">Credit Analyst</Label>
              <Select value={filterAnalyst} onValueChange={setFilterAnalyst}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Analysts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Analysts</SelectItem>
                  {uniqueAnalysts.map(analyst => (
                    <SelectItem key={analyst} value={analyst}>{analyst}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="risk" className="text-sm font-medium text-gray-700 mb-2">Risk Level</Label>
              <Select value={filterRisk} onValueChange={setFilterRisk}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="All Levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="stage" className="text-sm font-medium text-gray-700 mb-2">Processing Stage</Label>
              <Select value={filterStage} onValueChange={setFilterStage}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Stages" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  <SelectItem value="Documents Upload">Documents Upload</SelectItem>
                  <SelectItem value="AI Processing">AI Processing</SelectItem>
                  <SelectItem value="Financial Extraction">Financial Extraction</SelectItem>
                  <SelectItem value="Risk Analysis">Risk Analysis</SelectItem>
                  <SelectItem value="CAM Generation">CAM Generation</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="status" className="text-sm font-medium text-gray-700 mb-2">Case Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="attention_needed">Attention Needed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cases Table */}
      <Card className="bg-white border border-gray-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Loan Cases</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-auto">
            <table className="w-full min-w-[1800px]">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Application ID</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Company Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Customer/Owner</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Loan Type</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Loan Amount</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Date Added</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Source System</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Assigned Analyst</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Document Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Processing Stage</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Case Status</th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCases.map((case_) => (
                  <tr key={case_.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <span className="text-sm font-medium text-gray-900">{case_.id}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{case_.companyName}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">{case_.sector}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-xs text-gray-500">{case_.industry}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{case_.customerName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className="bg-blue-100 text-blue-800 border-blue-300 text-xs font-medium">
                        {case_.loanType}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-semibold text-gray-900">{formatCurrency(case_.loanAmount)}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{case_.applicationDate}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{case_.sourceSystem}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{case_.assignedAnalyst}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={`${
                        case_.documentStatus === 'complete' 
                          ? 'bg-green-100 text-green-800 border-green-300' 
                          : 'bg-yellow-100 text-yellow-800 border-yellow-300'
                      } text-xs font-medium`}>
                        {case_.documentStatus === 'complete' ? 'Complete' : 'Pending'}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getStageColor(case_.processingStage)}>
                        {case_.processingStage}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getStatusColor(case_.caseStatus)}>
                        {case_.caseStatus.replace('_', ' ').charAt(0).toUpperCase() + case_.caseStatus.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={() => navigate(`/dashboard/loan-case-details/${case_.id}`)}>
                          <Eye className="w-3 h-3" />
                          View Case
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Track
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      {filteredCases.length === 0 && (
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No cases found</h3>
            <p className="text-gray-600">Try adjusting your search or filters to find the cases you're looking for.</p>
          </CardContent>
        </Card>
      )}

      {/* Export Dialog */}
      {showExportDialog && (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50">
          <Card className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Export Cases</h3>
                <button 
                  onClick={() => setShowExportDialog(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="exportPeriod" className="text-sm font-medium text-gray-700 mb-2">Date Period</Label>
                  <Select value={exportPeriod} onValueChange={setExportPeriod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {exportPeriod === 'custom' && (
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="fromDate" className="text-sm font-medium text-gray-700 mb-2">From Date</Label>
                      <Input
                        id="fromDate"
                        type="date"
                        value={exportFromDate}
                        onChange={(e) => setExportFromDate(e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <Label htmlFor="toDate" className="text-sm font-medium text-gray-700 mb-2">To Date</Label>
                      <Input
                        id="toDate"
                        type="date"
                        value={exportToDate}
                        onChange={(e) => setExportToDate(e.target.value)}
                        className="w-full"
                      />
                    </div>
                  </div>
                )}
                
                <div>
                  <Label htmlFor="exportFormat" className="text-sm font-medium text-gray-700 mb-2">Export Format</Label>
                  <Select value={exportFormat} onValueChange={setExportFormat}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV (Excel Compatible)</SelectItem>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowExportDialog(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleExport}
                    className="flex-1 flex items-center justify-center gap-2"
                    disabled={exportPeriod === 'custom' && (!exportFromDate || !exportToDate)}
                  >
                    <Download className="w-4 h-4" />
                    Download {exportFormat.toUpperCase()}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      </div>
    </PageTransition>
  );
}
