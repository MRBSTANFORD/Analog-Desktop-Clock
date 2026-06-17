import React from 'react';
import { getClockAngles, useAstroData, getMoonPhaseEmoji } from '../lib/clockUtils';

export function ModernFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, dayName, dateNum } = getClockAngles(time);
  const astro = useAstroData(time);
  
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.03)] flex items-center justify-center shrink-0">
      <div className="absolute inset-2 rounded-full border border-slate-700/30" />
      <div className="absolute top-[50%] right-[12%] transform -translate-y-1/2 flex items-center bg-slate-950/70 backdrop-blur-sm rounded px-2.5 py-1 text-sm font-mono tracking-wide shadow-inner border border-slate-800 z-0">
        <span className="text-rose-500 font-bold mr-1.5">{dayName}</span>
        <span className="text-rose-300 font-medium">{dateNum.toString().padStart(2, '0')}</span>
      </div>
      
      {/* Modern Moon Phase just below center */}
      <div className="absolute top-[65%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-90 pointer-events-none drop-shadow-md z-0 text-slate-300">
        <span className="text-3xl leading-none drop-shadow-lg scale-110">{getMoonPhaseEmoji(astro.phase)}</span>
      </div>
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${i * 6}deg)` }}>
          <div className={`mt-3 ${i % 5 === 0 ? 'w-1 h-4 bg-slate-300 opacity-90' : 'w-[2px] h-2.5 bg-slate-500 opacity-50'} rounded-full`} />
        </div>
      ))}
      {[...Array(12)].map((_, i) => {
        if (i === 3) return null;
        const deg = i * 30;
        return (
          <div key={`num-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${deg}deg)` }}>
            <div className="mt-10 w-12 h-12 flex items-center justify-center drop-shadow-md" style={{ transform: `rotate(-${deg}deg)` }}>
              <span className="text-2xl font-bold font-mono text-slate-200 tracking-tighter opacity-95">
                {i === 0 ? 12 : i}
              </span>
            </div>
          </div>
        );
      })}
      {/* Hour */}
      <div className="absolute inset-0 z-10 shadow-xl" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-slate-200 rounded-full" style={{ left: 'calc(50% - 5px)', bottom: '50%', width: '10px', height: '26%' }} />
      </div>
      {/* Minute */}
      <div className="absolute inset-0 z-20 drop-shadow-xl" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bg-slate-300 rounded-full" style={{ left: 'calc(50% - 3.5px)', bottom: '50%', width: '7px', height: '40%' }} />
      </div>
      {/* Second */}
      <div className="absolute inset-0 z-30 drop-shadow-lg" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute bg-rose-500 rounded-full" style={{ left: 'calc(50% - 1px)', bottom: '34%', width: '2px', height: '58%' }} />
        <div className="absolute border-rose-500 rounded-full bg-slate-900" style={{ left: 'calc(50% - 5px)', bottom: '38%', width: '10px', height: '10px', borderWidth: '2px' }} />
      </div>
      <div className="absolute z-40 bg-rose-500 border-2 border-slate-900 rounded-full w-4 h-4 shadow-md" />
    </div>
  );
}

export function DiverFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, dateNum } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#111] border-[14px] border-zinc-950 ring-[4px] ring-[#cbd5e1] shadow-2xl flex items-center justify-center shrink-0">
      {/* Bezel inner edge */}
      <div className="absolute inset-0 rounded-full border-4 border-[#222]" />
      {/* Date */}
      <div className="absolute right-[12%] bg-white rounded-sm text-black font-mono font-bold p-1 px-1.5 text-sm drop-shadow-lg scale-x-110 shadow-inner z-0">
        {dateNum}
      </div>
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${i * 6}deg)` }}>
          <div className={`mt-1.5 ${i % 5 === 0 ? 'w-1 h-3 bg-white' : 'w-0.5 h-2 bg-zinc-500'} opacity-80`} />
        </div>
      ))}
      {/* Hour Indices */}
      {[...Array(12)].map((_, i) => {
        const deg = i * 30;
        return (
          <div key={`num-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${deg}deg)` }}>
            <div className="mt-5 w-auto h-auto drop-shadow-[0_0_4px_rgba(134,239,172,0.6)]">
              {i === 0 ? (
                <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-[#f1f5f9] mt-[-2px] border-[#cbd5e1] shadow-[0_0_0_1px_#cbd5e1]" />
              ) : i === 3 || i === 6 || i === 9 ? (
                <div className="w-4 h-8 bg-[#f1f5f9] border border-[#cbd5e1] rounded-sm" />
              ) : (
                <div className="w-6 h-6 rounded-full bg-[#f1f5f9] border border-[#cbd5e1]" />
              )}
            </div>
          </div>
        );
      })}
      
      {/* Hands */}
      {/* Hour (Mercedes) */}
      <div className="absolute inset-0 z-10 drop-shadow-xl" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-[#cbd5e1] rounded" style={{ left: 'calc(50% - 3px)', bottom: '50%', width: '6px', height: '22%' }} />
        <div className="absolute bg-transparent border-4 border-[#cbd5e1] rounded-full w-8 h-8" style={{ left: 'calc(50% - 16px)', bottom: '65%' }}>
          <div className="absolute w-full h-full bg-[#f1f5f9]" />
          <div className="absolute inset-0 border-t border-[rgba(0,0,0,0.1)]" style={{ transform: 'translateY(12px)' }} />
          <div className="absolute inset-0 border-l border-[rgba(0,0,0,0.1)]" style={{ transform: 'translateX(12px) rotate(30deg)' }} />
          <div className="absolute inset-0 border-l border-[rgba(0,0,0,0.1)]" style={{ transform: 'translateX(12px) rotate(-30deg)' }} />
        </div>
      </div>
      {/* Minute */}
      <div className="absolute inset-0 z-20 drop-shadow-xl" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bg-[#cbd5e1] rounded" style={{ left: 'calc(50% - 3px)', bottom: '50%', width: '6px', height: '42%' }}>
           <div className="absolute inset-1 bg-[#f1f5f9] rounded-sm" />
        </div>
      </div>
      {/* Second (Lollipop) */}
      <div className="absolute inset-0 z-30 drop-shadow-lg" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute bg-zinc-300" style={{ left: 'calc(50% - 1px)', bottom: '30%', width: '2px', height: '62%' }} />
        <div className="absolute bg-[#f1f5f9] border-2 border-zinc-300 rounded-full w-4 h-4" style={{ left: 'calc(50% - 8px)', bottom: '70%' }} />
      </div>
      <div className="absolute z-40 bg-zinc-300 rounded-full w-3 h-3 shadow-md" />
    </div>
  );
}

