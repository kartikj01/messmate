import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  deadline: string;
}

export const CountdownTimer = ({ deadline }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = new Date(deadline).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds },
  ];

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-5 h-5 text-saffron-500" />
        <h3 className="font-semibold text-sm">Voting Deadline</h3>
      </div>
      <div className="flex gap-3">
        {units.map((unit) => (
          <div key={unit.label} className="flex-1 text-center">
            <div className="bg-[var(--color-surface)] rounded-xl py-2.5 px-2 mb-1">
              <span className="text-2xl font-bold font-display gradient-text">
                {String(unit.value).padStart(2, '0')}
              </span>
            </div>
            <span className="text-xs text-[var(--color-text-muted)]">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
