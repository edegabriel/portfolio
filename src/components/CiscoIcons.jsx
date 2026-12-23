import React, { useId } from 'react'

// Iconic Cisco Router Disc Icon (with 4 cross arrows)
export function CiscoRouterIcon({ size = 48, className = '' }) {
  const uid = useId()
  const bodyId = `${uid}-r-body`
  const topId = `${uid}-r-top`
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <defs>
        <linearGradient id={bodyId} x1="4" y1="24" x2="60" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0277a8" />
          <stop offset="55%" stopColor="#005b84" />
          <stop offset="100%" stopColor="#003f5e" />
        </linearGradient>
        <linearGradient id={topId} x1="6" y1="10" x2="58" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1cc5f7" />
          <stop offset="100%" stopColor="#008cc2" />
        </linearGradient>
      </defs>
      {/* 3D Cylinder */}
      <ellipse cx="32" cy="40" rx="27" ry="13.5" fill="#003852" />
      <path d="M5 24 C5 31.5, 59 31.5, 59 24 L59 40 C59 47.5, 5 47.5, 5 40 Z" fill={`url(#${bodyId})`} />
      <ellipse cx="32" cy="24" rx="27" ry="13.5" fill="#006e9c" />
      <ellipse cx="32" cy="24" rx="25.5" ry="12" fill={`url(#${topId})`} stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="0.8" />

      {/* 4 Cisco Arrows */}
      <g stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M35 21.5 L46 16.8" />
        <path d="M41.5 15.8 L47 16.8 L44.2 21.2" fill="#ffffff" />

        <path d="M29 26.5 L18 31.2" />
        <path d="M22.5 32.2 L17 31.2 L19.8 26.8" fill="#ffffff" />

        <path d="M19.5 18 L29.5 22.8" />
        <path d="M24 23 L30.5 23 L30.5 17.5" fill="#ffffff" />

        <path d="M44.5 30 L34.5 25.2" />
        <path d="M40 25 L33.5 25 L33.5 30.5" fill="#ffffff" />
      </g>
    </svg>
  )
}

// Iconic Cisco Catalyst Switch Box (with alternating arrows)
export function CiscoSwitchIcon({ size = 48, className = '' }) {
  const uid = useId()
  const swTopId = `${uid}-sw-top`
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <defs>
        <linearGradient id={swTopId} x1="8" y1="15" x2="56" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14b8e8" />
          <stop offset="100%" stopColor="#0082b3" />
        </linearGradient>
      </defs>
      {/* 3D Isometric Box */}
      <polygon points="6,26 32,14 58,26 32,38" fill="#007ca8" />
      <polygon points="6,26 32,38 32,50 6,38" fill="#004d6b" />
      <polygon points="32,38 58,26 58,38 32,50" fill="#00668c" />
      <polygon points="8.5,26 32,15.5 55.5,26 32,36.5" fill={`url(#${swTopId})`} stroke="#bae6fd" strokeOpacity="0.4" strokeWidth="0.7" />

      {/* Front port LED strip */}
      <g fill="#4ade80" opacity="0.9">
        <circle cx="13" cy="36" r="1.2" />
        <circle cx="17" cy="38" r="1.2" />
        <circle cx="21" cy="40" r="1.2" />
        <circle cx="25" cy="42" r="1.2" />
      </g>

      {/* Switch Arrows */}
      <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 22 L38 22" />
        <path d="M34.5 19.2 L39 22 L34.5 24.8" fill="#ffffff" />

        <path d="M42 26 L26 26" />
        <path d="M29.5 23.2 L25 26 L29.5 28.8" fill="#ffffff" />

        <path d="M22 30 L38 30" />
        <path d="M34.5 27.2 L39 30 L34.5 32.8" fill="#ffffff" />
      </g>
    </svg>
  )
}

// Cisco Server-PT Tower
export function CiscoServerIcon({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <polygon points="16,16 38,8 49,14 27,22" fill="#94a3b8" />
      <polygon points="27,22 49,14 49,47 27,55" fill="#475569" />
      <polygon points="16,16 27,22 27,55 16,49" fill="#334155" />

      {/* Drive Bays */}
      <g fill="#0f172a" opacity="0.85">
        <rect x="29" y="19" width="17.5" height="4.8" rx="0.8" transform="skewY(-16)" />
        <rect x="29" y="27" width="17.5" height="4.8" rx="0.8" transform="skewY(-16)" />
        <rect x="29" y="35" width="17.5" height="4.8" rx="0.8" transform="skewY(-16)" />
        <rect x="29" y="43" width="17.5" height="4.8" rx="0.8" transform="skewY(-16)" />
      </g>

      {/* Status LEDs */}
      <circle cx="31" cy="27" r="1.4" fill="#22c55e" />
      <circle cx="36" cy="25.2" r="1.4" fill="#38bdf8" />
      <circle cx="31" cy="35" r="1.4" fill="#22c55e" />
      <circle cx="36" cy="33.2" r="1.4" fill="#22c55e" />
      <circle cx="31" cy="43" r="1.4" fill="#f59e0b" />
    </svg>
  )
}