export function ClassicFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#fdfbf7] border-[6px] border-[#d4af37] ring-1 ring-black/10 shadow-2xl flex items-center justify-center shrink-0">
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${i * 6}deg)` }}>
          <div className={`mt-2 rounded-full ${i % 5 === 0 ? 'w-1 h-6 bg-[#d4af37] shadow-sm' : 'w-1 h-1 bg-[#8b7355] mt-3'}`} />
        </div>
      ))}
      {/* Dauphine Hour */}
      <div className="absolute inset-0 z-10 drop-shadow-md" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bottom-[50%]" style={{ left: 'calc(50% - 6px)', borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '100px solid #d4af37' }} />
        <div className="absolute bottom-[50%]" style={{ left: '50%', borderLeft: '0px solid transparent', borderRight: '6px solid transparent', borderBottom: '100px solid #c5a017' }} />
      </div>
      {/* Dauphine Minute */}
      <div className="absolute inset-0 z-20 drop-shadow-md" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bottom-[50%]" style={{ left: 'calc(50% - 5px)', borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderBottom: '130px solid #d4af37' }} />
        <div className="absolute bottom-[50%]" style={{ left: '50%', borderLeft: '0px solid transparent', borderRight: '5px solid transparent', borderBottom: '130px solid #c5a017' }} />
      </div>
      {/* Second */}
      <div className="absolute inset-0 z-30 drop-shadow-sm" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute bg-[#8b7355]" style={{ left: 'calc(50% - 0.5px)', bottom: '30%', width: '1px', height: '65%' }} />
      </div>
      <div className="absolute z-40 bg-[#d4af37] rounded-full w-2 h-2" />
    </div>
  );
}

export function JourneyFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, dateNum } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle_at_center,#1e3a8a_0%,#0f172a_100%)] border-[10px] border-[#94a3b8] ring-1 ring-black/40 shadow-2xl flex items-center justify-center shrink-0">
      <div className="absolute right-[15%] bg-slate-100 rounded-sm text-slate-900 border border-slate-300 font-mono font-medium p-0.5 px-1.5 text-xs z-0 shadow-inner">
        {dateNum}
      </div>
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${i * 6}deg)` }}>
          <div className={`mt-2 ${i % 5 === 0 ? 'w-2 h-8 bg-white border border-slate-400 drop-shadow-sm rotate-45 scale-x-50' : 'w-0.5 h-1.5 bg-slate-400'}`} />
        </div>
      ))}
      <div className="absolute inset-0 z-10 drop-shadow-lg" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-white border border-slate-300" style={{ left: 'calc(50% - 3px)', bottom: '50%', width: '6px', height: '30%', clipPath: 'polygon(50% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%)' }} />
      </div>
      <div className="absolute inset-0 z-20 drop-shadow-lg" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bg-white border border-slate-300" style={{ left: 'calc(50% - 2.5px)', bottom: '50%', width: '5px', height: '42%', clipPath: 'polygon(50% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%)' }} />
      </div>
      <div className="absolute inset-0 z-30 drop-shadow-sm" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute bg-slate-300" style={{ left: 'calc(50% - 1px)', bottom: '20%', width: '2px', height: '70%' }} />
      </div>
      <div className="absolute z-40 bg-slate-400 rounded-full w-2 h-2" />
    </div>
  );
}

