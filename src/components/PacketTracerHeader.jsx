import React, { useState, useRef, useEffect } from 'react'
import ciscoLogo from '../assets/cisco.webp'
import { NETWORK_DEVICES, PROFILE } from '../data/networkData'
import { DEVICES_BY_ID } from '../utils/topology'
import { useEscapeKey } from '../hooks/useEscapeKey'
import { SimplePduIcon } from './CiscoIcons'
import {
  IconFileText,
  IconNetwork,
  IconInfo,
  IconSun,
  IconMoon,
  IconMonitor,
  IconSparkles,
  IconActivity,
  IconMail,
  IconMaximize,
  IconChevronDown,
  IconCheck
} from './UiIcons'

const THEME_OPTIONS = [
  {
    id: 'light',
    label: 'Clair',
    desc: 'Blueprint classique lumineux',
    icon: IconSun,
    swatch: '#f8fafc'
  },
  {
    id: 'dark',
    label: 'Sombre (NOC)',
    desc: 'Confort visuel salle réseau',
    icon: IconMoon,
    swatch: '#0b1220'
  },
  {
    id: 'midnight',
    label: 'Cisco Midnight',
    desc: 'Bleu nuit & grille cyan',
    icon: IconSparkles,
    swatch: '#04101c'
  },
  {
    id: 'system',
    label: 'Système (Auto)',
    desc: 'Suit le thème de votre appareil',
    icon: IconMonitor,
    swatch: 'linear-gradient(135deg, #f8fafc 50%, #0b1220 50%)'
  }
]

