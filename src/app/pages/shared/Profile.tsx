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
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

const userProfile = {
  personalInfo: {
    employeeId: 'EMP2024001',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh.kumar@creditmind.ai',
    phone: '+91 98765 43210',
    dateOfBirth: '1985-06-15',
    gender: 'Male',
    bloodGroup: 'B+',
    maritalStatus: 'Married',
    anniversary: '2012-11-20'
  },
  professionalInfo: {
    designation: 'Senior Credit Analyst',
    department: 'Credit Risk Management',
    branch: 'Mumbai Main Branch',
    reportingManager: 'Priya Sharma',
    employeeType: 'Permanent',
    workEmail: 'rajesh.kumar@creditmindbank.com',
    workPhone: '+91 22 1234 5678',
    extension: '2341',
    joiningDate: '2018-03-15',
    yearsOfExperience: 6.5,
    previousCompanies: 'ICICI Bank, HDFC Bank',
    certifications: 'CFA Level 2, FRM Part 1',
    skills: ['Credit Analysis', 'Risk Assessment', 'Financial Modeling', 'Regulatory Compliance', 'AI Tools']
  },
  performance: {
    quarterlyRating: 4.2,
    annualRating: 4.1,
    casesHandled: 156,
    approvalRate: 78.5,
    avgProcessingTime: 2.3,
    customerSatisfaction: 4.3,
    complianceScore: 98.5,
    achievements: [
      'Best Performer Q4 2024',
      '100% Compliance Score 2024',
      'Innovation Award - AI Implementation',
      'Customer Excellence Award 2023'
    ],
    trainingCompleted: 12,
    pendingTraining: 3
  },
  access: {
    userRole: 'Credit Analyst',
    permissions: [
      'Case Management - View/Edit',
      'Document Upload - Full Access',
      'AI Processing - View Results',
      'Credit Intelligence - Full Access',
      'Reports - Generate/View',
      'Customer Data - Limited Access'
    ],
    lastLogin: '2025-01-22T09:30:00',
    loginHistory: [
      { date: '2025-01-22', time: '09:30 AM', location: 'Mumbai Branch', ip: '192.168.1.100' },
      { date: '2025-01-21', time: '06:15 PM', location: 'Mumbai Branch', ip: '192.168.1.100' },
      { date: '2025-01-21', time: '10:30 AM', location: 'Remote', ip: '203.45.67.89' },
      { date: '2025-01-20', time: '02:45 PM', location: 'Mumbai Branch', ip: '192.168.1.100' }
    ]
  },
  bankDetails: {
    bankName: 'CreditMind AI Banking Solutions',
    branchCode: 'CMB-MUM-001',
    ifsc: 'CRDM0001234',
    branchAddress: '123, Financial District, Bandra Kurla Complex, Mumbai - 400051',
    branchPhone: '+91 22 1234 5678',
    branchEmail: 'mumbai.main@creditmind.ai',
    branchManager: 'Priya Sharma',
    regionalHead: 'Sanjay Verma',
    establishedYear: 2010,
    totalEmployees: 450,
    branchType: 'Corporate Branch'
  }
};

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = () => {
    navigate('/login');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2463] mb-1">User Profile</h1>
          <p className="text-sm text-gray-600">Manage your personal and professional information</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            <Edit className="w-4 h-4 mr-2" />
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Profile Overview Card */}
      <Card className="bg-gradient-to-r from-[#0A2463] to-[#0891B2] text-white">
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-12 h-12" />
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="absolute bottom-0 right-0 bg-white text-[#0A2463] border-white hover:bg-gray-100"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-1">
                {userProfile.personalInfo.firstName} {userProfile.personalInfo.lastName}
              </h2>
              <p className="text-blue-100 mb-3">{userProfile.professionalInfo.designation}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-blue-100">Employee ID</p>
                  <p className="font-semibold">{userProfile.personalInfo.employeeId}</p>
                </div>
                <div>
                  <p className="text-blue-100">Branch</p>
                  <p className="font-semibold">{userProfile.professionalInfo.branch}</p>
                </div>
                <div>
                  <p className="text-blue-100">Department</p>
                  <p className="font-semibold">{userProfile.professionalInfo.department}</p>
                </div>
                <div>
                  <p className="text-blue-100">Experience</p>
                  <p className="font-semibold">{userProfile.professionalInfo.yearsOfExperience} years</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {['personal', 'professional', 'performance', 'access', 'bank'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-[#0891B2] text-[#0891B2]'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Personal Information */}
      {activeTab === 'personal' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">First Name</p>
                  <p className="font-medium">{userProfile.personalInfo.firstName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Last Name</p>
                  <p className="font-medium">{userProfile.personalInfo.lastName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{userProfile.personalInfo.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{userProfile.personalInfo.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date of Birth</p>
                  <p className="font-medium">{formatDate(userProfile.personalInfo.dateOfBirth)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Gender</p>
                  <p className="font-medium">{userProfile.personalInfo.gender}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Blood Group</p>
                  <p className="font-medium">{userProfile.personalInfo.bloodGroup}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Marital Status</p>
                  <p className="font-medium">{userProfile.personalInfo.maritalStatus}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Contact Name</p>
                  <p className="font-medium">Priya Kumar</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Relationship</p>
                  <p className="font-medium">Spouse</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">+91 98765 43211</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-medium">Same as current</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Professional Information */}
      {activeTab === 'professional' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Professional Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Designation</p>
                  <p className="font-medium">{userProfile.professionalInfo.designation}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-medium">{userProfile.professionalInfo.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Branch</p>
                  <p className="font-medium">{userProfile.professionalInfo.branch}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Reporting Manager</p>
                  <p className="font-medium">{userProfile.professionalInfo.reportingManager}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Employee Type</p>
                  <p className="font-medium">{userProfile.professionalInfo.employeeType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Joining Date</p>
                  <p className="font-medium">{formatDate(userProfile.professionalInfo.joiningDate)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Award className="w-5 h-5" />
                Skills & Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Certifications</p>
                <div className="space-y-1">
                  {userProfile.professionalInfo.certifications.split(', ').map((cert, index) => (
                    <Badge key={index} variant="outline" className="mr-2 mb-2">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Skills</p>
                <div className="space-y-1">
                  {userProfile.professionalInfo.skills.map((skill, index) => (
                    <Badge key={index} className="bg-blue-100 text-blue-700 border-blue-300 mr-2 mb-2">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Previous Experience</p>
                <p className="font-medium">{userProfile.professionalInfo.previousCompanies}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Performance */}
      {activeTab === 'performance' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Quarterly Rating</span>
                  <span className="font-medium">{userProfile.performance.quarterlyRating}/5</span>
                </div>
                <Progress value={(userProfile.performance.quarterlyRating / 5) * 100} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Annual Rating</span>
                  <span className="font-medium">{userProfile.performance.annualRating}/5</span>
                </div>
                <Progress value={(userProfile.performance.annualRating / 5) * 100} className="h-2" />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Cases Handled</p>
                  <p className="font-bold text-[#0A2463]">{userProfile.performance.casesHandled}</p>
                </div>
                <div>
                  <p className="text-gray-600">Approval Rate</p>
                  <p className="font-bold text-green-600">{userProfile.performance.approvalRate}%</p>
                </div>
                <div>
                  <p className="text-gray-600">Avg Processing</p>
                  <p className="font-bold text-[#0A2463]">{userProfile.performance.avgProcessingTime} days</p>
                </div>
                <div>
                  <p className="text-gray-600">Satisfaction</p>
                  <p className="font-bold text-blue-600">{userProfile.performance.customerSatisfaction}/5</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Award className="w-5 h-5" />
                Achievements & Training
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">Recent Achievements</p>
                  <div className="space-y-2">
                    {userProfile.performance.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-900">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">Training Progress</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-xs text-gray-600">Completed</p>
                      <p className="text-lg font-bold text-blue-600">{userProfile.performance.trainingCompleted}</p>
                    </div>
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <p className="text-xs text-gray-600">Pending</p>
                      <p className="text-lg font-bold text-yellow-600">{userProfile.performance.pendingTraining}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Access & Security */}
      {activeTab === 'access' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Access Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">User Role</p>
                <Badge className="bg-blue-100 text-blue-700 border-blue-300">
                  {userProfile.access.userRole}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Permissions</p>
                <div className="space-y-1">
                  {userProfile.access.permissions.map((permission, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{permission}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Login</p>
                <p className="font-medium">{formatDateTime(userProfile.access.lastLogin)}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Login History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {userProfile.access.loginHistory.map((login, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{login.date}</p>
                      <p className="text-xs text-gray-600">{login.time} • {login.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">IP: {login.ip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Bank Information */}
      {activeTab === 'bank' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Bank Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Bank Name</p>
                <p className="font-medium">{userProfile.bankDetails.bankName}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Branch Code</p>
                  <p className="font-medium">{userProfile.bankDetails.branchCode}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">IFSC</p>
                  <p className="font-medium">{userProfile.bankDetails.ifsc}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Branch Type</p>
                  <p className="font-medium">{userProfile.bankDetails.branchType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Established</p>
                  <p className="font-medium">{userProfile.bankDetails.establishedYear}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Branch Address</p>
                <p className="font-medium">{userProfile.bankDetails.branchAddress}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
                <Users className="w-5 h-5" />
                Branch Leadership
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Branch Manager</p>
                  <p className="font-medium">{userProfile.bankDetails.branchManager}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Regional Head</p>
                  <p className="font-medium">{userProfile.bankDetails.regionalHead}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Total Employees</p>
                  <p className="font-medium">{userProfile.bankDetails.totalEmployees}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Branch Phone</p>
                  <p className="font-medium">{userProfile.bankDetails.branchPhone}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Branch Email</p>
                <p className="font-medium">{userProfile.bankDetails.branchEmail}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Security Alert */}
      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          Your profile information is secured with bank-level encryption. For security reasons, certain fields can only be modified by HR or system administrators.
        </AlertDescription>
      </Alert>
    </div>
    </PageTransition>
  );
}
