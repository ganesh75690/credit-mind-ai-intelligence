import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { 
  Brain, 
  CheckCircle2, 
  XCircle,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Shield,
  FileText,
  ArrowRight,
  Info,
  Target,
  Activity,
  Zap,
  Eye,
  Search,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

const decisionFactors = [
  {
    category: 'Financial Performance',
    weight: 35,
    score: 82,
    status: 'positive',
    factors: [
      { name: 'Revenue Growth Trajectory', impact: 'High', value: '+10.8% YoY', status: 'positive' },
      { name: 'Profit Margin Trend', impact: 'High', value: '20% (Above Industry)', status: 'positive' },
      { name: 'Cash Flow Stability', impact: 'Medium', value: 'Consistent & Positive', status: 'positive' },
    ]
  },
  {
    category: 'Debt Management',
    weight: 25,
    score: 75,
    status: 'positive',
    factors: [
      { name: 'Debt-to-Equity Ratio', impact: 'High', value: '1.49 (Below threshold)', status: 'positive' },
      { name: 'Interest Coverage Ratio', impact: 'High', value: '4.5x (Strong)', status: 'positive' },
      { name: 'Debt Repayment History', impact: 'Medium', value: 'No defaults', status: 'positive' },
    ]
  },
  {
    category: 'Liquidity Position',
    weight: 20,
    score: 78,
    status: 'positive',
    factors: [
      { name: 'Current Ratio', impact: 'High', value: '2.34 (Healthy)', status: 'positive' },
      { name: 'Quick Ratio', impact: 'Medium', value: '1.87', status: 'positive' },
      { name: 'Working Capital', impact: 'Medium', value: '₹345 Cr (Adequate)', status: 'positive' },
    ]
  },
  {
    category: 'Market & Sector Risk',
    weight: 15,
    score: 68,
    status: 'warning',
    factors: [
      { name: 'Industry Growth Rate', impact: 'High', value: '+12.5% (Strong)', status: 'positive' },
      { name: 'Market Competition', impact: 'Medium', value: 'Moderate', status: 'neutral' },
      { name: 'Raw Material Volatility', impact: 'Medium', value: 'Medium Risk', status: 'warning' },
    ]
  },
  {
    category: 'Corporate Governance',
    weight: 5,
    score: 85,
    status: 'positive',
    factors: [
      { name: 'Management Quality', impact: 'Low', value: 'Experienced Team', status: 'positive' },
      { name: 'Compliance Track Record', impact: 'Low', value: 'No violations', status: 'positive' },
    ]
  },
];

const riskFlags = [
  {
    type: 'mitigated',
    title: 'Sector Cyclicality',
    description: 'Manufacturing sector exposure to economic cycles',
    mitigation: 'Diversified product portfolio and strong order book mitigate this risk',
  },
  {
    type: 'mitigated',
    title: 'Working Capital Requirements',
    description: 'High working capital needs in manufacturing',
    mitigation: 'Strong cash flow generation and banking relationships ensure liquidity',
  },
];

const approvalReasons = [
  'Strong revenue growth of 10.8% YoY with consistent profitability',
  'Excellent debt management with Debt-to-Equity ratio of 1.49',
  'Healthy liquidity position with Current Ratio of 2.34',
  'Industry showing strong growth trajectory (+12.5%)',
  'Clean credit history with no defaults or violations',
  'Experienced management team with proven track record',
];

const keyRiskIndicators = [
  {
    category: 'Financial Risk',
    level: 'low',
    score: 22,
    indicators: [
      { name: 'Liquidity Ratio', value: 2.34, threshold: 1.5, status: 'healthy' },
      { name: 'Debt Service Coverage', value: 4.5, threshold: 2.0, status: 'strong' },
      { name: 'Operating Margin', value: 20.0, threshold: 15.0, status: 'excellent' },
    ]
  },
  {
    category: 'Market Risk',
    level: 'medium',
    score: 45,
    indicators: [
      { name: 'Sector Volatility', value: 'Medium', threshold: 'Low', status: 'moderate' },
      { name: 'Competition Index', value: 6.8, threshold: 5.0, status: 'elevated' },
      { name: 'Market Share', value: 12.5, threshold: 10.0, status: 'good' },
    ]
  },
  {
    category: 'Operational Risk',
    level: 'low',
    score: 18,
    indicators: [
      { name: 'Management Experience', value: 'High', threshold: 'Medium', status: 'excellent' },
      { name: 'Process Maturity', value: 8.2, threshold: 7.0, status: 'mature' },
      { name: 'Technology Stack', value: 'Modern', threshold: 'Current', status: 'updated' },
    ]
  },
  {
    category: 'Compliance Risk',
    level: 'low',
    score: 8,
    indicators: [
      { name: 'Regulatory Compliance', value: 100, threshold: 95, status: 'compliant' },
      { name: 'Audit History', value: 'Clean', threshold: 'Minor Issues', status: 'clean' },
      { name: 'Legal Exposure', value: 'None', threshold: 'Low', status: 'minimal' },
    ]
  }
];

const confidenceLevels = [
  {
    aspect: 'Data Quality',
    confidence: 96,
    factors: [
      'Complete financial statements for 3 years',
      'Audited financials with clean opinions',
      'Real-time banking integration verified',
      'Document authenticity confirmed'
    ]
  },
  {
    aspect: 'Model Performance',
    confidence: 94,
    factors: [
      'Historical accuracy: 94.2% on similar cases',
      'Model trained on 50,000+ credit cases',
      'Regular validation with new data',
      'Bias testing completed and passed'
    ]
  },
  {
    aspect: 'Market Analysis',
    confidence: 89,
    factors: [
      'Current market data integrated',
      'Sector analysis up-to-date',
      'Competitive landscape mapped',
      'Economic indicators considered'
    ]
  },
  {
    aspect: 'Risk Assessment',
    confidence: 92,
    factors: [
      'Multi-factor risk model applied',
      'Stress testing scenarios completed',
      'Industry benchmarks compared',
      'Historical default patterns analyzed'
    ]
  }
];

const decisionExplanation = {
  primary: {
    decision: 'APPROVE',
    confidence: 94,
    rationale: 'Strong financial fundamentals with consistent growth trajectory and healthy risk metrics',
    keyDrivers: [
      'Revenue growth of 10.8% YoY demonstrates strong business momentum',
      'Debt-to-equity ratio of 1.49 is well within acceptable limits',
      'Current ratio of 2.34 indicates excellent liquidity position',
      'Industry sector showing positive growth trends (+12.5%)'
    ]
  },
  sensitivity: [
    {
      factor: 'Revenue Decline',
      impact: 'Medium',
      threshold: 'If revenue drops below 8% growth',
      effect: 'Risk score would increase by 15 points'
    },
    {
      factor: 'Interest Rate Rise',
      impact: 'Low',
      threshold: 'If rates increase by 200bps',
      effect: 'Minimal impact on debt service capacity'
    },
    {
      factor: 'Market Downturn',
      impact: 'Medium',
      threshold: 'If sector growth falls below 5%',
      effect: 'Would require additional collateral review'
    }
  ],
  alternatives: [
    {
      option: 'Standard Approval',
      terms: '₹50 Cr @ 8.5% for 5 years',
      recommendation: 'Recommended - matches risk profile',
      confidence: 94
    },
    {
      option: 'Reduced Amount',
      terms: '₹40 Cr @ 8.25% for 5 years',
      recommendation: 'Conservative alternative',
      confidence: 89
    },
    {
      option: 'Enhanced Monitoring',
      terms: '₹50 Cr @ 8.75% with quarterly reviews',
      recommendation: 'If market conditions deteriorate',
      confidence: 76
    }
  ]
};

export default function ExplainableAI() {
  const navigate = useNavigate();
  const { caseId } = useParams();
  const [selectedView, setSelectedView] = useState('overview');

  const overallScore = decisionFactors.reduce((sum, factor) => sum + (factor.score * factor.weight / 100), 0);

  const keyMetrics = [
    { name: 'Overall Score', value: Math.round(overallScore), max: 100, color: '#10B981' },
    { name: 'Financial Health', value: 82, max: 100, color: '#0891B2' },
    { name: 'Risk Level', value: 28, max: 100, color: '#F59E0B', inverted: true },
    { name: 'AI Confidence', value: 94, max: 100, color: '#6366F1' },
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-50 border-green-300';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-300';
      case 'high': return 'text-red-600 bg-red-50 border-red-300';
      default: return 'text-gray-600 bg-gray-50 border-gray-300';
    }
  };

  const getConfidenceStyle = (confidence: number) => {
  return { background: `conic-gradient(#10B981 ${confidence}%, #E5E7EB ${confidence}%)` };
};

const getConfidenceColor = (confidence: number) => {
  if (confidence >= 90) return 'text-green-600';
  if (confidence >= 75) return 'text-yellow-600';
  return 'text-red-600';
};

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2463] mb-1">Explainable AI Reasoning Engine</h1>
          <p className="text-sm text-gray-600">Case ID: {caseId} • Transparent Credit Decision Analysis</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedView} onValueChange={setSelectedView}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select view" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="overview">Overview</SelectItem>
              <SelectItem value="risk">Risk Analysis</SelectItem>
              <SelectItem value="confidence">Confidence Levels</SelectItem>
              <SelectItem value="explanation">Decision Explanation</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            className="bg-[#0A2463] hover:bg-[#1e3a8a]"
            onClick={() => navigate(`/cam-report/${caseId}`)}
          >
            Generate CAM Report
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* AI Processing Alert */}
      <Alert>
        <Brain className="h-4 w-4" />
        <AlertDescription>
          This explainable AI interface provides complete transparency into the credit decision-making process, 
          including key risk indicators, confidence levels, and detailed reasoning behind each recommendation.
        </AlertDescription>
      </Alert>

      {/* Decision Summary */}
      <Card className="border-2 border-green-500 bg-gradient-to-r from-green-50 to-green-100">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-2xl font-bold text-green-900">Recommended for Approval</h2>
                <Badge className="bg-green-600 text-white">AI Decision</Badge>
              </div>
              <p className="text-sm text-green-700 mb-4">
                Based on comprehensive analysis of financial data, market conditions, and risk factors, 
                the AI system recommends approval of this credit application with standard terms.
              </p>
              <div className="grid grid-cols-4 gap-4">
                {keyMetrics.map((metric) => (
                  <div key={metric.name} className="bg-white rounded-lg p-3 border border-green-200">
                    <p className="text-xs text-gray-600 mb-1">{metric.name}</p>
                    <p className="text-xl font-bold text-[#0A2463] mb-2">{metric.value}%</p>
                    <Progress 
                      value={metric.inverted ? 100 - metric.value : metric.value} 
                      className="h-1.5" 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Risk Indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
            <Target className="w-5 h-5" />
            Key Risk Indicators Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {keyRiskIndicators.map((risk, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-gray-900">{risk.category}</h3>
                  <Badge className={getRiskColor(risk.level)}>
                    {risk.level.charAt(0).toUpperCase() + risk.level.slice(1)} Risk
                  </Badge>
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                    <span>Risk Score</span>
                    <span className="font-medium">{risk.score}/100</span>
                  </div>
                  <Progress value={risk.score} className="h-2" />
                </div>
                <div className="space-y-2">
                  {risk.indicators.map((indicator, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-900">{indicator.name}</p>
                        <p className="text-xs text-gray-600">
                          Value: {indicator.value} | Threshold: {indicator.threshold}
                        </p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          indicator.status === 'excellent' || indicator.status === 'strong' || indicator.status === 'healthy' ? 'text-green-600 border-green-300' :
                          indicator.status === 'good' || indicator.status === 'moderate' ? 'text-yellow-600 border-yellow-300' :
                          'text-red-600 border-red-300'
                        }`}
                      >
                        {indicator.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Confidence Levels */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
            <Zap className="w-5 h-5" />
            AI Confidence Levels
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {confidenceLevels.map((confidence, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900">{confidence.aspect}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${getConfidenceColor(confidence.confidence)}`}>
                      {confidence.confidence}%
                    </span>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center"
                         style={getConfidenceStyle(confidence.confidence)}>
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <Brain className="w-5 h-5 text-[#0A2463]" />
                      </div>
                    </div>
                  </div>
                </div>
                <Progress value={confidence.confidence} className="h-2 mb-3" />
                <div className="space-y-1">
                  {confidence.factors.map((factor, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-700">{factor}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Decision Explanation */}
      <Card className="border-2 border-[#0891B2]">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Detailed Decision Explanation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Primary Decision */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-blue-900">Primary Decision: {decisionExplanation.primary.decision}</h3>
                    <p className="text-sm text-blue-700">Confidence: {decisionExplanation.primary.confidence}%</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-3">{decisionExplanation.primary.rationale}</p>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-900">Key Drivers:</p>
                {decisionExplanation.primary.keyDrivers.map((driver, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{driver}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sensitivity Analysis */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Sensitivity Analysis</h4>
              <div className="space-y-2">
                {decisionExplanation.sensitivity.map((sensitivity, index) => (
                  <div key={index} className="flex items-start justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{sensitivity.factor}</p>
                      <p className="text-xs text-gray-600">{sensitivity.threshold}</p>
                      <p className="text-xs text-yellow-700 font-medium">{sensitivity.effect}</p>
                    </div>
                    <Badge variant="outline" className="text-yellow-600 border-yellow-300">
                      {sensitivity.impact} Impact
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Alternative Options */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Alternative Options</h4>
              <div className="space-y-2">
                {decisionExplanation.alternatives.map((alternative, index) => (
                  <div key={index} className={`p-3 rounded-lg border ${
                    index === 0 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{alternative.option}</p>
                        <p className="text-xs text-gray-600">{alternative.terms}</p>
                        <p className="text-xs text-gray-700 mt-1">{alternative.recommendation}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="text-xs mb-1">
                          {alternative.confidence}% Confidence
                        </Badge>
                        {index === 0 && (
                          <div className="text-xs text-green-600 font-medium">Recommended</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Approval Reasons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Key Reasons for Approval
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {approvalReasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-900">{reason}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
              <Shield className="w-5 h-5 text-yellow-600" />
              Risk Flags & Mitigation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {riskFlags.map((flag, index) => (
                <div key={index} className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-start gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">{flag.title}</h4>
                      <p className="text-xs text-gray-600 mb-2">{flag.description}</p>
                    </div>
                  </div>
                  <div className="pl-7 p-2 bg-white rounded border border-yellow-200">
                    <p className="text-xs text-gray-700">
                      <span className="font-semibold text-green-700">✓ Mitigated:</span> {flag.mitigation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Model Information */}
      <Card className="border border-[#0891B2]">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
            <Brain className="w-5 h-5 text-[#0891B2]" />
            AI Model Information & Transparency
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-gray-600 mb-2">Model Version</p>
              <p className="text-sm font-semibold text-[#0A2463] mb-3">CreditMind AI v3.2.1</p>
              <p className="text-xs text-gray-600 mb-1">Training Data</p>
              <p className="text-xs text-gray-700">50,000+ credit cases</p>
              <p className="text-xs text-gray-700">RBI guidelines compliant</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-2">Performance Metrics</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-700">Accuracy:</span>
                  <span className="font-semibold text-[#0A2463]">94.2%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-700">Precision:</span>
                  <span className="font-semibold text-[#0A2463]">92.8%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-700">Recall:</span>
                  <span className="font-semibold text-[#0A2463]">91.5%</span>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-2">Compliance & Audit</p>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-700">RBI Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-700">Audited Model</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-700">Bias-tested</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-700">Explainable AI</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Human Review Note */}
      <Card className="bg-blue-50 border border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1">Human Review Required</p>
              <p className="text-sm text-blue-700">
                This AI recommendation is subject to review and final approval by authorized credit officers. 
                The AI analysis serves as a decision support tool and does not replace human judgment.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
