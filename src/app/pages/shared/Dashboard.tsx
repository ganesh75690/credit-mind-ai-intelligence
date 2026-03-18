import { useNavigate } from 'react-router';
import { useState } from 'react';
import PageTransition from '../../components/PageTransition';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Clock,
  DollarSign,
  Users,
  FileText,
  ArrowRight,
  Activity,
  Briefcase,
  FileSpreadsheet,
  Upload,
  CheckSquare,
  Plus,
  Trash2,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const riskAlerts = [
  { id: 'CA001', entity: 'ABC Manufacturing Ltd', risk: 'High', severity: 'critical', alert: 'Debt-to-Equity ratio exceeds threshold' },
  { id: 'CA002', entity: 'XYZ Logistics Pvt Ltd', risk: 'Medium', severity: 'warning', alert: 'Cash flow volatility detected' },
  { id: 'CA003', entity: 'Tech Solutions Inc', risk: 'Low', severity: 'info', alert: 'Minor documentation gap' },
];

const pipelineData = [
  { stage: 'Submitted', count: 45, color: '#0891B2' },
  { stage: 'Under Review', count: 32, color: '#0A2463' },
  { stage: 'AI Analysis', count: 28, color: '#06B6D4' },
  { stage: 'Approved', count: 67, color: '#10B981' },
  { stage: 'Rejected', count: 12, color: '#EF4444' },
];

const revenueData = [
  { month: 'Jan', value: 245 },
  { month: 'Feb', value: 280 },
  { month: 'Mar', value: 320 },
  { month: 'Apr', value: 295 },
  { month: 'May', value: 350 },
  { month: 'Jun', value: 380 },
];

const sectorData = [
  { name: 'Manufacturing', value: 35, color: '#0A2463' },
  { name: 'Technology', value: 28, color: '#0891B2' },
  { name: 'Infrastructure', value: 22, color: '#06B6D4' },
  { name: 'Services', value: 15, color: '#10B981' },
];

