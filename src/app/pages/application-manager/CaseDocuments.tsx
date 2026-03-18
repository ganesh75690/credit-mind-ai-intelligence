import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Filter, FileText, Eye, Edit, TrendingUp, Users, Briefcase, Building2, Calendar, AlertCircle, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import PageTransition from '../../components/PageTransition';

interface LoanCase {
  id: string;
  applicationId: string;
  companyName: string;
  sector: string;
  loanAmount: number;
  assignedAnalyst: string;
  createdDate: string;
  processingStage: string;
  status: string;
}

const mockLoanCases: LoanCase[] = [
  {
    id: '1',
    applicationId: 'APP2025-001',
    companyName: 'TechNova Solutions Pvt Ltd',
    sector: 'Technology',
    loanAmount: 50000000,
    assignedAnalyst: 'Rajesh Kumar',
    createdDate: '2025-01-15',
    processingStage: 'AI Processing',
    status: 'In Progress'
  },
  {
    id: '2',
    applicationId: 'APP2025-002',
    companyName: 'Global Logistics Ltd',
    sector: 'Transportation',
    loanAmount: 120000000,
    assignedAnalyst: 'Priya Sharma',
    createdDate: '2025-01-14',
    processingStage: 'Financial Extraction',
    status: 'In Progress'
  },
  {
    id: '3',
    applicationId: 'APP2025-003',
    companyName: 'Sunrise Retail Pvt Ltd',
    sector: 'Retail',
    loanAmount: 35000000,
    assignedAnalyst: 'Amit Patel',
    createdDate: '2025-01-13',
    processingStage: 'Completed',
    status: 'Completed'
  },
  {
    id: '4',
    applicationId: 'APP2025-004',
    companyName: 'Metro Construction Co',
    sector: 'Construction',
    loanAmount: 80000000,
    assignedAnalyst: 'Sneha Reddy',
    createdDate: '2025-01-12',
    processingStage: 'Risk Analysis',
    status: 'In Progress'
  },
  {
    id: '5',
    applicationId: 'APP2025-005',
    companyName: 'Quick Services Inc',
    sector: 'Services',
    loanAmount: 25000000,
    assignedAnalyst: 'Rajesh Kumar',
    createdDate: '2025-01-11',
    processingStage: 'Documents Upload',
    status: 'Pending'
  },
  {
    id: '6',
    applicationId: 'APP2025-006',
    companyName: 'Green Energy Systems',
    sector: 'Renewable Energy',
    loanAmount: 150000000,
    assignedAnalyst: 'Priya Sharma',
    createdDate: '2025-01-10',
    processingStage: 'CAM Report Generated',
    status: 'In Progress'
  },
  {
    id: '7',
    applicationId: 'APP2025-007',
    companyName: 'Healthcare Plus Ltd',
    sector: 'Healthcare',
    loanAmount: 75000000,
    assignedAnalyst: 'Amit Patel',
    createdDate: '2025-01-09',
    processingStage: 'New Application',
    status: 'Pending'
  },
  {
    id: '8',
    applicationId: 'APP2025-008',
    companyName: 'Food Processing Co',
    sector: 'Manufacturing',
    loanAmount: 60000000,
    assignedAnalyst: 'Sneha Reddy',
    createdDate: '2025-01-08',
    processingStage: 'Risk Analysis',
    status: 'Attention Needed'
  }
];

const processingStages = [
  'New Application',
  'Documents Upload',
  'AI Processing',
  'Financial Extraction',
  'Risk Analysis',
  'CAM Report Generated',
  'Completed'
];

const sectors = ['All', 'Technology', 'Transportation', 'Retail', 'Construction', 'Services', 'Renewable Energy', 'Healthcare', 'Manufacturing'];
const analysts = ['All', 'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sneha Reddy'];