export function RacingFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, dateNum, dayName } = getClockAngles(time);
  
  const [accumulated, setAccumulated] = React.useState(0);
  const [startedAt, setStartedAt] = React.useState<number | null>(null);

  // Calculate stopwatch elapsed MS
  const currentElapsed = accumulated + (startedAt ? Date.now() - startedAt : 0);
  
  // To keep 60fps running smoothly we use a little trick, but in a React component it updates on standard tick.
  // Actually the time prop updates ~every 16ms! So we just use that tick.
  
  const handleStartStop = (e: React.PointerEvent) => {
    e.stopPropagation();
    if (startedAt) {
      setAccumulated(accumulated + (Date.now() - startedAt));
      setStartedAt(null);
    } else {
      setStartedAt(Date.now());
    }
  };

  const handleReset = (e: React.PointerEvent) => {
    e.stopPropagation();
    setAccumulated(0);
    setStartedAt(null);
  };

  const ms = time.getMilliseconds();
  const seconds = time.getSeconds();
  const exactSeconds = seconds + ms / 1000;

  const chronoSeconds = currentElapsed / 1000;
  const chronoMinutes = chronoSeconds / 60;
  const chronoHours = chronoMinutes / 60;

  // Bottom: Running Seconds (Real-time). Rotates 360 deg every 60 seconds.
  const runningSecondsDeg = (exactSeconds / 60) * 360;
  
  // Center Red Hand: Chronograph Seconds
  const chronoMainSecDeg = (chronoSeconds % 60) * 6;
  
  // Left: Chronograph Minutes (30 minutes)
  const chronoSubLeftMinDeg = ((chronoMinutes % 30) / 30) * 360;
  
  // Right: Chronograph Hours (12 hours)
  const chronoSubRightHourDeg = ((chronoHours % 12) / 12) * 360;

  const DaytonaSubDial = ({ left, right, top, bottom, transform, ticks, labels, handDeg, title }: any) => (
    <div className="absolute w-[80px] h-[80px] rounded-full flex items-center justify-center pointer-events-none" style={{ left, right, top, bottom, transform }}>
      <div className="absolute inset-0 rounded-full border-[3.5px] border-slate-300/90 bg-zinc-900 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8),0_1px_3px_rgba(0,0,0,0.5)]" />
      
      <div className="absolute top-[22%] text-[9px] font-bold text-red-500 uppercase tracking-widest z-10 drop-shadow-sm">{title}</div>
      
       {[...Array(ticks)].map((_, i) => (
          <div key={`subtick-${i}`} className="absolute inset-0 flex justify-center z-0" style={{ transform: `rotate(${i * (360 / ticks)}deg)` }}>
            <div className={`mt-[3px] ${i % Math.max(1, Math.floor(ticks/labels.length)) === 0 ? 'w-[1.5px] h-2 bg-slate-200' : 'w-[1px] h-1.5 bg-slate-500'}`} />
          </div>
        ))}
      {labels.map((lbl: any, i: number) => {
          if (!lbl) return null;
          const rotation = i * (360 / labels.length);
          return (
            <div key={`sublbl-${i}`} className="absolute inset-0 flex justify-center z-0" style={{ transform: `rotate(${rotation}deg)` }}>
              <div className="mt-[12px] flex items-center justify-center" style={{ transform: `rotate(-${rotation}deg)` }}>
                <span className="text-[8.5px] font-mono font-bold text-slate-100 tracking-tighter" style={{ lineHeight: 1 }}>{lbl}</span>
              </div>
            </div>
          )
      })}
      <div className="absolute inset-0 z-10 drop-shadow-[0_2px_3px_rgba(0,0,0,0.7)]" style={{ transform: `rotate(${handDeg}deg)` }}>
          <div className="absolute bg-red-500 rounded-full" style={{ left: 'calc(50% - 0.75px)', bottom: '50%', width: '1.5px', height: '42%' }} />
          <div className="absolute bg-white rounded-full" style={{ left: 'calc(50% - 0.75px)', top: '50%', width: '1.5px', height: '14%' }} />
      </div>
      <div className="absolute z-20 w-[4px] h-[4px] border border-zinc-900 rounded-full bg-slate-200 shadow-sm" />
    </div>
  );

  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-zinc-900 border-[16px] border-zinc-950 ring-[4px] ring-zinc-300 shadow-2xl flex items-center justify-center shrink-0">
      
      {/* Decorative Pushers and Crown */}
      <div className="absolute inset-0 z-[-1] pointer-events-none" style={{ transform: 'rotate(-30deg)' }}>
        <div 
          className="absolute right-[-24px] top-[calc(50%-12px)] w-[26px] h-[24px] bg-gradient-to-r from-zinc-400 to-zinc-300 border-[3px] border-zinc-800 rounded-r-md cursor-pointer pointer-events-auto hover:brightness-110 active:translate-x-[-2px] transition-all shadow-lg"
          onPointerDown={handleStartStop}
        />
      </div>
      <div className="absolute inset-0 z-[-1] pointer-events-none">
        <div className="absolute right-[-26px] top-[calc(50%-16px)] w-[28px] h-[32px] bg-gradient-to-r from-zinc-300 to-zinc-200 border-[3px] border-zinc-900 rounded-r-md shadow-lg" />
      </div>
      <div className="absolute inset-0 z-[-1] pointer-events-none" style={{ transform: 'rotate(30deg)' }}>
        <div 
          className="absolute right-[-24px] top-[calc(50%-12px)] w-[26px] h-[24px] bg-gradient-to-r from-zinc-400 to-zinc-300 border-[3px] border-zinc-800 rounded-r-md cursor-pointer pointer-events-auto hover:brightness-110 active:translate-x-[-2px] transition-all shadow-lg"
          onPointerDown={handleReset}
        />
      </div>

      <div className="absolute top-[18%] w-full flex flex-col items-center justify-center opacity-90 z-0 pointer-events-none">
        <span className="text-white text-[10px] font-bold tracking-[0.2em] uppercase font-sans mb-0.5 drop-shadow-sm">Chronograph</span>
        <span className="text-red-500 text-[6px] tracking-[0.2em] uppercase font-bold font-sans">Stopwatch Mode</span>
      </div>

      {/* Date Window */}
      <div className="absolute top-[50%] right-[22%] transform -translate-y-1/2 flex items-center bg-transparent border-[1.5px] border-slate-300/80 rounded-sm px-1.5 py-0.5 shadow-inner z-0 pointer-events-none">
        <span className="text-zinc-300 text-[9px] font-bold font-sans mr-1">{dayName}</span>
        <span className="text-white font-bold text-[10px]">{dateNum.toString().padStart(2, '0')}</span>
      </div>

      {/* Left: Chronograph Minutes (30) */}
      <DaytonaSubDial left="11%" top="50%" transform="translateY(-50%)" ticks={30} labels={['30', '10', '20']} handDeg={chronoSubLeftMinDeg} title="MIN" />
      
      {/* Bottom: Running Seconds */}
      <DaytonaSubDial bottom="18%" left="50%" transform="translateX(-50%)" ticks={60} labels={['60', '20', '40']} handDeg={runningSecondsDeg} title="SEC" />
      
      {/* Right: Chronograph Hours (12) */}
      <DaytonaSubDial right="11%" top="50%" transform="translateY(-50%)" ticks={12} labels={['12', '3', '6', '9']} handDeg={chronoSubRightHourDeg} title="HOUR" />
      
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center pointer-events-none" style={{ transform: `rotate(${i * 6}deg)` }}>
           <div className={`mt-[2px] ${i % 5 === 0 ? 'w-[5px] h-6 bg-white border border-slate-400 rounded-sm shadow-sm' : 'w-0.5 h-2 bg-slate-300'} drop-shadow-sm`} />
        </div>
      ))}
      
      {/* Hour Hand */}
      <div className="absolute inset-0 z-10 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-slate-300 rounded-full" style={{ left: 'calc(50% - 3px)', bottom: '50%', width: '6px', height: '28%' }}>
          <div className="absolute inset-y-1 inset-x-0.5 bg-black rounded-full" />
        </div>
      </div>
      
      {/* Minute Hand */}
      <div className="absolute inset-0 z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute bg-slate-300 rounded-full" style={{ left: 'calc(50% - 2px)', bottom: '50%', width: '4px', height: '44%' }}>
          <div className="absolute inset-y-2 inset-x-0.5 bg-black rounded-full" />
        </div>
      </div>
      
      {/* Big Chronograph Second Hand (Red) */}
      <div className="absolute inset-0 z-30 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] pointer-events-none transition-transform duration-75" style={{ transform: `rotate(${chronoMainSecDeg}deg)` }}>
        <div className="absolute bg-red-600 rounded-full" style={{ left: 'calc(50% - 1.5px)', bottom: '30%', width: '3px', height: '65%' }} />
        <div className="absolute w-[10px] h-[10px] border-[2px] border-red-600 rounded-full bg-zinc-900" style={{ left: 'calc(50% - 5px)', bottom: '25%' }} />
      </div>
      
      <div className="absolute z-40 bg-zinc-900 rounded-full w-[8px] h-[8px] border-[1.5px] border-slate-300 shadow pointer-events-none" />
    </div>
  );
}

