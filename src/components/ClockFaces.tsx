import React from 'react';
import { getClockAngles, useAstroData, getMoonPhaseEmoji } from '../lib/clockUtils';

export function ModernFace({ time }: { time: Date }) {
  const { hourDegrees, minuteDegrees, secondDegrees, dayName, dateNum } = getClockAngles(time);
  const astro = useAstroData(time);
  
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.03)] flex items-center justify-center shrink-0">
      <div className="absolute inset-2 rounded-full border border-slate-700/30" />
      <div className="absolute top-[50%] right-[12%] transform -translate-y-1/2 flex items-center bg-slate-950/70 backdrop-blur-sm rounded px-2.5 py-1 text-sm font-mono tracking-wide shadow-inner border border-slate-800 z-0">
        <span className="text-rose-400 font-bold mr-1.5">{dayName}</span>
        <span className="text-slate-100 font-medium">{dateNum.toString().padStart(2, '0')}</span>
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
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  
  const ms = time.getMilliseconds();
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  // Sub-dials calculations (Real-time tracking)
  const subRightDegrees = ((minutes % 30) + seconds / 60) * 12; // 30 minutes counter
  const subLeftDegrees = ((hours % 12) + minutes / 60) * 30; // 12 hours counter
  const subBottomDegrees = (seconds + ms / 1000) * 6; // 60 running seconds

  const DaytonaSubDial = ({ left, right, top, bottom, transform, ticks, labels, handDeg }: any) => (
    <div className="absolute w-[80px] h-[80px] rounded-full flex items-center justify-center" style={{ left, right, top, bottom, transform }}>
      {/* High-contrast thick metallic ring */}
      <div className="absolute inset-0 rounded-full border-[3.5px] border-slate-300/90 bg-zinc-900 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8),0_1px_3px_rgba(0,0,0,0.5)]" />
       {[...Array(ticks)].map((_, i) => (
          <div key={`subtick-${i}`} className="absolute inset-0 flex justify-center z-0" style={{ transform: `rotate(${i * (360 / ticks)}deg)` }}>
            <div className={`mt-[3px] ${i % (ticks/labels.length) === 0 ? 'w-[1.5px] h-2 bg-slate-200' : 'w-[1px] h-1.5 bg-slate-500'}`} />
          </div>
        ))}
      {labels.map((lbl: any, i: number) => {
          const rotation = i * (360 / labels.length);
          return (
            <div key={`sublbl-${i}`} className="absolute inset-0 flex justify-center z-0" style={{ transform: `rotate(${rotation}deg)` }}>
              <div className="mt-[11px] flex items-center justify-center" style={{ transform: `rotate(-${rotation}deg)` }}>
                <span className="text-[8.5px] font-mono font-bold text-slate-100 tracking-tighter" style={{ lineHeight: 1 }}>{lbl}</span>
              </div>
            </div>
          )
      })}
      {/* Sub-dial Hand */}
      <div className="absolute inset-0 z-10 drop-shadow-[0_2px_3px_rgba(0,0,0,0.7)]" style={{ transform: `rotate(${handDeg}deg)` }}>
          <div className="absolute bg-white rounded-full" style={{ left: 'calc(50% - 0.75px)', bottom: '50%', width: '1.5px', height: '42%' }} />
          <div className="absolute bg-white rounded-full" style={{ left: 'calc(50% - 0.75px)', top: '50%', width: '1.5px', height: '14%' }} />
      </div>
      <div className="absolute z-20 w-[4px] h-[4px] border border-zinc-900 rounded-full bg-slate-200 shadow-sm" />
    </div>
  );

  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-zinc-900 border-[16px] border-zinc-950 ring-[4px] ring-zinc-300 shadow-2xl flex items-center justify-center shrink-0">
      
      {/* Main Face Texts */}
      <div className="absolute top-[22%] w-full flex flex-col items-center justify-center opacity-90 z-0">
        <span className="text-white text-[10px] font-bold tracking-[0.2em] uppercase font-sans mb-0.5 drop-shadow-sm">Chronograph</span>
        <span className="text-slate-400 text-[6.5px] tracking-[0.1em] uppercase font-sans">Automatic</span>
      </div>

      {/* Sub dials */}
      <DaytonaSubDial left="11%" top="50%" transform="translateY(-50%)" ticks={12} labels={['12', '3', '6', '9']} handDeg={subLeftDegrees} />
      <DaytonaSubDial right="11%" top="50%" transform="translateY(-50%)" ticks={30} labels={['30', '10', '20']} handDeg={subRightDegrees} />
      <DaytonaSubDial bottom="18%" left="50%" transform="translateX(-50%)" ticks={30} labels={['60', '20', '40']} handDeg={subBottomDegrees} />
      
      {/* Outer Ticks */}
      {[...Array(60)].map((_, i) => (
        <div key={`tick-${i}`} className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${i * 6}deg)` }}>
          <div className={`mt-[2px] ${i % 5 === 0 ? 'w-[5px] h-6 bg-white border border-slate-400 rounded-sm shadow-sm' : 'w-0.5 h-2 bg-slate-300'} drop-shadow-sm`} />
        </div>
      ))}
      
      {/* Hour Hand */}
      <div className="absolute inset-0 z-10 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]" style={{ transform: `rotate(${hourDegrees}deg)` }}>
        <div className="absolute bg-slate-300 rounded-full" style={{ left: 'calc(50% - 3px)', bottom: '50%', width: '6px', height: '28%' }}>
          <div className="absolute inset-y-1 inset-x-0.5 bg-black rounded-full" />
        </div>
      </div>
      
      {/* Minute Hand */}
      <div className="absolute inset-0 z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]" style={{ transform: `rotate(${minuteDegrees}deg)` }}>
         <div className="absolute bg-slate-300 rounded-full" style={{ left: 'calc(50% - 2px)', bottom: '50%', width: '4px', height: '44%' }}>
          <div className="absolute inset-y-2 inset-x-0.5 bg-black rounded-full" />
        </div>
      </div>
      
      {/* Sweeping Seconds Chronograph Hand */}
      <div className="absolute inset-0 z-30 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]" style={{ transform: `rotate(${secondDegrees}deg)` }}>
        <div className="absolute bg-red-600 rounded-full" style={{ left: 'calc(50% - 1.5px)', bottom: '30%', width: '3px', height: '65%' }} />
        <div className="absolute w-[10px] h-[10px] border-[2px] border-red-600 rounded-full bg-zinc-900" style={{ left: 'calc(50% - 5px)', bottom: '25%' }} />
      </div>
      
      <div className="absolute z-40 bg-zinc-900 rounded-full w-[8px] h-[8px] border-[1.5px] border-slate-300 shadow" />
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
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  const romanNumerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-white border-[8px] border-zinc-200 ring-1 ring-zinc-400 shadow-2xl flex items-center justify-center shrink-0">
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
  const { hourDegrees, minuteDegrees, secondDegrees } = getClockAngles(time);
  const astro = useAstroData(time);
  const romanNumerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  
  return (
    <div className="relative w-[320px] h-[320px] rounded-full bg-[#f4f4f4] border-[12px] border-[#d4af37] ring-1 ring-black/20 shadow-2xl flex items-center justify-center shrink-0"
         style={{ backgroundImage: 'repeating-radial-gradient(circle at center, #f4f4f4 0, #eaeaea 2px, #f4f4f4 4px)' }}>
      
      {/* Chapter ring for numerals */}
      <div className="absolute w-[270px] h-[270px] rounded-full bg-[#fdfdfd] border border-zinc-300 shadow-inner pointer-events-none" />
      <div className="absolute w-[180px] h-[180px] rounded-full bg-transparent border border-zinc-300 shadow-[0_0_10px_rgba(0,0,0,0.05)] pointer-events-none" 
           style={{ backgroundImage: 'repeating-conic-gradient(from 0deg, #f4f4f4 0deg 2deg, #dfdfdf 2deg 4deg)' }} />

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
