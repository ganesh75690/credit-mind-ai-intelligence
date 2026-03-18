import { useState } from 'react';
import { useNavigate } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  Eye, 
  Calendar,
  FileText,
  TrendingUp,
  TrendingDown,
  Users,
  Building2,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Clock,
  BarChart3,
  PieChart as PieChartIcon,
  ArrowRight,
  Plus,
  Printer
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

const mockReports = [
  {
    id: 'RPT001',
    reportName: 'Credit Portfolio Analysis - Q4 2024',
    reportType: 'Portfolio Analysis',
    category: 'Quarterly Report',
    generatedDate: '2024-12-31',
    generatedBy: 'Rajesh Kumar',
    status: 'completed',
    priority: 'high',
    fileSize: '2.4 MB',
    format: 'PDF',
    period: 'Q4 2024',
    caseCount: 156,
    totalPortfolio: 1250000000,
    approvalRate: 78.5,
    avgRiskScore: 72.3,
    lastModified: '2024-12-31T16:45:00',
    description: 'Comprehensive analysis of credit portfolio performance including risk metrics, approval rates, and sector distribution'
  },
  {
    id: 'RPT002',
    reportName: 'Risk Assessment Summary - January 2025',
    reportType: 'Risk Analysis',
    category: 'Monthly Report',
    generatedDate: '2025-01-31',
    generatedBy: 'Anita Patel',
    status: 'completed',
    priority: 'medium',
    fileSize: '1.8 MB',
    format: 'PDF',
    period: 'January 2025',
    caseCount: 89,
    totalPortfolio: 890000000,
    approvalRate: 82.1,
    avgRiskScore: 68.9,
    lastModified: '2025-01-31T14:20:00',
    description: 'Monthly risk assessment report with detailed analysis of default probabilities and risk indicators'
  },
  {
    id: 'RPT003',
    reportName: 'AI Model Performance Metrics',
    reportType: 'AI Analytics',
    category: 'Technical Report',
    generatedDate: '2025-01-15',
    generatedBy: 'System',
    status: 'completed',
    priority: 'low',
    fileSize: '950 KB',
    format: 'Excel',
    period: 'YTD 2025',
    caseCount: 245,
    totalPortfolio: 2100000000,
    approvalRate: 79.3,
    avgRiskScore: 74.1,
    lastModified: '2025-01-15T10:30:00',
    description: 'AI model performance metrics including accuracy, precision, recall, and confidence levels'
  },
  {
    id: 'RPT004',
    reportName: 'Regulatory Compliance Report - RBI Guidelines',
    reportType: 'Compliance',
    category: 'Regulatory Report',
    generatedDate: '2025-01-20',
    generatedBy: 'Meera Joshi',
    status: 'in_progress',
    priority: 'high',
    fileSize: '0 KB',
    format: 'PDF',
    period: 'FY 2024-25',
    caseCount: 0,
    totalPortfolio: 0,
    approvalRate: 0,
    avgRiskScore: 0,
    lastModified: '2025-01-20T09:15:00',
    description: 'RBI compliance report covering all regulatory requirements and audit findings'
  },
  {
    id: 'RPT005',
    reportName: 'Sector-wise Credit Distribution',
    reportType: 'Business Intelligence',
    category: 'Analytics Report',
    generatedDate: '2025-01-25',
    generatedBy: 'Sanjay Verma',
    status: 'scheduled',
    priority: 'medium',
    fileSize: '0 KB',
    format: 'PDF',
    period: 'Monthly',
    caseCount: 0,
    totalPortfolio: 0,
    approvalRate: 0,
    avgRiskScore: 0,
    lastModified: '2025-01-25T11:00:00',
    description: 'Detailed analysis of credit distribution across different industry sectors'
  },
  {
    id: 'RPT006',
    reportName: 'Customer Satisfaction Survey Results',
    reportType: 'Customer Analytics',
    category: 'Survey Report',
    generatedDate: '2025-01-10',
    generatedBy: 'Kavita Reddy',
    status: 'completed',
    priority: 'low',
    fileSize: '1.2 MB',
    format: 'PDF',
    period: 'Q4 2024',
    caseCount: 45,
    totalPortfolio: 0,
    approvalRate: 0,
    avgRiskScore: 0,
    lastModified: '2025-01-10T15:30:00',
    description: 'Customer feedback and satisfaction metrics for credit services'
  },
  {
    id: 'RPT007',
    reportName: 'Loan Performance Tracking - December 2024',
    reportType: 'Performance Report',
    category: 'Monthly Report',
    generatedDate: '2025-01-05',
    generatedBy: 'Anjali Singh',
    status: 'completed',
    priority: 'medium',
    fileSize: '2.1 MB',
    format: 'Excel',
    period: 'December 2024',
    caseCount: 67,
    totalPortfolio: 540000000,
    approvalRate: 81.7,
    avgRiskScore: 70.5,
    lastModified: '2025-01-05T16:45:00',
    description: 'Monthly tracking of loan performance including repayment patterns and delinquency rates'
  },
  {
    id: 'RPT008',
    reportName: 'Executive Summary - Credit Operations',
    reportType: 'Executive Report',
    category: 'Management Report',
    generatedDate: '2025-01-22',
    generatedBy: 'Divya Menon',
    status: 'completed',
    priority: 'high',
    fileSize: '890 KB',
    format: 'PDF',
    period: 'Weekly',
    caseCount: 34,
    totalPortfolio: 320000000,
    approvalRate: 76.8,
    avgRiskScore: 73.2,
    lastModified: '2025-01-22T12:00:00',
    description: 'Weekly executive summary of credit operations for senior management'
  }
];