// Cisco PC-PT Desktop Computer
export function CiscoPCIcon({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <rect x="10" y="11" width="35" height="26" rx="2.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.8" />
      <rect x="13" y="14" width="29" height="20" rx="1.2" fill="#0b3552" />
      <rect x="16" y="17" width="15" height="2.6" rx="0.6" fill="#38bdf8" opacity="0.85" />
      <rect x="16" y="22" width="23" height="2" rx="0.5" fill="#e2e8f0" opacity="0.7" />
      <rect x="16" y="26" width="17" height="2" rx="0.5" fill="#e2e8f0" opacity="0.55" />
      <circle cx="38" cy="30.5" r="1.4" fill="#22c55e" />

      <rect x="24.5" y="37" width="6" height="4.5" fill="#64748b" />
      <rect x="18.5" y="41.5" width="18" height="3" rx="1.2" fill="#475569" />

      {/* Tower */}
      <rect x="46" y="16" width="11.5" height="28.5" rx="2" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
      <line x1="49" y1="21.5" x2="54.5" y2="21.5" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="49" y1="25" x2="54.5" y2="25" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="51.8" cy="38.5" r="1.8" fill="#22c55e" />
    </svg>
  )
}

// Cisco Laptop-PT
export function CiscoLaptopIcon({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <polygon points="15,16 49,16 45,38 19,38" fill="#475569" stroke="#334155" strokeWidth="1.6" />
      <polygon points="17.5,18.5 46.5,18.5 43,35.8 21,35.8" fill="#0b3552" />
      <line x1="23.5" y1="23.5" x2="36.5" y2="23.5" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
      <line x1="23.5" y1="28" x2="40" y2="28" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="23.5" y1="32" x2="32" y2="32" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />

      <polygon points="11,45 53,45 48.5,39.5 15.5,39.5" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
      <rect x="28" y="41.5" width="8" height="2" rx="0.8" fill="#475569" />
    </svg>
  )
}

// Cisco Cloud-PT (WAN Emulation)
export function CiscoCloudIcon({ size = 48, className = '' }) {
  const uid = useId()
  const cloudId = `${uid}-cloud`
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <defs>
        <linearGradient id={cloudId} x1="12" y1="10" x2="54" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <path
        d="M22 43 C14 43 9.5 37 9.5 31 C9.5 25 14.5 20.5 20 20.5 C22 13 28.5 8.5 36 8.5 C44 8.5 50 14 51 20.5 C56 21 60 25.5 60 31 C60 37 55 43 48 43 Z"
        fill={`url(#${cloudId})`}
        stroke="#0369a1"
        strokeWidth="1.8"
      />
      <path
        d="M24 38.5 C18 38.5 14 35 14 31 C14 27 18 23.5 22 23.5 C24 17.5 30 13 36 13 C42.5 13 47 17 48 23 C52 23.5 55.5 27 55.5 31 C55.5 35 51.5 38.5 46 38.5 Z"
        fill="#e0f2fe"
        opacity="0.28"
      />
      <path d="M31.5 18.5 L35 26.5 L29 26.5 L33.5 35" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Smart Device / IoT
export function CiscoSmartDeviceIcon({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <rect x="21" y="10" width="22" height="43" rx="4.5" fill="#334155" stroke="#1e293b" strokeWidth="1.8" />
      <rect x="23.5" y="15.5" width="17" height="30.5" rx="1.2" fill="#0b1f33" />
      <circle cx="32" cy="12.8" r="1" fill="#94a3b8" />
      <circle cx="32" cy="49.2" r="1.4" fill="#94a3b8" />
      <path d="M29 25 A4 4 0 0 1 35 25" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M26.5 21.8 A8 8 0 0 1 37.5 21.8" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="28.5" r="1.6" fill="#22c55e" />
    </svg>
  )
}

// Packet Tracer Simple PDU Envelope (Iconic PDU tool)
export function SimplePduIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2" y="5" width="20" height="14" rx="2" fill="#ffffff" stroke="#334155" strokeWidth="1.6" />
      <path d="M2.5 6.5 L12 13.5 L21.5 6.5" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="18.5" cy="7" r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.2" />
      <path d="M18.5 5 V9 M16.5 7 H20.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// Cable Types
export function CopperCableIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <line x1="3" y1="21" x2="21" y2="3" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}

export function SerialCableIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 20 L9 14 L7 12 L13 6 L11 4 L18 2" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="18,2 21,5 16,6" fill="#dc2626" />
    </svg>
  )
}

export function FiberCableIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <line x1="3" y1="21" x2="21" y2="3" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="3.2 3.2" strokeLinecap="round" />
    </svg>
  )
}
