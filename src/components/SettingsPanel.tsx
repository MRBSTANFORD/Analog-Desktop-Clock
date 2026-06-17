import { Settings, Info, X } from 'lucide-react';
import { THEMES, getClockFace } from './AnalogClock';
import { useMemo } from 'react';

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
  theme: string;
  setTheme: (t: string) => void;
  scale: number;
  setScale: (s: number) => void;
  transparentBg: boolean;
  setTransparentBg: (t: boolean) => void;
}

export function SettingsPanel({
  open,
  onClose,
  theme,
  setTheme,
  scale,
  setScale,
  transparentBg,
  setTransparentBg
}: SettingsPanelProps) {
  
  // Use a static 10:10:30 time for the previews to avoid performance issues
  const previewTime = useMemo(() => {
    const d = new Date();
    d.setHours(10, 10, 30, 0);
    return d;
  }, []);

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-[400px] max-w-[90vw] bg-slate-900 border-l border-slate-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out p-6 overflow-y-auto ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Settings className="w-5 h-5 text-slate-400" /> Settings
          </h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-8">
          {/* Theme Selection */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 h-auto">Watch Face Gallery</h3>
            <div className="grid grid-cols-2 gap-3">
              {THEMES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                    theme === t.id 
                      ? 'bg-slate-800 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.1)] ring-1 ring-rose-500/50' 
                      : 'bg-slate-900/50 border-slate-800/60 hover:bg-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="w-[100px] h-[100px] mb-3 relative flex items-center justify-center pointer-events-none">
                     <div className="transform scale-[0.3]">
                        {getClockFace(t.id, previewTime)}
                     </div>
                  </div>
                  <span className={`text-xs text-center font-medium ${theme === t.id ? 'text-rose-100' : 'text-slate-400'}`}>
                    {t.name}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Sizing */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3 flex justify-between">
              <span>Clock Size</span>
              <span className="text-slate-500 font-mono text-xs">{Math.round(scale * 100)}%</span>
            </h3>
            <div className="mt-4">
              <input 
                type="range" 
                min="0.5" 
                max="2.5" 
                step="0.1" 
                value={scale} 
                onChange={(e) => setScale(parseFloat(e.target.value))}
                className="w-full accent-rose-500 hover:accent-rose-400 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                <span>50%</span>
                <span>250%</span>
              </div>
            </div>
          </section>

          {/* Background Toggle */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Environment</h3>
            <label className="flex items-center justify-between p-4 rounded-xl border border-slate-800 bg-slate-900/50 cursor-pointer hover:bg-slate-800/80 transition-colors">
              <span className="text-slate-300">Transparent Background</span>
              <div className="relative inline-block w-12 h-6 rounded-full">
                <input 
                  type="checkbox" 
                  checked={transparentBg} 
                  onChange={(e) => setTransparentBg(e.target.checked)} 
                  className="peer sr-only" 
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
              </div>
            </label>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              Enable this if you use this applet as a widget in OBS or a tool that supports transparent web frames.
            </p>
          </section>

          <hr className="border-slate-800" />

          {/* Instructions */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Info className="w-4 h-4" /> Install Locally on Desktop
            </h3>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-300 space-y-4">
              <p>You can run this clock seamlessly on your PC without needing Google AI Studio open.</p>
              
              <ol className="list-decimal pl-4 space-y-2 text-slate-400 marker:text-slate-600">
                <li><strong className="text-slate-300">Download:</strong> In AI Studio, click the export context menu (top right) to download the project as a ZIP.</li>
                <li><strong className="text-slate-300">Extract:</strong> Extract it to a folder on your computer (e.g., <code className="text-rose-400 bg-rose-400/10 px-1 rounded">C:\clock</code>).</li>
                <li><strong className="text-slate-300">Prerequisites:</strong> Ensure <a href="https://nodejs.org/" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 underline">Node.js</a> is installed on your system.</li>
                <li><strong className="text-slate-300">Run:</strong> Double-click the <code className="text-rose-400 bg-rose-400/10 px-1 rounded">Start-Clock-Windows.bat</code> (Windows) or <code className="text-rose-400 bg-rose-400/10 px-1 rounded">Start-Clock-Mac.command</code> (Mac) file in the folder. It will automatically set things up and open the clock in your browser.
                  <p className="mt-2 text-slate-400 transform -translate-x-4 pl-4 border-l-2 border-slate-700">Alternatively, if you prefer the terminal: run <code className="text-xs font-mono text-emerald-400">npm install</code> then <code className="text-xs font-mono text-emerald-400">npm run dev</code>.</p>
                </li>
                <li><strong className="text-slate-300">Make it an App:</strong> Open that URL (<code className="text-rose-400">http://localhost:3000</code>) in Chrome or Edge. Go to the browser menu &#8594; Apps &#8594; <em>Install this site as an app</em>. This creates a native desktop window for the clock.</li>
              </ol>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
