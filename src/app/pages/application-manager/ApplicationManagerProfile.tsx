import { useState } from 'react';
import { useNavigate } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Calendar,
  MapPin,
  Briefcase,
  Award,
  Shield,
  Settings,
  LogOut,
  Edit,
  Camera,
  Bell,
  Lock,
  CreditCard,
  FileText,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Download
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

const applicationManagerProfile = {
  personalInfo: {
    employeeId: 'AM2024001',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@creditmind.ai',
    phone: '+91 98765 43210',
    dateOfBirth: '1988-03-15',
    gender: 'Female',
    designation: 'Application Manager',
    department: 'Application Management',
    joinDate: '2022-01-15',
    workLocation: 'Mumbai Main Branch',
    reportingTo: 'Regional Manager',
    employeeStatus: 'Active'
  },
  performance: {
    applicationsProcessed: 156,
    avgProcessingTime: '3.8 days',
    approvalRate: 78,
    customerSatisfaction: 4.2,
    qualityScore: 95,
    efficiencyScore: 88
  },
  skills: [
    'Application Processing',
    'Customer Relationship Management',
    'Document Verification',
    'Risk Assessment',
    'Regulatory Compliance',
    'Team Leadership'
  ],
  certifications: [
    'Certified Application Manager',
    'Risk Management Professional',
    'Banking Operations',
    'Customer Service Excellence'
  ],
  recentActivities: [
    { id: 1, type: 'application_processed', description: 'Processed loan application for Alpha Technologies', timestamp: '2024-12-22T10:30:00', status: 'success' },
    { id: 2, type: 'document_uploaded', description: 'Received documents for Beta Manufacturing', timestamp: '2024-12-22T14:15:00', status: 'success' },
    { id: 3, type: 'application_approved', description: 'Approved Gamma Retail application', timestamp: '2024-12-22T16:45:00', status: 'success' },
    { id: 4, type: 'customer_meeting', description: 'Meeting with Delta Logistics', timestamp: '2024-12-22T11:00:00', status: 'completed' }
  ]
};

export default function ApplicationManagerProfile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editSection, setEditSection] = useState('');

  const handleEdit = (section: string) => {
    setEditSection(section);
    setShowEditModal(true);
  };

  const handleSave = () => {
    // Save logic here
    setShowEditModal(false);
    setEditSection('');
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Application Manager Profile</h1>
            <p className="text-sm text-gray-600">Manage your profile and preferences</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Profile
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Profile Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Overview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900">{applicationManagerProfile.personalInfo.firstName} {applicationManagerProfile.personalInfo.lastName}</h3>
                <p className="text-sm text-gray-500">{applicationManagerProfile.personalInfo.designation}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-4 h-4" />
                    {applicationManagerProfile.personalInfo.workLocation}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {applicationManagerProfile.personalInfo.department}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-green-100 text-green-800">
                    {applicationManagerProfile.personalInfo.employeeStatus}
                  </Badge>
                  <span className="text-xs text-gray-500">Employee ID: {applicationManagerProfile.personalInfo.employeeId}</span>
                </div>
              </div>
            </div>
            <div className="ml-6">
              <Button variant="outline" size="sm" onClick={() => handleEdit('personal')}>
                <Edit className="w-4 h-4" />
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {[
                { id: 'overview', label: 'Overview', icon: User },
                { id: 'performance', label: 'Performance', icon: TrendingUp },
                { id: 'activities', label: 'Recent Activities', icon: Clock },
                { id: 'settings', label: 'Settings', icon: Settings }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 border-transparent ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.icon && <tab.icon className="w-4 h-4 mr-2" />}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Employee ID</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.employeeId}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Phone</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.dateOfBirth}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Gender</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.gender}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Designation</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.designation}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Department</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.department}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Work Location</label>
                        <p className="text-sm text-gray-900">{applicationManagerProfile.personalInfo.workLocation}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Applications Processed</label>
                        <p className="text-2xl font-bold text-gray-900">{applicationManagerProfile.performance.applicationsProcessed}</p>
                        <p className="text-xs text-green-600">+12 this month</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Avg Processing Time</label>
                        <p className="text-2xl font-bold text-gray-900">{applicationManagerProfile.performance.avgProcessingTime}</p>
                        <p className="text-xs text-blue-600">Last 30 days</p>
                      </div>
                      <div>
                        <label className="text font-medium text-gray-700">Approval Rate</label>
                        <p className="text-2xl font-bold text-gray-900">{applicationManagerProfile.performance.approvalRate}%</p>
                        <p className="text-xs text-green-600">Industry benchmark: 72%</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Customer Satisfaction</label>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-gray-900">{applicationManagerProfile.performance.customerSatisfaction}</span>
                          <span className="text-xs text-gray-500">/5.0</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Skills */}
                <Card>
                  <CardHeader>
                    <CardTitle>Skills & Certifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Professional Skills</label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {applicationManagerProfile.skills.map((skill, index) => (
                          <Badge key={index} className="bg-blue-100 text-blue-800">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Certifications</label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {applicationManagerProfile.certifications.map((cert, index) => (
                          <Badge key={index} className="bg-green-100 text-green-800">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'performance' && (
              <div className="space-y-6">
                {/* Performance Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Application Processing Trends</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">This Month</span>
                          <span className="text-sm font-medium text-gray-900">23 applications</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Last Month</span>
                          <span className="text-sm font-medium text-gray-900">18 applications</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-600">+27.8%</span>
                          <span className="text-sm text-gray-900">Growth</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Approval Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Approval Rate</span>
                          <span className="text-sm font-medium text-gray-900">{applicationManagerProfile.performance.approvalRate}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Industry Average: 72%</span>
                          <span className="text-sm text-green-600">+6%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Target: 85%</span>
                          <span className="text-sm text-orange-600">Need improvement</span>
                        </div>
                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 bg-green-600 rounded-full transition-all duration-500"
                              style={{ width: `${applicationManagerProfile.performance.approvalRate}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'activities' && (
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {applicationManagerProfile.recentActivities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            activity.status === 'success' ? 'bg-green-100' : 
                            activity.status === 'completed' ? 'bg-blue-100' : 'bg-gray-100'
                          }`}>
                            {activity.status === 'success' && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                            {activity.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                            {activity.status === 'failed' && <AlertTriangle className="w-4 h-4 text-red-600" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                            <p className="text-xs text-gray-500">{activity.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Notification Settings */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-gray-900">Notifications</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Email Notifications</span>
                          <div className="flex items-center gap-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                defaultChecked={true}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                              />
                              <span className="text-sm text-gray-600">Receive email notifications for new applications</span>
                            </label>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Push Notifications</span>
                          <div className="flex items-center gap-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                defaultChecked={false}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                              />
                              <span className="text-sm text-gray-600">Receive in-app notifications</span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Display Settings */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-gray-900">Display Preferences</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Default View</span>
                          <Select defaultValue="list">
                            <SelectTrigger className="w-32">
                              <SelectValue placeholder="Select view" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="list">List View</SelectItem>
                              <SelectItem value="grid">Grid View</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Language Settings */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-gray-900">Language</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Interface Language</span>
                        <Select defaultValue="en">
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="hi">Hindi</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Theme Settings */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-gray-900">Theme</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Theme Mode</span>
                        <Select defaultValue="light">
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Select theme" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Logout Button */}
                    <div className="pt-4 border-t border-gray-200">
                      <Button variant="outline" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
