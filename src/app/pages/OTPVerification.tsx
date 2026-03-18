import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import PageTransition from '../components/PageTransition';
import { Shield, ArrowRight, RefreshCw, Mail, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export default function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const [otpInput, setOtpInput] = useState('');
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');
  const [verificationMethod, setVerificationMethod] = useState<'email' | 'mobile'>('email');
  const [manualMobileNumber, setManualMobileNumber] = useState('');

  // Get user data from location state
  const userData = location.state || {};

  useEffect(() => {
    if (userData.email) {
      // Auto-send OTP for email method
      if (verificationMethod === 'email') {
        sendOTP();
      }
    } else {
      navigate('/login');
    }
  }, [userData, navigate, verificationMethod]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (otpSent && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [timeLeft, otpSent]);

  // Generate OTP
  const generateOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOTP(otp);
    return otp;
  };

  // Send OTP
  const sendOTP = () => {
    const otp = generateOTP();
    setOtpSent(true);
    setOtpInput('');
    setTimeLeft(60);
    setCanResend(false);
    
    if (verificationMethod === 'email') {
      // In real app, this would send OTP to email
      console.log(`OTP sent to email ${userData.email}: ${otp}`);
    } else {
      // In real app, this would send OTP to mobile
      console.log(`OTP sent to mobile ${manualMobileNumber}: ${otp}`);
    }
  };

  // Verify OTP
  const verifyOTP = () => {
    if (otpInput === generatedOTP) {
      // Store user session and proceed to welcome page
      sessionStorage.setItem('userRole', userData.role);
      sessionStorage.setItem('institution', userData.institution);
      sessionStorage.setItem('userEmail', userData.email);
      sessionStorage.setItem('employeeId', userData.employeeId);
      
      // Navigate to appropriate dashboard based on user type
      if (userData.employeeId && userData.employeeId.startsWith('12345B')) {
        navigate('/application-manager/dashboard', { state: userData });
      } else {
        navigate('/welcome', { state: userData });
      }
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  // Handle OTP input
  const handleOTPChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtpInput(value);
    setError('');
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otpInput || otpInput.length !== 6) {
      setError('Please enter 6-digit OTP');
      return;
    }
    
    if (verificationMethod === 'mobile' && !manualMobileNumber) {
      setError('Please enter mobile number');
      return;
    }
    
    verifyOTP();
  };

  // Go back to login
  const handleGoBack = () => {
    navigate('/login');
  };

  // Format display text
  const formatDisplayText = (email: string) => {
    const [username, domain] = email.split('@');
    if (username.length > 3) {
      return username.slice(0, 3) + '***@' + domain;
    }
    return email;
  };

  // Format mobile number for display
  const formatMobileNumber = (number: string) => {
    if (number.startsWith('+91')) {
      return number.slice(0, -5) + 'XXXXX';
    }
    return number.slice(0, -4) + 'XXXX';
  };

  // Handle verification method change
  const handleVerificationMethodChange = (value: 'email' | 'mobile') => {
    setVerificationMethod(value);
    setOtpSent(false);
    setTimeLeft(60);
    setCanResend(false);
    setOtpInput('');
    setError('');
    
    if (value === 'email') {
      // Auto-send OTP for email
      sendOTP();
    }
  };

  return (
    <PageTransition animation="scale">
      <div className="min-h-screen bg-gradient-to-br from-[#0A2463] via-[#1e3a8a] to-[#0891B2] flex items-center justify-center p-4">
      {/* Back Button */}
      <div className="absolute top-4 left-4">
        <Button
          onClick={handleGoBack}
          variant="ghost"
          className="text-white hover:bg-white/10 transition-all duration-300"
        >
          <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
          Back to Login
        </Button>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0A2463] rounded-2xl shadow-2xl mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-[#0A2463] mb-2">OTP Verification</h1>
            <p className="text-gray-600">Choose verification method and enter the 6-digit code</p>
          </div>

          {/* Verification Method Selection */}
          <div className="space-y-2 mb-6">
            <Label className="text-sm font-medium text-gray-700">
              Verification Method
            </Label>
            <Select value={verificationMethod} onValueChange={handleVerificationMethodChange}>
              <SelectTrigger className="h-14 border-gray-300 text-base">
                <SelectValue placeholder="Select verification method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="email">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email (Automatic)
                  </div>
                </SelectItem>
                <SelectItem value="mobile">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Mobile Number (Manual)
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Display based on verification method */}
          {verificationMethod === 'email' ? (
            /* Email Display */
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 text-blue-700">
                <Mail className="w-5 h-5" />
                <span className="text-sm font-medium">OTP sent to: {formatDisplayText(userData.email || '')}</span>
              </div>
            </div>
          ) : (
            /* Mobile Number Input and Display */
            <div className="space-y-4 mb-6">
              <div className="space-y-2">
                <Label htmlFor="mobileNumber" className="text-sm font-medium text-gray-700">
                  Mobile Number
                </Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="mobileNumber"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={manualMobileNumber}
                    onChange={(e) => setManualMobileNumber(e.target.value)}
                    className="pl-12 h-14 border-gray-300 text-base"
                  />
                </div>
              </div>
              
              {otpSent && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Phone className="w-5 h-5" />
                    <span className="text-sm font-medium">OTP sent to: {formatMobileNumber(manualMobileNumber)}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* OTP Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* OTP Input */}
            <div className="space-y-2">
              <Label htmlFor="otp" className="text-sm font-medium text-gray-700">
                Enter OTP
              </Label>
              <Input
                id="otp"
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otpInput}
                onChange={handleOTPChange}
                className="h-14 text-center text-lg font-mono border-gray-300"
                maxLength={6}
                autoFocus
              />
            </div>

            {/* Demo OTP Display */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs text-yellow-800 text-center">
                Demo OTP: <span className="font-mono font-bold">{generatedOTP}</span>
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                <span>{error}</span>
              </div>
            )}

            {/* Verify Button */}
            <Button
              type="submit"
              disabled={otpInput.length !== 6 || (verificationMethod === 'mobile' && !manualMobileNumber)}
              className="w-full h-12 bg-[#0A2463] hover:bg-[#0A2463]/90 text-white font-medium rounded-lg transition-all duration-300"
            >
              Verify & Login
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            {/* Send OTP / Resend OTP */}
            <div className="text-center">
              {verificationMethod === 'mobile' ? (
                /* Mobile: Show Send OTP button until OTP is sent */
                !otpSent ? (
                  <Button
                    type="button"
                    onClick={sendOTP}
                    disabled={!manualMobileNumber}
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Send OTP
                  </Button>
                ) : (
                  /* Mobile: Show countdown and resend option */
                  timeLeft > 0 ? (
                    <p className="text-sm text-gray-600">
                      Resend OTP in <span className="font-mono font-bold text-blue-600">{timeLeft}s</span>
                    </p>
                  ) : (
                    <Button
                      type="button"
                      onClick={sendOTP}
                      variant="ghost"
                      className="text-blue-600 hover:text-blue-700 text-sm"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Resend OTP
                    </Button>
                  )
                )
              ) : (
                /* Email: Show countdown and resend option (OTP auto-sent) */
                timeLeft > 0 ? (
                  <p className="text-sm text-gray-600">
                    Resend OTP in <span className="font-mono font-bold text-blue-600">{timeLeft}s</span>
                  </p>
                ) : (
                  <Button
                    type="button"
                    onClick={sendOTP}
                    variant="ghost"
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Resend OTP
                  </Button>
                )
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
    </PageTransition>
  );
}
