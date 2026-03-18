import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import PageTransition from '../../components/PageTransition';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  DollarSign,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Target,
  Shield,
  FileText,
  ArrowRight,
  Brain,
  Users,
  Search,
  Filter,
  Download,
  RefreshCw,
  Zap,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

const revenueData = [
  { year: 'FY21', revenue: 980, profit: 145 },
  { year: 'FY22', revenue: 1120, profit: 178 },
  { year: 'FY23', revenue: 1245, profit: 234 },
  { year: 'FY24', revenue: 1380, profit: 276 },
];

const debtData = [
  { name: 'Equity', value: 1433, color: '#10B981' },
  { name: 'Long-term Debt', value: 1567, color: '#0891B2' },
  { name: 'Short-term Debt', value: 567, color: '#F59E0B' },
];

const sectorRisk = [
  { subject: 'Market Risk', value: 75 },
  { subject: 'Credit Risk', value: 65 },
  { subject: 'Operational Risk', value: 80 },
  { subject: 'Liquidity Risk', value: 70 },
  { subject: 'Regulatory Risk', value: 85 },
];

const financialRatios = [
  { name: 'Debt-to-Equity', value: 1.49, benchmark: 1.5, status: 'good' },
  { name: 'Current Ratio', value: 2.34, benchmark: 2.0, status: 'good' },
  { name: 'Interest Coverage', value: 4.5, benchmark: 3.0, status: 'good' },
  { name: 'Return on Equity', value: 19.2, benchmark: 15.0, status: 'good' },
  { name: 'Asset Turnover', value: 1.8, benchmark: 1.5, status: 'good' },
];

const marketSignals = [
  { type: 'positive', signal: 'Industry growth rate +12.5% YoY', impact: 'High' },
  { type: 'positive', signal: 'Sector demand increasing', impact: 'Medium' },
  { type: 'warning', signal: 'Raw material price volatility', impact: 'Medium' },
  { type: 'neutral', signal: 'Regulatory changes expected Q2', impact: 'Low' },
];

const aiAgents = [
  {
    name: 'Financial Risk Agent',
    status: 'completed',
    confidence: 94,
    findings: 'Strong financial health indicators detected',
    metrics: { profitability: 'Excellent', liquidity: 'Good', leverage: 'Moderate' }
  },
  {
    name: 'Market Intelligence Agent',
    status: 'completed',
    confidence: 89,
    findings: 'Positive sector outlook with growth opportunities',
    metrics: { marketPosition: 'Strong', competition: 'Moderate', trends: 'Positive' }
  },
  {
    name: 'Fraud Detection Agent',
    status: 'completed',
    confidence: 96,
    findings: 'No suspicious activities detected',
    metrics: { compliance: 'Clean', redFlags: 'None', verification: 'Complete' }
  },
  {
    name: 'Default Prediction Model',
    status: 'completed',
    confidence: 91,
    findings: 'Low default probability based on historical patterns',
    metrics: { probability: '8.5%', timeframe: '12 months', reliability: 'High' }
  }
];

const swotAnalysis = {
  strengths: [
    'Strong revenue growth trajectory (+10.8% YoY)',
    'Healthy profit margins maintained at 20%',
    'Robust cash flow generation',
    'Experienced management team'
  ],
  weaknesses: [
    'Moderate debt levels requiring monitoring',
    'Dependence on key customer segments',
    'Limited geographic diversification'
  ],
  opportunities: [
    'Expanding market size in target sectors',
    'Digital transformation initiatives',
    'Potential for strategic acquisitions',
    'Favorable regulatory environment'
  ],
  threats: [
    'Increasing competitive pressure',
    'Raw material price volatility',
    'Economic uncertainty in key markets',
    'Technology disruption risks'
  ]
};

