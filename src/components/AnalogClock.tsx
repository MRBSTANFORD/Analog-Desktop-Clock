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
  RomanGuillocheFace
} from './ClockFaces';

export const THEMES = [
  { id: 'modern', name: 'Cosmic Slate (Modern)' },
  { id: 'diver', name: 'Deep Sea (Diver)' },
  { id: 'classic', name: 'Geneva (Classic)' },
  { id: 'roman_elegance', name: 'Parisian Roman (Elegance)' },
  { id: 'roman_guilloche', name: 'Textured Roman (Classic)' },
  { id: 'journey', name: 'Swiss Journey (Sports)' },
  { id: 'racing', name: 'Racing Chronograph' },
  { id: 'porthole', name: 'Porthole Elegance' },
  { id: 'heritage', name: 'Ultra-Thin Heritage' }
];

interface AnalogClockProps {
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  theme: string;
  scale: number;
}

export function AnalogClock({ constraintsRef, theme, scale }: AnalogClockProps) {
  const time = useTime();

  const renderFace = () => {
    switch (theme) {
      case 'diver': return <DiverFace time={time} />;
      case 'classic': return <ClassicFace time={time} />;
      case 'roman_elegance': return <RomanEleganceFace time={time} />;
      case 'roman_guilloche': return <RomanGuillocheFace time={time} />;
      case 'journey': return <JourneyFace time={time} />;
      case 'racing': return <RacingFace time={time} />;
      case 'porthole': return <PortholeFace time={time} />;
      case 'heritage': return <HeritageFace time={time} />;
      case 'modern':
      default:
        return <ModernFace time={time} />;
    }
  };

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
      {renderFace()}
    </motion.div>
  );
}
