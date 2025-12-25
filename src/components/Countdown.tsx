'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getTimeRemaining, getSealDeadline, formatTimeUnit } from '@/lib/utils';

interface TimeBlockProps {
  value: string;
  label: string;
  delay?: number;
}

function TimeBlock({ value, label, delay = 0 }: TimeBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center"
    >
      <div className="glass-card px-4 py-3 sm:px-6 sm:py-4 min-w-[70px] sm:min-w-[90px]">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-bold gradient-text font-mono"
        >
          {value}
        </motion.span>
      </div>
      <span className="text-xs sm:text-sm text-gray-400 mt-2">{label}</span>
    </motion.div>
  );
}

export function Countdown() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const deadline = getSealDeadline();

    const updateTime = () => {
      const remaining = getTimeRemaining(deadline);
      setTime({
        days: remaining.days,
        hours: remaining.hours,
        minutes: remaining.minutes,
        seconds: remaining.seconds,
      });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="flex justify-center gap-3 sm:gap-6">
        {['天', '时', '分', '秒'].map((label, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="glass-card px-4 py-3 sm:px-6 sm:py-4 min-w-[70px] sm:min-w-[90px]">
              <span className="text-3xl sm:text-5xl font-bold gradient-text font-mono">
                --
              </span>
            </div>
            <span className="text-xs sm:text-sm text-gray-400 mt-2">{label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex justify-center gap-3 sm:gap-6">
      <TimeBlock value={formatTimeUnit(time.days)} label="天" delay={0} />
      <TimeBlock value={formatTimeUnit(time.hours)} label="时" delay={0.1} />
      <TimeBlock value={formatTimeUnit(time.minutes)} label="分" delay={0.2} />
      <TimeBlock value={formatTimeUnit(time.seconds)} label="秒" delay={0.3} />
    </div>
  );
}
