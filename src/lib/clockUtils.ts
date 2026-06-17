import { useState, useEffect, useRef } from 'react';
import SunCalc from 'suncalc';

export function useAstroData(time: Date) {
  const moonIllumination = SunCalc.getMoonIllumination(time);
  return { phase: moonIllumination.phase };
}

const MOON_EMOJIS = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘', '🌑'];

export function getMoonPhaseEmoji(phase: number) {
  const index = Math.round(phase * 8);
  return MOON_EMOJIS[index % 8];
}

export function useTime() {
  const [time, setTime] = useState(new Date());
  const requestRef = useRef<number>(0);

  const animate = () => {
    setTime(new Date());
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  return time;
}

export function getClockAngles(time: Date) {
  const ms = time.getMilliseconds();
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const exactSeconds = seconds + ms / 1000;
  const exactMinutes = minutes + exactSeconds / 60;
  const exactHours = (hours % 12) + exactMinutes / 60;

  return {
    secondDegrees: exactSeconds * 6,
    minuteDegrees: exactMinutes * 6,
    hourDegrees: exactHours * 30,
    dayName: time.toLocaleDateString([], { weekday: 'short' }).toUpperCase(),
    dateNum: time.getDate(),
    digitalTime: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
