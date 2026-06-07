import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RefreshCw, 
  ExternalLink, 
  Plus, 
  Settings, 
  Database, 
  Calendar,
  X,
  CheckCircle,
  FileSpreadsheet,
  Layers,
  HelpCircle,
  Maximize2,
  Minimize2,
  Mail,
  Copy,
  Check
} from 'lucide-react';

export function SanovaLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 120 120" 
      className={`${className} filter drop-shadow-[0_2px_8px_rgba(128,0,0,0.35)]`} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Soft elegant linear and radial gradients in the maroon/ruby & obsidian black palette */}
        <linearGradient id="sanovaMaroonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff2424" />
          <stop offset="45%" stopColor="#800000" />
          <stop offset="100%" stopColor="#220000" />
        </linearGradient>
        
        <linearGradient id="sanovaShieldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#242424" />
          <stop offset="100%" stopColor="#080808" />
        </linearGradient>

        <radialGradient id="maroonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4444" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#800000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Hexagonal Shield Outline as shown in Sanova official brand asset */}
      <polygon 
        points="60,6 112,36 112,96 60,116 8,96 8,36" 
        fill="url(#sanovaShieldGrad)" 
        stroke="url(#sanovaMaroonGrad)" 
        strokeWidth="4.5" 
        strokeLinejoin="round"
      />
      
      {/* Dynamic ambient highlight glow */}
      <circle cx="60" cy="61" r="32" fill="url(#maroonGlow)" />

      {/* Triple Growth trendline arrows passing vertically-diagonally through the emblem */}
      <g stroke="url(#sanovaMaroonGrad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Left parallel ascending growth arrow background line */}
        <path d="M34,80 L74,40" opacity="0.6" />
        <path d="M62,40 H74 V52" opacity="0.6" />

        {/* Dynamic center highlight white growth arrow line */}
        <path d="M44,86 L86,44" stroke="#ffffff" strokeWidth="4" />
        <path d="M74,44 H86 V56" stroke="#ffffff" strokeWidth="4" />

        {/* Right parallel ascending growth arrow line */}
        <path d="M54,92 L94,52" opacity="0.8" />
        <path d="M82,52 H94 V64" opacity="0.8" />
      </g>

      {/* Interweaving main 'S' symbol */}
      <path 
        d="M86,40 C86,26 68,22 60,22 C48,22 38,26 38,38 C38,54 82,53 82,72 C82,85 70,94 60,94 C46,94 36,87 36,74" 
        stroke="url(#sanovaMaroonGrad)" 
        strokeWidth="9" 
        strokeLinecap="round" 
        fill="none"
      />
      
      {/* Inner premium white accent line for maximum contrast against the dark card backdrop */}
      <path 
        d="M86,40 C86,26 68,22 60,22 C48,22 38,26 38,38 C38,54 82,53 82,72 C82,85 70,94 60,94 C46,94 36,87 36,74" 
        stroke="#ffffff" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        fill="none"
      />
    </svg>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  
  // Date Picker States (Defaults to last 30 days based on UTC 2026-06-07)
  const [startDate, setStartDate] = useState('2026-05-08');
  const [endDate, setEndDate] = useState('2026-06-07');

  // Interactive configurations preserved in localStorage
  const [lookerUrl, setLookerUrl] = useState('');
  const [googleSheetUrl, setGoogleSheetUrl] = useState('');
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  // Form states for temporary changes in the modal
  const [tempLookerUrl, setTempLookerUrl] = useState('');
  const [tempGoogleSheetUrl, setTempGoogleSheetUrl] = useState('');

  // Full Screen overlay state
  const [isFullscreen, setIsFullscreen] = useState(false);

  // States for the Sanova Follow-up Link & Formula Generator
  const [followUpEmail, setFollowUpEmail] = useState('client@example.com');
  const [followUpName, setFollowUpName] = useState('Sarah Peterson');
  const [followUpBusiness, setFollowUpBusiness] = useState('Real Estate Agency');
  
  // Custom spreadsheet column mappings (Google Sheets defaults)
  const [colEmail, setColEmail] = useState('E2');
  const [colName, setColName] = useState('B2');
  const [colBusiness, setColBusiness] = useState('C2');
  
  // Selection states for formula types
  const [formulaSyntax, setFormulaSyntax] = useState<'standard' | 'doublePipe'>('doublePipe');
  const [copiedFormula, setCopiedFormula] = useState(false);
  const [highlightEmailTool, setHighlightEmailTool] = useState(false);

  // Keyboard shortcut listener to exit fullscreen naturally via Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Use the accurate requested Google Sheet
  const DEFAULT_LOOKER_URL = 'https://lookerstudio.google.com/embed/reporting/44ccf319-0777-49b3-adb1-f5bbc70eda2e/page/LGW0F';
  const DEFAULT_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1FA7Ceyu-7TI1AS5bBZax8D_c5k5UoW3FIQA1HVhcErE/edit?usp=sharing';

  // Load persistent configurations on mount
  useEffect(() => {
    const savedLooker = localStorage.getItem('sanova_looker_url');
    const savedSheet = localStorage.getItem('sanova_sheet_url');

    if (savedLooker) {
      setLookerUrl(savedLooker);
      setTempLookerUrl(savedLooker);
    } else {
      setLookerUrl(DEFAULT_LOOKER_URL);
      setTempLookerUrl(DEFAULT_LOOKER_URL);
    }

    if (savedSheet) {
      setGoogleSheetUrl(savedSheet);
      setTempGoogleSheetUrl(savedSheet);
    } else {
      setGoogleSheetUrl(DEFAULT_SHEET_URL);
      setTempGoogleSheetUrl(DEFAULT_SHEET_URL);
    }
  }, []);

  // Whenever dates or refresh key changes, show loading state
  useEffect(() => {
    setIsLoading(true);
  }, [startDate, endDate, lookerUrl, refreshKey]);

  // Construct URL with dynamic Looker Studio parameters
  const getParameterizedUrl = () => {
    const base = lookerUrl || DEFAULT_LOOKER_URL;
    
    try {
      const dateRangeObj = {
        dateRanges: [
          {
            startDate: startDate,
            endDate: endDate
          }
        ]
      };
      
      const paramValue = encodeURIComponent(JSON.stringify(dateRangeObj));
      const hasQueryParams = base.includes('?');
      return `${base}${hasQueryParams ? '&' : '?'}params=${paramValue}`;
    } catch (e) {
      return base;
    }
  };

  const currentIframeUrl = getParameterizedUrl();

  const handleRefresh = () => {
    setIsLoading(true);
    setRefreshKey(prev => prev + 1);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    
    let finalLooker = tempLookerUrl.trim();
    let finalSheet = tempGoogleSheetUrl.trim();

    if (!finalLooker) finalLooker = DEFAULT_LOOKER_URL;
    if (!finalSheet) finalSheet = DEFAULT_SHEET_URL;

    // Standardize Embed URL format if they copy paste the direct looker URL instead of embed link
    if (finalLooker.includes('lookerstudio.google.com') && !finalLooker.includes('/embed/')) {
      finalLooker = finalLooker.replace('/reporting/', '/embed/reporting/');
    }

    setLookerUrl(finalLooker);
    setGoogleSheetUrl(finalSheet);

    localStorage.setItem('sanova_looker_url', finalLooker);
    localStorage.setItem('sanova_sheet_url', finalSheet);
    
    setIsConfigOpen(false);
  };

  const handleResetToDefault = () => {
    setLookerUrl(DEFAULT_LOOKER_URL);
    setTempLookerUrl(DEFAULT_LOOKER_URL);
    setGoogleSheetUrl(DEFAULT_SHEET_URL);
    setTempGoogleSheetUrl(DEFAULT_SHEET_URL);

    localStorage.removeItem('sanova_looker_url');
    localStorage.removeItem('sanova_sheet_url');
    setIsConfigOpen(false);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text-main flex flex-col font-sans select-none" id="app-viewport">
      
      {/* BRAND & HEADER SECTION */}
      <header className="bg-dark-card border-b border-dark-border py-4 px-6 sticky top-0 z-20 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo Brand / Sanova Space Container */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4.5">
              <div 
                className="cursor-pointer transition-all hover:scale-105 active:scale-95"
                onClick={handleRefresh}
                title="Reload Dashboard"
              >
                <SanovaLogo className="w-12 h-12" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-display font-extrabold text-xl tracking-tight text-white uppercase">
                    Sanova
                  </h1>
                  <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider bg-maroon-800 text-maroon-100 border border-maroon-700">
                    Live Portal
                  </span>
                </div>
                <p className="text-[9px] text-maroon-400 font-extrabold tracking-widest uppercase mt-0.5 flex items-center gap-1.5">
                  Never Be Average
                </p>
              </div>
            </div>

            {/* Config Trigger for mobile size layout */}
            <button
              onClick={() => setIsConfigOpen(true)}
              className="md:hidden p-2 hover:bg-dark-card-lighter border border-dark-border text-dark-text-muted hover:text-white rounded-lg transition-colors cursor-pointer"
              title="Configure Connections"
            >
              <Settings className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* DYNAMIC DATE RANGE CONTROL PANEL & TOOLBAR */}
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            
            {/* Live Interactive Date Range Picker */}
            <div className="bg-dark-card-lighter border border-dark-border rounded-xl px-3.5 py-1.5 flex items-center gap-2.5 text-xs font-semibold text-white shadow-inner">
              <Calendar className="w-4 h-4 text-maroon-500 shrink-0" />
              <div className="flex items-center gap-1">
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="bg-transparent text-white font-mono border-none outline-none focus:text-maroon-400 cursor-pointer text-xs"
                  title="Filter Report Start Date"
                />
                <span className="text-dark-text-muted shrink-0 text-[10px] uppercase font-bold px-1">to</span>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="bg-transparent text-white font-mono border-none outline-none focus:text-maroon-400 cursor-pointer text-xs"
                  title="Filter Report End Date"
                />
              </div>
            </div>

            {/* Primary Action Trigger: Add Client to Google Sheet */}
            <a
              href={googleSheetUrl || DEFAULT_SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-maroon-500 to-maroon-600 hover:from-maroon-400 hover:to-maroon-500 text-white font-bold rounded-xl px-5 py-2.5 text-xs shadow-lg transition-all active:scale-95 cursor-pointer border border-maroon-300/20"
              id="add-client-btn"
            >
              <Plus className="w-4 h-4 text-white stroke-[3px]" />
              <span>Add Client</span>
            </a>

            {/* Quick Email Generator Toolbar Action */}
            <button
              onClick={() => {
                const element = document.getElementById('follow-up-generator');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  setHighlightEmailTool(true);
                  setTimeout(() => setHighlightEmailTool(false), 2000);
                }
              }}
              className="flex items-center justify-center gap-1.5 bg-dark-card-lighter border border-dark-border text-dark-text-muted hover:text-white rounded-xl px-4 py-2.5 text-xs font-bold transition-all active:scale-95 cursor-pointer"
              title="Jump to Automated Follow-up Email Generator"
            >
              <Mail className="w-4 h-4 text-maroon-500" />
              <span>Email Tool</span>
            </button>

            {/* Settings trigger */}
            <button
              onClick={() => setIsConfigOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-4 py-2.5 bg-dark-card-lighter border border-dark-border text-dark-text-muted hover:text-white rounded-xl transition-colors text-xs font-bold cursor-pointer"
              title="Configure Sheet & Looker URLs"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>

            {/* Full Screen Mode Trigger */}
            <button
              onClick={() => setIsFullscreen(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-dark-card-lighter border border-dark-border text-dark-text-muted hover:text-white rounded-xl transition-colors text-xs font-bold cursor-pointer"
              title="Enter Full Screen View"
            >
              <Maximize2 className="w-4 h-4 text-maroon-500" />
              <span className="hidden sm:inline">Full Screen</span>
            </button>

            {/* Refresh Action Trigger */}
            <button
              onClick={handleRefresh}
              className="p-2.5 bg-dark-card-lighter border border-dark-border text-dark-text-muted hover:text-white rounded-xl transition-colors cursor-pointer"
              title="Refresh Embedded Cache"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-maroon-400' : ''}`} />
            </button>
          </div>

        </div>
      </header>

      {/* LOOKER EMBED VIEWPORT AREA */}
      <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
        
        {/* Connection status and parameters feedback ribbon */}
        <div className="bg-dark-card border border-dark-border px-5 py-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-white font-medium">Looking up source sheets:</span>
            <span className="font-mono text-dark-text-muted bg-dark-card-lighter px-2 py-0.5 rounded border border-dark-border text-[10px] break-all max-w-xs md:max-w-md lg:max-w-xl truncate" title={googleSheetUrl}>
              {googleSheetUrl ? googleSheetUrl.substring(0, 80) + '...' : 'Default Sheet Workspace'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-maroon-400 font-bold bg-maroon-900/20 border border-maroon-800 px-2 py-0.5 rounded shadow-inner">
              DATE RANGE OVERRIDE ACTIVE
            </span>
          </div>
        </div>

        {/* Primary Interactive Report Container */}
        <div 
          className="bg-dark-card rounded-2xl border border-dark-border overflow-hidden shadow-2xl relative" 
          style={{ height: '800px' }}
          id="looker-iframe-wrapper"
        >
          {/* SKELETON FORMAT FOR LOADING (Elegant Dark Abstract Pulse) */}
          <AnimatePresence>
            {isLoading && (
              <motion.div 
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 z-40 bg-dark-bg flex flex-col p-6 space-y-6"
              >
                {/* Pulse loading container */}
                <div className="w-full h-full flex flex-col justify-between animate-pulse">
                  {/* Fake wireframe skeleton elements without fake metrics numbers */}
                  <div className="flex items-center justify-between border-b border-dark-border pb-4">
                    <div className="space-y-2">
                      <div className="h-6 w-60 bg-dark-card-lighter rounded-lg border border-maroon-900/10"></div>
                      <div className="h-3 w-40 bg-dark-card-lighter/60 rounded"></div>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 w-20 bg-dark-card-lighter rounded"></div>
                      <div className="h-8 w-28 bg-dark-card-lighter rounded"></div>
                    </div>
                  </div>

                  {/* Wide visual grid mockup placeholders mimicking structural Looker rows */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 my-6">
                    {/* Big Left graph wireframe placeholder */}
                    <div className="md:col-span-8 bg-dark-card-lighter/30 border border-dark-border rounded-2xl p-5 flex flex-col justify-between">
                      <div className="h-5 w-48 bg-dark-card-lighter rounded"></div>
                      
                      {/* Wave wireframe pulse representation */}
                      <div className="flex-1 flex items-end gap-1.5 px-3 py-6 border-b border-l border-dark-border my-4">
                        {Array.from({ length: 16 }).map((_, i) => {
                          const h = [30, 45, 38, 62, 53, 72, 85, 48, 59, 78, 92, 54, 42, 67, 85, 60][i];
                          return (
                            <div 
                              key={i} 
                              className="flex-1 bg-dark-card-lighter/60 rounded-t-sm relative overflow-hidden" 
                              style={{ height: `${h}%` }}
                            >
                              {i % 4 === 1 && (
                                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/20 to-maroon-500/15"></div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      
                      <div className="flex justify-between h-4 w-full bg-dark-card-lighter/40 rounded"></div>
                    </div>

                    {/* Right side list wireframe placeholder */}
                    <div className="md:col-span-4 flex flex-col gap-6">
                      <div className="bg-dark-card-lighter/30 border border-dark-border rounded-2xl p-5 flex-1 flex flex-col justify-between">
                        <div className="h-5 w-28 bg-dark-card-lighter rounded"></div>
                        <div className="space-y-4 my-4 flex-1 justify-center flex flex-col">
                          <div className="h-3 w-full bg-dark-card-lighter/70 rounded"></div>
                          <div className="h-3 w-4/5 bg-dark-card-lighter/50 rounded"></div>
                          <div className="h-3 w-5/6 bg-dark-card-lighter/40 rounded"></div>
                          <div className="h-3 w-[70%] bg-dark-card-lighter/30 rounded"></div>
                        </div>
                        <div className="h-8 w-full bg-dark-card-lighter rounded"></div>
                      </div>

                      <div className="bg-dark-card-lighter/30 border border-dark-border rounded-2xl p-5 h-44 flex flex-col justify-between">
                        <div className="h-5 w-36 bg-dark-card-lighter rounded"></div>
                        <div className="space-y-2">
                          <div className="h-2 w-full bg-dark-card-lighter/70 rounded-full"></div>
                          <div className="h-2 w-3/4 bg-dark-card-lighter/50 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Wireframe simple footer pulse info */}
                  <div className="flex items-center justify-between text-[10px] text-dark-text-muted mt-2">
                    <span className="flex items-center gap-1.5 font-bold tracking-wider text-maroon-500">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-maroon-500" />
                      SYNCHRONIZING SECURED DATA STREAMS
                    </span>
                    <span>SANOVA INTERACTIVE AGENT PORTAL</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* REAL OVERRIDE UNMOCKED IFRAME */}
          <iframe
            key={`looker-report-${refreshKey}-${startDate}-${endDate}`}
            src={currentIframeUrl}
            className={`w-full h-full border-none transition-all duration-355 ${isLoading ? 'opacity-0 scale-[0.99]' : 'opacity-100 scale-100'}`}
            allowFullScreen
            onLoad={() => setIsLoading(false)}
            title="Sanova Google Looker Studio Embedded Dashboard Report"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* GOOGLE SHEET DATA DATABASE SCHEMA METADATA GUIDE */}
        <div className="bg-dark-card border border-dark-border p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-950 border border-emerald-900 flex items-center justify-center">
              <Database className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">
                Google Sheets Data Schema Guide
              </h3>
              <p className="text-[11px] text-dark-text-muted">
                To guarantee your Looker Studio report matches beautifully, ensure your sheet headers match this database schema format:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-9 gap-2.5 pt-2">
            {[
              { col: 'Date', desc: 'YYYY-MM-DD format file record' },
              { col: 'Name', desc: "Client's legal business name" },
              { col: 'Business', desc: 'Industry or trade type' },
              { col: 'Phone', desc: 'Primary contact cell' },
              { col: 'Email', desc: 'Primary email coordinate' },
              { col: 'Source', desc: 'Lead generation platform' },
              { col: 'Status', desc: 'Active pipeline state' },
              { col: 'FollowUpDate', desc: 'Scheduled revisit marker' },
              { col: 'Value', desc: 'Estimated pipeline value ($)' }
            ].map((schema, idx) => (
              <div 
                key={idx} 
                className="bg-dark-card-lighter border border-dark-border p-2.5 rounded-xl flex flex-col justify-between hover:border-maroon-900 transition-colors"
              >
                <div className="font-mono text-xs font-bold text-maroon-400">
                  {schema.col}
                </div>
                <div className="text-[9px] text-dark-text-muted mt-1 leading-tight font-medium">
                  {schema.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SANOVA AUTOMATED FOLLOW-UP FORMULA & E-MAIL GENERATOR */}
        <div 
          className={`bg-dark-card border p-6 rounded-2xl space-y-6 transition-all duration-700 ${
            highlightEmailTool 
              ? 'border-maroon-500 shadow-xl shadow-maroon-950/40 ring-1 ring-maroon-500/50 scale-[1.01]' 
              : 'border-dark-border shadow-md'
          }`} 
          id="follow-up-generator"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-maroon-950 border border-maroon-800 flex items-center justify-center">
                <Mail className="w-5 h-5 text-maroon-400" />
              </div>
              <div>
                <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">
                  Automated Follow-up Formula & E-mail Generator
                </h3>
                <p className="text-[11px] text-dark-text-muted">
                  Generate secure, clickable spreadsheet hyperlinks or instant mail drafts to accelerate client engagement.
                </p>
              </div>
            </div>

            {/* Syntax selector for formula representation */}
            <div className="flex items-center bg-dark-card-lighter p-1 rounded-xl border border-dark-border shrink-0 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setFormulaSyntax('doublePipe')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-black uppercase transition-all cursor-pointer ${
                  formulaSyntax === 'doublePipe'
                    ? 'bg-maroon-900/40 text-maroon-300 border border-maroon-800'
                    : 'text-dark-text-muted hover:text-white border border-transparent'
                }`}
              >
                Pipe Delimiter (||)
              </button>
              <button
                type="button"
                onClick={() => setFormulaSyntax('standard')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-black uppercase transition-all cursor-pointer ${
                  formulaSyntax === 'standard'
                    ? 'bg-maroon-900/40 text-maroon-300 border border-maroon-800'
                    : 'text-dark-text-muted hover:text-white border border-transparent'
                }`}
              >
                Ampersand (&)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-1">
            
            {/* LEFT SIDE COLUMN: FORMULA SETTING & OUTPUT BOX */}
            <div className="lg:col-span-7 bg-dark-card-lighter/40 border border-dark-border rounded-xl p-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-maroon-400 uppercase">
                    Copy Google Sheets Formula
                  </span>
                  
                  {/* Custom cell index configuration overrides */}
                  <div className="flex items-center gap-1.5 text-[10px] text-dark-text-muted bg-dark-card-lighter border border-dark-border px-2 py-0.5 rounded">
                    <span className="font-semibold uppercase">Map Columns:</span>
                    <input 
                      type="text" 
                      value={colEmail} 
                      onChange={(e) => setColEmail(e.target.value.toUpperCase())}
                      className="w-7 bg-transparent border-none outline-none focus:text-white font-mono text-center font-bold uppercase"
                      title="Email Column Cell Reference"
                    />
                    <span className="opacity-40">|</span>
                    <input 
                      type="text" 
                      value={colName} 
                      onChange={(e) => setColName(e.target.value.toUpperCase())}
                      className="w-7 bg-transparent border-none outline-none focus:text-white font-mono text-center font-bold uppercase"
                      title="Name Column Cell Reference"
                    />
                    <span className="opacity-40">|</span>
                    <input 
                      type="text" 
                      value={colBusiness} 
                      onChange={(e) => setColBusiness(e.target.value.toUpperCase())}
                      className="w-7 bg-transparent border-none outline-none focus:text-white font-mono text-center font-bold uppercase"
                      title="Business Column Cell Reference"
                    />
                  </div>
                </div>

                {/* Styled Terminal / Blueprint Container for formula display */}
                <div className="relative">
                  <pre 
                    className="bg-[#0b0b0b] border border-dark-border/80 px-4 py-4 rounded-xl font-mono text-[11px] text-zinc-300 leading-relaxed overflow-x-auto whitespace-pre-wrap select-text pr-14 select-all shadow-inner"
                    style={{ minHeight: '100px' }}
                  >
                    {formulaSyntax === 'doublePipe' ? (
                      `=HYPERLINK("mailto:" || ${colEmail} || "?subject=Sanova Agency Follow-up&body=Hi " || ${colName} || ",%0A%0AFollowing up on our conversation about " || ${colBusiness} || ".%0A%0ABest,%0AKingdavid", "Send Email")`
                    ) : (
                      `=HYPERLINK("mailto:" & ${colEmail} & "?subject=Sanova Agency Follow-up&body=Hi " & ${colName} & ",%0A%0AFollowing up on our conversation about " & ${colBusiness} & ".%0A%0ABest,%0AKingdavid", "Send Email")`
                    )}
                  </pre>

                  {/* Copy Button utility action feedback wrapper */}
                  <button
                    type="button"
                    onClick={() => {
                      const textToCopy = formulaSyntax === 'doublePipe'
                        ? `=HYPERLINK("mailto:" || ${colEmail} || "?subject=Sanova Agency Follow-up&body=Hi " || ${colName} || ",%0A%0AFollowing up on our conversation about " || ${colBusiness} || ".%0A%0ABest,%0AKingdavid", "Send Email")`
                        : `=HYPERLINK("mailto:" & ${colEmail} & "?subject=Sanova Agency Follow-up&body=Hi " & ${colName} & ",%0A%0AFollowing up on our conversation about " & ${colBusiness} & ".%0A%0ABest,%0AKingdavid", "Send Email")`;
                      navigator.clipboard.writeText(textToCopy);
                      setCopiedFormula(true);
                      setTimeout(() => setCopiedFormula(false), 2000);
                    }}
                    className="absolute top-3.5 right-3.5 p-2 bg-dark-bg hover:bg-dark-card border border-dark-border text-dark-text-muted hover:text-white rounded-lg transition-colors cursor-pointer shadow-md"
                    title="Copy Formula to Clipboard"
                  >
                    {copiedFormula ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Informative advice on sheets functionality block */}
              <div className="flex gap-2.5 text-[10px] text-dark-text-muted leading-relaxed">
                <span className="text-maroon-500 font-bold shrink-0">PRO TIP:</span>
                <p>
                  Copy this formula directly into a new column cell inside your Google Sheet (e.g. into row 2 of column J). 
                  Ensure the cell indexes matched ({colEmail}, {colName}, {colBusiness}) correspond correctly to your Active Row elements!
                </p>
              </div>
            </div>

            {/* RIGHT SIDE COLUMN: INTERACTIVE FORM PREVIEW / SIMULATOR TEST */}
            <div className="lg:col-span-5 bg-dark-card-lighter/40 border border-dark-border rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-wider text-white uppercase block mb-3">
                  Interactive Follow-up Simulator
                </span>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[8px] font-mono uppercase tracking-wider text-dark-text-muted mb-1">
                      Client Email Address (Email)
                    </label>
                    <input 
                      type="email" 
                      value={followUpEmail}
                      onChange={(e) => setFollowUpEmail(e.target.value)}
                      placeholder="client@company.com"
                      className="w-full bg-dark-bg border border-dark-border hover:border-dark-border-lighter focus:border-maroon-500 text-xs px-3 py-1.5 rounded-lg text-white font-medium outline-none transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[8px] font-mono uppercase tracking-wider text-dark-text-muted mb-1">
                        Client Name (Name)
                      </label>
                      <input 
                        type="text" 
                        value={followUpName}
                        onChange={(e) => setFollowUpName(e.target.value)}
                        placeholder="Sarah Peterson"
                        className="w-full bg-dark-bg border border-dark-border hover:border-dark-border-lighter focus:border-maroon-500 text-xs px-3 py-1.5 rounded-lg text-white font-medium outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-mono uppercase tracking-wider text-dark-text-muted mb-1">
                        Business / Industry (Business)
                      </label>
                      <input 
                        type="text" 
                        value={followUpBusiness}
                        onChange={(e) => setFollowUpBusiness(e.target.value)}
                        placeholder="Real Estate"
                        className="w-full bg-dark-bg border border-dark-border hover:border-dark-border-lighter focus:border-maroon-500 text-xs px-3 py-1.5 rounded-lg text-white font-medium outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic draft draft output indicator */}
              <div className="bg-black/50 border border-dark-border/60 p-3 rounded-lg space-y-1.5">
                <span className="text-[8px] font-mono font-bold text-maroon-500 uppercase tracking-widest block">
                  Interactive Preview Draft State
                </span>
                <p className="text-[10px] text-white font-bold leading-none">
                  Subject: <span className="font-normal text-zinc-300">Sanova Agency Follow-up</span>
                </p>
                <p className="text-[10px] text-white font-bold leading-normal">
                  Body: <span className="font-normal text-zinc-300">Hi {followUpName}, Following up on our conversation about {followUpBusiness}. Best, Kingdavid</span>
                </p>
              </div>

              {/* Action trigger standard anchor mailto link */}
              <a
                href={`mailto:${followUpEmail}?subject=Sanova Agency Follow-up&body=Hi ${encodeURIComponent(followUpName)},%0D%0A%0D%0AFollowing up on our conversation about ${encodeURIComponent(followUpBusiness)}.%0D%0A%0D%0ABest,%0D%0AKingdavid`}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-maroon-600 hover:bg-maroon-550 border border-maroon-500/10 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 text-center cursor-pointer"
              >
                <Mail className="w-4 h-4 text-white shrink-0" />
                <span>Test & Send Email</span>
              </a>
            </div>

          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-dark-card border-t border-dark-border py-6 px-6 mt-12 text-center text-xs text-dark-text-muted">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Sanova Agency Workspace • Google Looker Studio Integration Portal</p>
          <div className="flex items-center gap-4 text-[10px] font-mono text-maroon-500">
            <span>REAL-TIME SHEETS DEPLOYED</span>
            <span>•</span>
            <span>SECURE HTTPS FRAME PORT</span>
          </div>
        </div>
      </footer>

      {/* SANOVA CONFIGURATION SETTINGS MODAL */}
      <AnimatePresence>
        {isConfigOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-dark-card border border-dark-border rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              {/* Modal header */}
              <div className="p-6 border-b border-dark-border bg-black/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-maroon-950 border border-maroon-800 flex items-center justify-center">
                    <Settings className="w-4.5 h-4.5 text-maroon-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-base uppercase tracking-tight">Configure Sources</h3>
                    <p className="text-[10px] text-dark-text-muted mt-0.5">Edit target Looker Studio report coordinates and Google Sheet source links</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsConfigOpen(false)}
                  className="p-1.5 hover:bg-dark-card-lighter rounded-lg text-dark-text-muted hover:text-white transition-colors cursor-pointer border border-transparent hover:border-dark-border"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form container */}
              <form onSubmit={handleSaveConfig} className="p-6 space-y-5">
                <div>
                  <label className="block text-[10px] font-mono font-bold tracking-wider text-maroon-400 uppercase mb-1.5">
                    1. Google Looker Studio Report URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={tempLookerUrl}
                    onChange={(e) => setTempLookerUrl(e.target.value)}
                    placeholder="https://lookerstudio.google.com/embed/reporting/..."
                    className="w-full bg-dark-card-lighter border border-dark-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon-500/20 focus:border-maroon-500 focus:outline-none text-white font-medium placeholder:text-zinc-650"
                  />
                  <p className="text-[9px] text-dark-text-muted mt-1 leading-normal">
                    Enter the embedded Looker Studio report's link. Make sure you use the embedding URL format (`.../embed/reporting/...`) for perfect inline loading.
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold tracking-wider text-maroon-400 uppercase mb-1.5">
                    2. Google Sheets URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={tempGoogleSheetUrl}
                    onChange={(e) => setTempGoogleSheetUrl(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/..."
                    className="w-full bg-dark-card-lighter border border-dark-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon-500/20 focus:border-maroon-500 focus:outline-none text-white font-medium placeholder:text-zinc-650"
                  />
                  <p className="text-[9px] text-dark-text-muted mt-1 leading-normal">
                    Insert your live database Google Sheets URL here. Clicking the <strong>"Add Client"</strong> button will redirect straight to this sheet.
                  </p>
                </div>

                <div className="pt-4 border-t border-dark-border flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleResetToDefault}
                    className="px-4 py-2 bg-transparent text-xs font-bold text-dark-text-muted hover:text-rose-450 border border-transparent hover:border-dark-border rounded-xl cursor-pointer transition-all"
                  >
                    Reset default blueprint
                  </button>
                  
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsConfigOpen(false)}
                      className="px-4 py-2 bg-transparent text-dark-text-muted hover:text-white font-bold text-xs rounded-xl cursor-pointer transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-gradient-to-r from-maroon-500 to-maroon-600 hover:from-maroon-400 hover:to-maroon-500 text-white font-extrabold text-xs rounded-xl cursor-pointer shadow-md transition-all active:scale-95 border border-maroon-400/20"
                    >
                      Apply Sources
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FULL VIEWPORT PORTAL TO EXPAND LOOKER REPORT */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-dark-bg/98 backdrop-blur-md flex flex-col w-screen h-screen select-none overflow-hidden"
            id="fullscreen-portal"
          >
            {/* Elegant Header configuration bar in fullscreen */}
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="bg-dark-card border-b border-dark-border py-3.5 px-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg shrink-0"
            >
              <div className="flex items-center gap-3">
                <SanovaLogo className="w-9 h-9" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display font-extrabold text-sm tracking-tight text-white uppercase">
                      Sanova
                    </h2>
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider bg-maroon-800 text-maroon-100">
                      Full Screen View
                    </span>
                  </div>
                  <p className="text-[9px] text-maroon-400 font-semibold uppercase tracking-wider pb-0.5 block">
                    Never Be Average
                  </p>
                </div>
              </div>

              {/* Dynamic Toolbar Options inside Fullscreen */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Embedded Date Picker inside search query parameters stream */}
                <div className="bg-dark-card-lighter border border-dark-border rounded-lg px-2.5 py-1 flex items-center gap-2 text-xs font-semibold text-white">
                  <Calendar className="w-3.5 h-3.5 text-maroon-500 shrink-0" />
                  <div className="flex items-center gap-1">
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="bg-transparent text-white font-mono border-none outline-none focus:text-maroon-400 cursor-pointer text-xs"
                      title="Filter Report Start Date"
                    />
                    <span className="text-dark-text-muted shrink-0 text-[10px] uppercase font-bold px-0.5">to</span>
                    <input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="bg-transparent text-white font-mono border-none outline-none focus:text-maroon-400 cursor-pointer text-xs"
                      title="Filter Report End Date"
                    />
                  </div>
                </div>

                {/* Fresh Looker stream reload hook */}
                <button
                  onClick={handleRefresh}
                  className="p-2 bg-dark-card-lighter border border-dark-border text-dark-text-muted hover:text-white rounded-lg transition-colors cursor-pointer"
                  title="Reload Embedded Report State"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-maroon-400' : ''}`} />
                </button>

                {/* Exit full screen button wrapper */}
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-maroon-500 hover:bg-maroon-450 border border-maroon-400/20 text-white rounded-lg transition-colors text-xs font-extrabold cursor-pointer shadow-md active:scale-95"
                  title="Exit Full Screen Portal (Esc)"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Exit Full Screen</span>
                </button>
              </div>
            </motion.div>

            {/* Main content viewport in fullscreen with loading skeleton guard */}
            <motion.div 
              initial={{ scale: 0.97, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.97, opacity: 0, y: 15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="flex-1 relative bg-dark-bg overflow-hidden w-full h-full"
            >
              <AnimatePresence>
                {isLoading && (
                  <motion.div 
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 z-40 bg-dark-bg flex flex-col p-6 space-y-6"
                    id="fullscreen-skeleton"
                  >
                    <div className="w-full h-full flex flex-col justify-between animate-pulse">
                      <div className="flex items-center justify-between border-b border-dark-border pb-4">
                        <div className="space-y-2">
                          <div className="h-6 w-60 bg-dark-card-lighter rounded-lg border border-maroon-900/10 animate-pulse"></div>
                          <div className="h-3 w-40 bg-dark-card-lighter/60 rounded"></div>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 my-6">
                        <div className="md:col-span-8 bg-dark-card-lighter/30 border border-dark-border rounded-2xl p-5 flex flex-col justify-between">
                          <div className="h-5 w-48 bg-dark-card-lighter rounded"></div>
                          <div className="flex-1 flex items-end gap-1.5 px-3 py-6 border-b border-l border-dark-border my-4">
                            {Array.from({ length: 16 }).map((_, i) => (
                              <div 
                                key={i} 
                                className="flex-1 bg-dark-card-lighter/60 rounded-t-sm" 
                                style={{ height: `${[30, 45, 38, 62, 53, 72, 85, 48, 59, 78, 92, 54, 42, 67, 85, 60][i]}%` }}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="md:col-span-4 flex flex-col gap-6">
                          <div className="bg-dark-card-lighter/30 border border-dark-border rounded-2xl p-5 flex-1 flex flex-col justify-between">
                            <div className="h-5 w-28 bg-dark-card-lighter rounded"></div>
                            <div className="space-y-3 my-4">
                              <div className="h-3 w-full bg-dark-card-lighter/70 rounded"></div>
                              <div className="h-3 w-5/6 bg-dark-card-lighter/50 rounded"></div>
                              <div className="h-3 w-2/3 bg-dark-card-lighter/30 rounded"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <iframe
                key={`looker-fullscreen-${refreshKey}-${startDate}-${endDate}`}
                src={currentIframeUrl}
                className="w-full h-full border-none transition-opacity duration-355 bg-dark-bg"
                allowFullScreen
                onLoad={() => setIsLoading(false)}
                title="Fullscreen Looker Studio Live Display Frame"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