export function PacketTracerHeader({
  activeView,
  setActiveView,
  zoom,
  setZoom,
  onFitView,
  onTriggerPing,
  isPduToolActive,
  setIsPduToolActive,
  onOpenAbout,
  themeMode,
  setThemeMode,
  resolvedTheme,
  isSimulationMode,
  onSelectDevice
}) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const themeMenuRef = useRef(null)

  const isDark = resolvedTheme !== 'light'
  const isMidnight = resolvedTheme === 'midnight'
  const currentThemeOption = THEME_OPTIONS.find(t => t.id === themeMode) || THEME_OPTIONS[0]
  const CurrentThemeIcon = currentThemeOption.icon

  useEscapeKey(() => setThemeMenuOpen(false), themeMenuOpen)

  // Close theme dropdown on outside click
  useEffect(() => {
    if (!themeMenuOpen) return
    const handleClickOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [themeMenuOpen])

  return (
    <header
      className="select-none flex flex-col shrink-0 z-30 border-b transition-colors duration-200"
      style={{
        backgroundColor: 'var(--pt-bg-chrome)',
        borderColor: 'var(--pt-border-chrome)',
        color: 'var(--pt-text-primary)'
      }}
    >
      {/* 1. CISCO PACKET TRACER APPLICATION TITLEBAR */}
      <div
        className={`text-white px-5 h-12 flex items-center justify-between text-xs border-b ${
          isMidnight
            ? 'bg-linear-to-r from-[#03101d] via-[#062440] to-[#004c70] border-[#0e2e4c]'
            : 'bg-linear-to-r from-[#0b2239] via-[#003c5c] to-[#005073] border-[#061829]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-white/95 px-2 py-1 rounded flex items-center shrink-0 shadow-2xs">
            <img
              src={ciscoLogo}
              alt="Cisco"
              className="pt-logo-icon"
              style={{ height: '18px', maxHeight: '18px', width: 'auto', objectFit: 'contain' }}
            />
          </div>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-bold tracking-tight text-[14px] truncate">
              Packet Tracer 8.2
            </span>
            <span className="text-sky-300/60 hidden sm:inline">|</span>
            <span className="text-sky-100/95 font-medium text-[13px] truncate hidden sm:inline">
              Portfolio — {PROFILE.name}
            </span>
          </div>
          <span className="hidden lg:inline-flex items-center gap-1.5 bg-sky-500/20 border border-sky-400/30 text-sky-100 text-[11px] px-2.5 py-1 rounded-full font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Stage 16 sem. • Fév. 2027
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className={`hidden md:flex items-center gap-1.5 text-[11.5px] px-3 py-1 rounded-full font-medium border ${
              isSimulationMode
                ? 'bg-amber-500/20 text-amber-200 border-amber-400/40'
                : 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                isSimulationMode ? 'bg-amber-400' : 'bg-emerald-400'
              }`}
            ></span>
            <span>{isSimulationMode ? 'Mode Simulation' : 'Temps Réel'}</span>
          </div>

          {/* GLOBAL LIGHTING / THEME MODE SELECTOR */}
          <div ref={themeMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen(open => !open)}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer border border-white/15"
              title="Changer le mode d'éclairage (Clair, Sombre, Midnight, Auto)"
              aria-expanded={themeMenuOpen}
              aria-haspopup="menu"
            >
              <CurrentThemeIcon size={14} className="text-sky-300" />
              <span className="hidden sm:inline">{currentThemeOption.label}</span>
              <IconChevronDown
                size={13}
                className={`opacity-80 transition-transform duration-150 ${themeMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {themeMenuOpen && (
              <div
                role="menu"
                className={`absolute right-0 mt-1.5 w-60 rounded-lg border shadow-2xl p-1.5 z-50 animate-fade-in ${
                  isMidnight
                    ? 'bg-[#081b2e] border-[#1d466d] text-sky-50'
                    : isDark
                      ? 'bg-[#121c2d] border-[#2b3c56] text-slate-100'
                      : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div
                  className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Mode d&apos;éclairage
                </div>
                <div className="space-y-0.5 mt-0.5">
                  {THEME_OPTIONS.map(option => {
                    const OptionIcon = option.icon
                    const isSelected = themeMode === option.id
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        onClick={() => {
                          setThemeMode(option.id)
                          setThemeMenuOpen(false)
                        }}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors cursor-pointer ${
                          isSelected
                            ? isDark
                              ? 'bg-sky-500/20 text-sky-200'
                              : 'bg-sky-50 text-[#005073]'
                            : isDark
                              ? 'hover:bg-white/5 text-slate-200'
                              : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-slate-400/50 shrink-0 shadow-2xs"
                          style={{ background: option.swatch }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-[11.5px] font-semibold flex items-center gap-1.5">
                            <OptionIcon size={12} />
                            <span>{option.label}</span>
                          </div>
                          <div
                            className={`text-[10px] truncate ${
                              isDark ? 'text-slate-400' : 'text-slate-500'
                            }`}
                          >
                            {option.desc}
                          </div>
                        </div>
                        {isSelected && (
                          <IconCheck
                            size={14}
                            className={isDark ? 'text-sky-400 shrink-0' : 'text-[#005073] shrink-0'}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer border border-white/15"
            title="À propos de ce portfolio"
          >
            <IconInfo size={14} />
            <span className="hidden sm:inline">À propos</span>
          </button>
        </div>
      </div>

      {/* 2. CONTEXTUAL PACKET TRACER TOOLBAR */}
      <div className="flex flex-wrap items-center justify-between px-5 py-2.5 gap-3 min-h-[54px]">
        {/* Left: Segmented View Switcher */}
        <div
          className={`flex items-center p-1 rounded-lg border ${
            isMidnight
              ? 'bg-[#04101c] border-[#183a5c]'
              : isDark
                ? 'bg-[#0b1220] border-[#25344b]'
                : 'bg-[#dce5ee] border-[#c0ced9]'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveView('dossier')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-[13px] font-semibold transition-all cursor-pointer ${
              activeView === 'dossier'
                ? isDark
                  ? 'bg-[#1a2940] text-sky-300 shadow-xs ring-1 ring-sky-500/30'
                  : 'bg-white text-[#005073] shadow-xs ring-1 ring-slate-300/80'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <IconFileText size={15} />
            <span>Dossier Technique</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView('topology')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-[13px] font-semibold transition-all cursor-pointer ${
              activeView === 'topology'
                ? isDark
                  ? 'bg-[#1a2940] text-sky-300 shadow-xs ring-1 ring-sky-500/30'
                  : 'bg-white text-[#005073] shadow-xs ring-1 ring-slate-300/80'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <IconNetwork size={15} />
            <span>Topologie Logique</span>
          </button>
        </div>

        {/* Right: Contextual Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {activeView === 'topology' ? (
            <>
              {/* Quick Device Inspector */}
              <select
                aria-label="Inspecter un équipement"
                defaultValue=""
                onChange={(e) => {
                  const dev = DEVICES_BY_ID.get(e.target.value)
                  if (dev) {
                    onSelectDevice(dev)
                    e.target.value = ''
                  }
                }}
                className={`hidden lg:block h-9 rounded-md border px-3 text-xs font-medium outline-none cursor-pointer ${
                  isMidnight
                    ? 'bg-[#0c233b] border-[#1e4976] text-sky-100 focus:border-sky-400'
                    : isDark
                      ? 'bg-[#172338] border-[#2e405c] text-slate-200 focus:border-sky-400'
                      : 'bg-white border-slate-300 text-slate-700 focus:border-[#005073]'
                }`}
              >
                <option value="" disabled>Inspecter un équipement...</option>
                {NETWORK_DEVICES.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.ip})
                  </option>
                ))}
              </select>

              <div
                className={`hidden lg:block w-px h-6 mx-0.5 ${
                  isDark ? 'bg-slate-700' : 'bg-slate-300'
                }`}
              />

              {/* Zoom Controls */}
              <div
                className={`flex items-center border rounded-md p-1 gap-1 ${
                  isMidnight
                    ? 'bg-[#0c233b] border-[#1e4976]'
                    : isDark
                      ? 'bg-[#172338] border-[#2e405c]'
                      : 'bg-white border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setZoom(prev => Math.max(Number((prev - 0.12).toFixed(2)), 0.5))}
                  className={`px-2 py-0.5 text-xs font-bold rounded cursor-pointer ${
                    isDark ? 'text-slate-200 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                  title="Zoom arrière"
                >
                  −
                </button>
                <span
                  className={`text-xs font-mono px-1.5 font-semibold min-w-[46px] text-center ${
                    isDark ? 'text-sky-200' : 'text-slate-700'
                  }`}
                >
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom(prev => Math.min(Number((prev + 0.12).toFixed(2)), 1.65))}
                  className={`px-2 py-0.5 text-xs font-bold rounded cursor-pointer ${
                    isDark ? 'text-slate-200 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                  title="Zoom avant"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={onFitView}
                  className={`px-2 py-0.5 text-xs font-semibold rounded border-l inline-flex items-center gap-1.5 cursor-pointer ${
                    isDark
                      ? 'text-slate-200 hover:bg-white/10 border-slate-700'
                      : 'text-slate-600 hover:bg-slate-100 border-slate-200'
                  }`}
                  title="Ajuster la topologie à l'écran"
                >
                  <IconMaximize size={13} />
                  <span className="hidden sm:inline">Ajuster</span>
                </button>
              </div>

              {/* Simple PDU Tool */}
              <button
                type="button"
                onClick={() => setIsPduToolActive(prev => !prev)}
                className={`pt-btn-tool ${isPduToolActive ? 'active ring-1 ring-sky-500' : ''}`}
                title="Outil Simple PDU : cliquez sur un équipement source puis destination"
              >
                <SimplePduIcon size={15} />
                <span className="hidden sm:inline">Simple PDU</span>
              </button>

              {/* Broadcast ICMP Ping */}
              <button
                type="button"
                onClick={onTriggerPing}
                className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-[#005073] hover:bg-[#006694] border border-sky-700/60 shadow-2xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                title="Lancer un test de connectivité ICMP sur tout le réseau"
              >
                <IconActivity size={14} />
                <span>Test ICMP</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setActiveView('topology')}
                className="pt-btn-tool"
              >
                <IconNetwork size={14} />
                <span>Explorer la topologie</span>
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-[#005073] hover:bg-[#006694] border border-sky-700/60 shadow-2xs transition-colors inline-flex items-center gap-1.5"
              >
                <IconMail size={14} />
                <span>Contacter</span>
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