export function PortholeFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, dateNum } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] bg-[#1e293b] rounded-[60px] border-[12px] border-[#94a3b8] shadow-[0_15px_30px_rgba(0,0,0,0.6)] flex items-center justify-center shrink-0 overflow-hidden" 
         style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 4px, rgba(0,0,0,0.15) 4px, rgba(0,0,0,0.15) 8px)' }}>
      <div className="absolute inset-0 rounded-[48px] border-4 border-[#cbd5e1] border-opacity-50 pointer-events-none" />
      <div className="absolute right-[12%] bg-slate-100 rounded-sm text-slate-900 font-mono font-medium p-0.5 px-2 text-xs shadow-inner z-0">
        {dateNum}
      </div>
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${i * 6}deg)` }}>
          <div className={`mt-3 ${i % 5 === 0 ? 'w-2 h-7 bg-[#f8fafc] shadow-sm rounded-sm' : 'w-0.5 h-1.5 bg-slate-400'}`} />
        </div>
      ))}
      <div className="absolute inset-0 z-10 drop-shadow-lg" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-[#f8fafc] border border-slate-300 rounded-full" style={{ left: 'calc(50% - 4px)', bottom: '50%', width: '8px', height: '28%' }} />
      </div>
      <div className="absolute inset-0 z-20 drop-shadow-lg" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bg-[#f8fafc] border border-slate-300 rounded-full" style={{ left: 'calc(50% - 3px)', bottom: '50%', width: '6px', height: '42%' }} />
      </div>
      <div className="absolute inset-0 z-30 drop-shadow-sm" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute bg-slate-200" style={{ left: 'calc(50% - 0.5px)', bottom: '30%', width: '1px', height: '60%' }} />
      </div>
      <div className="absolute z-40 bg-slate-200 rounded-full w-2 h-2" />
    </div>
  );
}

export function HeritageFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#fcfbfa] border-[4px] border-[#dea5a4] shadow-[0_10px_20px_rgba(0,0,0,0.15)] flex items-center justify-center shrink-0">
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${i * 6}deg)` }}>
          <div className={`mt-2 ${i % 5 === 0 ? 'w-[2px] h-5 bg-[#dea5a4]' : 'w-[3px] h-[3px] rounded-full bg-[#d3a1a0] opacity-60 mt-4'}`} />
        </div>
      ))}
      <div className="absolute inset-0 z-10 drop-shadow-sm" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-[#cd8584]" style={{ left: 'calc(50% - 1px)', bottom: '50%', width: '2px', height: '32%' }} />
      </div>
      <div className="absolute inset-0 z-20 drop-shadow-sm" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bg-[#cd8584]" style={{ left: 'calc(50% - 1px)', bottom: '50%', width: '2px', height: '44%' }} />
      </div>
      <div className="absolute z-40 bg-[#cd8584] rounded-full w-2 h-2" />
    </div>
  );
}

export function RomanEleganceFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, dayName, dateNum } = getClockAngles(time);
  const romanNumerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-white border-[8px] border-zinc-200 ring-1 ring-zinc-400 shadow-2xl flex items-center justify-center shrink-0">
      {/* Date Window */}
      <div className="absolute top-[50%] right-[18%] transform -translate-y-1/2 flex flex-col items-center pointer-events-none z-0">
        <span className="text-zinc-500 font-serif font-bold text-[8px] uppercase tracking-widest">{dayName}</span>
        <span className="text-slate-800 font-serif font-semibold text-sm">{dateNum.toString().padStart(2, '0')}</span>
      </div>

      {/* Railroad minute track */}
      <div className="absolute w-[220px] h-[220px] rounded-full border-[2px] border-black pointer-events-none" />
      <div className="absolute w-[210px] h-[210px] rounded-full border-[1px] border-black pointer-events-none" />
      {[...Array(60)].map((_, i) => (
        <div key={`track-${i}`} className="absolute inset-0 flex justify-center pointer-events-none" style={{ transform: `rotate(${i * 6}deg)` }}>
           <div className={`w-[1.5px] ${i % 5 === 0 ? 'bg-black h-3 mt-[48px]' : 'bg-black h-[5px] mt-[49px]'}`} />
        </div>
      ))}

      {/* Roman Numerals */}
      {romanNumerals.map((num, i) => {
        const deg = i * 30;
        return (
          <div key={`num-${i}`} className="absolute inset-0 flex justify-center pointer-events-none" style={{ transform: `rotate(${deg}deg)` }}>
            <div className="mt-3 w-12 h-12 flex items-center justify-center" style={{ transform: `rotate(-${deg}deg)` }}>
              <span className="text-3xl font-serif font-bold text-black tracking-tighter">
                {num}
              </span>
            </div>
          </div>
        );
      })}

      {/* Sword Hands (Blued Steel) */}
      <div className="absolute inset-0 z-10 drop-shadow-md pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-[#1a365d]" style={{ left: 'calc(50% - 3px)', bottom: '45%', width: '6px', height: '35%', clipPath: 'polygon(50% 0%, 100% 20%, 80% 100%, 20% 100%, 0% 20%)' }} />
      </div>
      <div className="absolute inset-0 z-20 drop-shadow-md pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bg-[#1a365d]" style={{ left: 'calc(50% - 2.5px)', bottom: '45%', width: '5px', height: '48%', clipPath: 'polygon(50% 0%, 100% 15%, 80% 100%, 20% 100%, 0% 15%)' }} />
      </div>
      <div className="absolute inset-0 z-30 drop-shadow-sm pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute bg-[#1a365d]" style={{ left: 'calc(50% - 0.5px)', bottom: '25%', width: '1px', height: '70%' }} />
        <div className="absolute w-3 h-3 rounded-full border-2 border-[#1a365d] bg-white" style={{ left: 'calc(50% - 6px)', bottom: '20%' }} />
      </div>
      <div className="absolute z-40 bg-[#1a365d] rounded-full w-2 h-2 pointer-events-none" />
    </div>
  );
}

