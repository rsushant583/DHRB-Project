
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, 
  File, 
  FileText, 
  FileImage, 
  FileSearch, 
  MoreVertical,
  Download,
  Share,
  Trash2,
  Search,
  Filter,
  Plus,
  ChevronDown,
  Eye
} from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import { toast } from "sonner";

// Mock record data
const mockRecords = [
  {
    id: '1',
    name: 'Annual Physical Report',
    type: 'PDF',
    size: '2.4 MB',
    date: '2023-10-15',
    provider: 'Dr. Sarah Johnson',
    category: 'Physical Examination',
    status: 'Shared',
    thumbnail: '/placeholder.svg'
  },
  {
    id: '2',
    name: 'Blood Test Results',
    type: 'PDF',
    size: '1.8 MB',
    date: '2023-09-22',
    provider: 'Memorial Hospital',
    category: 'Laboratory',
    status: 'Private',
    thumbnail: '/placeholder.svg'
  },
  {
    id: '3',
    name: 'X-Ray Right Ankle',
    type: 'Image',
    size: '5.3 MB',
    date: '2023-07-10',
    provider: 'Orthopedic Center',
    category: 'Radiology',
    status: 'Shared',
    thumbnail: '/placeholder.svg'
  },
  {
    id: '4',
    name: 'Vaccination Record',
    type: 'PDF',
    size: '0.7 MB',
    date: '2023-06-05',
    provider: 'Community Clinic',
    category: 'Immunization',
    status: 'Private',
    thumbnail: '/placeholder.svg'
  },
  {
    id: '5',
    name: 'Allergy Test Results',
    type: 'PDF',
    size: '1.2 MB',
    date: '2023-05-18',
    provider: 'Dr. Michael Chen',
    category: 'Allergy',
    status: 'Shared',
    thumbnail: '/placeholder.svg'
  },
  {
    id: '6',
    name: 'MRI Brain Scan',
    type: 'Image',
    size: '8.1 MB',
    date: '2023-04-02',
    provider: 'Neurology Center',
    category: 'Radiology',
    status: 'Private',
    thumbnail: '/placeholder.svg'
  }
];

