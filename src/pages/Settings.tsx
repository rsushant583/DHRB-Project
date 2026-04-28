
import { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  Bell, 
  Lock, 
  Shield, 
  Eye, 
  Smartphone,
  Globe,
  Palette,
  Save,
  User
} from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('appearance');
  
  const [settings, setSettings] = useState({
    // Appearance settings
    theme: 'system',
    sidebarCollapsed: false,
    reduceAnimations: false,
    highContrastMode: false,
    
    // Notifications settings
    emailNotifications: true,
    pushNotifications: true,
    recordAccessAlerts: true,
    newFeaturesAlerts: true,
    
    // Privacy settings
    showFullName: true,
    makeProfilePublic: false,
    shareUsageData: true,
    
    // Security settings
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: '30',
    dataEncryption: 'standard'
  });
  
  const handleSettingsChange = (section: string, setting: string, value: any) => {
    setSettings({
      ...settings,
      [setting]: value
    });
  };
  
  const saveSettings = () => {
    // In a real app, you would call an API here
    toast.success('Settings saved successfully');
  };

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      
      <div className="flex-1 ml-20 lg:ml-64">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold">Settings</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-health-500 flex items-center justify-center text-white font-medium text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold flex items-center">
                    <SettingsIcon className="h-4 w-4 mr-2 text-health-500" />
                    Settings
                  </h3>
                </div>
                <div className="p-2">
                  <nav>
                    <button
                      onClick={() => setActiveTab('appearance')}
                      className={`w-full text-left p-3 rounded-lg flex items-center text-sm mb-1 ${
                        activeTab === 'appearance' 
                          ? 'bg-health-50 text-health-600 dark:bg-health-900/30 dark:text-health-400' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      <Palette className="h-4 w-4 mr-3" />
                      Appearance
                    </button>
                    <button
                      onClick={() => setActiveTab('notifications')}
                      className={`w-full text-left p-3 rounded-lg flex items-center text-sm mb-1 ${
                        activeTab === 'notifications' 
                          ? 'bg-health-50 text-health-600 dark:bg-health-900/30 dark:text-health-400' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      <Bell className="h-4 w-4 mr-3" />
                      Notifications
                    </button>
                    <button
                      onClick={() => setActiveTab('privacy')}
                      className={`w-full text-left p-3 rounded-lg flex items-center text-sm mb-1 ${
                        activeTab === 'privacy' 
                          ? 'bg-health-50 text-health-600 dark:bg-health-900/30 dark:text-health-400' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      <Eye className="h-4 w-4 mr-3" />
                      Privacy
                    </button>
                    <button
                      onClick={() => setActiveTab('security')}
                      className={`w-full text-left p-3 rounded-lg flex items-center text-sm mb-1 ${
                        activeTab === 'security' 
                          ? 'bg-health-50 text-health-600 dark:bg-health-900/30 dark:text-health-400' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      <Shield className="h-4 w-4 mr-3" />
                      Security
                    </button>
                    <button
                      onClick={() => setActiveTab('account')}
                      className={`w-full text-left p-3 rounded-lg flex items-center text-sm mb-1 ${
                        activeTab === 'account' 
                          ? 'bg-health-50 text-health-600 dark:bg-health-900/30 dark:text-health-400' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      <User className="h-4 w-4 mr-3" />
                      Account
                    </button>
                  </nav>
                </div>
              </div>
            </div>
            
            {/* Settings Content */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
                <div className="p-5 border-b border-border flex justify-between items-center">
                  <h3 className="font-semibold capitalize">{activeTab} Settings</h3>
                  <Button onClick={saveSettings} size="sm">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
                
                <div className="p-5">
                  {/* Appearance Settings */}
                  {activeTab === 'appearance' && (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-medium mb-3">Theme</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <div
                            onClick={() => handleSettingsChange('appearance', 'theme', 'light')}
                            className={`cursor-pointer p-4 rounded-lg border ${
                              settings.theme === 'light' 
                                ? 'border-health-500 bg-health-50 dark:bg-health-900/30' 
                                : 'border-border'
                            }`}
                          >
                            <div className="flex justify-center mb-3">
                              <Sun className="h-6 w-6 text-amber-500" />
                            </div>
                            <div className="text-center text-sm">Light</div>
                          </div>
                          
                          <div
                            onClick={() => handleSettingsChange('appearance', 'theme', 'dark')}
                            className={`cursor-pointer p-4 rounded-lg border ${
                              settings.theme === 'dark' 
                                ? 'border-health-500 bg-health-50 dark:bg-health-900/30' 
                                : 'border-border'
                            }`}
                          >
                            <div className="flex justify-center mb-3">
                              <Moon className="h-6 w-6 text-indigo-500" />
                            </div>
                            <div className="text-center text-sm">Dark</div>
                          </div>
                          
                          <div
                            onClick={() => handleSettingsChange('appearance', 'theme', 'system')}
                            className={`cursor-pointer p-4 rounded-lg border ${
                              settings.theme === 'system' 
                                ? 'border-health-500 bg-health-50 dark:bg-health-900/30' 
                                : 'border-border'
                            }`}
                          >
                            <div className="flex justify-center mb-3">
                              <div className="flex">
                                <Sun className="h-6 w-6 text-amber-500" />
                                <Moon className="h-6 w-6 text-indigo-500 -ml-1" />
                              </div>
                            </div>
                            <div className="text-center text-sm">System</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4 pt-4 border-t border-border">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Sidebar Collapsed</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Always start with the sidebar collapsed
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.sidebarCollapsed}
                              onChange={(e) => handleSettingsChange('appearance', 'sidebarCollapsed', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Reduce Animations</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Reduce motion for accessibility
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.reduceAnimations}
                              onChange={(e) => handleSettingsChange('appearance', 'reduceAnimations', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">High Contrast Mode</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Increased contrast for better visibility
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.highContrastMode}
                              onChange={(e) => handleSettingsChange('appearance', 'highContrastMode', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Notifications Settings */}
                  {activeTab === 'notifications' && (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Email Notifications</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Receive updates via email
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.emailNotifications}
                              onChange={(e) => handleSettingsChange('notifications', 'emailNotifications', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Push Notifications</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Receive notifications on your device
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.pushNotifications}
                              onChange={(e) => handleSettingsChange('notifications', 'pushNotifications', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="pt-4 border-t border-border">
                          <h4 className="text-sm font-medium mb-3">Notification Preferences</h4>
                          
                          <div className="space-y-4 ml-2">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="text-sm font-medium">Record Access Alerts</h4>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Get notified when someone requests or accesses your records
                                </p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  className="sr-only peer" 
                                  checked={settings.recordAccessAlerts}
                                  onChange={(e) => handleSettingsChange('notifications', 'recordAccessAlerts', e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                              </label>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="text-sm font-medium">New Features</h4>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Stay updated about new platform features
                                </p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  className="sr-only peer" 
                                  checked={settings.newFeaturesAlerts}
                                  onChange={(e) => handleSettingsChange('notifications', 'newFeaturesAlerts', e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Privacy Settings */}
                  {activeTab === 'privacy' && (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Show Full Name</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Display your full name to others
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.showFullName}
                              onChange={(e) => handleSettingsChange('privacy', 'showFullName', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Public Profile</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Make your profile visible to other platform users
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.makeProfilePublic}
                              onChange={(e) => handleSettingsChange('privacy', 'makeProfilePublic', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Analytics Consent</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Share anonymous usage data to help improve the platform
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.shareUsageData}
                              onChange={(e) => handleSettingsChange('privacy', 'shareUsageData', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Security Settings */}
                  {activeTab === 'security' && (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Two-Factor Authentication</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Enable 2FA for added security
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.twoFactorAuth}
                              onChange={(e) => handleSettingsChange('security', 'twoFactorAuth', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium">Login Alerts</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              Get notified of new login attempts
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={settings.loginAlerts}
                              onChange={(e) => handleSettingsChange('security', 'loginAlerts', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-health-500 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-health-300 dark:peer-focus:ring-health-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                        
                        <div className="pt-4 border-t border-border">
                          <h4 className="text-sm font-medium mb-3">Session Settings</h4>
                          
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm">Session Timeout (minutes)</label>
                              <select 
                                className="w-full mt-1 p-2 rounded-lg border border-input bg-background"
                                value={settings.sessionTimeout}
                                onChange={(e) => handleSettingsChange('security', 'sessionTimeout', e.target.value)}
                              >
                                <option value="15">15 minutes</option>
                                <option value="30">30 minutes</option>
                                <option value="60">1 hour</option>
                                <option value="120">2 hours</option>
                              </select>
                            </div>
                            
                            <div>
                              <label className="text-sm">Data Encryption Level</label>
                              <select 
                                className="w-full mt-1 p-2 rounded-lg border border-input bg-background"
                                value={settings.dataEncryption}
                                onChange={(e) => handleSettingsChange('security', 'dataEncryption', e.target.value)}
                              >
                                <option value="standard">Standard (AES-128)</option>
                                <option value="high">High (AES-256)</option>
                                <option value="maximum">Maximum (AES-256 + Additional Layer)</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Account Settings */}
                  {activeTab === 'account' && (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-medium mb-3">Account Type</h4>
                        <div className="p-4 bg-secondary/30 rounded-lg">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-health-100 dark:bg-health-900/30 flex items-center justify-center text-health-500">
                              <User className="h-5 w-5" />
                            </div>
                            <div className="ml-3">
                              <div className="font-medium capitalize">{user?.role || 'User'}</div>
                              <div className="text-sm text-muted-foreground">
                                {user?.role === 'patient' 
                                  ? 'Patient account with standard permissions' 
                                  : user?.role === 'doctor'
                                  ? 'Healthcare provider with enhanced access'
                                  : 'Administrator with full system access'}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                        <h4 className="text-sm font-medium mb-3">Language & Region</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm">Language</label>
                            <select className="w-full mt-1 p-2 rounded-lg border border-input bg-background">
                              <option value="en">English</option>
                              <option value="es">Spanish</option>
                              <option value="fr">French</option>
                              <option value="de">German</option>
                              <option value="zh">Chinese</option>
                            </select>
                          </div>
                          
                          <div>
                            <label className="text-sm">Time Zone</label>
                            <select className="w-full mt-1 p-2 rounded-lg border border-input bg-background">
                              <option value="utc">UTC (GMT)</option>
                              <option value="est">Eastern Time (ET)</option>
                              <option value="cst">Central Time (CT)</option>
                              <option value="mst">Mountain Time (MT)</option>
                              <option value="pst">Pacific Time (PT)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                        <h4 className="text-sm font-medium text-destructive mb-3">Danger Zone</h4>
                        
                        <div className="space-y-4">
                          <Button variant="outline" className="w-full border-destructive/30 text-destructive hover:bg-destructive/10">
                            Reset Account
                          </Button>
                          
                          <Button variant="outline" className="w-full border-destructive/30 text-destructive hover:bg-destructive/10">
                            Delete Account
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