export function RomanGuillocheFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, dayName, dateNum } = getClockAngles(time);
  const astro = useAstroData(time);
  const romanNumerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#f4f4f4] border-[12px] border-[#d4af37] ring-1 ring-black/20 shadow-2xl flex items-center justify-center shrink-0"
         style={{ backgroundImage: 'repeating-radial-gradient(circle at center, #f4f4f4 0, #eaeaea 2px, #f4f4f4 4px)' }}>
      
      {/* Chapter ring for numerals */}
      <div className="absolute w-[270px] h-[270px] rounded-full bg-[#fdfdfd] border border-zinc-300 shadow-inner pointer-events-none" />
      <div className="absolute w-[180px] h-[180px] rounded-full bg-transparent border border-zinc-300 shadow-[0_0_10px_rgba(0,0,0,0.05)] pointer-events-none" 
           style={{ backgroundImage: 'repeating-conic-gradient(from 0deg, #f4f4f4 0deg 2deg, #dfdfdf 2deg 4deg)' }} />

      {/* Date window */}
      <div className="absolute top-[50%] right-[22%] -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none z-0 opacity-90 border-[1px] border-zinc-400 bg-[#f4f4f4] rounded-sm px-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]">
          <span className="text-[7.5px] font-serif font-bold text-zinc-500 uppercase tracking-widest">{dayName}</span>
          <span className="text-sm font-serif font-semibold text-zinc-800 tracking-tight leading-none mb-0.5">
             {dateNum.toString().padStart(2, '0')}
          </span>
      </div>

      {/* Simple Moon Phase Window */}
      <div className="absolute top-[65%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-90 pointer-events-none drop-shadow-md z-0 text-slate-800">
        <span className="text-3xl leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] scale-110">{getMoonPhaseEmoji(astro.phase)}</span>
      </div>

      {/* Numerals */}
      {romanNumerals.map((num, i) => {
        const deg = i * 30;
        return (
           <div key={`num-${i}`} className="absolute inset-0 flex justify-center z-10 pointer-events-none" style={{ transform: `rotate(${deg}deg)` }}>
             <div className="mt-[22px] w-12 h-12 flex items-center justify-center" style={{ transform: `rotate(-${deg}deg)` }}>
                <span className="text-xl font-serif font-semibold text-black">{num}</span>
             </div>
           </div>
        );
      })}

      {/* Minute Dots */}
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center pointer-events-none" style={{ transform: `rotate(${i * 6}deg)` }}>
           <div className={`rounded-full mt-2 ${i % 5 === 0 ? 'w-1.5 h-1.5 bg-black' : 'w-1 h-1 bg-zinc-600'}`} />
        </div>
      ))}

      {/* Pomme Hands (Breguet style) */}
      <div className="absolute inset-0 z-20 drop-shadow-md pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-[#1a365d] rounded-full" style={{ left: 'calc(50% - 1.5px)', bottom: '50%', width: '3px', height: '22%' }} />
        {/* The Pomme */}
        <div className="absolute rounded-full border-[3px] border-[#1a365d] bg-transparent w-4 h-4" style={{ left: 'calc(50% - 8px)', bottom: '70%' }} />
        <div className="absolute bg-[#1a365d] rounded-full" style={{ left: 'calc(50% - 1.5px)', bottom: '74%', width: '3px', height: '6%' }} />
      </div>
      <div className="absolute inset-0 z-30 drop-shadow-md pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bg-[#1a365d] rounded-full" style={{ left: 'calc(50% - 1px)', bottom: '50%', width: '2px', height: '36%' }} />
        {/* The Pomme */}
        <div className="absolute rounded-full border-[2.5px] border-[#1a365d] bg-transparent w-3 h-3" style={{ left: 'calc(50% - 6px)', bottom: '84%' }} />
        <div className="absolute bg-[#1a365d] rounded-full" style={{ left: 'calc(50% - 1px)', bottom: '86%', width: '2px', height: '8%' }} />
      </div>
      
      {/* Second Hand */}
      <div className="absolute inset-0 z-40 drop-shadow-sm pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute bg-[#1a365d]" style={{ left: 'calc(50% - 0.5px)', bottom: '25%', width: '1px', height: '70%' }} />
          <div className="absolute bg-[#1a365d] rounded-full w-2.5 h-2.5" style={{ left: 'calc(50% - 5px)', bottom: '22%' }} />
      </div>
      <div className="absolute z-50 bg-[#1a365d] rounded-full w-1.5 h-1.5 pointer-events-none" />
    </div>
  );
}

export function RadarFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-slate-950 border-[4px] border-emerald-900 shadow-[0_0_30px_rgba(16,185,129,0.2)] flex items-center justify-center shrink-0 overflow-hidden">
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      {/* Rings */}
      <div className="absolute w-[240px] h-[240px] rounded-full border border-emerald-500/30" />
      <div className="absolute w-[160px] h-[160px] rounded-full border border-emerald-500/30" />
      <div className="absolute w-[80px] h-[80px] rounded-full border border-emerald-500/30" />
      
      {/* Crosshairs */}
      <div className="absolute w-full h-[1px] bg-emerald-500/30" />
      <div className="absolute h-full w-[1px] bg-emerald-500/30" />

      {/* Radar Sweep */}
      <div className="absolute inset-0 z-10 pointer-events-none rounded-full overflow-hidden" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute inset-0 bg-[conic-gradient(from_270deg_at_50%_50%,transparent_0deg,transparent_270deg,rgba(16,185,129,0.4)_360deg)]" />
         <div className="absolute bottom-1/2 left-[calc(50%-1px)] w-[2px] h-[50%] bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,1)]" />
      </div>

      {/* Targets (Hours/Mins) */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
         <div className="absolute top-[60px] left-[calc(50%-4px)] w-2 h-2 bg-emerald-300 rounded-full shadow-[0_0_8px_rgba(16,185,129,1)] animate-ping" style={{ animationDuration: '2s' }} />
         <div className="absolute top-[60px] left-[calc(50%-2px)] w-1 h-1 bg-white rounded-full" />
      </div>
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute top-[20px] left-[calc(50%-3px)] w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,1)] animate-ping" style={{ animationDuration: '1.5s', animationDelay: '0.5s' }} />
         <div className="absolute top-[20px] left-[calc(50%-1.5px)] w-[3px] h-[3px] bg-white rounded-full" />
      </div>
    </div>
  );
}

export function NeonCyberFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, digitalTime } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-slate-900 border-2 border-fuchsia-600 shadow-[0_0_40px_rgba(192,38,211,0.4),inset_0_0_30px_rgba(192,38,211,0.2)] flex items-center justify-center shrink-0 overflow-hidden">
      {/* Synthwave Grid */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(rgba(192,38,211,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(192,38,211,0.4)_1px,transparent_1px)] bg-[size:40px_10px] [transform:perspective(100px)_rotateX(60deg)_translateZ(0)] origin-bottom opacity-60" />
      
      {/* Retro Sun */}
      <div className="absolute top-[15%] w-[120px] h-[120px] rounded-full bg-gradient-to-b from-yellow-300 via-orange-500 to-fuchsia-600 shadow-[0_0_30px_rgba(249,115,22,0.6)] overflow-hidden">
        <div className="absolute bottom-[5%] w-full h-[3px] bg-slate-900" />
        <div className="absolute bottom-[12%] w-full h-[4px] bg-slate-900" />
        <div className="absolute bottom-[22%] w-full h-[5px] bg-slate-900" />
        <div className="absolute bottom-[35%] w-full h-[7px] bg-slate-900" />
      </div>

      <div className="absolute bottom-[25%] text-fuchsia-400 font-mono tracking-widest text-lg z-0 drop-shadow-[0_0_8px_rgba(192,38,211,0.8)] pointer-events-none">
         {digitalTime}
      </div>

       {[...Array(12)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center z-10 pointer-events-none" style={{ transform: `rotate(${i * 30}deg)` }}>
          <div className="mt-2 w-1.5 h-4 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        </div>
      ))}

      {/* Hour */}
      <div className="absolute inset-0 z-20 drop-shadow-[0_0_10px_rgba(249,115,22,0.8)] pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
         <div className="absolute bottom-1/2 left-[calc(50%-3px)] w-[6px] h-[25%] bg-orange-400" />
      </div>
      {/* Minute */}
      <div className="absolute inset-0 z-30 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute bottom-1/2 left-[calc(50%-2px)] w-[4px] h-[35%] bg-cyan-400" />
      </div>
      {/* Second */}
      <div className="absolute inset-0 z-40 drop-shadow-[0_0_10px_rgba(192,38,211,0.8)] pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute bottom-[20%] left-[calc(50%-1px)] w-[2px] h-[65%] bg-fuchsia-500" />
      </div>
      <div className="absolute z-50 bg-white rounded-full w-3 h-3 shadow-[0_0_10px_rgba(255,255,255,1)] pointer-events-none" />
    </div>
  );
}

