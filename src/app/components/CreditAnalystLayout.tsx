import { Outlet, useNavigate, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  Briefcase,
  FileText, 
  Upload, 
  Brain, 
  BarChart3, 
  FileSpreadsheet,
  Shield, 
  LogOut,
  Bell,
  Settings,
  User,
  Activity,
  TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import PageTransition from './PageTransition';

const creditAnalystNavigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Case Management', href: '/dashboard/case-management', icon: Briefcase },
  { name: 'Document Upload', href: '/dashboard/document-upload', icon: Upload },
  { name: 'AI Processing', href: '/dashboard/ai-processing', icon: Brain },
  { name: 'Credit Intelligence', href: '/dashboard/credit-intelligence', icon: BarChart3 },
  { name: 'Explainable AI', href: '/dashboard/explainable-ai', icon: TrendingUp },
  { name: 'CAM Report', href: '/dashboard/cam-report', icon: Shield },
  { name: 'Reports', href: '/dashboard/reports', icon: FileSpreadsheet },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
];

export default function CreditAnalystLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const userEmail = sessionStorage.getItem('userEmail');
    const userRole = sessionStorage.getItem('userRole');
    const termsAccepted = sessionStorage.getItem('termsAccepted');
    
    if (!userEmail || !userRole) {
      navigate('/login');
      return;
    }

    if (!termsAccepted) {
      navigate('/terms');
      return;
    }

    // Update current time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <PageTransition animation="fade">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <span className="ml-3 text-xl font-bold text-gray-900">CreditMind AI</span>
                  </div>
                </div>
                <div className="ml-4 text-sm text-gray-500">
                  Credit Analyst System
                </div>
              </div>

              {/* Right side */}
              <div className="flex items-center space-x-4">
                {/* Time Display */}
                <div className="text-sm text-gray-600">
                  {currentTime.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    hour12: false 
                  })}
                </div>

                {/* Notifications */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </Button>

                {/* User Menu */}
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {sessionStorage.getItem('userEmail')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {sessionStorage.getItem('userRole')}
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                </div>

                {/* Logout */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowLogoutDialog(true)}
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Sidebar */}
          <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
            <nav className="mt-5 px-2">
              <div className="space-y-1">
                {creditAnalystNavigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <button
                      key={item.name}
                      onClick={() => navigate(item.href)}
                      className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <item.icon className="mr-3 h-5 w-5" />
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </div>

        {/* Logout Confirmation Dialog */}
        {showLogoutDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Confirm Logout</h3>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to logout from the Credit Analyst System?
              </p>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowLogoutDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleLogout}
                  className="flex-1 bg-red-600 hover:bg-red-700"
                >
                  Logout
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