const activeCases = [
  { id: 'CA105', entity: 'Global Tech Industries', amount: '₹50 Cr', status: 'AI Processing', progress: 75, risk: 'Low' },
  { id: 'CA104', entity: 'Prime Infrastructure Ltd', amount: '₹120 Cr', status: 'Document Review', progress: 45, risk: 'Medium' },
  { id: 'CA103', entity: 'Metro Logistics Corp', amount: '₹35 Cr', status: 'Final Review', progress: 90, risk: 'Low' },
  { id: 'CA102', entity: 'Sunrise Manufacturing', amount: '₹85 Cr', status: 'Credit Analysis', progress: 60, risk: 'High' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Get current date and day
  const currentDate = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  const formattedDate = currentDate.toLocaleDateString('en-US', options);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review pending loan applications', completed: false, priority: 'high' },
    { id: 2, text: 'Update risk assessment for ABC Manufacturing', completed: false, priority: 'medium' },
    { id: 3, text: 'Generate monthly compliance report', completed: true, priority: 'low' },
    { id: 4, text: 'Follow up with XYZ Logistics', completed: false, priority: 'high' },
    { id: 5, text: 'Schedule board meeting for Q2 review', completed: false, priority: 'medium' }
  ]);

  const [events, setEvents] = useState([
    { id: 1, title: 'Board Meeting - Q2 Review', date: '2024-03-15', time: '10:00 AM', type: 'meeting' },
    { id: 2, title: 'Compliance Report Due', date: '2024-03-18', time: '05:00 PM', type: 'deadline' },
    { id: 3, title: 'Loan Application Deadline', date: '2024-03-20', time: '11:59 PM', type: 'deadline' },
    { id: 4, title: 'Client Call - ABC Manufacturing', date: '2024-03-22', time: '02:00 PM', type: 'call' }
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addTask = (text: string) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      priority: 'medium'
    };
    setTasks([newTask, ...tasks]);
  };

  return (
    <PageTransition animation="slide-bottom">
      <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#0A2463] mb-1">Hello, Welcome to system</h1>
        <p className="text-sm text-black font-medium">{formattedDate}</p>
        <p className="text-xs text-gray-500 mt-1">Real-time credit analytics and portfolio monitoring</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-[#0891B2] hover-lift">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Cases</p>
                <p className="text-2xl font-bold text-[#0A2463]">156</p>
                <p className="text-xs text-green-600 mt-1">↑ 12% from last month</p>
              </div>
              <div className="w-12 h-12 bg-[#0891B2]/10 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-[#0891B2]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover-lift">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Approved Today</p>
                <p className="text-2xl font-bold text-[#0A2463]">23</p>
                <p className="text-xs text-green-600 mt-1">↑ 8% from yesterday</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500 hover-lift">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Review</p>
                <p className="text-2xl font-bold text-[#0A2463]">42</p>
                <p className="text-xs text-yellow-600 mt-1">→ No change</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 hover-lift">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">High Risk</p>
                <p className="text-2xl font-bold text-[#0A2463]">8</p>
                <p className="text-xs text-red-600 mt-1">↓ 3% from last week</p>
              </div>
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loan Pipeline Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463]">Loan Pipeline Stages</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={pipelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="stage" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sector Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463]">Sector Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Active Cases & Risk Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Cases */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold text-[#0A2463]">Active Credit Cases</CardTitle>
              <Button variant="ghost" size="sm" className="text-[#0891B2]">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeCases.map((case_) => (
                <div 
                  key={case_.id} 
                  className="p-4 border border-gray-200 rounded-lg hover:border-[#0891B2] transition-colors cursor-pointer"
                  onClick={() => navigate(`/credit-intelligence/${case_.id}`)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-[#0A2463]">{case_.id}</span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            case_.risk === 'High' ? 'border-red-500 text-red-700' :
                            case_.risk === 'Medium' ? 'border-yellow-500 text-yellow-700' :
                            'border-green-500 text-green-700'
                          }`}
                        >
                          {case_.risk} Risk
                        </Badge>
                      </div>
                      <p className="text-sm font-medium text-gray-900">{case_.entity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#0A2463]">{case_.amount}</p>
                      <p className="text-xs text-gray-500">{case_.status}</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">Processing Progress</span>
                      <span className="text-xs font-medium text-[#0891B2]">{case_.progress}%</span>
                    </div>
                    <Progress value={case_.progress} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0A2463] flex items-center gap-2">
              <Activity className="w-4 h-4" />
              AI Risk Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {riskAlerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-3 rounded-lg border-l-4 ${
                    alert.severity === 'critical' ? 'bg-red-50 border-l-red-500' :
                    alert.severity === 'warning' ? 'bg-yellow-50 border-l-yellow-500' :
                    'bg-blue-50 border-l-blue-500'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                      alert.severity === 'critical' ? 'text-red-600' :
                      alert.severity === 'warning' ? 'text-yellow-600' :
                      'text-blue-600'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold">{alert.id}</span>
                        <Badge variant="outline" className="text-xs">
                          {alert.risk}
                        </Badge>
                      </div>
                      <p className="text-xs font-medium text-gray-900 mb-1">{alert.entity}</p>
                      <p className="text-xs text-gray-600">{alert.alert}</p>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full text-[#0891B2] border-[#0891B2]">
                View All Alerts
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Health Indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0A2463]">Revenue Trend Analysis (₹ Crores)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#0891B2" 
                strokeWidth={3}
                dot={{ fill: '#0891B2', r: 4 }}
                name="Portfolio Value"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>

    {/* Task Management & Calendar */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="hover-lift">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-[#0A2463]" />
            Task Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Add Task Input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add a new task..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                    addTask(e.currentTarget.value.trim());
                    e.currentTarget.value = '';
                  }
                }}
              />
              <Button 
                onClick={() => {
                  const input = document.querySelector('input') as HTMLInputElement;
                  if (input?.value.trim()) {
                    addTask(input.value.trim());
                    input.value = '';
                  }
                }}
                className="px-4 py-2 bg-[#0891B2] text-white rounded-lg hover:bg-[#0770A3]"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Task List */}
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`flex-shrink-0 w-5 h-5 rounded border-2 ${
                      task.completed 
                        ? 'bg-[#0891B2] border-[#0891B2]' 
                        : 'border-gray-300 hover:border-[#0891B2]'
                    }`}
                  >
                    {task.completed && <CheckSquare className="w-full h-full text-white" />}
                  </button>
                  <span className={`flex-1 text-sm ${
                    task.completed ? 'line-through text-gray-500' : 'text-gray-700'
                  }`}>
                    {task.text}
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge className={`${
                      task.priority === 'high' ? 'bg-red-100 text-red-800' :
                      task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {task.priority}
                    </Badge>
                    <Button
                      onClick={() => deleteTask(task.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="hover-lift">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#0A2463]" />
            Calendar View
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#0A2463]">March 2024</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-gray-600">
                  Previous
                </Button>
                <Button variant="outline" size="sm" className="text-gray-600">
                  Next
                </Button>
              </div>
            </div>
            
            {/* Events List */}
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {events.map((event) => (
                <div key={event.id} className={`p-3 rounded-lg border-l-4 ${
                  event.type === 'deadline' ? 'border-red-500 bg-red-50' :
                  event.type === 'meeting' ? 'border-blue-500 bg-blue-50' :
                  'border-green-500 bg-green-50'
                }`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm text-gray-900">{event.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">{event.date}</span>
                        <span className="text-xs text-gray-400">{event.time}</span>
                      </div>
                    </div>
                    <Badge className={`${
                      event.type === 'deadline' ? 'bg-red-100 text-red-800' :
                      event.type === 'meeting' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {event.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    {/* Navigation Buttons */}
    <div className="flex gap-4 justify-center mt-8">
      <Button 
        onClick={() => navigate('/dashboard/case-management')}
        className="bg-[#0A2463] hover:bg-[#0891B2] text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
      >
        <Briefcase className="w-5 h-5" />
        Case Management
      </Button>
      <Button 
        onClick={() => navigate('/dashboard/reports')}
        className="bg-[#0A2463] hover:bg-[#0891B2] text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
      >
        <FileSpreadsheet className="w-5 h-5" />
        Reports
      </Button>
      <Button 
        onClick={() => navigate('/dashboard/documents')}
        className="bg-[#0A2463] hover:bg-[#0891B2] text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
      >
        <Upload className="w-5 h-5" />
        Document Upload
      </Button>
    </div>
    </PageTransition>
  );
}
