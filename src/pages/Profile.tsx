
import { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  FileText, 
  Clock,
  Edit,
  Shield,
  BadgeCheck,
  Key
} from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import { Button } from '../components/ui/button';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock profile data
  const profile = {
    name: user?.name || 'User Name',
    email: user?.email || 'user@example.com',
    role: user?.role || 'patient',
    phone: '+1 (555) 123-4567',
    address: '123 Medical Drive, Healthcare City, HC 12345',
    dateJoined: 'January 15, 2023',
    lastActive: '2 hours ago',
    totalRecords: 12,
    recordsShared: 5,
    securityLevel: 'High',
    twoFactorEnabled: true,
    verifiedProvider: user?.role === 'doctor',
    profileComplete: 85
  };

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      
      <div className="flex-1 ml-20 lg:ml-64">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold">My Profile</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-health-500 flex items-center justify-center text-white font-medium text-sm">
              {profile.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-health-400 to-health-600 h-32 relative">
                  <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
                    <div className="h-32 w-32 rounded-full border-4 border-white dark:border-slate-900 bg-health-100 dark:bg-health-900 flex items-center justify-center text-health-600 dark:text-health-400">
                      <span className="text-4xl font-bold">{profile.name.charAt(0)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-20 pb-6 px-6 text-center">
                  <h2 className="text-2xl font-bold mb-1">{profile.name}</h2>
                  <p className="text-muted-foreground mb-4 capitalize">{profile.role}</p>
                  
                  <div className="flex justify-center mb-6">
                    {profile.verifiedProvider && (
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-medium">
                        <BadgeCheck className="h-3 w-3 mr-1" />
                        Verified Provider
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-6">
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-health-500 rounded-full"
                        style={{ width: `${profile.profileComplete}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Profile {profile.profileComplete}% Complete</p>
                  </div>
                  
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant="outline"
                    className="w-full"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>
              </div>
              
              {/* Security Card */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm mt-6">
                <div className="p-5 border-b border-border">
                  <h3 className="font-semibold flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-health-500" />
                    Security
                  </h3>
                </div>
                <div className="p-5">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Security Level</span>
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">{profile.securityLevel}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  
                  <div className="mb-4 pt-2 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm flex items-center">
                        <Key className="h-4 w-4 mr-1 text-muted-foreground" />
                        Two-Factor Authentication
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        profile.twoFactorEnabled 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                      }`}>
                        {profile.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full">
                    Security Settings
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Profile Details & Stats */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
                <div className="p-5 border-b border-border flex justify-between items-center">
                  <h3 className="font-semibold">Contact Information</h3>
                  {isEditing && (
                    <Button size="sm" variant="outline">Save Changes</Button>
                  )}
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Full Name</label>
                      {isEditing ? (
                        <input 
                          type="text" 
                          className="w-full p-2 rounded-md border border-input bg-background"
                          defaultValue={profile.name}
                        />
                      ) : (
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>{profile.name}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Email</label>
                      {isEditing ? (
                        <input 
                          type="email" 
                          className="w-full p-2 rounded-md border border-input bg-background"
                          defaultValue={profile.email}
                        />
                      ) : (
                        <div className="flex items-center">
                          <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>{profile.email}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Phone Number</label>
                      {isEditing ? (
                        <input 
                          type="tel" 
                          className="w-full p-2 rounded-md border border-input bg-background"
                          defaultValue={profile.phone}
                        />
                      ) : (
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>{profile.phone}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Address</label>
                      {isEditing ? (
                        <input 
                          type="text" 
                          className="w-full p-2 rounded-md border border-input bg-background"
                          defaultValue={profile.address}
                        />
                      ) : (
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>{profile.address}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Account Information */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
                <div className="p-5 border-b border-border">
                  <h3 className="font-semibold">Account Information</h3>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Account Type</label>
                      <div className="flex items-center">
                        <BadgeCheck className="h-4 w-4 mr-2 text-health-500" />
                        <span className="capitalize">{profile.role}</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Date Joined</label>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span>{profile.dateJoined}</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Last Active</label>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span>{profile.lastActive}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Records Summary */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
                <div className="p-5 border-b border-border">
                  <h3 className="font-semibold">Records Summary</h3>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <div className="flex flex-col items-center p-4 bg-secondary/30 rounded-lg">
                        <FileText className="h-8 w-8 text-health-500 mb-2" />
                        <span className="text-2xl font-bold">{profile.totalRecords}</span>
                        <span className="text-sm text-muted-foreground">Total Records</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex flex-col items-center p-4 bg-secondary/30 rounded-lg">
                        <User className="h-8 w-8 text-health-500 mb-2" />
                        <span className="text-2xl font-bold">{profile.recordsShared}</span>
                        <span className="text-sm text-muted-foreground">Shared Records</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex flex-col items-center p-4 bg-secondary/30 rounded-lg">
                        <Shield className="h-8 w-8 text-health-500 mb-2" />
                        <span className="text-2xl font-bold">{(profile.totalRecords - profile.recordsShared)}</span>
                        <span className="text-sm text-muted-foreground">Private Records</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-border">
                    <Button variant="outline" className="w-full">
                      <FileText className="h-4 w-4 mr-2" />
                      View All Records
                    </Button>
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

export default Profile;
