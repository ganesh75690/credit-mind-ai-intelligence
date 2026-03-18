import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import PageTransition from '../components/PageTransition';
import { Shield, TrendingUp, BarChart3, Award, ArrowRight, Play, Sparkles, Menu, X, Phone, Mail, MapPin, CheckCircle, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

// Add page transition styles
const pageTransition = {
  enter: "transition-all duration-500 ease-out",
  enterFrom: "opacity-0 translate-y-8",
  enterTo: "opacity-100 translate-y-0",
  leave: "transition-all duration-300 ease-in",
  leaveFrom: "opacity-100 translate-y-0",
  leaveTo: "opacity-0 -translate-y-8"
};

export default function Intro() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [visibleSections, setVisibleSections] = useState({
    hero: false,
    features: false,
    stats: false,
    about: false
  });

  const slides = [
    {
      id: 1,
      title: "AI-Powered Credit Analysis",
      description: "Advanced machine learning algorithms analyze credit risk with unprecedented accuracy",
      icon: TrendingUp,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Real-time Processing Dashboard",
      description: "Comprehensive analytics and insights for informed decision making",
      icon: BarChart3,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "Bank-Grade Security & Compliance",
      description: "Enterprise-level security with full regulatory compliance",
      icon: Shield,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      title: "Award-Winning Performance",
      description: "Trusted by 500+ financial institutions with 99.8% accuracy",
      icon: Award,
      color: "from-amber-500 to-orange-500"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleGetStarted = () => {
    // Add a slight delay for the transition effect
    setTimeout(() => {
      navigate('/login');
    }, 150);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    // Trigger page entrance animation after component mounts
    const pageTimer = setTimeout(() => {
      setIsPageLoading(false);
    }, 300);

    // Trigger staggered section animations
    const heroTimer = setTimeout(() => {
      setVisibleSections(prev => ({ ...prev, hero: true }));
    }, 500);

    const featuresTimer = setTimeout(() => {
      setVisibleSections(prev => ({ ...prev, features: true }));
    }, 800);

    const statsTimer = setTimeout(() => {
      setVisibleSections(prev => ({ ...prev, stats: true }));
    }, 1100);

    const aboutTimer = setTimeout(() => {
      setVisibleSections(prev => ({ ...prev, about: true }));
    }, 1400);

    return () => {
      clearTimeout(pageTimer);
      clearTimeout(heroTimer);
      clearTimeout(featuresTimer);
      clearTimeout(statsTimer);
      clearTimeout(aboutTimer);
    };
  }, []);

  return (
    <PageTransition animation="fade">
      <div 
        className={`min-h-screen bg-cover bg-center bg-no-repeat flex flex-col ${
          isPageLoading 
            ? "opacity-0 translate-y-8" 
            : "opacity-100 translate-y-0 transition-all duration-500 ease-out"
        }`} 
        style={{ backgroundImage: 'url("/src/4b3ba9b0-f3e8-4230-a16e-518d1c309f72.jpg")' }}
      >
      {/* Header */}
      <header className="bg-[#0A2463] text-white border-b border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Government Text */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#0A2463]" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">CreditMind AI</h1>
                <p className="text-xs text-blue-200">Government of India - Integrated Banking Credit Assessment Platform</p>
              </div>
            </div>
            
            {/* Indian Flag - Far Right Corner */}
            <div className="flex items-center gap-2">
              <img 
                src="https://flagcdn.com/w40/in.png" 
                alt="Flag of India" 
                className="w-10 h-6 object-cover rounded shadow-sm"
              />
              <span className="text-sm font-medium text-white">Government of India</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className={`max-w-6xl mx-auto text-center transition-all duration-700 ease-out ${
            visibleSections.hero 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}>
            {/* Logo */}
            <div className="inline-flex items-center justify-center w-24 h-24 bg-[#0A2463] rounded-3xl shadow-2xl mb-8 animate-scale-in">
              <Shield className="w-12 h-12 text-white" />
            </div>

            {/* Title */}
            <h1 className="text-5xl font-bold text-white mb-4">
              CreditMind AI
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Next-Generation Credit Underwriting Platform
            </p>

          {/* Feature Cards Carousel */}
            <div id="features" className={`relative mb-12 transition-all duration-700 ease-out ${
              visibleSections.features 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}>
              <div className="overflow-hidden">
                <div 
                  className={`flex transition-transform duration-500 ease-in-out carousel-slide-${currentSlide}`}
                >
                  {slides.map((slide, index) => (
                    <div key={slide.id} className="w-full flex-shrink-0 px-4">
                      <Card className="bg-white border border-gray-200 shadow-lg hover-lift">
                        <CardContent className="p-8 text-center">
                          <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${slide.color} rounded-2xl mb-4 animate-scale-in`}>
                            <slide.icon className="w-8 h-8 text-white" />
                          </div>
                          <h3 className="text-xl font-bold text-[#0A2463] mb-3">
                            {slide.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {slide.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>

              {/* Carousel Indicators */}
              <div className="flex justify-center gap-2 mb-8">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentSlide === index 
                        ? 'bg-[#0A2463] scale-110' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="space-y-6">
              <Button 
                onClick={handleGetStarted}
                className="bg-[#0A2463] hover:bg-[#1e3a8a] text-white text-lg px-8 py-4 font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <div className="flex items-center justify-center gap-4">
                <Badge className="bg-gray-100 text-gray-700 border-gray-300 px-4 py-2">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Enterprise Grade
                </Badge>
                <Badge className="bg-gray-100 text-gray-700 border-gray-300 px-4 py-2">
                  <Play className="w-4 h-4 mr-2" />
                  AI Powered
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className={`py-16 px-4 bg-gray-50 transition-all duration-700 ease-out ${
          visibleSections.stats 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-[#0A2463] mb-12">Trusted by Leading Institutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center animate-scale-in">
                <div className="text-4xl font-bold text-[#0A2463] mb-2">500+</div>
                <p className="text-gray-600">Financial Institutions</p>
              </div>
              <div className="text-center animate-scale-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-4xl font-bold text-[#0A2463] mb-2">99.8%</div>
                <p className="text-gray-600">Accuracy Rate</p>
              </div>
              <div className="text-center animate-scale-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-4xl font-bold text-[#0A2463] mb-2">75%</div>
                <p className="text-gray-600">Faster Processing</p>
              </div>
              <div className="text-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
                <div className="text-4xl font-bold text-[#0A2463] mb-2">24/7</div>
                <p className="text-gray-600">AI Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className={`py-16 px-4 transition-all duration-700 ease-out ${
          visibleSections.about 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-in-left">
                <h2 className="text-3xl font-bold text-[#0A2463] mb-6">Revolutionizing Credit Underwriting</h2>
                <p className="text-gray-600 mb-6">
                  CreditMind AI represents a paradigm shift in credit risk assessment, combining cutting-edge machine learning algorithms with deep financial expertise to deliver unprecedented accuracy and efficiency.
                </p>
                <p className="text-gray-600 mb-8">
                  Our platform processes millions of data points in real-time, providing financial institutions with comprehensive credit insights that were previously impossible to obtain through traditional methods.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0A2463]">Advanced AI Technology</h3>
                      <p className="text-gray-600 text-sm">State-of-the-art machine learning models trained on decades of financial data</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0A2463]">Regulatory Compliance</h3>
                      <p className="text-gray-600 text-sm">Fully compliant with RBI guidelines and international banking standards</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0A2463]">Enterprise Security</h3>
                      <p className="text-gray-600 text-sm">Bank-grade security with end-to-end encryption and data protection</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-[#0A2463] to-[#1e3a8a] rounded-2xl p-8 text-white animate-slide-in-right">
                <h3 className="text-2xl font-bold mb-6">Key Features</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-blue-300" />
                    <span>Real-time risk assessment</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-blue-300" />
                    <span>Comprehensive analytics dashboard</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-blue-300" />
                    <span>Advanced fraud detection</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-blue-300" />
                    <span>Automated compliance checking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-300" />
                    <span>Digital document processing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#0A2463] rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">CreditMind AI</h3>
                  <p className="text-gray-400 text-sm">Enterprise Platform</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Next-generation credit underwriting platform powered by artificial intelligence, 
                serving financial institutions across India with enterprise-grade security and compliance.
              </p>
              <div className="flex space-x-4">
                <Badge className="bg-gray-800 text-gray-300 border-gray-700">
                  RBI Compliant
                </Badge>
                <Badge className="bg-gray-800 text-gray-300 border-gray-700">
                  ISO 27001 Certified
                </Badge>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300">+91 1800-XXX-XXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300">support@creditmind.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300">Mumbai, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-800 mt-8 pt-8">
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
      </footer>
    </div>
    </PageTransition>
  );
}
