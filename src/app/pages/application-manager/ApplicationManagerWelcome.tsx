import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { Shield, CheckCircle2, ArrowRight, FileText, Lock, Award, Brain, Users, Briefcase, Building2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

export default function ApplicationManagerWelcome() {
  const navigate = useNavigate();
  const location = useLocation();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    // Get user data from location state
    const data = location.state;
    if (!data) {
      navigate('/login');
      return;
    }
    setUserData(data);
  }, [navigate, location.state]);

  const handleProceed = () => {
    if (!acceptedTerms) return;
    
    // Store terms acceptance in session
    sessionStorage.setItem('termsAccepted', 'true');
    
    // Navigate to application manager dashboard
    navigate('/application-manager/dashboard');
  };

  const handleDecline = () => {
    // Clear session and redirect to login
    sessionStorage.clear();
    navigate('/login');
  };

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A2463] via-[#1e3a8a] to-[#0891B2] flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <PageTransition animation="fade">
      <div className="min-h-screen bg-gradient-to-br from-[#0A2463] via-[#1e3a8a] to-[#0891B2] flex items-center justify-center p-4">
        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <Button
            onClick={handleDecline}
            variant="ghost"
            className="text-white hover:bg-white/10 transition-all duration-300"
          >
            <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
            Back to Login
          </Button>
        </div>

        {/* Main Content */}
        <div className="w-full max-w-4xl">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0A2463] rounded-2xl shadow-2xl mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-[#0A2463] mb-2">
                Welcome to Application Manager Portal
              </h1>
              <p className="text-lg text-gray-600">
                CreditMind AI Application Management System
              </p>
              <div className="mt-4 text-sm text-gray-500">
                Logged in as: <span className="font-medium text-[#0A2463]">{userData.email}</span>
              </div>
            </div>

            {/* System Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="border-l-4 border-l-[#0891B2]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#0891B2] rounded-lg flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-[#0A2463]">Application Management</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Manage and track all credit applications efficiently with real-time status updates
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <Lock className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-[#0A2463]">Secure Processing</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    End-to-end encryption and compliance with RBI banking standards
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-[#0A2463]">Analytics Dashboard</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Comprehensive analytics and reporting for application performance metrics
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Terms and Conditions */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Application Manager Terms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                  <div>
                    <h4 className="font-semibold text-[#0A2463] mb-2">1. Application Management</h4>
                    <p className="text-sm text-gray-600">
                      As an Application Manager, you are responsible for processing credit applications, 
                      verifying documents, and ensuring compliance with lending policies.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0A2463] mb-2">2. Data Security</h4>
                    <p className="text-sm text-gray-600">
                      All applicant data accessed through this system is strictly confidential. 
                      Unauthorized sharing of information is prohibited and may result in legal action.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0A2463] mb-2">3. Compliance Requirements</h4>
                    <p className="text-sm text-gray-600">
                      You must ensure all applications meet RBI guidelines, fair lending practices, 
                      and regulatory requirements before approval.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0A2463] mb-2">4. System Access</h4>
                    <p className="text-sm text-gray-600">
                      You are responsible for maintaining the confidentiality of your login credentials. 
                      Any security breaches must be reported immediately to your system administrator.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0A2463] mb-2">5. Audit Trail</h4>
                    <p className="text-sm text-gray-600">
                      All application management activities are logged and may be audited for compliance purposes. 
                      By using this system, you consent to such monitoring.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Acceptance Checkbox */}
            <div className="mb-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 w-4 h-4 text-[#0A2463] border-gray-300 rounded focus:ring-[#0891B2]"
                />
                <div className="text-sm text-gray-700">
                  <span className="font-medium">I have read and agree to the Application Manager Terms</span>
                  <p className="text-xs text-gray-500 mt-1">
                    By checking this box, you acknowledge that you have read, understood, and agree to be bound 
                    by the terms and conditions outlined above.
                  </p>
                </div>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleDecline}
                variant="outline"
                className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Decline
              </Button>
              <Button
                onClick={handleProceed}
                disabled={!acceptedTerms}
                className="flex-1 bg-[#0A2463] hover:bg-[#0A2463]/90 text-white font-medium transition-all duration-300"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Accept and Proceed to Dashboard
              </Button>
            </div>

            {/* Footer Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="text-center text-xs text-gray-500">
                <p>© 2026 CreditMind AI. All rights reserved.</p>
                <p className="mt-1">Protected by 256-bit SSL encryption | Government of India Initiative</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