export function MinimalistOrbitFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#050505] shadow-[0_0_40px_rgba(0,0,0,0.8)] flex items-center justify-center shrink-0">
      <div className="absolute w-[240px] h-[240px] rounded-full border border-zinc-800" />
      <div className="absolute w-[160px] h-[160px] rounded-full border border-zinc-800" />
      <div className="absolute w-[80px] h-[80px] rounded-full border border-zinc-800" />
      
      {/* Hour */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
         <div className="absolute top-[40px] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
      </div>
      {/* Minute */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-3 h-3 bg-zinc-300 rounded-full shadow-[0_0_10px_rgba(200,200,200,0.8)]" />
      </div>
      {/* Second */}
      <div className="absolute inset-0 z-30 pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute top-[120px] left-1/2 -translate-x-1/2 w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
      </div>
      <div className="absolute z-40 bg-zinc-700 rounded-full w-1 h-1 pointer-events-none" />
    </div>
  );
}

export function SteampunkFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#1b1510] border-[12px] border-[#8b6508] shadow-[0_0_40px_rgba(0,0,0,0.8)] flex items-center justify-center shrink-0 overflow-hidden">
       <div className="absolute inset-0 rounded-full border-2 border-[#daa520] opacity-50 m-2 pointer-events-none" />
       
       {/* Background Gears */}
       <div className="absolute top-[20%] left-[20%] w-32 h-32 border-[8px] border-dashed border-[#8b6508] rounded-full opacity-40 animate-[spin_20s_linear_infinite]" />
       <div className="absolute bottom-[10%] right-[10%] w-40 h-40 border-[6px] border-dotted border-[#b8860b] rounded-full opacity-40 animate-[spin_30s_linear_infinite_reverse]" />
       <div className="absolute top-[40%] right-[25%] w-24 h-24 border-[4px] border-dashed border-[#cd853f] rounded-full opacity-50 animate-[spin_15s_linear_infinite]" />
       
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)] pointer-events-none" />

       {[...Array(12)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center z-10 pointer-events-none" style={{ transform: `rotate(${i * 30}deg)` }}>
          <div className="mt-3 w-3 h-3 rounded-full bg-gradient-to-br from-[#ffd700] to-[#8b6508] shadow-md border border-[#3e2723]" />
        </div>
      ))}

      {/* Hour */}
      <div className="absolute inset-0 z-20 drop-shadow-lg pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
         <div className="absolute bottom-[50%] left-[calc(50%-4px)] w-[8px] h-[25%] bg-gradient-to-t from-[#8b6508] to-[#ffd700] rounded-sm border border-[#3e2723]">
            <div className="absolute top-1 left-1.5 w-1 h-1 bg-[#3e2723] rounded-full" />
         </div>
      </div>
      {/* Minute */}
      <div className="absolute inset-0 z-30 drop-shadow-lg pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute bottom-[50%] left-[calc(50%-3px)] w-[6px] h-[38%] bg-gradient-to-t from-[#8b6508] to-[#ffd700] rounded-sm border border-[#3e2723]">
             <div className="absolute top-1 left-[1px] w-1 h-1 bg-[#3e2723] rounded-full" />
         </div>
      </div>
      {/* Second */}
      <div className="absolute inset-0 z-40 drop-shadow-md pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute bottom-[20%] left-[calc(50%-1px)] w-[2px] h-[60%] bg-[#b22222]" />
         <div className="absolute bottom-[25%] left-[calc(50%-6px)] w-3 h-3 rounded-full border-2 border-[#b22222] bg-[#1b1510]" />
      </div>
      <div className="absolute z-50 bg-[#8b6508] rounded-full w-4 h-4 shadow border border-[#3e2723] pointer-events-none" />
    </div>
  );
}

