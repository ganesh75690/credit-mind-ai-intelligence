import { useNavigate } from 'react-router';
import { useState } from 'react';
import PageTransition from '../../components/PageTransition';
import { 
  TrendingUp, 
  Users, 
  FileText, 
  ArrowRight, 
  Activity, 
  Briefcase, 
  Upload, 
  Plus, 
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Building2,
  DollarSign,
  Eye,
  Filter,
  Search,
  RefreshCw,
  CheckSquare,
  Square,
  Trash2,
  AlertCircle,
  PieChart
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Progress } from '../../components/ui/progress';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  assignedTo: string;
  applicationId?: string;
  completed: boolean;
  category: 'review' | 'follow-up' | 'document' | 'approval' | 'other';
}

const applicationStats = {
  totalApplications: 156,
  newThisMonth: 23,
  underReview: 45,
  approved: 28,
  pendingDocuments: 15,
  rejected: 5,
  avgProcessingTime: '4.2 days',
  completionRate: 78
};

const recentApplications = [
  { id: 'APP156', customer: 'TechNova Solutions', amount: 5000000, status: 'under_review', stage: 'Document Verification', priority: 'high' },
  { id: 'APP155', customer: 'Global Logistics Ltd', amount: 12000000, status: 'pending_documents', stage: 'Initial Review', priority: 'medium' },
  { id: 'APP154', customer: 'Sunrise Retail Pvt Ltd', amount: 3500000, status: 'approved', stage: 'Application Approved', priority: 'low' },
  { id: 'APP153', customer: 'Metro Construction Co', amount: 8000000, status: 'under_review', stage: 'Credit Assessment', priority: 'high' },
  { id: 'APP152', customer: 'Quick Services Inc', amount: 2500000, status: 'rejected', stage: 'Application Rejected', priority: 'low' }
];

const pipelineData = [
  { stage: 'Application Submitted', count: 45, color: '#0891B2' },
  { stage: 'Document Collection', count: 38, color: '#3B82F6' },
  { stage: 'Initial Review', count: 28, color: '#8B5CF6' },
  { stage: 'Credit Assessment', count: 22, color: '#EC4899' },
  { stage: 'Final Approval', count: 15, color: '#F59E0B' },
  { stage: 'Approved', count: 8, color: '#10B981' }
];

const caseAnalysisData = [
  { name: 'Completed', value: applicationStats.approved + applicationStats.rejected, color: '#10B981' },
  { name: 'In Progress', value: applicationStats.underReview + applicationStats.pendingDocuments, color: '#3B82F6' },
  { name: 'Pending', value: 12, color: '#F59E0B' }
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Review financial documents for TechNova Solutions',
    description: 'Complete verification of balance sheet and P&L statements for FY 2023-24',
    priority: 'high',
    dueDate: '2025-01-20',
    assignedTo: 'Rajesh Kumar',
    applicationId: 'APP156',
    completed: false,
    category: 'review'
  },
  {
    id: '2',
    title: 'Follow up with Global Logistics for missing documents',
    description: 'Contact client for updated GST returns and bank statements',
    priority: 'medium',
    dueDate: '2025-01-18',
    assignedTo: 'Priya Sharma',
    applicationId: 'APP155',
    completed: false,
    category: 'follow-up'
  },
  {
    id: '3',
    title: 'Prepare CAM report for Metro Construction',
    description: 'Generate Credit Appraisal Memorandum based on risk analysis',
    priority: 'high',
    dueDate: '2025-01-22',
    assignedTo: 'Sneha Reddy',
    applicationId: 'APP153',
    completed: false,
    category: 'approval'
  },
  {
    id: '4',
    title: 'Document verification for Sunrise Retail',
    description: 'Verify all submitted documents and cross-check with application',
    priority: 'low',
    dueDate: '2025-01-25',
    assignedTo: 'Amit Patel',
    applicationId: 'APP154',
    completed: true,
    category: 'document'
  },
  {
    id: '5',
    title: 'Schedule site visit for Quick Services',
    description: 'Coordinate with client for physical verification of business premises',
    priority: 'medium',
    dueDate: '2025-01-19',
    assignedTo: 'Rajesh Kumar',
    applicationId: 'APP152',
    completed: false,
    category: 'other'
  }
];

