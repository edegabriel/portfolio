import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import {
  CiscoRouterIcon,
  CiscoSwitchIcon,
  CiscoServerIcon,
  CiscoPCIcon,
  CiscoLaptopIcon,
  CiscoCloudIcon,
  CiscoSmartDeviceIcon,
  SimplePduIcon
} from './CiscoIcons'
import { IconMaximize, IconActivity, IconLayers, IconClose } from './UiIcons'
import {
  NETWORK_DEVICES,
  NETWORK_LINKS,
  TOPOLOGY_ZONES,
  TOPOLOGY_DIMENSIONS,
  PROFILE
} from '../data/networkData'
import { DEVICE_ZONE_ID, findShortestLinkPath } from '../utils/topology'
import { getThemeStyles } from '../utils/themeClasses'

const TOPOLOGY_WIDTH = TOPOLOGY_DIMENSIONS.width
const TOPOLOGY_HEIGHT = TOPOLOGY_DIMENSIONS.height

function renderDeviceIcon(device) {
  switch (device.category) {
    case 'router':
      return <CiscoRouterIcon size={46} className="drop-shadow-xs" />
    case 'switch':
      return <CiscoSwitchIcon size={46} className="drop-shadow-xs" />
    case 'server':
      return <CiscoServerIcon size={42} className="drop-shadow-xs" />
    case 'pc':
      return <CiscoPCIcon size={42} className="drop-shadow-xs" />
    case 'laptop':
      return <CiscoLaptopIcon size={42} className="drop-shadow-xs" />
    case 'cloud':
      return <CiscoCloudIcon size={50} className="drop-shadow-xs" />
    case 'mobile':
      return <CiscoSmartDeviceIcon size={40} className="drop-shadow-xs" />
    default:
      return <CiscoRouterIcon size={44} />
  }
}