export function TerminalFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, digitalTime, dayName, dateNum } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded shadow-2xl bg-black border-[2px] border-emerald-500/30 flex items-center justify-center shrink-0 overflow-hidden font-mono text-emerald-500 selection:bg-emerald-500 selection:text-black">
      {/* Background terminal text */}
      <div className="absolute inset-0 p-4 opacity-10 text-[8px] leading-tight break-all">
         {Array(800).fill("01").join("")}
      </div>

      {/* Main ASCII circle and info */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-xs mb-2 tracking-widest opacity-80">&gt; SYS.TIME._</div>
          <div className="text-3xl font-bold tracking-widest bg-black px-4 py-2 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            {digitalTime}
          </div>
          <div className="mt-2 text-[10px] uppercase opacity-70">
            [ {dayName} : {dateNum.toString().padStart(2, '0')} ]
          </div>
      </div>

      {/* Rotating brackets forming a crosshair Tracker */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute top-[20px] left-1/2 -translate-x-1/2 text-lg font-bold">V</div>
         <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 text-lg font-bold rotate-180">V</div>
         <div className="absolute top-1/2 left-[20px] -translate-y-1/2 text-lg font-bold -rotate-90">V</div>
         <div className="absolute top-1/2 right-[20px] -translate-y-1/2 text-lg font-bold rotate-90">V</div>
      </div>
      
      {/* Hour */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
         <div className="absolute bottom-1/2 left-[calc(50%-3px)] w-[6px] h-[20%] bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
      </div>
      {/* Minute */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute bottom-1/2 left-[calc(50%-2px)] w-[4px] h-[35%] bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
      </div>

      {/* Corner accents */}
      <div className="absolute top-2 left-2 text-xs opacity-50 pointer-events-none">+</div>
      <div className="absolute top-2 right-2 text-xs opacity-50 pointer-events-none">+</div>
      <div className="absolute bottom-2 left-2 text-xs opacity-50 pointer-events-none">+</div>
      <div className="absolute bottom-2 right-2 text-xs opacity-50 pointer-events-none">+</div>
    </div>
  );
}

export function BauhausFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#f4f1ea] shadow-xl flex items-center justify-center shrink-0 overflow-hidden border border-[#e5e1d8]">
      {/* Bold Bauhaus Shapes */}
      <div className="absolute top-[10%] left-[20%] w-16 h-16 bg-[#e03c31] rounded-full opacity-80 mix-blend-multiply" />
      <div className="absolute bottom-[20%] right-[15%] w-20 h-20 bg-[#f7d002] rounded-none opacity-80 mix-blend-multiply rotate-12" />
      <div className="absolute bottom-[10%] left-[30%] w-24 h-12 bg-[#005a9b] rounded-t-full opacity-80 mix-blend-multiply -rotate-45" />

      {/* Minimalism Markers */}
      <div className="absolute top-4 font-sans font-bold text-3xl text-[#2b2b2b]">12</div>
      <div className="absolute right-6 font-sans font-bold text-3xl text-[#2b2b2b]">3</div>
      <div className="absolute bottom-4 font-sans font-bold text-3xl text-[#2b2b2b]">6</div>
      <div className="absolute left-6 font-sans font-bold text-3xl text-[#2b2b2b]">9</div>

      {/* Hands - completely geometrical */}
      {/* Hour: Large semi-circle */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bottom-[50%] left-[calc(50%-20px)] w-[40px] h-[80px] bg-[#005a9b] rounded-t-full origin-bottom opacity-90" />
      </div>
      
      {/* Minute: Long rectangle */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bottom-[50%] left-[calc(50%-8px)] w-[16px] h-[110px] bg-[#2b2b2b] origin-bottom shadow-md" />
      </div>

      {/* Second: Red triangle on an invisible stick */}
      <div className="absolute inset-0 z-30 pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute top-[20px] left-[calc(50%-10px)] w-0 h-0 border-l-[10px] border-r-[10px] border-b-[20px] border-transparent border-b-[#f7d002] drop-shadow-md" />
         <div className="absolute bottom-[50%] left-[calc(50%-1px)] w-[2px] h-[130px] bg-[#e03c31]" />
      </div>
      
      <div className="absolute z-40 w-6 h-6 bg-[#2b2b2b] rounded-full" />
    </div>
  );
}

export function VinylFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, digitalTime } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-zinc-950 shadow-2xl flex items-center justify-center shrink-0 overflow-hidden ring-[6px] ring-zinc-800">
      {/* Vinyl Grooves */}
      <div className="absolute inset-0 rounded-full opacity-60"
           style={{ background: 'repeating-radial-gradient(circle at center, #18181b 0, #18181b 2px, #27272a 3px, #18181b 4px)' }} />
      
      {/* Vinyl Reflection shine */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent transform rotate-45 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent transform -rotate-45 pointer-events-none" />

      {/* Center Label (spins with Hour) */}
      <div className="absolute w-[100px] h-[100px] z-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg flex items-center justify-center"
           style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute inset-2 border-[2px] border-white/30 rounded-full" />
        <span className="text-[10px] font-bold text-white tracking-widest uppercase mb-6 opacity-80" style={{ transform: `rotate(-${hourDegrees}deg)` }}>Stereo</span>
      </div>

      {/* Record Hole */}
      <div className="absolute z-40 bg-zinc-300 w-4 h-4 rounded-full shadow-inner border border-zinc-400" />

      {/* Digital Time on Plaque */}
      <div className="absolute bottom-6 bg-zinc-800 text-amber-500 font-mono text-sm px-3 py-1 rounded shadow-lg border border-zinc-700 z-0">
        {digitalTime}
      </div>

      {/* Tonearm (Minute hand) */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bottom-[50%] left-[calc(50%-4px)] w-[8px] h-[120px] bg-gradient-to-r from-zinc-300 to-zinc-400 rounded-t-full shadow-lg border-x border-zinc-500 origin-bottom flex justify-center">
           {/* Headshell */}
           <div className="absolute top-0 right-0 w-[14px] h-[24px] bg-zinc-800 rounded shadow-md transform -translate-y-2 translate-x-1 rotate-12" />
        </div>
      </div>

      {/* Red dot (Seconds) orbiting */}
      <div className="absolute inset-0 z-30 pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute top-[30px] left-[calc(50%-6px)] w-3 h-3 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
      </div>
    </div>
  );
}

export function SpeedometerFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, digitalTime, dayName, dateNum } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-zinc-950 shadow-[inset_0_5px_20px_rgba(0,0,0,1)] border-[4px] ring-4 ring-zinc-800 border-zinc-700 flex items-center justify-center shrink-0 overflow-hidden">
      {/* Carbon fiber texture pattern */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000)]" style={{ backgroundSize: '10px 10px', backgroundPosition: '0 0, 5px 5px' }} />

      {/* Inner tick marks from redline */}
      {[...Array(60)].map((_, i) => {
        const isRedline = i >= 45 && i <= 55;
        const isBold = i % 5 === 0;
        return (
          <div key={`tick-${i}`} className="absolute inset-0 flex justify-center z-0 pointer-events-none" style={{ transform: `rotate(${i * 6}deg)` }}>
             <div className={`mt-2 ${isBold ? 'w-1.5 h-6' : 'w-0.5 h-3'} ${isRedline ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'bg-white'}`} />
             {isBold && (
               <div className={`absolute top-9 text-[10px] font-bold ${isRedline ? 'text-red-500' : 'text-white'}`} style={{ transform: `rotate(-${i * 6}deg)` }}>
                 {i / 5 === 0 ? 12 : i / 5}
               </div>
             )}
          </div>
        );
      })}

      <div className="absolute top-[28%] text-zinc-400 text-[10px] font-bold tracking-widest uppercase z-0 pointer-events-none">RPM x 1000</div>
      
      {/* Odometer (Date/Time) */}
      <div className="absolute bottom-[25%] flex flex-col items-center bg-zinc-900 border-[2px] border-zinc-800 rounded px-3 py-1 shadow-inner z-0 pointer-events-none">
        <div className="text-red-500 font-mono tracking-widest text-lg font-bold drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]">{digitalTime}</div>
        <div className="text-zinc-400 font-mono text-[8px] uppercase tracking-widest mt-0.5">ODO {dateNum.toString().padStart(4, '0')} TRIP {dayName}</div>
      </div>

      {/* Hour Hand */}
      <div className="absolute inset-0 z-10 drop-shadow-xl pointer-events-none" style={{ transform: `rotate(${hourDegrees}deg)` }}>
         <div className="absolute bottom-[50%] left-[calc(50%-4px)] w-[8px] h-[30%] bg-zinc-300 rounded-t-full shadow-lg origin-bottom" />
      </div>

      {/* Minute Hand (Main Needle) */}
      <div className="absolute inset-0 z-20 drop-shadow-[0_5px_10px_rgba(0,0,0,0.8)] pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute bottom-[50%] left-[calc(50%-3px)] w-[6px] h-[55%] bg-orange-500 rounded-t-full shadow-[0_0_10px_rgba(249,115,22,0.8)] origin-bottom" />
         <div className="absolute bottom-[50%] left-[calc(50%-1px)] w-[2px] h-[50%] bg-orange-200 rounded-t-full origin-bottom" />
      </div>

      {/* Second indicator (sweeping redline segment) */}
      <div className="absolute inset-0 z-30 pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute top-[35px] left-[calc(50%-2px)] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,1)]" />
      </div>

      {/* Center cap */}
      <div className="absolute z-40 bg-zinc-800 rounded-full w-10 h-10 border-[3px] border-zinc-700 shadow-xl pointer-events-none flex items-center justify-center">
        <div className="absolute bg-zinc-900 rounded-full w-4 h-4" />
      </div>
    </div>
  );
}

