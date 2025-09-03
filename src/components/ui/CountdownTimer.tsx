
import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  endDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ endDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const end = new Date(endDate).getTime();
      const difference = end - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);
  
  const pad = (n: number) => n.toString().padStart(2, '0');

  const isFinished = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

  if (isFinished) {
    return (
      <span className="text-xs font-medium text-red-600 dark:text-red-500">
        المزاد منتهي
      </span>
    );
  }

  return (
    <div className="grid grid-cols-4 text-center text-xs font-sans rounded-md overflow-hidden border border-foreground dark:border-dark-foreground min-w-[140px]">
      <div className="px-1 py-1 bg-badge-color dark:bg-dark-badge-color">
        <span className="font-bold text-xs text-text dark:text-dark-text block">{pad(timeLeft.days)}</span>
        <small className="block opacity-70 text-text-secondary dark:text-dark-text-secondary text-[10px]">يوم</small>
      </div>
      <div className="px-1 py-1 bg-badge-color dark:bg-dark-badge-color border-r border-foreground dark:border-dark-foreground">
        <span className="font-bold text-xs text-text dark:text-dark-text block">{pad(timeLeft.hours)}</span>
        <small className="block opacity-70 text-text-secondary dark:text-dark-text-secondary text-[10px]">ساعة</small>
      </div>
      <div className="px-1 py-1 bg-badge-color dark:bg-dark-badge-color border-r border-foreground dark:border-dark-foreground">
        <span className="font-bold text-xs text-text dark:text-dark-text block">{pad(timeLeft.minutes)}</span>
        <small className="block opacity-70 text-text-secondary dark:text-dark-text-secondary text-[10px]">دقيقة</small>
      </div>
      <div className="px-1 py-1 bg-badge-color dark:bg-dark-badge-color border-r border-foreground dark:border-dark-foreground">
        <span className="font-bold text-xs text-text dark:text-dark-text block">{pad(timeLeft.seconds)}</span>
        <small className="block opacity-70 text-text-secondary dark:text-dark-text-secondary text-[10px]">ثانية</small>
      </div>
    </div>
  );
};

export default CountdownTimer;