export default function Reports() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [selectedReports, setSelectedReports] = useState<string[]>([]);

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.reportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || report.category === filterCategory;
    const matchesType = filterType === 'all' || report.reportType === filterType;
    return matchesSearch && matchesStatus && matchesCategory && matchesType;
  });

  const handleSelectAll = () => {
    if (selectedReports.length === filteredReports.filter(r => r.status === 'completed').length) {
      setSelectedReports([]);
    } else {
      setSelectedReports(filteredReports.filter(r => r.status === 'completed').map(r => r.id));
    }
  };

  const handleSelectReport = (reportId: string) => {
    setSelectedReports(prev => 
      prev.includes(reportId) 
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const handleBulkDownload = () => {
    const selectedReportData = mockReports.filter(r => selectedReports.includes(r.id));
    console.log('Downloading reports:', selectedReportData);
    // Here you would implement the actual download logic
    // For example: create a ZIP file with all selected reports
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-300';
      case 'in_progress': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'scheduled': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'failed': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'PDF': return '📄';
      case 'Excel': return '📊';
      case 'CSV': return '📋';
      default: return '📄';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact',
      compactDisplay: 'short'
    }).format(amount);
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2463] mb-1">Reports</h1>
          <p className="text-sm text-gray-600">Manage and generate credit analysis reports</p>
        </div>
        <div className="flex gap-2">
          {selectedReports.length > 0 && (
            <Button 
              variant="outline" 
              className="border-[#0891B2] text-[#0891B2] hover:bg-[#0891B2] hover:text-white"
              onClick={handleBulkDownload}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Selected ({selectedReports.length})
            </Button>
          )}
          <Button className="bg-[#0A2463] hover:bg-[#1e3a8a]">
            <Plus className="w-4 h-4 mr-2" />
            Generate New Report
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-[#0A2463]">{mockReports.length}</p>
              </div>
              <FileText className="w-8 h-8 text-[#0891B2]" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">
                  {mockReports.filter(r => r.status === 'completed').length}
                </p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">
                  {mockReports.filter(r => r.status === 'in_progress').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">High Priority</p>
                <p className="text-2xl font-bold text-red-600">
                  {mockReports.filter(r => r.priority === 'high').length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0891B2]"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Quarterly Report">Quarterly Report</SelectItem>
                <SelectItem value="Monthly Report">Monthly Report</SelectItem>
                <SelectItem value="Technical Report">Technical Report</SelectItem>
                <SelectItem value="Regulatory Report">Regulatory Report</SelectItem>
                <SelectItem value="Analytics Report">Analytics Report</SelectItem>
                <SelectItem value="Survey Report">Survey Report</SelectItem>
                <SelectItem value="Management Report">Management Report</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Portfolio Analysis">Portfolio Analysis</SelectItem>
                <SelectItem value="Risk Analysis">Risk Analysis</SelectItem>
                <SelectItem value="AI Analytics">AI Analytics</SelectItem>
                <SelectItem value="Compliance">Compliance</SelectItem>
                <SelectItem value="Business Intelligence">Business Intelligence</SelectItem>
                <SelectItem value="Customer Analytics">Customer Analytics</SelectItem>
                <SelectItem value="Performance Report">Performance Report</SelectItem>
                <SelectItem value="Executive Report">Executive Report</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setSelectedReports(filteredReports.filter(r => r.status === 'completed').map(r => r.id))}
            >
              <Download className="w-4 h-4 mr-2" />
              Download All Completed
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-[#0A2463]">Available Reports</CardTitle>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedReports.length === filteredReports.filter(r => r.status === 'completed').length}
                onChange={handleSelectAll}
                title="Select all completed reports"
                className="w-4 h-4 text-[#0891B2] border-gray-300 rounded focus:ring-[#0891B2]"
              />
              <span className="text-sm text-gray-600">Select All Completed</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Report ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Report Details</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Type & Category</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status & Priority</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Metrics</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Generated</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">File Info</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((report) => (
                  <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {report.status === 'completed' && (
                          <input
                            type="checkbox"
                            checked={selectedReports.includes(report.id)}
                            onChange={() => handleSelectReport(report.id)}
                            title={`Select ${report.reportName}`}
                            className="w-4 h-4 text-[#0891B2] border-gray-300 rounded focus:ring-[#0891B2]"
                          />
                        )}
                        <span className="text-sm font-semibold text-[#0A2463]">{report.id}</span>
                        {report.priority === 'high' && (
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="max-w-md">
                        <p className="text-sm font-medium text-gray-900 mb-1">{report.reportName}</p>
                        <p className="text-xs text-gray-600 line-clamp-2">{report.description}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {report.reportType}
                          </Badge>
                        </div>
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-300">
                          {report.category}
                        </Badge>
                        <div className="text-xs text-gray-600">
                          Period: {report.period}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-2">
                        <Badge className={getStatusColor(report.status)}>
                          {report.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </Badge>
                        <Badge variant="outline" className={getPriorityColor(report.priority)}>
                          {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)} Priority
                        </Badge>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {report.status === 'completed' ? (
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Cases:</span>
                            <span className="font-medium text-gray-900">{report.caseCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Portfolio:</span>
                            <span className="font-medium text-gray-900">{formatCurrency(report.totalPortfolio)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Approval:</span>
                            <span className="font-medium text-green-600">{report.approvalRate}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Avg Risk:</span>
                            <span className="font-medium text-[#0A2463]">{report.avgRiskScore}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-500">Not available</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        <div className="text-xs text-gray-600">
                          <span className="font-medium">Date:</span> {formatDate(report.generatedDate)}
                        </div>
                        <div className="text-xs text-gray-600">
                          <span className="font-medium">By:</span> {report.generatedBy}
                        </div>
                        <div className="text-xs text-gray-500">
                          Last: {new Date(report.lastModified).toLocaleDateString()}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getFormatIcon(report.format)}</span>
                        <div>
                          <div className="text-xs font-medium text-gray-900">{report.format}</div>
                          <div className="text-xs text-gray-600">{report.fileSize}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {report.status === 'completed' && (
                          <>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Printer className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        {report.status === 'in_progress' && (
                          <Button variant="outline" size="sm" disabled>
                            <Clock className="w-4 h-4" />
                          </Button>
                        )}
                        {report.status === 'scheduled' && (
                          <Button variant="outline" size="sm">
                            <Calendar className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Alert for no reports */}
      {filteredReports.length === 0 && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            No reports found matching your search criteria. Try adjusting your filters.
          </AlertDescription>
        </Alert>
      )}
    </div>
    </PageTransition>
  );
}