export function LogicalWorkspace({
  zoom,
  setZoom,
  fitSignal,
  onSelectDevice,
  resolvedTheme = 'light',
  isPduToolActive,
  setIsPduToolActive,
  activePingAnimation,
  onTriggerPing,
  isSimulationMode,
  highlightedFilter,
  onRecordPdu
}) {
  const theme = getThemeStyles(resolvedTheme)
  const { isDark: isDarkMode, isMidnight, gridClass } = theme

  const [hoveredDevice, setHoveredDevice] = useState(null)
  const [panning, setPanning] = useState(false)
  const [panOffset, setPanOffset] = useState({ x: 24, y: 16 })
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [zoneOffsets, setZoneOffsets] = useState({})
  const [draggingZone, setDraggingZone] = useState(null)
  const [pduSource, setPduSource] = useState(null)
  const [activePduTrace, setActivePduTrace] = useState(null)
  const [showLegend, setShowLegend] = useState(true)
  const containerRef = useRef(null)
  const pduTimerRef = useRef(null)

  // Clean up pending PDU animation timer on unmount
  useEffect(() => {
    return () => {
      if (pduTimerRef.current) clearTimeout(pduTimerRef.current)
    }
  }, [])

  // Fit topology comfortably to viewport
  const fitToViewport = useCallback((resetZones = false) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const scaleX = (rect.width - 36) / TOPOLOGY_WIDTH
    const scaleY = (rect.height - 28) / TOPOLOGY_HEIGHT
    const fittedZoom = Math.min(Math.max(Number(Math.min(scaleX, scaleY, 1.08).toFixed(2)), 0.55), 1.2)
    const idealX = Math.max((rect.width - TOPOLOGY_WIDTH * fittedZoom) / 2, 16)
    const idealY = Math.max((rect.height - TOPOLOGY_HEIGHT * fittedZoom) / 2, 12)

    if (resetZones) setZoneOffsets({})
    setZoom(fittedZoom)
    setPanOffset({ x: idealX, y: idealY })
  }, [setZoom])

  useEffect(() => {
    fitToViewport(false)
  }, [fitToViewport])

  useEffect(() => {
    if (fitSignal > 0) fitToViewport(true)
  }, [fitSignal, fitToViewport])

  useEffect(() => {
    if (!isPduToolActive) setPduSource(null)
  }, [isPduToolActive])

  // Non-passive wheel listener so Ctrl/Meta+Wheel zooms canvas instead of the browser page
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onWheel = (event) => {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault()
        const delta = event.deltaY > 0 ? -0.08 : 0.08
        setZoom(prev => Math.min(Math.max(Number((prev + delta).toFixed(2)), 0.5), 1.65))
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [setZoom])

  // Precompute all device positions & centers in O(N) only when zoneOffsets change
  const { devicePositions, deviceCenters } = useMemo(() => {
    const positions = new Map()
    const centers = new Map()
    for (const device of NETWORK_DEVICES) {
      const zoneId = DEVICE_ZONE_ID.get(device.id)
      const offset = (zoneId && zoneOffsets[zoneId]) || { x: 0, y: 0 }
      const x = device.x + offset.x
      const y = device.y + offset.y
      positions.set(device.id, { x, y })
      centers.set(device.id, { x: x + 28, y: y + 24 })
    }
    return { devicePositions: positions, deviceCenters: centers }
  }, [zoneOffsets])

  // Fast O(1) lookup set for active PDU trace link IDs
  const activeTraceLinkIds = useMemo(
    () => new Set(activePduTrace?.path?.map(step => step.link.id) || []),
    [activePduTrace]
  )

  // Pan handlers
  const handleMouseDown = (event) => {
    if (
      event.target.closest('.pt-device-node') ||
      event.target.closest('.pt-control-btn') ||
      event.target.closest('.pt-hud-panel')
    ) {
      return
    }
    setPanning(true)
    setDragStart({ x: event.clientX - panOffset.x, y: event.clientY - panOffset.y })
  }

  const handleMouseMove = (event) => {
    if (draggingZone) {
      const deltaX = (event.clientX - draggingZone.startX) / zoom
      const deltaY = (event.clientY - draggingZone.startY) / zoom
      setZoneOffsets(previous => ({
        ...previous,
        [draggingZone.id]: {
          x: draggingZone.originX + deltaX,
          y: draggingZone.originY + deltaY
        }
      }))
      return
    }

    if (!panning) return
    setPanOffset({
      x: event.clientX - dragStart.x,
      y: event.clientY - dragStart.y
    })
  }

  const handleMouseUp = () => {
    setDraggingZone(null)
    setPanning(false)
  }

  const handleZoneMouseDown = (event, zone) => {
    event.stopPropagation()
    const offset = zoneOffsets[zone.id] || { x: 0, y: 0 }
    setDraggingZone({
      id: zone.id,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y
    })
  }

  const handleDeviceClick = (device) => {
    if (isPduToolActive) {
      if (!pduSource) {
        setPduSource(device)
      } else if (pduSource.id === device.id) {
        setPduSource(null)
      } else {
        const path = findShortestLinkPath(pduSource.id, device.id)
        const traceId = Date.now()
        setActivePduTrace({ id: traceId, source: pduSource, dest: device, path })
        onRecordPdu?.({
          source: pduSource.name,
          dest: device.name,
          type: 'ICMP',
          status: 'Successful',
          time: `${(0.001 * Math.max(path.length, 1)).toFixed(3)}s`
        })
        setPduSource(null)
        setIsPduToolActive(false)
        if (pduTimerRef.current) clearTimeout(pduTimerRef.current)
        pduTimerRef.current = setTimeout(() => {
          setActivePduTrace(current => (current?.id === traceId ? null : current))
          pduTimerRef.current = null
        }, isSimulationMode ? 5500 : 3200)
      }
      return
    }
    onSelectDevice(device)
  }

  // Build SVG motion paths for active Simple PDU trace
  const pduMotionPaths = useMemo(() => {
    if (!activePduTrace?.path?.length) return null
    const forward = []
    activePduTrace.path.forEach((step, index) => {
      const fromId = step.reversed ? step.link.to : step.link.from
      const toId = step.reversed ? step.link.from : step.link.to
      const fromPt = deviceCenters.get(fromId) || { x: 0, y: 0 }
      const toPt = deviceCenters.get(toId) || { x: 0, y: 0 }
      if (index === 0) forward.push(`M ${fromPt.x} ${fromPt.y}`)
      forward.push(`L ${toPt.x} ${toPt.y}`)
    })

    const reply = []
    ;[...activePduTrace.path].reverse().forEach((step, index) => {
      const fromId = step.reversed ? step.link.from : step.link.to
      const toId = step.reversed ? step.link.to : step.link.from
      const fromPt = deviceCenters.get(fromId) || { x: 0, y: 0 }
      const toPt = deviceCenters.get(toId) || { x: 0, y: 0 }
      if (index === 0) reply.push(`M ${fromPt.x} ${fromPt.y}`)
      reply.push(`L ${toPt.x} ${toPt.y}`)
    })

    return {
      forwardPath: forward.join(' '),
      replyPath: reply.join(' '),
      dur: isSimulationMode ? 2.4 : 1.35
    }
  }, [activePduTrace, deviceCenters, isSimulationMode])

  const hoveredPos = hoveredDevice ? devicePositions.get(hoveredDevice.id) : null
  const tooltipLeft = hoveredPos
    ? hoveredPos.x > TOPOLOGY_WIDTH - 340
      ? Math.max(hoveredPos.x - 275, 16)
      : hoveredPos.x + 68
    : 0
  const tooltipTop = hoveredPos
    ? Math.min(Math.max(hoveredPos.y - 24, 16), TOPOLOGY_HEIGHT - 210)
    : 0

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`relative w-full h-full overflow-hidden select-none transition-colors duration-200 ${
        panning ? 'cursor-grabbing' : isPduToolActive ? 'cursor-crosshair' : 'cursor-grab'
      } ${gridClass}`}
    >
      {/* SIMPLE PDU MODE BANNER */}
      {isPduToolActive && (
        <div className="pt-hud-panel absolute top-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-[#0b2239]/95 text-white px-3.5 py-2 rounded-lg border border-sky-400/50 shadow-lg text-xs backdrop-blur-xs">
          <SimplePduIcon size={16} />
          <span>
            {!pduSource ? (
              <>
                <strong className="text-sky-300">Mode Simple PDU :</strong> cliquez sur l&apos;équipement source
              </>
            ) : (
              <>
                <strong className="text-emerald-300">Source : {pduSource.name}</strong> — cliquez sur la destination
              </>
            )}
          </span>
          <button
            type="button"
            onClick={() => {
              setPduSource(null)
              setIsPduToolActive(false)
            }}
            className="ml-1 p-0.5 rounded hover:bg-white/15 text-slate-300 hover:text-white cursor-pointer"
            title="Annuler le mode Simple PDU"
          >
            <IconClose size={14} />
          </button>
        </div>
      )}

      {/* TOP-LEFT EXECUTIVE NETWORK HUD / LEGEND */}
      <div className="pt-hud-panel absolute top-3 left-3 z-20">
        {showLegend ? (
          <div
            className={`w-[344px] max-w-[calc(100vw-24px)] rounded-lg border shadow-md backdrop-blur-xs text-xs overflow-hidden ${
              isMidnight
                ? 'bg-[#081b2e]/94 border-[#1d466d] text-sky-100'
                : isDarkMode
                  ? 'bg-[#121c2d]/94 border-[#25344b] text-slate-200'
                  : 'bg-white/95 border-slate-300/90 text-slate-700'
            }`}
          >
            <div className="bg-[#0b2239] text-white px-3 py-1.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-semibold text-xs">
                <IconLayers size={14} className="text-sky-400" />
                <span>Architecture Réseau</span>
              </div>
              <button
                type="button"
                onClick={() => setShowLegend(false)}
                className="text-slate-300 hover:text-white p-0.5 rounded cursor-pointer"
                title="Réduire la légende"
              >
                <IconClose size={13} />
              </button>
            </div>

            <div className="p-3 space-y-2">
              <div>
                <div className={`font-bold text-[12.5px] ${theme.title}`}>
                  {PROFILE.name}
                </div>
                <div className={`text-[11px] font-medium ${theme.accent}`}>
                  {PROFILE.title}
                </div>
              </div>

              <div className={`space-y-1.5 pt-2 border-t text-[10.5px] ${theme.divider}`}>
                {TOPOLOGY_ZONES.map(zone => (
                  <div key={zone.id} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-2 h-2 rounded-xs shrink-0"
                        style={{ backgroundColor: zone.color }}
                      />
                      <span className="font-medium whitespace-nowrap">
                        {zone.name}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[10px] shrink-0 ${
                        isDarkMode ? 'text-sky-300/85' : 'text-slate-500'
                      }`}
                    >
                      {zone.subnet.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>

              <div className={`pt-2 border-t text-[10px] leading-snug ${theme.divider} ${theme.muted}`}>
                Cliquez un équipement pour ouvrir sa fiche &amp; console IOS. Glissez un VLAN pour réorganiser.
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowLegend(true)}
            className={`pt-control-btn px-3 py-2 rounded-md border text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer ${
              isMidnight
                ? 'bg-[#081b2e]/95 border-[#1d466d] text-sky-100 hover:bg-[#0d253d]'
                : isDarkMode
                  ? 'bg-[#121c2d]/95 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white/95 border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <IconLayers size={14} className={isDarkMode ? 'text-sky-400' : 'text-[#005073]'} />
            <span>Architecture Réseau</span>
          </button>
        )}
      </div>

      {/* BOTTOM-LEFT QUICK CONTROLS */}
      <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => fitToViewport(true)}
          className={`pt-control-btn px-2.5 py-1.5 rounded-md border text-[11px] font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer ${
            isDarkMode
              ? 'bg-slate-900/90 border-slate-700 text-slate-200 hover:bg-slate-800'
              : 'bg-white/95 border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
          title="Réinitialiser la vue et recentrer les VLANs"
        >
          <IconMaximize size={13} />
          <span>Recentrer</span>
        </button>

        <button
          type="button"
          onClick={onTriggerPing}
          className="pt-control-btn bg-[#005073] hover:bg-[#003b57] text-white text-[11px] px-2.5 py-1.5 rounded-md border border-[#003b57] shadow-xs inline-flex items-center gap-1.5 font-semibold transition-colors cursor-pointer"
        >
          <IconActivity size={13} />
          <span>Ping Global</span>
        </button>
      </div>

      {/* ZOOMABLE & PANNABLE WORKSPACE CANVAS */}
      <div
        style={{
          transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
          transition: panning || draggingZone ? 'none' : 'transform 0.14s ease-out',
          width: `${TOPOLOGY_WIDTH}px`,
          height: `${TOPOLOGY_HEIGHT}px`,
          position: 'relative'
        }}
      >
        {/* SVG LAYER: ZONES, CABLES, PORT LEDS & PACKETS */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          width={TOPOLOGY_WIDTH}
          height={TOPOLOGY_HEIGHT}
        >
          {/* 1. VLAN SHADED ZONES */}
          {TOPOLOGY_ZONES.map(zone => {
            const offset = zoneOffsets[zone.id] || { x: 0, y: 0 }
            const zoneX = zone.x + offset.x
            const zoneY = zone.y + offset.y
            const headerWidth = Math.min(zone.name.length * 6.4 + 22, zone.width - 20)

            return (
              <g key={zone.id}>
                <rect
                  x={zoneX}
                  y={zoneY}
                  width={zone.width}
                  height={zone.height}
                  rx={10}
                  ry={10}
                  fill={zone.color}
                  fillOpacity={isDarkMode ? '0.11' : '0.045'}
                  stroke={zone.color}
                  strokeWidth="1.25"
                  strokeOpacity={isDarkMode ? '0.65' : '0.45'}
                  strokeDasharray="6 4"
                />

                <rect
                  x={zoneX + 10}
                  y={zoneY + 8}
                  width={headerWidth}
                  height={20}
                  rx={4}
                  fill={zone.color}
                  fillOpacity={isDarkMode ? '0.92' : '0.9'}
                />
                <text
                  x={zoneX + 18}
                  y={zoneY + 21.5}
                  fill="#ffffff"
                  fontSize="9.5"
                  fontFamily="Inter, sans-serif"
                  fontWeight="700"
                  letterSpacing="0.35"
                >
                  {zone.name}
                </text>

                <text
                  x={zoneX + zone.width - 12}
                  y={zoneY + zone.height - 9}
                  fill={zone.color}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                  textAnchor="end"
                  opacity={isDarkMode ? '0.95' : '0.85'}
                >
                  {zone.subnet}
                </text>

                <rect
                  x={zoneX}
                  y={zoneY}
                  width={zone.width}
                  height={zone.height}
                  rx={10}
                  fill="transparent"
                  style={{
                    pointerEvents: 'auto',
                    cursor: draggingZone?.id === zone.id ? 'grabbing' : 'grab'
                  }}
                  onMouseDown={(event) => handleZoneMouseDown(event, zone)}
                />
              </g>
            )
          })}

          {/* 2. NETWORK CABLES & LINK STATUS LEDS */}
          {NETWORK_LINKS.map(link => {
            const start = deviceCenters.get(link.from) || { x: 0, y: 0 }
            const end = deviceCenters.get(link.to) || { x: 0, y: 0 }
            const isSerial = link.type === 'serial'
            const isFiber = link.type === 'fiber'
            const highlighted =
              activeTraceLinkIds.has(link.id) ||
              (highlightedFilter?.type === 'link' && highlightedFilter.value === link.type)
            const dimmed = highlightedFilter?.type === 'link' && highlightedFilter.value !== link.type

            const dx = end.x - start.x
            const dy = end.y - start.y
            const len = Math.hypot(dx, dy) || 1
            const ledDist = Math.min(28, len * 0.24)
            const led1X = start.x + (dx / len) * ledDist
            const led1Y = start.y + (dy / len) * ledDist
            const led2X = end.x - (dx / len) * ledDist
            const led2Y = end.y - (dy / len) * ledDist

            const midX = (start.x + end.x) / 2
            const midY = (start.y + end.y) / 2
            const showLabel =
              link.label && (isFiber || isSerial || link.label.includes('Trunk') || link.label.includes('DUT'))

            return (
              <g key={link.id} opacity={dimmed ? 0.18 : 1}>
                {highlighted && (
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    stroke="#38bdf8"
                    strokeWidth={6}
                    strokeOpacity="0.35"
                    strokeLinecap="round"
                  />
                )}

                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke={highlighted ? '#0284c7' : link.color}
                  strokeWidth={highlighted ? 2.8 : isSerial ? 2.4 : 1.75}
                  strokeDasharray={isFiber ? '6 4' : 'none'}
                  strokeOpacity={isDarkMode ? 0.88 : 0.78}
                />

                <circle
                  cx={led1X}
                  cy={led1Y}
                  r="3.2"
                  fill="#22c55e"
                  stroke={isDarkMode ? '#052e16' : '#ffffff'}
                  strokeWidth="1"
                  className="animate-led"
                />
                <circle
                  cx={led2X}
                  cy={led2Y}
                  r="3.2"
                  fill="#22c55e"
                  stroke={isDarkMode ? '#052e16' : '#ffffff'}
                  strokeWidth="1"
                  className="animate-led"
                />

                {showLabel && (
                  <g>
                    <rect
                      x={midX - (link.label.length * 3.1 + 6)}
                      y={midY - 8}
                      width={link.label.length * 6.2 + 12}
                      height={14}
                      rx={3}
                      fill={isDarkMode ? '#0f172a' : '#ffffff'}
                      fillOpacity="0.92"
                      stroke={isDarkMode ? '#334155' : '#cbd5e1'}
                      strokeWidth="0.7"
                    />
                    <text
                      x={midX}
                      y={midY + 2}
                      fill={isDarkMode ? '#cbd5e1' : '#334155'}
                      fontSize="8"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {link.label}
                    </text>
                  </g>
                )}
              </g>
            )
          })}

          {/* 3. BROADCAST ICMP PING WAVE */}
          {activePingAnimation && NETWORK_LINKS.map((link, idx) => {
            const start = deviceCenters.get(link.from) || { x: 0, y: 0 }
            const end = deviceCenters.get(link.to) || { x: 0, y: 0 }
            const baseDur = isSimulationMode ? 2.6 : 1.35
            const animDuration = baseDur + (idx % 3) * 0.25

            return (
              <g key={`ping-${link.id}`}>
                <circle r="4.2" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.2">
                  <animateMotion
                    path={`M ${start.x} ${start.y} L ${end.x} ${end.y}`}
                    dur={`${animDuration}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                <circle r="3.4" fill="#22c55e" stroke="#ffffff" strokeWidth="1">
                  <animateMotion
                    path={`M ${end.x} ${end.y} L ${start.x} ${start.y}`}
                    dur={`${animDuration}s`}
                    begin={`${animDuration * 0.5}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            )
          })}

          {/* 4. POINT-TO-POINT SIMPLE PDU TRACE ANIMATION */}
          {pduMotionPaths && (
            <g key={activePduTrace.id}>
              <g>
                <rect x="-8" y="-6" width="16" height="12" rx="2" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.2" />
                <path d="M-7 -4 L0 1 L7 -4" fill="none" stroke="#ffffff" strokeWidth="1.1" />
                <animateMotion path={pduMotionPaths.forwardPath} dur={`${pduMotionPaths.dur}s`} fill="freeze" />
              </g>
              <g opacity="0">
                <animate attributeName="opacity" from="0" to="1" begin={`${pduMotionPaths.dur}s`} dur="0.05s" fill="freeze" />
                <rect x="-8" y="-6" width="16" height="12" rx="2" fill="#22c55e" stroke="#ffffff" strokeWidth="1.2" />
                <path d="M-7 -4 L0 1 L7 -4" fill="none" stroke="#ffffff" strokeWidth="1.1" />
                <animateMotion path={pduMotionPaths.replyPath} begin={`${pduMotionPaths.dur}s`} dur={`${pduMotionPaths.dur}s`} fill="freeze" />
              </g>
            </g>
          )}
        </svg>

        {/* 5. NETWORK DEVICE NODES */}
        {NETWORK_DEVICES.map(device => {
          const isHovered = hoveredDevice?.id === device.id
          const isOngoingProject = device.id === 'srv-uniliste'
          const isPduSelected = pduSource?.id === device.id
          const dimmed = highlightedFilter?.type === 'device' && highlightedFilter.value !== device.category
          const highlighted = highlightedFilter?.type === 'device' && highlightedFilter.value === device.category
          const pos = devicePositions.get(device.id) || { x: device.x, y: device.y }

          return (
            <div
              key={device.id}
              onClick={() => handleDeviceClick(device)}
              onMouseEnter={() => setHoveredDevice(device)}
              onMouseLeave={() => setHoveredDevice(null)}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                width: '56px',
                height: '56px'
              }}
              className={`pt-device-node absolute flex flex-col items-center justify-center cursor-pointer transition-all duration-150 ${
                isHovered ? 'scale-105 z-30' : 'z-10'
              } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
            >
              {(isHovered || isPduSelected || highlighted) && (
                <div
                  className={`absolute -inset-2 rounded-xl border pointer-events-none ${
                    isPduSelected
                      ? 'bg-emerald-400/20 border-emerald-400 ring-2 ring-emerald-400/40'
                      : 'bg-sky-400/15 border-sky-400/70'
                  }`}
                />
              )}

              {isOngoingProject && (
                <div className="absolute -top-4 px-1.5 py-0.5 rounded-full bg-emerald-600 text-white text-[7.5px] font-bold tracking-wider uppercase shadow-xs flex items-center gap-1 z-30 pointer-events-none whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  <span>EN COURS</span>
                </div>
              )}

              <div className="relative">{renderDeviceIcon(device)}</div>

              <div className="mt-0.5 flex flex-col items-center text-center pointer-events-none">
                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap border shadow-2xs ${
                    isDarkMode
                      ? 'bg-slate-900/95 text-slate-100 border-slate-700'
                      : 'bg-white/95 text-slate-800 border-slate-200/90'
                  }`}
                >
                  {device.name}
                </span>
                <span
                  className={`text-[8px] font-mono px-1 rounded whitespace-nowrap mt-0.5 ${
                    isDarkMode ? 'text-sky-300/90 bg-slate-900/80' : 'text-slate-500 bg-white/85'
                  }`}
                >
                  {device.ip}
                </span>
              </div>
            </div>
          )
        })}

        {/* 6. ACCURATELY POSITIONED CISCO HOVER TOOLTIP */}
        {hoveredDevice && (
          <div
            style={{
              left: `${tooltipLeft}px`,
              top: `${tooltipTop}px`
            }}
            className="absolute z-50 pointer-events-none w-[262px] bg-[#0b1929]/95 text-white p-3 rounded-lg shadow-2xl border border-sky-500/50 text-xs backdrop-blur-sm"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-700/80 pb-1.5 mb-2">
              <span className="font-mono font-bold text-sky-300 text-[11.5px] truncate">
                {hoveredDevice.name}
              </span>
              <span className="text-[9.5px] font-mono bg-sky-950 text-sky-300 px-1.5 py-0.5 rounded border border-sky-800/80 shrink-0">
                {hoveredDevice.model}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold text-white text-[12px] leading-snug">
                {hoveredDevice.title}
              </div>
              <div className="text-[10.5px] text-slate-400 leading-snug">
                {hoveredDevice.subtitle}
              </div>

              <div className="border-t border-slate-800 pt-1.5 mt-1.5 space-y-1 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">IPv4</span>
                  <span className="text-emerald-400 font-semibold">{hoveredDevice.ip}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">VLAN</span>
                  <span className="text-amber-300">{hoveredDevice.vlan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Interface</span>
                  <span className="text-emerald-400 inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Up / Up
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2 pt-1.5 border-t border-slate-700/80 text-[10px] text-sky-200/90 text-center">
              {isPduToolActive
                ? pduSource
                  ? `Cliquer pour envoyer un PDU vers ${hoveredDevice.name}`
                  : 'Cliquer pour définir comme source PDU'
                : 'Cliquer pour ouvrir la fiche & console Cisco IOS'}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