export default function ApplicationManagerDashboard() {
  const navigate = useNavigate();
  const [selectedTimeRange, setSelectedTimeRange] = useState('month');
  const [tasks, setTasks] = useState(mockTasks);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'under_review': return 'bg-blue-100 text-blue-800';
      case 'pending_documents': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'review': return 'bg-purple-100 text-purple-800';
      case 'follow-up': return 'bg-blue-100 text-blue-800';
      case 'document': return 'bg-yellow-100 text-yellow-800';
      case 'approval': return 'bg-green-100 text-green-800';
      case 'other': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const toggleTaskComplete = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Task statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed).length;
  const highPriorityTasks = tasks.filter(t => t.priority === 'high' && !t.completed).length;

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome to the system Sir/Madam</h1>
            <p className="text-sm text-gray-600">Manage and monitor loan applications</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold text-gray-900">{applicationStats.totalApplications}</p>
                  <p className="text-xs text-green-600">+{applicationStats.newThisMonth} this month</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Under Review</p>
                  <p className="text-2xl font-bold text-gray-900">{applicationStats.underReview}</p>
                  <p className="text-xs text-blue-600">In progress</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Approved</p>
                  <p className="text-2xl font-bold text-gray-900">{applicationStats.approved}</p>
                  <p className="text-xs text-green-600">This month</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Processing Time</p>
                  <p className="text-2xl font-bold text-gray-900">{applicationStats.avgProcessingTime}</p>
                  <p className="text-xs text-blue-600">Last 30 days</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Case Analysis Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              Case Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="h-96 flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={caseAnalysisData}
                      cx="50%"
                      cy="50%"
                      innerRadius={0}
                      outerRadius={140}
                      paddingAngle={1}
                      dataKey="value"
                    >
                      {caseAnalysisData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div className="ml-8 space-y-3">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Status Breakdown</h4>
                {caseAnalysisData.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded" 
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-600">{item.value} cases</p>
                    </div>
                  </div>
                ))}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-900">
                    Total: {caseAnalysisData.reduce((sum, item) => sum + item.value, 0)} cases
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks to Do Section - Square Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Tasks to Do</span>
                </div>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{pendingTasks}</div>
              <p className="text-xs text-gray-600">Pending tasks</p>
              <div className="mt-3 space-y-2">
                {tasks.filter(task => !task.completed).slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center gap-2 text-xs">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      task.priority === 'high' ? 'bg-red-500' : 
                      task.priority === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                    }`} />
                    <span className="text-gray-700 truncate">{task.title}</span>
                  </div>
                ))}
                {tasks.filter(task => !task.completed).length > 3 && (
                  <p className="text-xs text-blue-600 font-medium">
                    +{tasks.filter(task => !task.completed).length - 3} more
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Application Pipeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pipelineData.map((stage, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: stage.color }}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{stage.stage}</p>
                        <p className="text-xs text-gray-500">{stage.count} applications</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full" 
                          style={{ 
                            width: `${(stage.count / 45) * 100}%`,
                            backgroundColor: stage.color
                          }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 w-12 text-right">
                        {Math.round((stage.count / 45) * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Calendar View and Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Calendar View
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-7 gap-1 text-center">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                    <div key={index} className="text-xs font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: 35 }, (_, i) => {
                    const dayNum = i - 2; // Start from Thursday
                    const isToday = dayNum === 15;
                    const hasEvent = [5, 8, 12, 15, 18, 22, 28].includes(dayNum);
                    const isValidDay = dayNum > 0 && dayNum <= 31;
                    
                    return (
                      <div
                        key={i}
                        className={`
                          text-xs py-2 rounded cursor-pointer transition-colors
                          ${!isValidDay ? 'text-gray-300' : 'text-gray-700 hover:bg-blue-50'}
                          ${isToday ? 'bg-blue-500 text-white hover:bg-blue-600' : ''}
                          ${hasEvent && !isToday ? 'bg-blue-100 text-blue-700 font-medium' : ''}
                        `}
                      >
                        {isValidDay ? dayNum : ''}
                      </div>
                    );
                  })}
                </div>
                <div className="text-xs text-gray-600">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-blue-100 rounded"></div>
                    <span>Upcoming Deadlines</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Jan 18 - TechNova Review</span>
                      <span className="text-blue-600">High</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Jan 22 - Metro Construction</span>
                      <span className="text-orange-600">Medium</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                Alerts & Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-red-800">Urgent: Missing Documents</p>
                      <p className="text-xs text-red-600 mt-1">Global Logistics Ltd - GST returns pending for 3 days</p>
                      <p className="text-xs text-red-500 mt-1">2 hours ago</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Deadline Approaching</p>
                      <p className="text-xs text-yellow-600 mt-1">TechNova Solutions - Financial review due tomorrow</p>
                      <p className="text-xs text-yellow-500 mt-1">5 hours ago</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-800">New Application</p>
                      <p className="text-xs text-blue-600 mt-1">InnovateTech Solutions - ₹8,50,000 loan request</p>
                      <p className="text-xs text-blue-500 mt-1">1 day ago</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-green-800">Application Approved</p>
                      <p className="text-xs text-green-600 mt-1">Sunrise Retail Pvt Ltd - ₹3,500,000 approved</p>
                      <p className="text-xs text-green-500 mt-1">2 days ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        
        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Applications</span>
              <Button variant="outline" className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Application ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Stage</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {recentApplications.map((app) => (
                    <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <p className="text-sm font-medium text-gray-900">{app.id}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{app.customer}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">
                          {new Intl.NumberFormat('en-IN', {
                            style: 'currency',
                            currency: 'INR',
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0
                          }).format(app.amount)}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(app.status)}>
                          {app.status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{app.stage}</p>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getPriorityColor(app.priority)}>
                          {app.priority}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                onClick={() => navigate('/application-manager/applications')}
                variant="outline"
                className="flex items-center justify-center gap-2 h-12"
              >
                <FileText className="w-4 h-4" />
                View All Applications
              </Button>
              <Button 
                onClick={() => navigate('/application-manager/document-tracking')}
                variant="outline"
                className="flex items-center justify-center gap-2 h-12"
              >
                <Upload className="w-4 h-4" />
                Document Tracking
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
