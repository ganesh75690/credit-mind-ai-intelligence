import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import PageTransition from '../components/PageTransition';
import { Shield, Lock, Mail, Building2, AlertCircle, Users, FileText, Eye, EyeOff, TrendingUp, BarChart3, Award, CheckCircle2, ArrowRight, RefreshCw, Sparkles, Zap, Globe, Phone, MapPin, Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

// Add page transition styles
const pageTransition = {
  enter: "transition-all duration-300 ease-in-out",
  enterFrom: "opacity-0 translate-x-4",
  enterTo: "opacity-100 translate-x-0",
  leave: "transition-all duration-300 ease-in-out",
  leaveFrom: "opacity-100 translate-x-0",
  leaveTo: "opacity-0 -translate-x-4"
};

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [role, setRole] = useState('');
  const [institution, setInstitution] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEntering, setIsEntering] = useState(true);
  
  // CAPTCHA states
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [userCaptchaInput, setUserCaptchaInput] = useState('');
  
  // Animation states
  const [animationPhase, setAnimationPhase] = useState(0);
  
  // Digital time state
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Bank search state
  const [bankSearch, setBankSearch] = useState('');
  

  const institutions = [
    { name: 'State Bank of India', role: 'credit-analyst' },
    { name: 'ICICI Bank Ltd', role: 'senior-analyst' },
    { name: 'HDFC Bank Ltd', role: 'risk-manager' },
    { name: 'Axis Bank Ltd', role: 'credit-analyst' },
    { name: 'Punjab National Bank', role: 'auditor' },
    { name: 'Bank of Baroda', role: 'senior-analyst' },
    { name: 'Reserve Bank of India', role: 'risk-manager' },
    { name: 'Securities and Exchange Board', role: 'auditor' },
    { name: 'Canara Bank', role: 'credit-analyst' },
    { name: 'Union Bank of India', role: 'senior-analyst' },
    { name: 'Bank of India', role: 'risk-manager' },
    { name: 'Indian Bank', role: 'auditor' },
    { name: 'Central Bank of India', role: 'credit-analyst' },
    { name: 'Indian Overseas Bank', role: 'senior-analyst' },
    { name: 'UCO Bank', role: 'risk-manager' },
    { name: 'Punjab & Sind Bank', role: 'auditor' },
    { name: 'Bank of Maharashtra', role: 'credit-analyst' },
    { name: 'IDBI Bank Ltd', role: 'senior-analyst' },
    { name: 'Kotak Mahindra Bank', role: 'risk-manager' },
    { name: 'Yes Bank Ltd', role: 'auditor' },
    { name: 'Federal Bank Ltd', role: 'credit-analyst' },
    { name: 'IndusInd Bank Ltd', role: 'senior-analyst' },
    { name: 'South Indian Bank', role: 'risk-manager' },
    { name: 'Karur Vysya Bank', role: 'auditor' },
    { name: 'City Union Bank', role: 'credit-analyst' },
    { name: 'Tamilnad Mercantile Bank', role: 'senior-analyst' },
    { name: 'Bandhan Bank Ltd', role: 'risk-manager' },
    { name: 'IDFC First Bank', role: 'auditor' },
    { name: 'Jammu & Kashmir Bank', role: 'credit-analyst' },
    { name: 'Dhanlaxmi Bank Ltd', role: 'senior-analyst' },
    { name: 'Nainital Bank Ltd', role: 'risk-manager' },
    { name: 'Saraswat Bank Ltd', role: 'auditor' },
    { name: 'Shamrao Vithal Bank', role: 'credit-analyst' },
    { name: 'RBL Bank Ltd', role: 'senior-analyst' },
    { name: 'CSB Bank Ltd', role: 'risk-manager' },
    { name: 'North East Small Finance Bank', role: 'auditor' },
    { name: 'Ujjivan Small Finance Bank', role: 'credit-analyst' },
    { name: 'Jana Small Finance Bank', role: 'senior-analyst' },
    { name: 'AU Small Finance Bank', role: 'risk-manager' },
    { name: 'Fincare Small Finance Bank', role: 'auditor' },
    { name: 'ESAF Small Finance Bank', role: 'credit-analyst' },
    { name: 'Equitas Small Finance Bank', role: 'senior-analyst' },
    { name: 'Suryoday Small Finance Bank', role: 'risk-manager' },
    { name: 'Utkarsh Small Finance Bank', role: 'auditor' },
    { name: 'India Post Payments Bank', role: 'credit-analyst' },
    { name: 'Airtel Payments Bank', role: 'senior-analyst' },
    { name: 'Paytm Payments Bank', role: 'risk-manager' },
    { name: 'Fino Payments Bank', role: 'auditor' },
    { name: 'Jio Payments Bank', role: 'credit-analyst' },
    { name: 'NSDL Payments Bank', role: 'senior-analyst' }
  ];

  const getRoleByInstitution = (institution: string) => {
    const found = institutions.find(inst => inst.name === institution);
    return found ? found.role : 'credit-analyst';
  };

  // Filter banks based on search
  const filteredInstitutions = institutions.filter(bank =>
    bank.name.toLowerCase().includes(bankSearch.toLowerCase())
  );

  // Generate random CAPTCHA with letters
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaQuestion(captcha);
    setCaptchaAnswer(captcha);
    setUserCaptchaInput('');
  };

  // Updated login handler - navigate to appropriate system based on user type
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validate all fields
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    // Additional validation for credit analyst
    if (!institution) {
      setError('Please select your bank institution');
      return;
    }

    if (!employeeId) {
      setError('Please enter your employee ID');
      return;
    }

    // Verify CAPTCHA
    if (userCaptchaInput !== captchaAnswer) {
      setError('Invalid CAPTCHA. Please try again.');
      generateCaptcha();
      return;
    }

    // Determine route based on employee ID pattern
    let route = '/otp-verification';
    
    // All users go through OTP verification first
    // The OTP verification page will handle routing to appropriate welcome page

    const userData = {
      institution,
      email,
      employeeId,
      password,
      role: getRoleByInstitution(institution)
    };

    // Set session storage for authentication
    sessionStorage.setItem('userEmail', email);
    sessionStorage.setItem('userRole', role);
    sessionStorage.setItem('userEmployeeId', employeeId);
    sessionStorage.setItem('userInstitution', institution);
    sessionStorage.setItem('termsAccepted', 'true'); // Auto-accept terms for demo

    navigate(route, { state: userData });
  };

  useEffect(() => {
    // Trigger enter animation after component mounts
    const timer = setTimeout(() => {
      setIsEntering(false);
    }, 50);
    
    // Generate initial CAPTCHA
    generateCaptcha();
    
    // Start left side animations
    const animationTimer = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 4);
    }, 2000);
    
    // Update digital time every second
    const timeTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => {
      clearTimeout(timer);
      clearInterval(animationTimer);
      clearInterval(timeTimer);
    };
  }, []);

  const handleGoBack = () => {
    navigate('/');
  };

  const handleInstitutionChange = (value: string) => {
    setInstitution(value);
    const autoDetectedRole = getRoleByInstitution(value);
    setRole(autoDetectedRole);
  };

  return (
    <PageTransition animation="slide-left">
      <div className={`min-h-screen ${pageTransition.enter} ${
        isEntering ? `${pageTransition.enterFrom}` : `${pageTransition.enterTo}`
      }`}>
      {/* Digital Time - Left Top Corner */}
      <div className="absolute top-4 left-4 z-10">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
          <div className="flex items-center gap-3">
            <div className="text-white font-mono text-lg tracking-wider">
              {currentTime.toLocaleTimeString('en-US', { 
                hour12: false, 
                hour: '2-digit', 
                minute: '2-digit', 
                second: '2-digit' 
              })}
            </div>
            <div className="text-blue-200 text-sm">
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'short', 
                day: 'numeric', 
                month: 'short' 
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Back Button - Top Right */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          onClick={handleGoBack}
          variant="ghost"
          className="text-black hover:bg-gray-100 transition-all duration-300"
        >
          <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
          Back to Home
        </Button>
      </div>

      <div className="flex min-h-screen">
        {/* Left Side - Total Blue Background with Animations */}
        <div className="flex-1 hidden lg:flex text-white bg-[#0A2463] relative overflow-hidden">
          {/* Floating Background Elements */}
          <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          <div className="absolute bottom-1/4 right-1/4">
            <div className="w-24 h-24 bg-cyan-500/20 rounded-full blur-lg animate-pulse delay-1000"></div>
          </div>
          <div className="absolute top-20 right-1/3">
            <div className="w-20 h-20 bg-purple-500/15 rounded-full blur-lg animate-pulse delay-500"></div>
          </div>
          <div className="absolute bottom-32 left-1/3">
            <div className="w-28 h-28 bg-indigo-500/15 rounded-full blur-xl animate-pulse delay-1500"></div>
          </div>
          <div className="absolute top-1/3 right-1/6">
            <div className="w-16 h-16 bg-teal-500/20 rounded-full blur-md animate-pulse delay-750"></div>
          </div>
          <div className="absolute bottom-1/6 left-1/6">
            <div className="w-36 h-36 bg-blue-400/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 space-y-8 max-w-2xl px-8 pt-16">
            {/* Animated Logo */}
            <div className="transition-all duration-700 ease-out transform hover:scale-105">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl shadow-2xl mb-6 animate-pulse">
                <Shield className="w-8 h-8 text-white transition-transform duration-300 hover:rotate-12" />
              </div>
              <h1 className="text-4xl font-bold mb-4 transition-all duration-700 ease-out">
                Welcome to CreditMind AI System
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed transition-all duration-700 delay-100 ease-out">
                Next-Generation Credit Underwriting Platform Powered by Artificial Intelligence
              </p>
            </div>

            {/* Animated Key Benefits */}
            <div className="space-y-3">
              <div className={`flex items-center gap-3 transition-all duration-500 ease-out transform ${
                animationPhase === 0 ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-60'
              }`}>
                <div className="transition-transform duration-300 hover:scale-110">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                </div>
                <span className="text-blue-100 text-sm transition-colors duration-300 hover:text-white">
                  Reduce processing time by 75%
                </span>
              </div>
              <div className={`flex items-center gap-3 transition-all duration-500 ease-out transform delay-100 ${
                animationPhase === 1 ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-60'
              }`}>
                <div className="transition-transform duration-300 hover:scale-110">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                </div>
                <span className="text-blue-100 text-sm transition-colors duration-300 hover:text-white">
                  Improve decision accuracy with AI insights
                </span>
              </div>
              <div className={`flex items-center gap-3 transition-all duration-500 ease-out transform delay-200 ${
                animationPhase === 2 ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-60'
              }`}>
                <div className="transition-transform duration-300 hover:scale-110">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                </div>
                <span className="text-blue-100 text-sm transition-colors duration-300 hover:text-white">
                  Ensure regulatory compliance automatically
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Pure White Login Form */}
        <div className="w-full lg:w-3/5 bg-white flex items-center justify-center">
          <div className="w-full max-w-2xl p-8">
            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0A2463] rounded-2xl shadow-2xl mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-[#0A2463] mb-2">CreditMind AI</h1>
              <p className="text-gray-600 text-sm">Enterprise Credit Underwriting Platform</p>
            </div>

            {/* Desktop Logo */}
            <div className="hidden lg:block text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0A2463] rounded-2xl shadow-2xl mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-[#0A2463] mb-2">CreditMind AI</h1>
              <p className="text-gray-600 text-sm">Enterprise Credit Underwriting Platform</p>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#0A2463] mb-2">Secure Access Portal</h2>
              <p className="text-gray-600">Sign in with your Bank credentials</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Institution Selection */}
              <div className="space-y-2">
                <Label htmlFor="institution" className="text-sm font-medium text-gray-700">
                 Bank Financial 
                </Label>
                <div className="relative">
                  <Select value={institution} onValueChange={handleInstitutionChange}>
                    <SelectTrigger className="h-14 border-gray-300 text-base">
                      <div className="flex items-center gap-2 flex-1">
                        <Search className="w-4 h-4 text-gray-400" />
                        <SelectValue placeholder="Search or select your bank..." />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="max-h-60 overflow-y-auto">
                      <div className="p-2 border-b">
                        <Input
                          type="text"
                          placeholder="Type to search banks..."
                          value={bankSearch}
                          onChange={(e) => setBankSearch(e.target.value)}
                          className="border-gray-300 text-sm"
                          autoFocus
                        />
                      </div>
                      {filteredInstitutions.length > 0 ? (
                        filteredInstitutions.map((inst) => (
                          <SelectItem key={inst.name} value={inst.name}>
                            <div className="flex items-center gap-2">
                              <Building2 className="w-5 h-5 text-gray-500" />
                              {inst.name}
                            </div>
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-2 py-4 text-sm text-gray-500 text-center">
                          No banks found matching "{bankSearch}"
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="analyst@institution.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-14 border-gray-300 text-base"
                  />
                </div>
              </div>

              {/* Employee ID */}
              <div className="space-y-2">
                <Label htmlFor="employeeId" className="text-sm font-medium text-gray-700">
                  Employee ID
                </Label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="employeeId"
                    type="text"
                    placeholder="Enter employee ID"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value.slice(0, 10))}
                    className="pl-12 h-14 border-gray-300 text-base"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password (max 8 chars)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value.slice(0, 8))}
                    maxLength={8}
                    className="pl-12 pr-12 h-14 border-gray-300 text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="text-xs text-gray-500 text-right">
                  {password.length}/8 characters
                </div>
              </div>

              {/* CAPTCHA Verification */}
              <div className="space-y-2">
                <Label htmlFor="captcha" className="text-sm font-medium text-gray-700">
                  Security Verification
                </Label>
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 px-8 py-4 rounded-lg border border-gray-300">
                    <span className="text-2xl font-mono font-bold text-gray-800 tracking-wider">
                      {captchaQuestion}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="p-3 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
                    title="Refresh CAPTCHA"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
                <Input
                  id="captcha"
                  type="text"
                  placeholder="Enter code above"
                  value={userCaptchaInput}
                  onChange={(e) => setUserCaptchaInput(e.target.value)}
                  className="h-14 border-gray-300 text-base"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 bg-[#0A2463] hover:bg-[#0A2463]/90 text-white font-medium rounded-lg transition-all duration-300"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Authenticating...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    Sign In Securely
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </Button>
            </form>

            {/* Footer Links */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <a href="#" className="text-[#0891B2] hover:underline">Forgot Password?</a>
                <a href="#" className="text-[#0891B2] hover:underline">Request Access</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer - Copyright and Security */}
      <div className="w-full bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2026 CreditMind AI. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Protected by 256-bit SSL encryption | Government of India Initiative
            </p>
          </div>
        </div>
      </div>
    </div>
    </PageTransition>
  );
}