const Records = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [records, setRecords] = useState(mockRecords);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const categories = ['All', 'Physical Examination', 'Laboratory', 'Radiology', 'Immunization', 'Allergy'];
  const statuses = ['All', 'Shared', 'Private'];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    // In a real app, you would upload these files to your backend
    toast.success(`Uploaded ${files.length} file(s) successfully!`);
    
    // Add mock records for demonstration
    const newRecords = Array.from(files).map((file, index) => ({
      id: `new-${Date.now()}-${index}`,
      name: file.name,
      type: getFileType(file.type),
      size: formatFileSize(file.size),
      date: new Date().toISOString().split('T')[0],
      provider: user?.name || 'Current User',
      category: 'Uploaded',
      status: 'Private',
      thumbnail: '/placeholder.svg'
    }));
    
    setRecords([...newRecords, ...records]);
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         record.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || record.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || record.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const openFileUpload = () => {
    fileInputRef.current?.click();
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'PDF':
        return <FileText className="h-10 w-10 text-red-500" />;
      case 'Image':
        return <FileImage className="h-10 w-10 text-blue-500" />;
      default:
        return <File className="h-10 w-10 text-gray-500" />;
    }
  };

  const getFileType = (mimeType: string): string => {
    if (mimeType.startsWith('image/')) return 'Image';
    if (mimeType === 'application/pdf') return 'PDF';
    return 'Document';
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      
      <div className="flex-1 ml-20 lg:ml-64">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold">Medical Records</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-health-500 flex items-center justify-center text-white font-medium text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          {/* Upload Area (for patients only) */}
          {user?.role === 'patient' && (
            <div 
              className={`mb-8 border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                dragActive 
                  ? 'border-health-500 bg-health-50 dark:bg-health-900/10' 
                  : 'border-border hover:border-health-200 dark:hover:border-health-800'
              }`}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
            >
              <input 
                ref={fileInputRef}
                type="file" 
                className="hidden" 
                multiple
                onChange={handleFileChange}
              />
              
              <div className="mb-4 mx-auto w-16 h-16 rounded-full bg-health-100 dark:bg-health-900/30 flex items-center justify-center">
                <Upload className="h-8 w-8 text-health-500" />
              </div>
              
              <h3 className="text-lg font-semibold mb-2">
                Drag & Drop Your Medical Records
              </h3>
              
              <p className="text-muted-foreground mb-4 max-w-md mx-auto">
                Upload your medical documents in PDF, JPEG, or PNG format. All records are encrypted and securely stored.
              </p>
              
              <button
                onClick={openFileUpload}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-health-500 text-white hover:bg-health-600 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Select Files
              </button>
            </div>
          )}

          {/* Search & Filter */}
          <div className="mb-6 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search records..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-health-400 bg-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex gap-3">
              <div className="relative">
                <button
                  className="px-4 py-2 rounded-lg border border-border flex items-center gap-2 hover:bg-secondary/80 transition-colors bg-background"
                >
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span>Category</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                <div className="absolute right-0 top-full mt-1 w-56 rounded-lg border border-border bg-background shadow-lg z-10 overflow-hidden hidden">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`w-full text-left px-4 py-2 hover:bg-secondary transition-colors ${
                        selectedCategory === category ? 'bg-secondary' : ''
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <button
                  className="px-4 py-2 rounded-lg border border-border flex items-center gap-2 hover:bg-secondary/80 transition-colors bg-background"
                >
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span>Status</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                <div className="absolute right-0 top-full mt-1 w-56 rounded-lg border border-border bg-background shadow-lg z-10 overflow-hidden hidden">
                  {statuses.map(status => (
                    <button
                      key={status}
                      className={`w-full text-left px-4 py-2 hover:bg-secondary transition-colors ${
                        selectedStatus === status ? 'bg-secondary' : ''
                      }`}
                      onClick={() => setSelectedStatus(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex border border-border rounded-lg overflow-hidden">
                <button
                  className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-secondary' : 'bg-background hover:bg-secondary/80'} transition-colors`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  className={`px-3 py-2 ${viewMode === 'list' ? 'bg-secondary' : 'bg-background hover:bg-secondary/80'} transition-colors`}
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Records Display */}
          {filteredRecords.length === 0 ? (
            <div className="text-center py-16">
              <FileSearch className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Records Found</h3>
              <p className="text-muted-foreground">
                {searchQuery 
                  ? "Try using different keywords or filters" 
                  : user?.role === 'patient' 
                    ? "Upload your first medical record to get started"
                    : "No records are available for you to view"}
              </p>
              {user?.role === 'patient' && (
                <button
                  onClick={openFileUpload}
                  className="mt-4 inline-flex items-center px-4 py-2 rounded-lg bg-health-500 text-white hover:bg-health-600 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Record
                </button>
              )}
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecords.map(record => (
                <div 
                  key={record.id}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="aspect-[4/3] relative bg-secondary/50 flex items-center justify-center overflow-hidden">
                    {record.type === 'Image' ? (
                      <img 
                        src={record.thumbnail} 
                        alt={record.name}
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      getFileIcon(record.type)
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center">
                      <div className="p-4 w-full flex justify-center gap-4">
                        <button
                          className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors text-white"
                          aria-label="View record"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button
                          className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors text-white"
                          aria-label="Download record"
                        >
                          <Download className="h-5 w-5" />
                        </button>
                        <button
                          className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors text-white"
                          aria-label="Share record"
                        >
                          <Share className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-base line-clamp-1">{record.name}</h3>
                      <button className="text-muted-foreground hover:text-foreground">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="text-sm text-muted-foreground mb-3">
                      <p>{record.provider}</p>
                      <p>{record.date}</p>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2 py-1 rounded-full bg-secondary text-foreground">
                        {record.type} • {record.size}
                      </span>
                      <span className={`px-2 py-1 rounded-full ${
                        record.status === 'Shared' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                          : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      }`}>
                        {record.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-border overflow-hidden shadow-sm">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Provider</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredRecords.map(record => (
                    <tr key={record.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          {getFileIcon(record.type)}
                          <div className="ml-3">
                            <p className="font-medium">{record.name}</p>
                            <p className="text-xs text-muted-foreground">{record.size}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">{record.type}</td>
                      <td className="px-6 py-4 text-sm">{record.provider}</td>
                      <td className="px-6 py-4 text-sm">{record.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          record.status === 'Shared' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        }`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center space-x-2">
                          <button className="p-1 rounded hover:bg-secondary transition-colors" aria-label="View record">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-1 rounded hover:bg-secondary transition-colors" aria-label="Download record">
                            <Download className="h-4 w-4" />
                          </button>
                          <button className="p-1 rounded hover:bg-secondary transition-colors" aria-label="Share record">
                            <Share className="h-4 w-4" />
                          </button>
                          <button className="p-1 rounded hover:bg-secondary transition-colors text-red-500" aria-label="Delete record">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Records;
