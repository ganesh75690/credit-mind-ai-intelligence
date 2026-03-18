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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

const applicationManagerReports = [
  {
    id: 'RPT001',
    reportName: 'Application Pipeline Report - Q4 2024',
    reportType: 'Pipeline Analysis',
    category: 'Quarterly Report',
    generatedDate: '2024-12-31',
    generatedBy: 'Priya Sharma',
    status: 'completed',
    downloadCount: 45,
    applicationIds: ['APP001', 'APP002', 'APP003', 'APP004'],
    priority: 'high'
  },
  {
    id: 'RPT002',
    reportName: 'Application Performance Metrics - December 2024',
    reportType: 'Performance Report',
    category: 'Monthly Report',
    generatedDate: '2024-12-31',
    generatedBy: 'Amit Verma',
    status: 'completed',
    downloadCount: 23,
    applicationIds: ['APP005', 'APP006', 'APP007'],
    priority: 'medium'
  },
  {
    id: 'RPT003',
    reportName: 'Document Collection Status Report',
    reportType: 'Document Report',
    category: 'Weekly Report',
    generatedDate: '2024-12-28',
    generatedBy: 'Sonia Reddy',
    status: 'in_progress',
    downloadCount: 12,
    applicationIds: ['APP008', 'APP009', 'APP010'],
    priority: 'high'
  },
  {
    id: 'RPT004',
    reportName: 'Application Approval Trends - 2024',
    reportType: 'Trends Report',
    category: 'Annual Report',
    generatedDate: '2024-12-15',
    generatedBy: 'Rahul Mehta',
    status: 'completed',
    downloadCount: 67,
    applicationIds: ['APP011', 'APP012', 'APP013', 'APP014'],
    priority: 'low'
  },
  {
    id: 'RPT005',
    reportName: 'Customer Satisfaction Survey Results',
    reportType: 'Survey Report',
    category: 'Customer Report',
    generatedDate: '2024-12-10',
    generatedBy: 'System Admin',
    status: 'completed',
    downloadCount: 89,
    applicationIds: ['APP015', 'APP016', 'APP017'],
    priority: 'medium'
  }
];

export default function ApplicationManagerReports() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Quarterly Report': return 'bg-purple-100 text-purple-800';
      case 'Monthly Report': return 'bg-blue-100 text-blue-800';
      case 'Weekly Report': return 'bg-orange-100 text-orange-800';
      case 'Annual Report': return 'bg-green-100 text-green-800';
      case 'Customer Report': return 'bg-pink-100 text-pink-800';
      case 'Pipeline Analysis': return 'bg-indigo-100 text-indigo-800';
      case 'Performance Report': return 'bg-yellow-100 text-yellow-800';
      case 'Trends Report': return 'bg-red-100 text-red-800';
      case 'Survey Report': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReports = applicationManagerReports.filter(report => {
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesType = filterType === 'all' || report.category === filterType;
    const matchesSearch = report.reportName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesType && matchesSearch;
  });

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Application Reports</h1>
          <p className="text-sm text-gray-600">Generate and download application management reports</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Reports</p>
                  <p className="text-2xl font-bold text-gray-900">{applicationManagerReports.length}</p>
                  <p className="text-xs text-green-600">+2 this month</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                  <p className="text-xs text-green-600">This week</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                  <p className="text-xs text-blue-600">Processing</p>
                </div>
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Downloads</p>
                  <p className="text-2xl font-bold text-gray-900">236</p>
                  <p className="text-xs text-blue-600">All time</p>
                </div>
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Download className="w-4 h-4 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Quarterly Report">Quarterly Report</SelectItem>
                  <SelectItem value="Monthly Report">Monthly Report</SelectItem>
                  <SelectItem value="Weekly Report">Weekly Report</SelectItem>
                  <SelectItem value="Annual Report">Annual Report</SelectItem>
                  <SelectItem value="Customer Report">Customer Report</SelectItem>
                  <SelectItem value="Pipeline Analysis">Pipeline Analysis</SelectItem>
                  <SelectItem value="Performance Report">Performance Report</SelectItem>
                  <SelectItem value="Trends Report">Trends Report</SelectItem>
                  <SelectItem value="Survey Report">Survey Report</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export All
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Reports Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Application Reports</span>
              <Button className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Generate Report
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Report ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Report Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Type</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Category</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Generated Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Generated By</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Priority</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((report) => (
                    <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <p className="text-sm font-medium text-gray-900">{report.id}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{report.reportName}</p>
                          <p className="text-xs text-gray-500">Applications: {report.applicationIds.join(', ')}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getTypeColor(report.category)}>
                          {report.reportType}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getTypeColor(report.category)}>
                          {report.category}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{report.generatedDate}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{report.generatedBy}</p>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(report.status)}>
                          {report.status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getPriorityColor(report.priority)}>
                          {report.priority}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-1"
                            onClick={() => window.open(`/api/reports/${report.id}`)}
                          >
                            <Eye className="w-3 h-3" />
                            View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-1"
                            onClick={() => window.open(`/api/reports/${report.id}/download`)}
                          >
                            <Download className="w-3 h-3" />
                            Download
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

        {/* Report Generation Modal */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Report Generation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button className="flex items-center justify-center gap-2 h-12">
                <FileText className="w-4 h-4" />
                Generate Pipeline Report
              </Button>
              <Button 
                variant="outline" 
                className="flex items-center justify-center gap-2 h-12"
              >
                <BarChart3 className="w-4 h-4" />
                Generate Performance Report
              </Button>
              <Button 
                variant="outline" 
                className="flex items-center justify-center gap-2 h-12"
              >
                <PieChartIcon className="w-4 h-4" />
                Generate Trends Report
              </Button>
              <Button 
                variant="outline" 
                className="flex items-center justify-center gap-2 h-12"
              >
                <Users className="w-4 h-4" />
                Generate Customer Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
