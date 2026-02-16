'use client';

import { useState, useEffect } from 'react';
import { Copy, Trash2, Download, Moon, Sun, Search, ArrowUpDown, History, Settings, Home, Check, AlertCircle } from 'lucide-react';
import { cn, convertToCase } from '@/lib/utils';
import Toast from '@/components/Toast';
import CaseCard from '@/components/CaseCard';
import HistoryCard from '@/components/HistoryCard';

interface HistoryItem {
  id: string;
  originalText: string;
  convertedText: string;
  caseType: string;
  timestamp: string;
  characterCount: number;
}

const caseTypes = [
  { id: 'camel', label: 'camelCase', desc: 'javaScript variables' },
  { id: 'pascal', label: 'PascalCase', desc: 'Class names' },
  { id: 'snake', label: 'snake_case', desc: 'Python variables' },
  { id: 'kebab', label: 'kebab-case', desc: 'CSS classes' },
  { id: 'constant', label: 'CONSTANT_CASE', desc: 'Environment vars' },
  { id: 'dot', label: 'dot.case', desc: 'Object keys' },
  { id: 'path', label: 'path/case', desc: 'File paths' },
  { id: 'title', label: 'Title Case', desc: 'Headlines' }
];

export default function CaseShift() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home');
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState<HistoryItem[]>([
    { id: '1', originalText: 'user profile data', convertedText: 'userProfileData', caseType: 'camelCase', timestamp: '2024-03-15T10:30:00Z', characterCount: 17 },
    { id: '2', originalText: 'API Response Handler', convertedText: 'api_response_handler', caseType: 'snake_case', timestamp: '2024-03-15T11:45:00Z', characterCount: 20 },
    { id: '3', originalText: 'database_connection_string', convertedText: 'DatabaseConnectionString', caseType: 'PascalCase', timestamp: '2024-03-14T09:20:00Z', characterCount: 24 },
    { id: '4', originalText: 'React Component Props', convertedText: 'react-component-props', caseType: 'kebab-case', timestamp: '2024-03-14T16:15:00Z', characterCount: 21 },
    { id: '5', originalText: 'maxRetryAttempts', convertedText: 'MAX_RETRY_ATTEMPTS', caseType: 'CONSTANT_CASE', timestamp: '2024-03-13T14:30:00Z', characterCount: 16 },
    { id: '6', originalText: 'config/settings/path', convertedText: 'config.settings.path', caseType: 'dot.case', timestamp: '2024-03-13T11:20:00Z', characterCount: 20 },
    { id: '7', originalText: 'hello world example', convertedText: 'Hello World Example', caseType: 'Title Case', timestamp: '2024-03-12T08:45:00Z', characterCount: 19 },
    { id: '8', originalText: 'fetchUserData', convertedText: 'fetch_user_data', caseType: 'snake_case', timestamp: '2024-03-12T13:10:00Z', characterCount: 13 },
    { id: '9', originalText: 'payment-gateway-config', convertedText: 'PaymentGatewayConfig', caseType: 'PascalCase', timestamp: '2024-03-11T15:30:00Z', characterCount: 20 },
    { id: '10', originalText: 'ERROR_MESSAGE_TEXT', convertedText: 'errorMessageText', caseType: 'camelCase', timestamp: '2024-03-11T09:00:00Z', characterCount: 16 },
    { id: '11', originalText: 'user.profile.settings', convertedText: 'user/profile/settings', caseType: 'path/case', timestamp: '2024-03-10T16:45:00Z', characterCount: 21 },
    { id: '12', originalText: 'getInitialState', convertedText: 'GET_INITIAL_STATE', caseType: 'CONSTANT_CASE', timestamp: '2024-03-10T10:20:00Z', characterCount: 15 }
  ]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error'} | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date');
  const [darkMode, setDarkMode] = useState(false);
  const [userName, setUserName] = useState('Developer');
  const [autoCopy, setAutoCopy] = useState(true);
  const [preserveFormat, setPreserveFormat] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('caseshift_items');
      const savedDark = localStorage.getItem('caseshift_dark');
      const savedName = localStorage.getItem('caseshift_name');
      const savedAutoCopy = localStorage.getItem('caseshift_autocopy');
      
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.length > 0) setItems(parsed);
        } catch (e) {
          console.error('Failed to parse saved items');
        }
      }
      
      if (savedDark) setDarkMode(JSON.parse(savedDark));
      if (savedName) setUserName(savedName);
      if (savedAutoCopy) setAutoCopy(JSON.parse(savedAutoCopy));
      
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('caseshift_items', JSON.stringify(items));
    }
  }, [items, loading]);
  
  useEffect(() => {
    localStorage.setItem('caseshift_dark', JSON.stringify(darkMode));
  }, [darkMode]);
  
  useEffect(() => {
    localStorage.setItem('caseshift_name', userName);
  }, [userName]);
  
  useEffect(() => {
    localStorage.setItem('caseshift_autocopy', JSON.stringify(autoCopy));
  }, [autoCopy]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleCopy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setToast({ message: `Copied ${label} to clipboard`, type: 'success' });
  };

  const handleSaveConversion = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    
    if (!inputText.trim()) {
      setFormError('Please enter text to convert');
      return;
    }
    
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      originalText: inputText,
      convertedText: convertToCase(inputText, 'camel'),
      caseType: 'camelCase',
      timestamp: new Date().toISOString(),
      characterCount: inputText.length
    };
    
    setItems([newItem, ...items]);
    setToast({ message: 'Conversion saved to history', type: 'success' });
    
    if (autoCopy) {
      navigator.clipboard.writeText(newItem.convertedText);
    }
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
    setToast({ message: 'Item removed from history', type: 'success' });
  };

  const handleExport = () => {
    const data = JSON.stringify(items, null, 2);
    navigator.clipboard.writeText(data);
    setToast({ message: 'History exported to clipboard', type: 'success' });
  };

  const filteredItems = items
    .filter(i => 
      i.originalText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.convertedText.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      }
      return a.originalText.localeCompare(b.originalText);
    });

  const totalItems = items.length;
  const avgLength = items.length > 0 ? Math.round(items.reduce((acc, i) => acc + i.characterCount, 0) / items.length) : 0;
  const caseBreakdown = items.reduce((acc, item) => {
    acc[item.caseType] = (acc[item.caseType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-100 via-fuchsia-50 to-sky-100 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-8 w-32 bg-violet-200 rounded-lg"></div>
          <div className="h-4 w-48 bg-violet-100 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("min-h-screen transition-colors duration-300", darkMode ? "bg-slate-950" : "bg-gradient-to-br from-violet-100 via-fuchsia-50 to-sky-100")}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <nav className="sticky top-0 z-40 h-16 border-b backdrop-blur-xl bg-white/60 border-violet-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm">
              CS
            </div>
            <span className={cn("font-bold text-lg tracking-tight", darkMode ? "text-slate-100" : "text-violet-950")}>CaseShift</span>
          </div>
          
          <div className="flex items-center gap-1 bg-white/40 rounded-xl p-1 border border-violet-200/30">
            <button
              onClick={() => setActiveTab('home')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'home' 
                  ? "bg-violet-500 text-white shadow-sm" 
                  : cn(darkMode ? "text-slate-400 hover:text-slate-200" : "text-violet-700 hover:text-violet-900")
              )}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'dashboard' 
                  ? "bg-violet-500 text-white shadow-sm" 
                  : cn(darkMode ? "text-slate-400 hover:text-slate-200" : "text-violet-700 hover:text-violet-900")
              )}
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'settings' 
                  ? "bg-violet-500 text-white shadow-sm" 
                  : cn(darkMode ? "text-slate-400 hover:text-slate-200" : "text-violet-700 hover:text-violet-900")
              )}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'home' && (
          <div className="space-y-8">
            <div className="text-center space-y-4 mb-12">
              <h1 className={cn("text-4xl sm:text-5xl font-bold tracking-tight", darkMode ? "text-slate-100" : "text-violet-950")}>
                Convert text between <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">programming cases</span>
              </h1>
              <p className={cn("text-lg max-w-2xl mx-auto", darkMode ? "text-slate-400" : "text-violet-700/70")}>
                Instantly transform variable names between camelCase, snake_case, PascalCase, and more. 
                Perfect for refactoring code and API integration.
              </p>
            </div>

            <div className={cn("rounded-3xl border shadow-lg backdrop-blur-lg p-6 sm:p-8", darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white/60 border-violet-200/50")}>
              <form onSubmit={handleSaveConversion} className="space-y-6">
                <div>
                  <label className={cn("block text-sm font-medium mb-2", darkMode ? "text-slate-300" : "text-violet-900")}>
                    Input Text
                  </label>
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="e.g., user profile data or API_Response_Handler"
                    className={cn(
                      "w-full h-32 px-4 py-3 rounded-xl border resize-none transition-all focus:outline-none focus:ring-2",
                      darkMode 
                        ? "bg-slate-800 border-slate-700 text-slate-100 focus:border-violet-500 focus:ring-violet-500/20" 
                        : "bg-white/50 border-violet-200 text-violet-950 focus:border-violet-400 focus:ring-violet-400/20",
                      formError && "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                    )}
                  />
                  {formError && (
                    <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> {formError}
                    </p>
                  )}
                </div>

                {inputText && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {caseTypes.map((caseType) => {
                      const result = convertToCase(inputText, caseType.id);
                      return (
                        <CaseCard
                          key={caseType.id}
                          label={caseType.label}
                          desc={caseType.desc}
                          result={result}
                          darkMode={darkMode}
                          onCopy={() => handleCopy(result, caseType.label)}
                        />
                      );
                    })}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    type="submit"
                    className="h-11 px-6 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-medium rounded-2xl shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all active:translate-y-0"
                  >
                    Save to History
                  </button>
                  
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoCopy}
                      onChange={(e) => setAutoCopy(e.target.checked)}
                      className="w-4 h-4 rounded border-violet-300 text-violet-600 focus:ring-violet-500"
                    />
                    <span className={cn("text-sm", darkMode ? "text-slate-400" : "text-violet-700")}>Auto-copy on save</span>
                  </label>
                  
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preserveFormat}
                      onChange={(e) => setPreserveFormat(e.target.checked)}
                      className="w-4 h-4 rounded border-violet-300 text-violet-600 focus:ring-violet-500"
                    />
                    <span className={cn("text-sm", darkMode ? "text-slate-400" : "text-violet-700")}>Preserve multi-line</span>
                  </label>
                </div>
              </form>
            </div>

            {items.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className={cn("text-xl font-semibold", darkMode ? "text-slate-100" : "text-violet-950")}>Recent Conversions</h2>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className={cn("text-sm font-medium hover:underline", darkMode ? "text-violet-400" : "text-violet-600")}
                  >
                    View all
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.slice(0, 6).map((item) => (
                    <div 
                      key={item.id}
                      className={cn(
                        "group p-4 rounded-2xl border transition-all hover:scale-[1.02]",
                        darkMode 
                          ? "bg-slate-900/40 border-slate-800 hover:border-slate-700" 
                          : "bg-white/40 border-violet-100 hover:border-violet-200"
                      )}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className={cn("text-xs font-medium px-2 py-1 rounded-full", darkMode ? "bg-violet-500/20 text-violet-300" : "bg-violet-100 text-violet-700")}>
                          {item.caseType}
                        </span>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className={cn("opacity-0 group-hover:opacity-100 p-1 rounded transition-all", darkMode ? "hover:bg-red-900/30 text-slate-500 hover:text-red-400" : "hover:bg-red-50 text-slate-400 hover:text-red-600")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className={cn("font-mono text-sm mb-1 truncate", darkMode ? "text-slate-300" : "text-violet-900")}>
                        {item.convertedText}
                      </div>
                      <div className={cn("text-xs truncate", darkMode ? "text-slate-500" : "text-violet-600/60")}>
                        From: {item.originalText}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className={cn("text-3xl font-bold", darkMode ? "text-slate-100" : "text-violet-950")}>Dashboard</h1>
              <p className={cn("text-lg", darkMode ? "text-slate-400" : "text-violet-700/70")}>Track your conversion activity and statistics</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className={cn("p-6 rounded-2xl border", darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white/60 border-violet-200/50 backdrop-blur-lg")}>
                <div className={cn("text-sm font-medium mb-1", darkMode ? "text-slate-400" : "text-violet-600")}>Total Conversions</div>
                <div className={cn("text-3xl font-bold", darkMode ? "text-slate-100" : "text-violet-950")}>{totalItems}</div>
              </div>
              <div className={cn("p-6 rounded-2xl border", darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white/60 border-violet-200/50 backdrop-blur-lg")}>
                <div className={cn("text-sm font-medium mb-1", darkMode ? "text-slate-400" : "text-violet-600")}>Avg. Length</div>
                <div className={cn("text-3xl font-bold", darkMode ? "text-slate-100" : "text-violet-950")}>{avgLength} chars</div>
              </div>
              <div className={cn("p-6 rounded-2xl border", darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white/60 border-violet-200/50 backdrop-blur-lg")}>
                <div className={cn("text-sm font-medium mb-1", darkMode ? "text-slate-400" : "text-violet-600")}>Completion Rate</div>
                <div className={cn("text-3xl font-bold", darkMode ? "text-slate-100" : "text-violet-950")}>100%</div>
              </div>
            </div>

            <div className={cn("p-6 rounded-2xl border", darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white/60 border-violet-200/50 backdrop-blur-lg")}>
              <h3 className={cn("text-lg font-semibold mb-4", darkMode ? "text-slate-100" : "text-violet-950")}>Conversions by Type</h3>
              <div className="space-y-3">
                {Object.entries(caseBreakdown).map(([type, count]) => (
                  <div key={type} className="flex items-center gap-4">
                    <div className={cn("w-24 text-sm font-medium", darkMode ? "text-slate-300" : "text-violet-900")}>{type}</div>
                    <div className="flex-1 h-2 bg-violet-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-500"
                        style={{ width: `${(count / totalItems) * 100}%` }}
                      />
                    </div>
                    <div className={cn("w-12 text-sm text-right", darkMode ? "text-slate-400" : "text-violet-600")}>{count}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5", darkMode ? "text-slate-500" : "text-violet-400")} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversions..."
                  className={cn(
                    "w-full pl-10 pr-4 h-11 rounded-xl border focus:outline-none focus:ring-2",
                    darkMode 
                      ? "bg-slate-800 border-slate-700 text-slate-100 focus:border-violet-500 focus:ring-violet-500/20" 
                      : "bg-white/50 border-violet-200 text-violet-950 focus:border-violet-400 focus:ring-violet-400/20"
                  )}
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'name')}
                className={cn(
                  "h-11 px-4 rounded-xl border focus:outline-none focus:ring-2",
                  darkMode 
                    ? "bg-slate-800 border-slate-700 text-slate-100 focus:border-violet-500" 
                    : "bg-white/50 border-violet-200 text-violet-950 focus:border-violet-400"
                )}
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
              </select>
            </div>

            <div className="space-y-4">
              {filteredItems.length === 0 ? (
                <div className={cn("text-center py-12 rounded-2xl border", darkMode ? "bg-slate-900/40 border-slate-800" : "bg-white/40 border-violet-100")}>
                  <History className={cn("w-12 h-12 mx-auto mb-3", darkMode ? "text-slate-600" : "text-violet-300")} />
                  <p className={cn("text-lg font-medium mb-1", darkMode ? "text-slate-300" : "text-violet-900")}>No conversions found</p>
                  <p className={cn("text-sm mb-4", darkMode ? "text-slate-500" : "text-violet-600/60")}>Try adjusting your search or add new conversions</p>
                  <button
                    onClick={() => setActiveTab('home')}
                    className="h-10 px-5 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-medium rounded-xl shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 transition-all"
                  >
                    Convert Text
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {filteredItems.map((item) => (
                    <HistoryCard
                      key={item.id}
                      item={item}
                      darkMode={darkMode}
                      onCopy={() => handleCopy(item.convertedText, item.caseType)}
                      onDelete={() => handleDelete(item.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="space-y-2">
              <h1 className={cn("text-3xl font-bold", darkMode ? "text-slate-100" : "text-violet-950")}>Settings</h1>
              <p className={cn("text-lg", darkMode ? "text-slate-400" : "text-violet-700/70")}>Customize your CaseShift experience</p>
            </div>

            <div className={cn("rounded-2xl border shadow-lg overflow-hidden", darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white/60 border-violet-200/50 backdrop-blur-lg")}>
              <div className="p-6 border-b border-violet-200/50 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={cn("font-semibold mb-1", darkMode ? "text-slate-100" : "text-violet-950")}>Dark Mode</h3>
                    <p className={cn("text-sm", darkMode ? "text-slate-400" : "text-violet-600/70")}>Toggle between light and dark appearance</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      "relative w-14 h-7 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2",
                      darkMode ? "bg-violet-600" : "bg-violet-200"
                    )}
                  >
                    <span className={cn(
                      "absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform flex items-center justify-center",
                      darkMode ? "translate-x-7" : "translate-x-0"
                    )}>
                      {darkMode ? <Moon className="w-3 h-3 text-violet-600" /> : <Sun className="w-3 h-3 text-violet-600" />}
                    </span>
                  </button>
                </div>
              </div>

              <div className="p-6 border-b border-violet-200/50 dark:border-slate-800">
                <h3 className={cn("font-semibold mb-4", darkMode ? "text-slate-100" : "text-violet-950")}>User Profile</h3>
                <div className="space-y-4">
                  <div>
                    <label className={cn("block text-sm font-medium mb-2", darkMode ? "text-slate-300" : "text-violet-900")}>
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="e.g., Alex Developer"
                      className={cn(
                        "w-full h-11 px-4 rounded-xl border focus:outline-none focus:ring-2",
                        darkMode 
                          ? "bg-slate-800 border-slate-700 text-slate-100 focus:border-violet-500 focus:ring-violet-500/20" 
                          : "bg-white/50 border-violet-200 text-violet-950 focus:border-violet-400 focus:ring-violet-400/20"
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className={cn("font-semibold mb-4", darkMode ? "text-slate-100" : "text-violet-950")}>Data Management</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleExport}
                    className={cn(
                      "flex items-center gap-2 h-11 px-5 rounded-xl font-medium transition-all border",
                      darkMode 
                        ? "border-slate-700 text-slate-300 hover:bg-slate-800" 
                        : "border-violet-200 text-violet-700 hover:bg-violet-50"
                    )}
                  >
                    <Download className="w-4 h-4" />
                    Export History
                  </button>
                  <button
                    onClick={() => {
                      setItems([]);
                      setToast({ message: 'All history cleared', type: 'success' });
                    }}
                    className={cn(
                      "flex items-center gap-2 h-11 px-5 rounded-xl font-medium transition-all border",
                      darkMode 
                        ? "border-red-900/50 text-red-400 hover:bg-red-900/20" 
                        : "border-red-200 text-red-600 hover:bg-red-50"
                    )}
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear History
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}