export default function CreditIntelligence() {
  const navigate = useNavigate();
  const { caseId } = useParams();
  const [selectedAgent, setSelectedAgent] = useState<number | null>(null);

  const riskScore = 72; // Out of 100 (higher is better)
  const defaultProbability = 8.5; // Percentage

  const getColorStyle = (color: string) => {
    return { backgroundColor: color };
  };

  const getBenchmarkPosition = (value: number, benchmark: number) => {
    return { left: `${(benchmark / (benchmark * 1.5)) * 100}%` };
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2463] mb-1">Credit Intelligence Dashboard</h1>
          <p className="text-sm text-gray-600">Case ID: {caseId} • Global Tech Industries Pvt Ltd</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => navigate(`/explainable-ai/${caseId}`)}
          >
            View AI Reasoning
          </Button>
          <Button 
            className="bg-[#0A2463] hover:bg-[#1e3a8a]"
            onClick={() => navigate(`/cam-report/${caseId}`)}
          >
            Generate CAM Report
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Risk Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Credit Risk Score</p>
                <p className="text-4xl font-bold text-[#0A2463]">{riskScore}</p>
                <Badge className="mt-2 bg-green-100 text-green-700">Low Risk</Badge>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <Progress value={riskScore} className="h-2" />
            <p className="text-xs text-gray-600 mt-2">Score: 72/100 (Industry avg: 65)</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Default Probability</p>
                <p className="text-4xl font-bold text-[#0A2463]">{defaultProbability}%</p>
                <Badge className="mt-2 bg-yellow-100 text-yellow-700">Acceptable</Badge>
              </div>
              <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <Progress value={100 - defaultProbability * 10} className="h-2" />
            <p className="text-xs text-gray-600 mt-2">12-month PD forecast</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#0891B2]">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Loan Amount</p>
                <p className="text-4xl font-bold text-[#0A2463]">₹50 Cr</p>
                <Badge className="mt-2 bg-blue-100 text-blue-700">Term Loan</Badge>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-[#0891B2]" />
              </div>
            </div>
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Tenure:</span>
                <span className="font-medium text-gray-900">5 Years</span>
              </div>
              <div className="flex justify-between">
                <span>Interest Rate:</span>
                <span className="font-medium text-gray-900">8.5% p.a.</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue & Profit Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Revenue & Profitability Trend (₹ Crores)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#0891B2" 
                  strokeWidth={3}
                  dot={{ fill: '#0891B2', r: 5 }}
                  name="Revenue"
                />
                <Line 
                  type="monotone" 
                  dataKey="profit" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 5 }}
                  name="Net Profit"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-xs text-gray-600">Revenue Growth (YoY)</p>
                <p className="text-lg font-bold text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +10.8%
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-gray-600">Profit Margin</p>
                <p className="text-lg font-bold text-[#0A2463]">20.0%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Debt Structure */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
              <PieChartIcon className="w-5 h-5" />
              Capital Structure Analysis (₹ Crores)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={debtData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ₹${value}Cr`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {debtData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {debtData.map((item) => (
                <div key={item.name} className="text-center p-2 border border-gray-200 rounded-lg">
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={getColorStyle(item.color)} />
                  <p className="text-xs text-gray-600 mb-1">{item.name}</p>
                  <p className="text-sm font-bold text-[#0A2463]">₹{item.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Ratios & Risk Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Financial Ratios */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Key Financial Ratios Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {financialRatios.map((ratio, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{ratio.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#0A2463]">{ratio.value}</span>
                      <Badge 
                        variant="outline"
                        className="bg-green-50 text-green-700 border-green-300"
                      >
                        ✓ Healthy
                      </Badge>
                    </div>
                  </div>
                  <div className="relative">
                    <Progress value={(ratio.value / (ratio.benchmark * 1.5)) * 100} className="h-2" />
                    <div 
                      className="absolute top-0 h-2 w-0.5 bg-gray-400" 
                      style={getBenchmarkPosition(ratio.value, ratio.benchmark)}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Benchmark: {ratio.benchmark}</span>
                    <span className={ratio.value >= ratio.benchmark ? 'text-green-600' : 'text-yellow-600'}>
                      {ratio.value >= ratio.benchmark ? 'Above' : 'Below'} Industry Standard
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sector Risk Radar */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Risk Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={sectorRisk}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar 
                  name="Risk Score" 
                  dataKey="value" 
                  stroke="#0891B2" 
                  fill="#0891B2" 
                  fillOpacity={0.6} 
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">Overall Risk Rating</p>
              <p className="text-lg font-bold text-[#0A2463]">75/100</p>
              <p className="text-xs text-green-600 mt-1">Strong risk management framework</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Multi-Agent AI Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Multi-Agent AI Credit Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiAgents.map((agent, index) => (
              <div 
                key={index}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                  selectedAgent === index ? 'border-[#0891B2] bg-[#0891B2]/5' : 'border-gray-200 hover:border-[#0891B2]'
                }`}
                onClick={() => setSelectedAgent(index)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-5 h-5 text-[#0891B2]" />
                      <h3 className="text-sm font-semibold text-gray-900">{agent.name}</h3>
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        {agent.confidence}% Confidence
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{agent.findings}</p>
                  </div>
                  {agent.status === 'completed' && (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  )}
                </div>
                <div className="space-y-1">
                  {Object.entries(agent.metrics).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-xs">
                      <span className="text-gray-600 capitalize">{key}:</span>
                      <span className="font-medium text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* SWOT Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
            <Target className="w-5 h-5" />
            AI-Generated SWOT Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="text-sm font-semibold text-green-800 mb-3">Strengths</h3>
              <ul className="space-y-2">
                {swotAnalysis.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-gray-700">
                    <TrendingUp className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h3 className="text-sm font-semibold text-yellow-800 mb-3">Weaknesses</h3>
              <ul className="space-y-2">
                {swotAnalysis.weaknesses.map((weakness, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-gray-700">
                    <AlertTriangle className="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" />
                    {weakness}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="text-sm font-semibold text-blue-800 mb-3">Opportunities</h3>
              <ul className="space-y-2">
                {swotAnalysis.opportunities.map((opportunity, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-gray-700">
                    <TrendingUp className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                    {opportunity}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <h3 className="text-sm font-semibold text-red-800 mb-3">Threats</h3>
              <ul className="space-y-2">
                {swotAnalysis.threats.map((threat, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-gray-700">
                    <AlertTriangle className="w-3 h-3 text-red-600 mt-0.5 flex-shrink-0" />
                    {threat}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendation Summary */}
      <Card className="border-2 border-green-500 bg-green-50">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-green-900 mb-1">Recommended for Approval</h3>
                <p className="text-sm text-green-700 mb-3">
                  Strong financial fundamentals, positive market trends, and low default probability
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full" />
                    <span className="text-green-900">Risk Score: <span className="font-bold">72/100</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full" />
                    <span className="text-green-900">Default Prob: <span className="font-bold">8.5%</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full" />
                    <span className="text-green-900">AI Confidence: <span className="font-bold">94%</span></span>
                  </div>
                </div>
              </div>
            </div>
            <Button 
              className="bg-[#0A2463] hover:bg-[#1e3a8a]"
              onClick={() => navigate(`/explainable-ai/${caseId}`)}
            >
              View Detailed Reasoning
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
    </PageTransition>
  );
}
