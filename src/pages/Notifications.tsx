
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Check, 
  X, 
  RefreshCw, 
  UserCog,
  Shield,
  FileCheck,
  UserPlus,
  Clock,
  MoreVertical
} from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import { toast } from "sonner";
import { Button } from '../components/ui/button';

// Mock notification data with requestor property added
interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  status: string;
  requestor?: {
    id: string;
    name: string;
    role: string;
    avatar?: string;
  };
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'access_request',
    title: 'New Access Request',
    message: 'Dr. Sarah Johnson has requested access to your medical records',
    time: '10 minutes ago',
    read: false,
    status: 'pending',
    requestor: {
      id: 'doc-123',
      name: 'Dr. Sarah Johnson',
      role: 'doctor',
      avatar: '/placeholder.svg'
    }
  },
  {
    id: '2',
    type: 'access_approved',
    title: 'Access Approved',
    message: 'Emma Rodriguez has approved your access request',
    time: '2 hours ago',
    read: true,
    status: 'approved',
    requestor: {
      id: 'pat-456',
      name: 'Emma Rodriguez',
      role: 'patient',
      avatar: '/placeholder.svg'
    }
  },
  {
    id: '3',
    type: 'record_update',
    title: 'Record Updated',
    message: 'Your blood test results have been updated',
    time: '1 day ago',
    read: true,
    status: 'info',
  },
  {
    id: '4',
    type: 'access_rejected',
    title: 'Access Rejected',
    message: 'John Smith has rejected your access request',
    time: '2 days ago',
    read: false,
    status: 'rejected',
    requestor: {
      id: 'pat-789',
      name: 'John Smith',
      role: 'patient',
      avatar: '/placeholder.svg'
    }
  },
  {
    id: '5',
    type: 'system',
    title: 'System Maintenance',
    message: 'The system will be under maintenance on June 15, 2023, from 2 AM to 4 AM UTC',
    time: '3 days ago',
    read: true,
    status: 'info',
  }
];

