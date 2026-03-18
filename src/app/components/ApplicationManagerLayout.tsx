import { Outlet, useNavigate, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase,
  Shield, 
  LogOut,
  User
} from 'lucide-react';
import { Button } from './ui/button';
import PageTransition from './PageTransition';

const applicationManagerNavigation = [
  { 
    name: 'Dashboard', 
    href: '/application-manager', 
    icon: LayoutDashboard,
    label: 'dashboard'
  },
  { 
    name: 'Applications', 
    href: '/application-manager/applications', 
    icon: Briefcase,
    label: 'applications'
  },
  { 
    name: 'Case Track', 
    href: '/application-manager/document-tracking', 
    icon: FileText,
    label: 'document-tracking'
  },
  { 
    name: 'Reports', 
    href: '/application-manager/reports', 
    icon: FileText,
    label: 'reports'
  },
  { 
    name: 'Profile', 
    href: '/application-manager/profile', 
    icon: User,
    label: 'profile'
  },
];

export default function ApplicationManagerLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Check if user is authenticated
    const userEmail = sessionStorage.getItem('userEmail');
    const userRole = sessionStorage.getItem('userRole');
    
    if (!userEmail || !userRole) {
      // User is not authenticated, redirect to login
      navigate('/login');
      return;
    }

    // Check if user role is application manager
    if (userRole !== 'application_manager') {
      // User is not an application manager, redirect to appropriate dashboard
      if (userRole === 'credit_officer') {
        navigate('/dashboard');
      } else if (userRole === 'admin') {
        navigate('/admin');
      }
      return;
    }

    // For Application Manager, allow access without terms check
    // Terms acceptance is handled in the welcome page flow
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 border-b border-blue-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center">
                  <div className="w-8 h-8 !bg-blue-700 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <span className="ml-3 text-xl font-bold text-white">CreditMind AI</span>
                </div>
              </div>
              <div className="ml-4 text-sm text-blue-100">
                Application Manager Portal
              </div>
            </div>

            {/* Bank Info - Center */}
            <div className="text-center">
              <div className="text-lg font-semibold text-white">State Bank of India</div>
              <div className="text-sm text-blue-100">Main Branch - New Delhi</div>
            </div>

            {/* Right side items */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-full text-blue-100 hover:text-white hover:bg-blue-700 transition-colors"
                  aria-label="Notifications"
                  title="View notifications"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute top-16 right-4 z-50 w-80 bg-white rounded-lg shadow-lg border border-gray-200">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      <div className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">New application submitted</p>
                            <p className="text-xs text-gray-600 mt-1">TechNova Solutions Pvt Ltd - Working Capital Loan</p>
                            <p className="text-xs text-gray-400 mt-1">2 minutes ago</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t border-gray-200">
                      <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-xs text-blue-100">{currentTime.toLocaleTimeString()}</p>
                </div>
              </div>

              {/* Logout Button */}
              <Button
                variant="ghost"
                onClick={() => setShowLogoutDialog(true)}
                className="text-blue-100 hover:text-white hover:bg-blue-700 transition-colors"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-48 bg-white border-r border-gray-200 min-h-screen flex flex-col">
          {/* User Details Section */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-2">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="text-sm font-medium text-gray-900">
                {sessionStorage.getItem('userEmail')?.split('@')[0] || 'Application Manager'}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {sessionStorage.getItem('institution') || 'CreditMind AI'}
              </div>
              <div className="text-xs text-blue-600 font-medium mt-1">
                Application Manager
              </div>
            </div>
          </div>
          
          <nav className="mt-5 px-2 flex-1">
            <div className="space-y-1">
              {applicationManagerNavigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <button
                    key={item.label}
                    onClick={() => navigate(item.href)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-blue-100 !text-blue-800 border-r-2 border-blue-800'
                        : 'text-gray-600 hover:bg-blue-50 hover:text-blue-800'
                    }`}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Logout Button in Sidebar */}
          <div className="p-3 border-t border-gray-200">
            <Button
              variant="ghost"
              onClick={() => setShowLogoutDialog(true)}
              className="w-full flex items-center justify-start px-3 py-2 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <PageTransition animation="fade">
            <Outlet />
          </PageTransition>
        </main>
      </div>

      {/* Logout Confirmation Dialog */}
      {showLogoutDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Confirm Logout</h3>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to logout from the Application Manager System?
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
  );
}
