import { useState } from 'react';
import { useNavigate } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  Eye, 
  Edit, 
  FileText, 
  Calendar,
  Building2,
  User,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  ArrowRight,
  Plus,
  Upload,
  X,
  Mail,
  Phone,
  MapPin,
  Briefcase
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';

const mockApplications = [
  {
    id: 'APP001',
    customerName: 'Alpha Technologies Ltd',
    customerType: 'Corporate',
    loanAmount: 75000000,
    loanType: 'Term Loan',
    loanCategory: 'Business Loan',
    status: 'under_review',
    priority: 'high',
    applicationDate: '2025-01-15',
    assignedTo: 'Priya Sharma',
    documentsSubmitted: 8,
    documentsRequired: 12,
    lastActivity: '2025-01-22T10:30:00',
    expectedCompletion: '2025-01-30',
    branch: 'Mumbai Main Branch',
    relationshipManager: 'Priya Sharma',
    industrySector: 'Technology',
    annualTurnover: 450000000,
    applicationStage: 'Document Collection',
    completionPercentage: 65
  },
  {
    id: 'APP002',
    customerName: 'Beta Manufacturing Co',
    customerType: 'SME',
    loanAmount: 25000000,
    loanType: 'Working Capital',
    loanCategory: 'Business Loan',
    status: 'pending_documents',
    priority: 'medium',
    applicationDate: '2025-01-18',
    assignedTo: 'Amit Verma',
    documentsSubmitted: 5,
    documentsRequired: 10,
    lastActivity: '2025-01-22T14:15:00',
    expectedCompletion: '2025-02-05',
    branch: 'Pune Branch',
    relationshipManager: 'Amit Verma',
    industrySector: 'Manufacturing',
    annualTurnover: 120000000,
    applicationStage: 'Initial Review',
    completionPercentage: 45
  },
  {
    id: 'APP003',
    customerName: 'Gamma Retail Stores',
    customerType: 'Corporate',
    loanAmount: 50000000,
    loanType: 'Overdraft',
    loanCategory: 'Business Loan',
    status: 'submitted',
    priority: 'low',
    applicationDate: '2025-01-20',
    assignedTo: 'Sonia Reddy',
    documentsSubmitted: 3,
    documentsRequired: 8,
    lastActivity: '2025-01-22T16:45:00',
    expectedCompletion: '2025-01-25',
    branch: 'Delhi Branch',
    relationshipManager: 'Sonia Reddy',
    industrySector: 'Retail',
    annualTurnover: 280000000,
    applicationStage: 'Application Submitted',
    completionPercentage: 25
  },
  {
    id: 'APP004',
    customerName: 'Delta Logistics Pvt Ltd',
    customerType: 'SME',
    loanAmount: 35000000,
    loanType: 'Term Loan',
    loanCategory: 'Business Loan',
    status: 'approved',
    priority: 'medium',
    applicationDate: '2025-01-10',
    assignedTo: 'Rahul Mehta',
    documentsSubmitted: 10,
    documentsRequired: 10,
    lastActivity: '2025-01-22T09:00:00',
    expectedCompletion: '2025-01-22',
    branch: 'Bangalore Branch',
    relationshipManager: 'Rahul Mehta',
    industrySector: 'Logistics',
    annualTurnover: 180000000,
    applicationStage: 'Application Approved',
    completionPercentage: 100
  }
];

export default function ApplicationManagement() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'under_review': return 'bg-blue-100 text-blue-800';
      case 'pending_documents': return 'bg-yellow-100 text-yellow-800';
      case 'submitted': return 'bg-gray-100 text-gray-800';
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

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Application Approved': return 'text-green-600';
      case 'Document Collection': return 'text-blue-600';
      case 'Initial Review': return 'text-yellow-600';
      case 'Application Submitted': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const filteredApplications = mockApplications.filter(app => {
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || app.priority === filterPriority;
    const matchesSearch = app.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesPriority && matchesSearch;
  });

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Application Management</h1>
          <p className="text-sm text-gray-600">Manage and track loan applications through the approval process</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold text-gray-900">4</p>
                  <p className="text-xs text-green-600">+2 this week</p>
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
                  <p className="text-sm text-gray-600">Under Review</p>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                  <p className="text-xs text-blue-600">In progress</p>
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
                  <p className="text-sm text-gray-600">Approved</p>
                  <p className="text-2xl font-bold text-gray-900">1</p>
                  <p className="text-xs text-green-600">Ready for disbursement</p>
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
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">1</p>
                  <p className="text-xs text-orange-600">Awaiting documents</p>
                </div>
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-orange-600" />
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
                  placeholder="Search applications..."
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
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="pending_documents">Pending Documents</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Applications Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Applications</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Application ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Loan Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Stage</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Progress</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Priority</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Assigned To</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((application) => (
                    <tr key={application.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{application.id}</p>
                          <p className="text-xs text-gray-500">{application.applicationDate}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{application.customerName}</p>
                          <p className="text-xs text-gray-500">{application.customerType} • {application.industrySector}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {new Intl.NumberFormat('en-IN', {
                              style: 'currency',
                              currency: 'INR',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0
                            }).format(application.loanAmount)}
                          </p>
                          <p className="text-xs text-gray-500">{application.loanType}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(application.status)}>
                          {application.status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className={`text-sm font-medium ${getStageColor(application.applicationStage)}`}>
                            {application.applicationStage}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 bg-gray-200 rounded-full h-1">
                              <div 
                                className="bg-blue-600 h-1 rounded-full" 
                                style={{ width: `${application.completionPercentage}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-500">{application.completionPercentage}%</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getPriorityColor(application.priority)}>
                          {application.priority}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{application.assignedTo}</p>
                          <p className="text-xs text-gray-500">{application.branch}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/application-manager/applications/${application.id}`)}
                            className="flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-1"
                          >
                            <Edit className="w-3 h-3" />
                            Edit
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
      </div>
    </PageTransition>
  );
}