const Notifications = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread' | 'pending'>('all');
  const [loading, setLoading] = useState(false);
  
  const getFilteredNotifications = () => {
    if (filter === 'unread') {
      return notifications.filter(notification => !notification.read);
    } else if (filter === 'pending') {
      return notifications.filter(notification => notification.status === 'pending');
    }
    return notifications;
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
    toast.success('All notifications marked as read');
  };

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? {
        ...notification,
        status: action === 'approve' ? 'approved' : 'rejected',
        read: true
      } : notification
    ));
    
    toast.success(`Request ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
  };

  const refreshNotifications = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success('Notifications refreshed');
    }, 1000);
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
    toast.success('Notification deleted');
  };

  const getNotificationIcon = (type: string) => {
    switch(type) {
      case 'access_request':
        return <UserPlus className="h-5 w-5 text-amber-500" />;
      case 'access_approved':
        return <Check className="h-5 w-5 text-green-500" />;
      case 'access_rejected':
        return <X className="h-5 w-5 text-red-500" />;
      case 'record_update':
        return <FileCheck className="h-5 w-5 text-blue-500" />;
      case 'system':
        return <Shield className="h-5 w-5 text-purple-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const filteredNotifications = getFilteredNotifications();
  const unreadCount = notifications.filter(notification => !notification.read).length;
  const pendingCount = notifications.filter(notification => notification.status === 'pending').length;

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      
      <div className="flex-1 ml-20 lg:ml-64">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold">Notifications</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-health-500 flex items-center justify-center text-white font-medium text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          {/* Actions Bar */}
          <div className="mb-6 flex flex-col sm:flex-row justify-between gap-4">
            <div className="flex gap-2">
              <Button
                onClick={() => setFilter('all')}
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
              >
                All
              </Button>
              <Button
                onClick={() => setFilter('unread')}
                variant={filter === 'unread' ? 'default' : 'outline'}
                size="sm"
              >
                Unread ({unreadCount})
              </Button>
              <Button
                onClick={() => setFilter('pending')}
                variant={filter === 'pending' ? 'default' : 'outline'}
                size="sm"
              >
                Pending ({pendingCount})
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={refreshNotifications}
                variant="outline"
                size="sm"
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                onClick={markAllAsRead}
                variant="outline"
                size="sm"
                disabled={unreadCount === 0}
              >
                <Check className="h-4 w-4 mr-2" />
                Mark All Read
              </Button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
            {filteredNotifications.length === 0 ? (
              <div className="py-12 text-center">
                <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No notifications</h3>
                <p className="text-muted-foreground mb-4">
                  {filter === 'all' 
                    ? "You don't have any notifications yet" 
                    : filter === 'unread'
                    ? "You don't have any unread notifications"
                    : "You don't have any pending notifications"}
                </p>
                <Button
                  onClick={refreshNotifications}
                  variant="outline"
                  disabled={loading}
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {filteredNotifications.map((notification) => (
                  <li 
                    key={notification.id} 
                    className={`p-4 hover:bg-secondary/30 transition-colors ${!notification.read ? 'bg-secondary/20' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`mt-1 flex-shrink-0 rounded-full p-2 ${
                        notification.type === 'access_request' 
                          ? 'bg-amber-100 dark:bg-amber-900/30' 
                          : notification.type === 'access_approved'
                          ? 'bg-green-100 dark:bg-green-900/30'
                          : notification.type === 'access_rejected'
                          ? 'bg-red-100 dark:bg-red-900/30'
                          : notification.type === 'record_update'
                          ? 'bg-blue-100 dark:bg-blue-900/30'
                          : 'bg-purple-100 dark:bg-purple-900/30'
                      }`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h3 className={`font-medium ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {notification.title}
                          </h3>
                          <div className="flex gap-2 items-center">
                            <span className="text-xs text-muted-foreground">
                              {notification.time}
                            </span>
                            <div className="relative group">
                              <button className="p-1 rounded-full hover:bg-secondary">
                                <MoreVertical className="h-4 w-4 text-muted-foreground" />
                              </button>
                              <div className="absolute right-0 mt-1 w-36 bg-background border border-border rounded-lg shadow-lg z-10 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-150">
                                <button
                                  onClick={() => markAsRead(notification.id)}
                                  className="w-full px-4 py-2 text-left text-sm hover:bg-secondary transition-colors flex items-center gap-2"
                                >
                                  <Check className="h-4 w-4" />
                                  Mark as read
                                </button>
                                <button
                                  onClick={() => deleteNotification(notification.id)}
                                  className="w-full px-4 py-2 text-left text-sm hover:bg-secondary transition-colors flex items-center gap-2 text-destructive"
                                >
                                  <X className="h-4 w-4" />
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <p className={`mt-1 text-sm ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {notification.message}
                        </p>
                        
                        {/* Request Actions */}
                        {notification.type === 'access_request' && notification.status === 'pending' && (
                          <div className="mt-4 flex items-center">
                            {notification.requestor && (
                              <div className="flex items-center mr-4">
                                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-health-500 text-white mr-2">
                                  {notification.requestor.name.charAt(0)}
                                </div>
                                <div>
                                  <div className="text-sm font-medium">{notification.requestor.name}</div>
                                  <div className="text-xs text-muted-foreground capitalize">{notification.requestor.role}</div>
                                </div>
                              </div>
                            )}
                            <div className="flex-1"></div>
                            <div className="flex gap-2">
                              <Button
                                onClick={() => handleAction(notification.id, 'reject')}
                                variant="outline"
                                size="sm"
                              >
                                <X className="h-4 w-4 mr-2" />
                                Reject
                              </Button>
                              <Button
                                onClick={() => handleAction(notification.id, 'approve')}
                                size="sm"
                              >
                                <Check className="h-4 w-4 mr-2" />
                                Approve
                              </Button>
                            </div>
                          </div>
                        )}
                        
                        {/* Status Badge */}
                        {(notification.status !== 'info' && notification.status !== 'pending') && (
                          <div className="mt-2">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              notification.status === 'approved' 
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                            }`}>
                              {notification.status === 'approved' ? (
                                <Check className="h-3 w-3 mr-1" />
                              ) : (
                                <X className="h-3 w-3 mr-1" />
                              )}
                              {notification.status.charAt(0).toUpperCase() + notification.status.slice(1)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Notifications;
