"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

// Simple pseudo-random number generator for deterministic activity pattern
const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

export default function GitHubHeatmap() {
  const weeks = 52;
  const daysPerWeek = 7;
  
  // Generate a deterministic grid of contributions
  const contributions = useMemo(() => {
    const grid = [];
    let seed = 12345;
    
    for (let col = 0; col < weeks; col++) {
      const week = [];
      for (let row = 0; row < daysPerWeek; row++) {
        // Less activity on weekends (row 0 = Sun, row 6 = Sat)
        const isWeekend = row === 0 || row === 6;
        const rand = pseudoRandom(seed++);
        
        let intensity = 0;
        
        if (isWeekend) {
          if (rand > 0.8) intensity = 1;
          else if (rand > 0.95) intensity = 2;
        } else {
          if (rand > 0.3) intensity = 1;
          if (rand > 0.6) intensity = 2;
          if (rand > 0.85) intensity = 3;
          if (rand > 0.95) intensity = 4;
        }
        
        week.push(intensity);
      }
      grid.push(week);
    }
    return grid;
  }, []);

  const getIntensityClass = (level: number) => {
    switch (level) {
      case 1: return "bg-[var(--color-accent)]/25";
      case 2: return "bg-[var(--color-accent)]/50";
      case 3: return "bg-[var(--color-accent)]/75";
      case 4: return "bg-[var(--color-accent)]";
      default: return "bg-[var(--color-bg-tertiary)]";
    }
  };

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const days = ["Mon", "Wed", "Fri"];

  return (
    <div className="w-full">
      <div className="flex flex-col gap-2 p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl overflow-hidden">
        <h3 className="text-sm text-[var(--color-text-tertiary)] mb-2">GitHub Contributions</h3>
        
        <div className="overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="min-w-max">
            {/* Months */}
            <div className="flex text-xs text-[var(--color-text-tertiary)] font-mono mb-2 ml-8">
              {months.map((month, i) => (
                <div key={i} className="flex-1 min-w-[36px]">
                  {month}
                </div>
              ))}
            </div>
            
            <div className="flex gap-2">
              {/* Day labels */}
              <div className="flex flex-col justify-between text-xs text-[var(--color-text-tertiary)] font-mono py-1">
                <span className="h-[10px] leading-[10px] opacity-0">Sun</span>
                <span className="h-[10px] leading-[10px]">{days[0]}</span>
                <span className="h-[10px] leading-[10px] opacity-0">Tue</span>
                <span className="h-[10px] leading-[10px]">{days[1]}</span>
                <span className="h-[10px] leading-[10px] opacity-0">Thu</span>
                <span className="h-[10px] leading-[10px]">{days[2]}</span>
                <span className="h-[10px] leading-[10px] opacity-0">Sat</span>
              </div>
              
              {/* Grid */}
              <div className="flex gap-[2px]">
                {contributions.map((week, colIndex) => (
                  <div key={colIndex} className="flex flex-col gap-[2px]">
                    {week.map((intensity, rowIndex) => (
                      <div
                        key={`${colIndex}-${rowIndex}`}
                        className={cn(
                          "w-[10px] h-[10px] rounded-sm transition-colors hover:border-white/50 border border-transparent",
                          getIntensityClass(intensity)
                        )}
                        aria-label={`Contribution level ${intensity}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