export default function CaseDocuments() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedStage, setSelectedStage] = useState('All');
  const [selectedSector, setSelectedSector] = useState('All');
  const [selectedAnalyst, setSelectedAnalyst] = useState('All');

  // Calculate statistics
  const totalApplications = mockLoanCases.length;
  const applicationsInProgress = mockLoanCases.filter(c => c.status === 'In Progress').length;
  const pendingApplications = mockLoanCases.filter(c => c.status === 'Pending').length;
  const completedCases = mockLoanCases.filter(c => c.status === 'Completed').length;

  // Filter cases
  const filteredCases = mockLoanCases.filter(case_ => {
    const matchesSearch = case_.applicationId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         case_.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || case_.status === selectedStatus;
    const matchesStage = selectedStage === 'All' || case_.processingStage === selectedStage;
    const matchesSector = selectedSector === 'All' || case_.sector === selectedSector;
    const matchesAnalyst = selectedAnalyst === 'All' || case_.assignedAnalyst === selectedAnalyst;

    return matchesSearch && matchesStatus && matchesStage && matchesSector && matchesAnalyst;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-300';
      case 'Attention Needed': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'New Application': return 'bg-gray-100 text-gray-700';
      case 'Documents Upload': return 'bg-orange-100 text-orange-700';
      case 'AI Processing': return 'bg-purple-100 text-purple-700';
      case 'Financial Extraction': return 'bg-blue-100 text-blue-700';
      case 'Risk Analysis': return 'bg-yellow-100 text-yellow-700';
      case 'CAM Report Generated': return 'bg-green-100 text-green-700';
      case 'Completed': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Loan Case Tracking</h1>
                <p className="text-gray-600">Monitor and manage all corporate loan applications in real-time</p>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">State Bank of India</div>
                <div className="text-sm text-gray-600">Main Branch - New Delhi</div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live Updates</span>
              </div>
            </div>
          </div>

          {/* Summary Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Applications</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{totalApplications}</p>
                    <p className="text-xs text-gray-500 mt-1">All loan cases</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Applications In Progress</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{applicationsInProgress}</p>
                    <p className="text-xs text-gray-500 mt-1">Currently processing</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending Applications</p>
                    <p className="text-2xl font-bold text-yellow-600 mt-1">{pendingApplications}</p>
                    <p className="text-xs text-gray-500 mt-1">Awaiting action</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Completed Cases</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">{completedCases}</p>
                    <p className="text-xs text-gray-500 mt-1">Successfully processed</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="border-gray-200 shadow-sm mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search Bar */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search by Application ID or Company Name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2">
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    aria-label="Filter by status"
                  >
                    <option value="All">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Attention Needed">Attention Needed</option>
                  </select>

                  <select
                    value={selectedStage}
                    onChange={(e) => setSelectedStage(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    aria-label="Filter by processing stage"
                  >
                    <option value="All">All Stages</option>
                    {processingStages.map(stage => (
                      <option key={stage} value={stage}>{stage}</option>
                    ))}
                  </select>

                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    aria-label="Filter by sector"
                  >
                    {sectors.map(sector => (
                      <option key={sector} value={sector}>{sector}</option>
                    ))}
                  </select>

                  <select
                    value={selectedAnalyst}
                    onChange={(e) => setSelectedAnalyst(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    aria-label="Filter by analyst"
                  >
                    {analysts.map(analyst => (
                      <option key={analyst} value={analyst}>{analyst}</option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cases Table */}
          <Card className="border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="text-lg font-semibold text-gray-900">
                  Loan Applications ({filteredCases.length})
                </span>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Export
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Application ID</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Company Name</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Sector</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Loan Amount</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Assigned Credit Analyst</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Application Created Date</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Current Processing Stage</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Status</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredCases.map((case_) => (
                      <tr key={case_.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{case_.applicationId}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <Building2 className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">{case_.companyName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-900">{case_.sector}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{formatCurrency(case_.loanAmount)}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <Users className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">{case_.assignedAnalyst}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">{formatDate(case_.createdDate)}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={`text-xs ${getStageColor(case_.processingStage)}`}>
                            {case_.processingStage}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={`text-xs ${getStatusColor(case_.status)}`}>
                            {case_.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/application-manager/applications/${case_.id}`)}
                              className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/application-manager/applications/${case_.id}/edit`)}
                              className="text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/application-manager/applications/${case_.id}/track`)}
                              className="text-green-600 hover:text-green-800 hover:bg-green-50"
                            >
                              <TrendingUp className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredCases.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No cases found</h3>
                  <p className="text-sm text-gray-600">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
