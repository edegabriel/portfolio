import React from 'react'

export function SkillLevelMeter({ levelNumber, maxLevel, label, isDark, compact = false }) {
  return (
    <div className="flex items-center gap-2" title={label}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: maxLevel }).map((_, i) => (
          <span
            key={i}
            className={`w-3 h-2 rounded-xs ${
              i < levelNumber
                ? isDark
                  ? 'bg-sky-400'
                  : 'bg-[#005073]'
                : isDark
                  ? 'bg-slate-700'
                  : 'bg-slate-200'
            }`}
          />
        ))}
      </div>
      <span className={`font-mono font-bold ${compact ? 'text-[11px]' : 'text-xs'} ${isDark ? 'text-sky-300' : 'text-[#005073]'}`}>
        {compact ? `${levelNumber}/${maxLevel}` : label}
      </span>
    </div>
  )
}
