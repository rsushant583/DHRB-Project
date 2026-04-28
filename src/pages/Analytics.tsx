
import { useState } from 'react';
import { 
  BarChart as BarChartIcon, 
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  Activity,
  Calendar,
  ArrowUp,
  ArrowDown,
  Info,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import DashboardSidebar from '../components/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import { Button } from '../components/ui/button';

// Mock data for charts
const recordsPerMonth = [
  { name: 'Jan', value: 12 },
  { name: 'Feb', value: 19 },
  { name: 'Mar', value: 15 },
  { name: 'Apr', value: 27 },
  { name: 'May', value: 22 },
  { name: 'Jun', value: 30 },
  { name: 'Jul', value: 24 },
  { name: 'Aug', value: 33 },
  { name: 'Sep', value: 29 },
  { name: 'Oct', value: 36 },
  { name: 'Nov', value: 32 },
  { name: 'Dec', value: 40 },
];

const accessByUser = [
  { name: 'Dr. Johnson', value: 35 },
  { name: 'Dr. Smith', value: 28 },
  { name: 'Dr. Williams', value: 18 },
  { name: 'Dr. Brown', value: 12 },
  { name: 'Others', value: 7 },
];

const recordTypeDistribution = [
  { name: 'Lab Results', value: 45 },
  { name: 'Physical Exams', value: 20 },
  { name: 'Immunizations', value: 15 },
  { name: 'Imaging', value: 10 },
  { name: 'Other', value: 10 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const Analytics = () => {
  const { user } = useAuth();
  const [timeframe, setTimeframe] = useState('month'); // day, week, month, year
  
  // Stats for dashboard
  const stats = {
    totalRecords: 289,
    recordsThisMonth: 40,
    percentChange: 14.3,
    averageAccessTime: '2.3',
    accessRequests: 28,
    approvalRate: 92,
  };
  
  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      
      <div className="flex-1 ml-20 lg:ml-64">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold">Analytics</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-health-500 flex items-center justify-center text-white font-medium text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          {/* Time Range Selector */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium">Health Records Overview</h2>
            <div className="flex bg-white dark:bg-slate-900 rounded-lg border border-border overflow-hidden">
              <button 
                className={`px-3 py-1.5 text-sm ${timeframe === 'day' ? 'bg-health-500 text-white' : 'hover:bg-secondary'}`}
                onClick={() => setTimeframe('day')}
              >
                Day
              </button>
              <button 
                className={`px-3 py-1.5 text-sm ${timeframe === 'week' ? 'bg-health-500 text-white' : 'hover:bg-secondary'}`}
                onClick={() => setTimeframe('week')}
              >
                Week
              </button>
              <button 
                className={`px-3 py-1.5 text-sm ${timeframe === 'month' ? 'bg-health-500 text-white' : 'hover:bg-secondary'}`}
                onClick={() => setTimeframe('month')}
              >
                Month
              </button>
              <button 
                className={`px-3 py-1.5 text-sm ${timeframe === 'year' ? 'bg-health-500 text-white' : 'hover:bg-secondary'}`}
                onClick={() => setTimeframe('year')}
              >
                Year
              </button>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-muted-foreground text-sm">Total Records</p>
                  <h3 className="text-3xl font-bold mt-2">{stats.totalRecords}</h3>
                  <div className="flex items-center mt-1">
                    <div className={`text-xs flex items-center ${stats.percentChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stats.percentChange > 0 ? (
                        <ArrowUp className="h-3 w-3 mr-1" />
                      ) : (
                        <ArrowDown className="h-3 w-3 mr-1" />
                      )}
                      {Math.abs(stats.percentChange)}% from last {timeframe}
                    </div>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <BarChartIcon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-muted-foreground text-sm">Records Added (This Month)</p>
                  <h3 className="text-3xl font-bold mt-2">{stats.recordsThisMonth}</h3>
                  <div className="flex items-center mt-1">
                    <div className="text-xs text-green-600 flex items-center">
                      <ArrowUp className="h-3 w-3 mr-1" />
                      {stats.recordsThisMonth} new records
                    </div>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <LineChartIcon className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-muted-foreground text-sm">Average Access Time</p>
                  <h3 className="text-3xl font-bold mt-2">{stats.averageAccessTime}s</h3>
                  <div className="flex items-center mt-1">
                    <div className="text-xs text-green-600 flex items-center">
                      <ArrowDown className="h-3 w-3 mr-1" />
                      0.3s from last {timeframe}
                    </div>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <Activity className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Records Growth Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="p-5 border-b border-border flex justify-between items-center">
                <h3 className="font-semibold">Records Growth</h3>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
              <div className="p-5">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={recordsPerMonth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" name="Records" fill="#0080ff" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Record Types Distribution */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="p-5 border-b border-border flex justify-between items-center">
                <h3 className="font-semibold">Record Type Distribution</h3>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  This Year
                </Button>
              </div>
              <div className="p-5">
                <div className="flex justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={recordTypeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {recordTypeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
          
          {/* Access Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Access by Healthcare Provider */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="p-5 border-b border-border">
                <h3 className="font-semibold">Access by Healthcare Provider</h3>
              </div>
              <div className="p-5">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={recordsPerMonth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      name="Access Frequency"
                      stroke="#0080ff" 
                      activeDot={{ r: 8 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Access Requests */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="p-5 border-b border-border">
                <h3 className="font-semibold">Access Requests</h3>
              </div>
              <div className="p-5">
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Total Requests</span>
                    <span className="font-medium">{stats.accessRequests}</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-health-500 rounded-full" 
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                </div>
                
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Approval Rate</span>
                    <span className="font-medium">{stats.approvalRate}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 rounded-full" 
                      style={{ width: `${stats.approvalRate}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border text-center">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Info className="h-4 w-4 mr-2" />
                    Data for last 30 days
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Analytics;
