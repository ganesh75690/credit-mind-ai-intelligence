import { useParams } from 'react-router';
import { 
  FileText, 
  Download, 
  Printer,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Shield,
  Building2,
  DollarSign,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

const borrowerDetails = {
  name: 'Global Tech Industries Pvt Ltd',
  cin: 'U74999KA2015PTC087654',
  pan: 'AABCG1234F',
  constitution: 'Private Limited Company',
  incorporationDate: 'March 15, 2015',
  registeredOffice: 'Electronic City Phase 1, Bangalore, Karnataka - 560100',
  sector: 'Information Technology - Software Services',
  promoters: 'Mr. Rajesh Kumar (45%), Ms. Priya Sharma (35%)',
};

const loanDetails = {
  type: 'Term Loan',
  amount: '₹50,00,00,000',
  tenure: '5 Years (60 Months)',
  interestRate: '8.5% p.a. (Floating)',
  security: 'First charge on all fixed assets',
  purpose: 'Capacity expansion and technology upgrade',
};

const financialSummary = {
  fy2022: { revenue: 1120, profit: 178, assets: 3240, liabilities: 1876 },
  fy2023: { revenue: 1245, profit: 234, assets: 3567, liabilities: 2134 },
  fy2024: { revenue: 1380, profit: 276, assets: 3890, liabilities: 2320 },
};

const swotAnalysis = {
  strengths: [
    'Strong revenue growth trajectory (CAGR 11.5% over 3 years)',
    'Established client base with Fortune 500 companies',
    'Experienced management team with 20+ years industry expertise',
    'Healthy profit margins (20% net margin)',
    'Strong technical capabilities and R&D focus',
  ],
  weaknesses: [
    'Moderate concentration in top 5 clients (60% revenue)',
    'Working capital intensive business model',
    'Geographic concentration in single market',
  ],
  opportunities: [
    'Industry growing at 12.5% annually',
    'Increasing demand for digital transformation services',
    'Potential for export market expansion',
    'Government initiatives supporting IT sector',
  ],
  threats: [
    'Intense competition from global players',
    'Technology obsolescence risk',
    'Currency fluctuation impact on margins',
    'Talent retention challenges',
  ],
};

const keyRatios = [
  { name: 'Debt-to-Equity Ratio', value: '1.49', benchmark: '< 2.0', status: 'pass' },
  { name: 'Current Ratio', value: '2.34', benchmark: '> 1.5', status: 'pass' },
  { name: 'Interest Coverage Ratio', value: '4.5x', benchmark: '> 2.5x', status: 'pass' },
  { name: 'Debt Service Coverage Ratio', value: '3.2x', benchmark: '> 1.5x', status: 'pass' },
  { name: 'Return on Equity', value: '19.2%', benchmark: '> 15%', status: 'pass' },
  { name: 'Net Profit Margin', value: '20.0%', benchmark: '> 10%', status: 'pass' },
];

const riskIndicators = [
  { category: 'Credit Risk', rating: 'Low', score: 72, color: 'green' },
  { category: 'Market Risk', rating: 'Medium', score: 68, color: 'yellow' },
  { category: 'Operational Risk', rating: 'Low', score: 80, color: 'green' },
  { category: 'Liquidity Risk', rating: 'Low', score: 78, color: 'green' },
];

export default function CAMReport() {
  const { caseId } = useParams();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2463] mb-1">Credit Appraisal Memo (CAM)</h1>
          <p className="text-sm text-gray-600">Case ID: {caseId} • Generated on {new Date().toLocaleDateString('en-IN')}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Print
          </Button>
          <Button className="bg-[#0A2463] hover:bg-[#1e3a8a] flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Document Header */}
      <Card className="border-t-4 border-t-[#0A2463]">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0A2463] rounded-full mb-3">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-[#0A2463] mb-1">CREDIT APPRAISAL MEMORANDUM</h2>
            <p className="text-sm text-gray-600">AI-Powered Credit Assessment Report</p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm border-t border-gray-200 pt-4">
            <div>
              <p className="text-gray-600">Report ID</p>
              <p className="font-semibold text-[#0A2463]">CAM-{caseId}</p>
            </div>
            <div>
              <p className="text-gray-600">Generated Date</p>
              <p className="font-semibold text-[#0A2463]">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div>
              <p className="text-gray-600">Classification</p>
              <Badge className="bg-red-100 text-red-700">CONFIDENTIAL</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Executive Summary */}
      <Card>
        <CardHeader className="bg-[#0A2463] text-white">
          <CardTitle className="text-base font-semibold">I. EXECUTIVE SUMMARY</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">Recommendation: APPROVED</h3>
                  <p className="text-sm text-gray-700">
                    Based on comprehensive financial analysis and AI-powered risk assessment, the credit committee 
                    recommends approval of term loan facility of ₹50 Crores to Global Tech Industries Pvt Ltd. 
                    The borrower demonstrates strong financial fundamentals, consistent growth trajectory, and low default probability (8.5%).
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 border border-gray-200 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Credit Risk Score</p>
                <p className="text-2xl font-bold text-[#0A2463]">72/100</p>
                <Badge className="mt-1 bg-green-100 text-green-700">Low Risk</Badge>
              </div>
              <div className="p-3 border border-gray-200 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Default Probability</p>
                <p className="text-2xl font-bold text-[#0A2463]">8.5%</p>
                <Badge className="mt-1 bg-yellow-100 text-yellow-700">Acceptable</Badge>
              </div>
              <div className="p-3 border border-gray-200 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">AI Confidence</p>
                <p className="text-2xl font-bold text-[#0A2463]">94%</p>
                <Badge className="mt-1 bg-blue-100 text-blue-700">High</Badge>
              </div>
              <div className="p-3 border border-gray-200 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Recommended Interest Rate</p>
                <p className="text-2xl font-bold text-[#0A2463]">8.5%</p>
                <p className="text-xs text-gray-600">p.a. (Floating)</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Borrower Information */}
      <Card>
        <CardHeader className="bg-[#0A2463] text-white">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            II. BORROWER INFORMATION
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <div>
              <p className="text-gray-600">Entity Name</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.name}</p>
            </div>
            <div>
              <p className="text-gray-600">Constitution</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.constitution}</p>
            </div>
            <div>
              <p className="text-gray-600">CIN</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.cin}</p>
            </div>
            <div>
              <p className="text-gray-600">PAN</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.pan}</p>
            </div>
            <div>
              <p className="text-gray-600">Date of Incorporation</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.incorporationDate}</p>
            </div>
            <div>
              <p className="text-gray-600">Industry Sector</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.sector}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600">Registered Office</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.registeredOffice}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600">Promoter Details</p>
              <p className="font-semibold text-[#0A2463]">{borrowerDetails.promoters}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Loan Details */}
      <Card>
        <CardHeader className="bg-[#0A2463] text-white">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            III. PROPOSED CREDIT FACILITY
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <div>
              <p className="text-gray-600">Facility Type</p>
              <p className="font-semibold text-[#0A2463]">{loanDetails.type}</p>
            </div>
            <div>
              <p className="text-gray-600">Loan Amount</p>
              <p className="font-semibold text-[#0A2463] text-lg">{loanDetails.amount}</p>
            </div>
            <div>
              <p className="text-gray-600">Tenure</p>
              <p className="font-semibold text-[#0A2463]">{loanDetails.tenure}</p>
            </div>
            <div>
              <p className="text-gray-600">Interest Rate</p>
              <p className="font-semibold text-[#0A2463]">{loanDetails.interestRate}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600">Security</p>
              <p className="font-semibold text-[#0A2463]">{loanDetails.security}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600">Purpose of Loan</p>
              <p className="font-semibold text-[#0A2463]">{loanDetails.purpose}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Summary */}
      <Card>
        <CardHeader className="bg-[#0A2463] text-white">
          <CardTitle className="text-base font-semibold">IV. FINANCIAL PERFORMANCE SUMMARY (₹ Crores)</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-2 font-semibold text-[#0A2463]">Particulars</th>
                  <th className="text-right py-2 font-semibold text-[#0A2463]">FY 2021-22</th>
                  <th className="text-right py-2 font-semibold text-[#0A2463]">FY 2022-23</th>
                  <th className="text-right py-2 font-semibold text-[#0A2463]">FY 2023-24</th>
                  <th className="text-right py-2 font-semibold text-[#0A2463]">Growth %</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-2 text-gray-700">Total Revenue</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2022.revenue}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2023.revenue}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2024.revenue}</td>
                  <td className="text-right font-medium text-green-600">+10.8%</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-2 text-gray-700">Net Profit</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2022.profit}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2023.profit}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2024.profit}</td>
                  <td className="text-right font-medium text-green-600">+17.9%</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-2 text-gray-700">Total Assets</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2022.assets}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2023.assets}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2024.assets}</td>
                  <td className="text-right font-medium text-green-600">+9.1%</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-2 text-gray-700">Total Liabilities</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2022.liabilities}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2023.liabilities}</td>
                  <td className="text-right font-medium text-[#0A2463]">₹{financialSummary.fy2024.liabilities}</td>
                  <td className="text-right font-medium text-yellow-600">+8.7%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Key Financial Ratios */}
      <Card>
        <CardHeader className="bg-[#0A2463] text-white">
          <CardTitle className="text-base font-semibold">V. KEY FINANCIAL RATIOS</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {keyRatios.map((ratio, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{ratio.name}</p>
                  <p className="text-xs text-gray-600">Benchmark: {ratio.benchmark}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-lg font-bold text-[#0A2463]">{ratio.value}</p>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* SWOT Analysis */}
      <Card>
        <CardHeader className="bg-[#0A2463] text-white">
          <CardTitle className="text-base font-semibold">VI. SWOT ANALYSIS</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Strengths
              </h4>
              <ul className="space-y-1">
                {swotAnalysis.strengths.map((item, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-red-700 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Weaknesses
              </h4>
              <ul className="space-y-1">
                {swotAnalysis.weaknesses.map((item, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Opportunities
              </h4>
              <ul className="space-y-1">
                {swotAnalysis.opportunities.map((item, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-700 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Threats
              </h4>
              <ul className="space-y-1">
                {swotAnalysis.threats.map((item, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Assessment */}
      <Card>
        <CardHeader className="bg-[#0A2463] text-white">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Shield className="w-5 h-5" />
            VII. RISK ASSESSMENT & INDICATORS
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-4">
            {riskIndicators.map((indicator, index) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                indicator.color === 'green' ? 'bg-green-50 border-l-green-500' :
                indicator.color === 'yellow' ? 'bg-yellow-50 border-l-yellow-500' :
                'bg-red-50 border-l-red-500'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-900">{indicator.category}</p>
                  <Badge className={
                    indicator.color === 'green' ? 'bg-green-100 text-green-700' :
                    indicator.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }>
                    {indicator.rating}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        indicator.color === 'green' ? 'bg-green-500' :
                        indicator.color === 'yellow' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${indicator.score}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-[#0A2463] min-w-[3rem]">{indicator.score}/100</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendation */}
      <Card className="border-2 border-green-500">
        <CardHeader className="bg-green-600 text-white">
          <CardTitle className="text-base font-semibold">VIII. AI RECOMMENDATION & CONCLUSION</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-green-900 mb-2">RECOMMENDED FOR APPROVAL</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Based on comprehensive financial analysis, risk assessment, and AI-powered credit scoring, 
                  the credit facility is recommended for approval subject to standard terms and conditions.
                </p>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-gray-600 mb-1">Key Strengths:</p>
                    <ul className="space-y-0.5 text-gray-700">
                      <li>✓ Strong financial fundamentals</li>
                      <li>✓ Consistent revenue growth</li>
                      <li>✓ Healthy debt servicing capacity</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Conditions:</p>
                    <ul className="space-y-0.5 text-gray-700">
                      <li>• Maintain DSCR above 1.5x</li>
                      <li>• Quarterly financial reporting</li>
                      <li>• Annual review of credit limits</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-600 mb-3">Generated by CreditMind AI v3.2.1 • Compliance: RBI Guidelines</p>
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="text-gray-600">Prepared By</p>
                  <p className="font-semibold text-[#0A2463]">AI Credit System</p>
                  <p className="text-gray-600">{new Date().toLocaleDateString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-gray-600">Reviewed By</p>
                  <p className="font-semibold text-[#0A2463]">_________________</p>
                  <p className="text-gray-600">Senior Credit Analyst</p>
                </div>
                <div>
                  <p className="text-gray-600">Approved By</p>
                  <p className="font-semibold text-[#0A2463]">_________________</p>
                  <p className="text-gray-600">Credit Committee Head</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500 pb-8">
        <p>This document is confidential and intended solely for authorized personnel.</p>
        <p className="mt-1">CreditMind AI Platform • Powered by AI • Compliant with RBI Guidelines</p>
      </div>
    </div>
  );
}
