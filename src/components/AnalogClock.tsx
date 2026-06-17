import { motion } from 'motion/react';
import React from 'react';
import { useTime } from '../lib/clockUtils';
import { 
  ModernFace, 
  DiverFace, 
  ClassicFace, 
  JourneyFace, 
  RacingFace, 
  PortholeFace, 
  HeritageFace,
  RomanEleganceFace,
  RomanGuillocheFace,
  RadarFace,
  NeonCyberFace,
  MinimalistOrbitFace,
  SteampunkFace,
  TerminalFace,
  BauhausFace,
  VinylFace,
  SpeedometerFace,
  SundialFace,
  PopArtFace
} from './ClockFaces';

export const THEMES = [
  { id: 'modern', name: '01. Cosmic Slate (Modern)' },
  { id: 'diver', name: '02. Deep Sea (Diver)' },
  { id: 'classic', name: '03. Geneva (Classic)' },
  { id: 'roman_elegance', name: '04. Parisian Roman (Elegance)' },
  { id: 'roman_guilloche', name: '05. Textured Roman (Classic)' },
  { id: 'journey', name: '06. Swiss Journey (Sports)' },
  { id: 'racing', name: '07. Racing Chronograph' },
  { id: 'porthole', name: '08. Porthole Elegance' },
  { id: 'heritage', name: '09. Ultra-Thin Heritage' },
  { id: 'radar', name: '10. Sonar Sweep' },
  { id: 'neon', name: '11. Neon Outrun' },
  { id: 'orbit', name: '12. Minimalist Orbit' },
  { id: 'steampunk', name: '13. Victorian Gears' },
  { id: 'terminal', name: '14. System Terminal' },
  { id: 'bauhaus', name: '15. Bauhaus Kinetic' },
  { id: 'vinyl', name: '16. Vinyl Turntable' },
  { id: 'speedometer', name: '17. Dash Speedometer' },
  { id: 'sundial', name: '18. Solar Sundial' },
  { id: 'pop_art', name: '19. Pop Art Comic' }
];

interface AnalogClockProps {
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  theme: string;
  scale: number;
}

export function getClockFace(theme: string, time: Date) {
  switch (theme) {
    case 'diver': return <DiverFace time={time} />;
    case 'classic': return <ClassicFace time={time} />;
    case 'roman_elegance': return <RomanEleganceFace time={time} />;
    case 'roman_guilloche': return <RomanGuillocheFace time={time} />;
    case 'journey': return <JourneyFace time={time} />;
    case 'racing': return <RacingFace time={time} />;
    case 'porthole': return <PortholeFace time={time} />;
    case 'heritage': return <HeritageFace time={time} />;
    case 'radar': return <RadarFace time={time} />;
    case 'neon': return <NeonCyberFace time={time} />;
    case 'orbit': return <MinimalistOrbitFace time={time} />;
    case 'steampunk': return <SteampunkFace time={time} />;
    case 'terminal': return <TerminalFace time={time} />;
    case 'bauhaus': return <BauhausFace time={time} />;
    case 'vinyl': return <VinylFace time={time} />;
    case 'speedometer': return <SpeedometerFace time={time} />;
    case 'sundial': return <SundialFace time={time} />;
    case 'pop_art': return <PopArtFace time={time} />;
    case 'modern':
    default:
      return <ModernFace time={time} />;
  }
}

export function AnalogClock({ constraintsRef, theme, scale }: AnalogClockProps) {
  const time = useTime();

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.1}
      dragMomentum={false}
      style={{ scale }}
      whileDrag={{ cursor: 'grabbing', zIndex: 50 }}
      className="cursor-grab touch-none select-none relative"
    >
      {getClockFace(theme, time)}
    </motion.div>
  );
}
