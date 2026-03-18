import { Outlet, useNavigate, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  Upload, 
  Brain, 
  BarChart3, 
  FileText, 
  Shield, 
  LogOut,
  Bell,
  Settings,
  Briefcase,
  FileSpreadsheet,
  User,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Activity,
  Target,
  Award
} from 'lucide-react';
import { Button } from './ui/button';
import PageTransition from './PageTransition';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Case Management', href: '/dashboard/case-management', icon: Briefcase },
  { name: 'Loan Case Details', href: '/dashboard/loan-case-details', icon: FileText },
  { name: 'Reports', href: '/dashboard/reports', icon: FileSpreadsheet },
  { name: 'Document Upload', href: '/dashboard/documents', icon: Upload },
  { name: 'AI Processing', href: '/dashboard/ai-processing', icon: Brain },
  { name: 'AI Analysis', href: '/dashboard/ai-analysis', icon: Target },
  { name: 'Credit Appraisal Memo', href: '/dashboard/credit-appraisal-memo', icon: Award },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
];

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [previousPath, setPreviousPath] = useState(location.pathname);

  useEffect(() => {
    // Check if user is authenticated
    const userEmail = sessionStorage.getItem('userEmail');
    const userRole = sessionStorage.getItem('userRole');
    const termsAccepted = sessionStorage.getItem('termsAccepted');
    
    if (!userEmail || !userRole) {
      // User is not authenticated, redirect to login
      navigate('/login');
      return;
    }

    if (!termsAccepted) {
      // User hasn't accepted terms, redirect to terms
      navigate('/terms');
      return;
    }

    // Update current time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Track navigation for animation direction
    setPreviousPath(location.pathname);

    return () => clearInterval(timer);
  }, [navigate, location.pathname]);

  // Determine animation based on navigation direction
  const getAnimationType = () => {
    const currentIndex = navigation.findIndex(item => location.pathname.startsWith(item.href));
    const previousIndex = navigation.findIndex(item => previousPath.startsWith(item.href));
    
    if (currentIndex === -1 || previousIndex === -1) return 'fade';
    
    if (currentIndex > previousIndex) return 'slide-right';
    if (currentIndex < previousIndex) return 'slide-left';
    
    return 'slide-bottom';
  };

  // Get user info from session storage
  const userEmail = sessionStorage.getItem('userEmail') || '';
  const userRole = sessionStorage.getItem('userRole') || '';
  const institution = sessionStorage.getItem('institution') || '';
  
  // Extract name from email (before @ symbol) and capitalize
  const userName = userEmail ? userEmail.split('@')[0].charAt(0).toUpperCase() + userEmail.split('@')[0].slice(1) : 'User';

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/dashboard/';
    }
    return location.pathname.startsWith(href);
  };

  const handleLogout = () => {
    // Show confirmation dialog instead of direct logout
    setShowLogoutDialog(true);
  };

  const confirmLogout = () => {
    // Clear session storage
    sessionStorage.clear();
    // Navigate to login
    navigate('/login');
    setShowLogoutDialog(false);
  };

  const cancelLogout = () => {
    setShowLogoutDialog(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-x-hidden">
      {/* Sidebar */}
      <div className="w-48 bg-[#0A2463] text-white flex flex-col fixed h-screen">
        {/* Logo */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0891B2] rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm">CreditMind AI</h1>
              <p className="text-xs text-blue-200">Enterprise Platform</p>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-3 border-b border-white/10">
          <div className="px-2 py-1 bg-white/5 rounded-lg">
            <p className="text-xs text-blue-200">Logged in as</p>
            <p className="text-sm font-medium capitalize">{userName}</p>
            <p className="text-xs text-blue-200">{userRole.replace('-', ' ')}</p>
            <p className="text-xs text-blue-200">{institution}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.href)}
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-all ${
                  active 
                    ? 'bg-[#0891B2] text-white shadow-lg' 
                    : 'text-blue-100 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Sign Out Only */}
        <div className="p-3 border-t border-white/10">
          <Button 
            onClick={handleLogout}
            variant="ghost" 
            className="w-full justify-start text-blue-100 hover:bg-white/10 hover:text-white h-8 text-xs"
          >
            <LogOut className="w-3 h-3 mr-1" />
            Sign Out
          </Button>
        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 ml-48 flex flex-col overflow-x-hidden">
        {/* Top Header */}
        <header className="bg-[#0A2463] border-b border-blue-800 fixed top-0 left-48 right-0 z-50">
          <div className="px-8 py-2 flex items-center justify-between">
            <div className="flex-1">
              {/* Left side empty for balance */}
            </div>
            <div className="text-white text-center">
              <p className="text-sm font-medium">{institution}</p>
              <p className="text-xs text-blue-200">Main Branch</p>
            </div>
            <div className="flex-1 flex items-center gap-3 justify-end">
              <div className="text-white text-lg font-mono font-bold tracking-wider mr-4">
                {currentTime.toLocaleTimeString('en-US', { 
                  hour12: true, 
                  hour: '2-digit', 
                  minute: '2-digit', 
                  second: '2-digit' 
                })}
              </div>
              <Button variant="ghost" size="icon" className="relative" onClick={() => setShowNotifications(!showNotifications)}>
                <Bell className="w-5 h-5 text-white" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#0891B2] rounded-full"></span>
              </Button>
              <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard/profile')}>
                <Settings className="w-5 h-5 text-white" />
              </Button>
            </div>
          </div>
        </header>

        {/* Notifications Dropdown */}
        {showNotifications && (
          <div className="absolute right-8 top-14 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <div className="p-4 space-y-3">
                <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">High Risk Alert</p>
                    <p className="text-xs text-gray-600 mt-1">ABC Manufacturing Ltd requires immediate attention</p>
                    <p className="text-xs text-gray-400 mt-1">2 minutes ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Application Approved</p>
                    <p className="text-xs text-gray-600 mt-1">XYZ Logistics loan application approved</p>
                    <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Document Expiring</p>
                    <p className="text-xs text-gray-600 mt-1">KYC documents for Global Tech expire in 3 days</p>
                    <p className="text-xs text-gray-400 mt-1">3 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Activity className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">System Update</p>
                    <p className="text-xs text-gray-600 mt-1">CreditMind AI system updated to v2.1.0</p>
                    <p className="text-xs text-gray-400 mt-1">Yesterday</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3 border-t border-gray-200">
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                View all notifications
              </button>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-8 pt-16">
          <PageTransition animation={getAnimationType()}>
            <Outlet />
          </PageTransition>
        </main>
      </div>

      {/* Logout Confirmation Dialog */}
      {showLogoutDialog && (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Confirm Logout</h3>
                <p className="text-sm text-gray-600">Are you sure you want to sign out?</p>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <Button
                onClick={cancelLogout}
                variant="outline"
                className="px-4 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Button>
              <Button
                onClick={confirmLogout}
                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
