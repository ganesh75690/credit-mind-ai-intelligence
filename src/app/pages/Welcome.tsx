import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import PageTransition from '../components/PageTransition';
import { Shield, CheckCircle2, ArrowRight, FileText, Lock, Award, Brain } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export default function Welcome() {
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
    
    // Navigate to main dashboard
    navigate('/dashboard');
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
      <div className="min-h-screen bg-gradient-to-br from-[#0A2463] via-[#1e3a8a] to-[#0891B2] flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-x-hidden">
      {/* Back Button */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
        <Button
          onClick={handleDecline}
          variant="ghost"
          className="text-white hover:bg-white/10 transition-all duration-300 text-sm sm:text-base"
        >
          <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
          <span className="hidden sm:inline">Back to Login</span>
          <span className="sm:hidden">Back</span>
        </Button>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#0A2463] rounded-2xl shadow-2xl mb-4">
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A2463] mb-2">
              Welcome to CreditMind AI
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Next-Generation Credit Underwriting Platform
            </p>
            <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-500">
              Logged in as: <span className="font-medium text-[#0A2463]">{userData.email}</span>
            </div>
          </div>

          {/* System Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="border-l-4 border-l-[#0891B2]">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0891B2] rounded-lg flex items-center justify-center">
                    <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#0A2463] text-sm sm:text-base">AI-Powered Analysis</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">
                  Advanced machine learning algorithms analyze credit applications with 95% accuracy
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#0A2463] text-sm sm:text-base">Bank-Level Security</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">
                  256-bit encryption and compliance with RBI banking standards
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#0A2463] text-sm sm:text-base">Regulatory Compliance</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">
                  Fully compliant with Indian banking regulations and RBI guidelines
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Terms and Conditions */}
          <Card className="mb-6 overflow-hidden">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="w-5 h-5" />
                Terms and Conditions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="px-6 pb-6">
                <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                <div>
                  <h4 className="font-semibold text-[#0A2463] mb-2 text-sm sm:text-base">1. System Usage Agreement</h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    By accessing CreditMind AI, you agree to use this system solely for legitimate credit analysis purposes 
                    in accordance with your institution's policies and applicable laws.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0A2463] mb-2 text-sm sm:text-base">2. Data Confidentiality</h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    All customer data accessed through this system is strictly confidential. Unauthorized disclosure 
                    of information is prohibited and may result in legal action.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0A2463] mb-2 text-sm sm:text-base">3. Compliance Requirements</h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Users must comply with RBI guidelines, fair lending practices, and all applicable 
                    banking regulations when using this system for credit decisions.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0A2463] mb-2 text-sm sm:text-base">4. System Security</h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    You are responsible for maintaining the confidentiality of your login credentials. 
                    Any security breaches must be reported immediately to your system administrator.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0A2463] mb-2 text-sm sm:text-base">5. Audit and Monitoring</h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    All system activities are logged and may be audited for compliance purposes. 
                    By using this system, you consent to such monitoring.
                  </p>
                </div>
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
                <span className="font-medium">I have read and agree to the Terms and Conditions</span>
                <p className="text-xs text-gray-500 mt-1">
                  By checking this box, you acknowledge that you have read, understood, and agree to be bound 
                  by the terms and conditions outlined above.
                </p>
              </div>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleDecline}
              variant="outline"
              className="w-full sm:flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 text-base"
            >
              Decline
            </Button>
            <Button
              onClick={handleProceed}
              disabled={!acceptedTerms}
              className="w-full sm:flex-1 bg-[#0A2463] hover:bg-[#0A2463]/90 text-white font-medium transition-all duration-300 text-base"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Accept and Proceed to Dashboard</span>
              <span className="sm:hidden">Accept & Continue</span>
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
