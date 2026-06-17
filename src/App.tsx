import { useRef, useState } from 'react';
import { AnalogClock } from './components/AnalogClock';
import { SettingsPanel } from './components/SettingsPanel';
import { Settings } from 'lucide-react';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // App state
  const [theme, setTheme] = useState('modern');
  const [scale, setScale] = useState(1);
  const [transparentBg, setTransparentBg] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div 
      ref={containerRef} 
      className={`w-[100vw] h-[100vh] overflow-hidden relative font-sans text-slate-200 transition-colors duration-300 ${
        transparentBg ? 'bg-transparent' : 'bg-slate-950'
      }`}
    >
      {/* Settings Action */}
      <div className="absolute top-4 right-4 z-30 flex gap-2">
         <button 
           onClick={() => setSettingsOpen(true)} 
           className={`w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-700 backdrop-blur transition-all drop-shadow-lg ${transparentBg ? 'bg-black/20 text-slate-400' : 'bg-slate-800/50 text-slate-300'}`}
         >
           <Settings className="w-5 h-5" />
         </button>
      </div>

      {/* Subtle Desktop Background Grid (only when not transparent) */}
      {!transparentBg && (
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
      )}

      {/* Clock Area */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none overflow-hidden">
         <div className="pointer-events-auto origin-center flex items-center justify-center w-[320px] h-[320px]">
            <AnalogClock constraintsRef={containerRef} theme={theme} scale={scale} />
         </div>
      </div>

      <SettingsPanel 
        open={settingsOpen} 
        onClose={() => setSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        scale={scale}
        setScale={setScale}
        transparentBg={transparentBg}
        setTransparentBg={setTransparentBg}
      />
    </div>
  );
}
