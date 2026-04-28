
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart, 
  Plus, 
  ChevronRight, 
  FileText, 
  Bell, 
  Shield, 
  Clock, 
  Users
} from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

interface DashboardData {
  stats: {
    totalRecords: number;
    pendingRequests: number;
    approvedRequests: number;
    rejectedRequests: number;
  };
  recentActivity: Array<{
    id: string;
    type: string;
    description: string;
    time: string;
  }>;
}

// Mock data for the dashboard
const mockPatientData: DashboardData = {
  stats: {
    totalRecords: 12,
    pendingRequests: 3,
    approvedRequests: 8,
    rejectedRequests: 2,
  },
  recentActivity: [
    {
      id: '1',
      type: 'access_request',
      description: 'Dr. Sarah Johnson requested access to your records',
      time: '2 hours ago',
    },
    {
      id: '2',
      type: 'upload',
      description: 'You uploaded a new medical record',
      time: '5 hours ago',
    },
    {
      id: '3',
      type: 'approval',
      description: 'You approved access for Dr. Michael Chen',
      time: '1 day ago',
    },
    {
      id: '4',
      type: 'view',
      description: 'Dr. Michael Chen viewed your records',
      time: '1 day ago',
    },
  ],
};

const mockDoctorData: DashboardData = {
  stats: {
    totalRecords: 45,
    pendingRequests: 7,
    approvedRequests: 32,
    rejectedRequests: 6,
  },
  recentActivity: [
    {
      id: '1',
      type: 'approval',
      description: 'Emma Rodriguez approved your access request',
      time: '1 hour ago',
    },
    {
      id: '2',
      type: 'rejection',
      description: 'John Smith rejected your access request',
      time: '3 hours ago',
    },
    {
      id: '3',
      type: 'request',
      description: 'You requested access to Robert Brown\'s records',
      time: '6 hours ago',
    },
    {
      id: '4',
      type: 'view',
      description: 'You viewed Jane Doe\'s medical history',
      time: '1 day ago',
    },
  ],
};

const Dashboard = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

  useEffect(() => {
    // Redirect if not authenticated
    if (!isLoading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, isLoading, navigate]);

  useEffect(() => {
    // Set mock data based on user role
    if (user?.role === 'doctor') {
      setDashboardData(mockDoctorData);
    } else {
      setDashboardData(mockPatientData);
    }
  }, [user]);

  // Show loading state
  if (isLoading || !dashboardData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="animate-pulse rounded-full h-20 w-20 bg-health-100 dark:bg-health-900/30"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      
      <div className="flex-1 ml-20 lg:ml-64">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <button className="relative">
              <Bell className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-health-500 text-[10px] text-white flex items-center justify-center">
                3
              </span>
            </button>
            <div className="h-8 w-[1px] bg-border"></div>
            <ThemeToggle />
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-health-500 flex items-center justify-center text-white font-medium text-sm">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <span className="text-sm font-medium hidden md:block">{user?.name}</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <DashboardCard 
              title="Total Records"
              value={dashboardData.stats.totalRecords.toString()}
              icon={<FileText className="h-5 w-5" />}
              iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            />
            <DashboardCard 
              title="Pending Requests"
              value={dashboardData.stats.pendingRequests.toString()}
              icon={<Clock className="h-5 w-5" />}
              iconColor="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            />
            <DashboardCard 
              title="Approved Requests"
              value={dashboardData.stats.approvedRequests.toString()}
              icon={<Shield className="h-5 w-5" />}
              iconColor="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            />
            <DashboardCard 
              title={user?.role === 'doctor' ? "Active Patients" : "Rejected Requests"}
              value={user?.role === 'doctor' ? "24" : dashboardData.stats.rejectedRequests.toString()}
              icon={user?.role === 'doctor' ? <Users className="h-5 w-5" /> : <Shield className="h-5 w-5" />}
              iconColor={user?.role === 'doctor' 
                ? "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" 
                : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Activity Feed */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="p-5 border-b border-border flex justify-between items-center">
                <h2 className="font-semibold">Recent Activity</h2>
                <button className="text-sm text-health-500 hover:text-health-600 font-medium flex items-center">
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>
              <div className="divide-y divide-border">
                {dashboardData.recentActivity.map((activity) => (
                  <div key={activity.id} className="p-5 hover:bg-secondary/50 transition-colors">
                    <div className="flex items-start">
                      <div className={`flex-shrink-0 rounded-full p-2 ${getActivityIcon(activity.type).bg}`}>
                        {getActivityIcon(activity.type).icon}
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-foreground">{activity.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="p-5 border-b border-border">
                <h2 className="font-semibold">Quick Actions</h2>
              </div>
              <div className="p-5 space-y-4">
                <QuickActionButton 
                  onClick={() => navigate('/records')}
                  text={user?.role === 'patient' ? "Upload New Record" : "Request Patient Records"}
                  icon={<Plus className="h-4 w-4 mr-2" />}
                  primary
                />
                <QuickActionButton 
                  onClick={() => navigate('/records')}
                  text="View My Records"
                  icon={<FileText className="h-4 w-4 mr-2" />}
                />
                <QuickActionButton 
                  onClick={() => navigate('/notifications')}
                  text="Manage Requests"
                  icon={<Bell className="h-4 w-4 mr-2" />}
                />
                <QuickActionButton 
                  onClick={() => navigate('/analytics')}
                  text="View Analytics"
                  icon={<BarChart className="h-4 w-4 mr-2" />}
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

interface DashboardCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  iconColor: string;
}

const DashboardCard = ({ title, value, icon, iconColor }: DashboardCardProps) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold mt-2">{value}</h3>
        </div>
        <div className={`rounded-lg p-3 ${iconColor}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

interface QuickActionButtonProps {
  onClick: () => void;
  text: string;
  icon: React.ReactNode;
  primary?: boolean;
}

const QuickActionButton = ({ onClick, text, icon, primary }: QuickActionButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`w-full py-3 px-4 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
        primary 
          ? 'bg-health-500 text-white hover:bg-health-600' 
          : 'bg-secondary hover:bg-secondary/80 text-foreground'
      }`}
    >
      {icon}
      {text}
    </button>
  );
};

// Helper to get icon based on activity type
const getActivityIcon = (type: string) => {
  switch (type) {
    case 'access_request':
      return { 
        icon: <Bell className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
        bg: 'bg-amber-100 dark:bg-amber-900/30'
      };
    case 'approval':
      return { 
        icon: <Shield className="h-4 w-4 text-green-600 dark:text-green-400" />,
        bg: 'bg-green-100 dark:bg-green-900/30'
      };
    case 'rejection':
      return { 
        icon: <Shield className="h-4 w-4 text-red-600 dark:text-red-400" />,
        bg: 'bg-red-100 dark:bg-red-900/30'
      };
    case 'upload':
      return { 
        icon: <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />,
        bg: 'bg-blue-100 dark:bg-blue-900/30'
      };
    case 'view':
      return { 
        icon: <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />,
        bg: 'bg-purple-100 dark:bg-purple-900/30'
      };
    case 'request':
      return { 
        icon: <Clock className="h-4 w-4 text-health-600 dark:text-health-400" />,
        bg: 'bg-health-100 dark:bg-health-900/30'
      };
    default:
      return { 
        icon: <Bell className="h-4 w-4 text-gray-600 dark:text-gray-400" />,
        bg: 'bg-gray-100 dark:bg-gray-900/30'
      };
  }
};

export default Dashboard;