export function SundialFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, dateNum, dayName } = getClockAngles(time);
  
  // Faux shadow angle
  const shadowRotation = hourDegrees + 180;
  
  return (
    <div className="relative w-[320px] h-[320px] rounded-full shrink-0 flex items-center justify-center overflow-hidden border-[8px] border-[#cbd5e1] shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
      {/* Stone background */}
      <div className="absolute inset-0 bg-[#e2e8f0] opacity-90" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E")` }} />
      
      {/* Engraved Numerals */}
      {[...Array(12)].map((_, i) => {
        const roman = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i];
        return (
          <div key={`sn-${i}`} className="absolute inset-0 flex justify-center z-10 mt-4 pointer-events-none" style={{ transform: `rotate(${i * 30}deg)` }}>
            <span className="text-xl font-serif font-black text-slate-500 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]" style={{ transform: `rotate(-${i * 30}deg)` }}>{roman}</span>
          </div>
        );
      })}

      <div className="absolute bottom-[20%] text-slate-500 font-serif font-semibold tracking-widest uppercase text-xs opacity-70 z-0 pointer-events-none">
        {dayName} {dateNum}
      </div>

      {/* The Shadow */}
      <div className="absolute inset-0 z-20 pointer-events-none mix-blend-multiply opacity-40" style={{ transform: `rotate(${shadowRotation}deg)` }}>
         <div className="absolute bottom-[50%] left-[calc(50%-10px)] w-[20px] h-[100px] bg-gradient-to-t from-slate-900 via-slate-800 to-transparent origin-bottom" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
      </div>

      {/* Minute indicator - elegant bronze bead */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute top-[50px] left-[calc(50%-4px)] w-[8px] h-[8px] bg-amber-700 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.5),inset_0_2px_3px_rgba(255,255,255,0.4)]" />
      </div>

      {/* The Gnomon (Center piece) */}
      <div className="absolute z-30 flex items-center justify-center pointer-events-none">
        <div className="w-[16px] h-[16px] bg-amber-600 rounded-full shadow-[inset_0_-2px_4px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.6)]" />
        <div className="absolute bottom-1/2 left-1/2 w-[12px] h-[50px] bg-gradient-to-b from-amber-400 to-amber-700 transform origin-bottom -translate-x-[6px] shadow-[4px_4px_10px_rgba(0,0,0,0.4)]" style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />
      </div>
    </div>
  );
}

export function PopArtFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-yellow-400 border-[8px] border-black shadow-[8px_8px_0_rgba(0,0,0,1)] flex items-center justify-center shrink-0 overflow-hidden font-sans select-none">
      {/* Halftone dots */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2.5px)', backgroundSize: '12px 12px' }} />
      
      {/* POW Burst */}
      <div className="absolute inset-0 scale-[0.8] z-0 pointer-events-none flex items-center justify-center">
         <div className="w-[120%] h-[120%] bg-cyan-400 border-[4px] border-black shadow-[4px_4px_0_rgba(0,0,0,1)] mix-blend-hard-light" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
      </div>

      {/* Wacky Numbers */}
      <div className="absolute top-4 font-black text-5xl text-white uppercase -rotate-12 z-10" style={{ textShadow: '3px 3px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 4px 0 #000' }}>12</div>
      <div className="absolute right-4 font-black text-4xl text-white uppercase rotate-12 z-10" style={{ textShadow: '3px 3px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 4px 0 #000' }}>3</div>
      <div className="absolute bottom-4 font-black text-5xl text-white uppercase rotate-6 z-10" style={{ textShadow: '3px 3px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 4px 0 #000' }}>6</div>
      <div className="absolute left-4 font-black text-4xl text-white uppercase -rotate-6 z-10" style={{ textShadow: '3px 3px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 4px 0 #000' }}>9</div>

      {/* Hour Hand - Thick wavy magenta arrow */}
      <div className="absolute inset-0 z-20 pointer-events-none drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bottom-[50%] left-[calc(50%-10px)] w-[20px] h-[30%] bg-fuchsia-500 border-[3px] border-black origin-bottom" style={{ clipPath: 'polygon(50% 0, 100% 30%, 70% 30%, 70% 100%, 30% 100%, 30% 30%, 0 30%)' }} />
      </div>

      {/* Minute Hand - Cyan lightning bolt */}
      <div className="absolute inset-0 z-30 pointer-events-none drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
        <div className="absolute bottom-[50%] left-[calc(50%-12px)] w-[24px] h-[45%] bg-green-400 border-[3px] border-black origin-bottom" style={{ clipPath: 'polygon(80% 0, 100% 40%, 60% 40%, 80% 100%, 20% 60%, 50% 60%, 30% 0)' }} />
      </div>

      {/* Second Hand - "BAM" text orbiting */}
      <div className="absolute inset-0 z-40 pointer-events-none" style={{ transform: `rotate(${secondDegrees}deg)` }}>
         <div className="absolute top-[20px] left-[calc(50%-1px)] w-[2px] h-[30%] bg-black" />
         <div className="absolute top-[10px] left-1/2 -translate-x-1/2 text-sm font-black text-white px-1 py-0.5 bg-red-500 border-2 border-black rotate-12 shadow-[2px_2px_0_rgba(0,0,0,1)]">BAM!</div>
      </div>

      {/* Center dot */}
      <div className="absolute z-50 w-6 h-6 bg-white border-[3px] border-black rounded-full shadow-[2px_2px_0_rgba(0,0,0,1)] pointer-events-none" />
    </div>
  );
}

