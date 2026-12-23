import React, { useState, useRef, useEffect, useCallback } from 'react'
import { PacketTracerHeader } from './components/PacketTracerHeader'
import { LogicalWorkspace } from './components/LogicalWorkspace'
import { DocumentationView } from './components/DocumentationView'
import { BottomDeviceShelf } from './components/BottomDeviceShelf'
import { DeviceModal } from './components/DeviceModal'
import { HelpAboutModal } from './components/HelpAboutModal'
import { PdfViewerModal } from './components/PdfViewerModal'
import { useTheme } from './hooks/useTheme'
import { DEVICES_BY_ID } from './utils/topology'
import { NETWORK_DEVICES } from './data/networkData'

const INITIAL_PDU_LOGS = [
  { id: 1, status: 'Successful', source: 'PC-BUT-LIMOUSIN', dest: 'SRV-UNILISTE', type: 'HTTP', time: '0.002s' },
  { id: 2, status: 'Successful', source: 'SRV-ZABBIX', dest: 'R1-CORE-ENZO', type: 'SNMP', time: '0.001s' },
  { id: 3, status: 'Successful', source: 'SRV-NETADMIN', dest: 'SW-VLAN10-PROJETS', type: 'DHCP', time: '0.003s' },
  { id: 4, status: 'Successful', source: 'INTERNET-WAN', dest: 'SRV-PROJET-IMMO', type: 'TCP', time: '0.003s' }
]

export function App() {
  const { themeMode, setThemeMode, resolvedTheme } = useTheme()
  const [activeView, setActiveView] = useState('dossier') // 'dossier' | 'topology'
  const [zoom, setZoom] = useState(1)
  const [fitSignal, setFitSignal] = useState(0)
  const [selectedDevice, setSelectedDevice] = useState(null)
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isPduToolActive, setIsPduToolActive] = useState(false)
  const [activePingAnimation, setActivePingAnimation] = useState(false)
  const [isSimulationMode, setIsSimulationMode] = useState(false)
  const [highlightedFilter, setHighlightedFilter] = useState(null)
  const [pduLogs, setPduLogs] = useState(INITIAL_PDU_LOGS)
  const [documentToView, setDocumentToView] = useState(null)
  const pingTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (pingTimerRef.current) clearTimeout(pingTimerRef.current)
    }
  }, [])

  const recordPdu = useCallback((entry) => {
    setPduLogs(prev => [
      { id: Date.now() + Math.random(), ...entry },
      ...prev.slice(0, 14)
    ])
  }, [])

  const handleTriggerPing = useCallback(() => {
    setActivePingAnimation(true)
    recordPdu({
      status: 'Successful',
      source: 'R1-CORE-ENZO',
      dest: 'VLAN 10..40',
      type: 'ICMP',
      time: '0.002s'
    })
    if (pingTimerRef.current) clearTimeout(pingTimerRef.current)
    pingTimerRef.current = setTimeout(() => {
      setActivePingAnimation(false)
      pingTimerRef.current = null
    }, isSimulationMode ? 5200 : 3800)
  }, [isSimulationMode, recordPdu])

  const handleSelectCompetence = useCallback((competence) => {
    const dev =
      DEVICES_BY_ID.get(competence.nodeId) ||
      NETWORK_DEVICES.find(d => d.refId === competence.id)
    if (dev) setSelectedDevice(dev)
  }, [])

  const handleSelectProject = useCallback((project) => {
    const dev = DEVICES_BY_ID.get(project.nodeId)
    if (dev) setSelectedDevice(dev)
  }, [])

  const handleFitView = useCallback(() => setFitSignal(s => s + 1), [])
  const handleClearPduLogs = useCallback(() => setPduLogs([]), [])
  const handleOpenTopology = useCallback(() => setActiveView('topology'), [])

  return (
    <div
      data-theme={resolvedTheme}
      className="flex flex-col h-screen w-screen overflow-hidden transition-colors duration-200"
      style={{ backgroundColor: 'var(--pt-bg-app)', color: 'var(--pt-text-primary)' }}
    >
      {/* 1. CISCO PACKET TRACER TOP HEADER & TOOLBAR */}
      <PacketTracerHeader
        activeView={activeView}
        setActiveView={setActiveView}
        zoom={zoom}
        setZoom={setZoom}
        onFitView={handleFitView}
        onTriggerPing={handleTriggerPing}
        isPduToolActive={isPduToolActive}
        setIsPduToolActive={setIsPduToolActive}
        onOpenAbout={() => setIsAboutOpen(true)}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        resolvedTheme={resolvedTheme}
        isSimulationMode={isSimulationMode}
        onSelectDevice={setSelectedDevice}
      />

      {/* 2. MAIN WORKSPACE AREA */}
      <main className="flex-1 relative overflow-hidden">
        {activeView === 'topology' && (
          <LogicalWorkspace
            zoom={zoom}
            setZoom={setZoom}
            fitSignal={fitSignal}
            onSelectDevice={setSelectedDevice}
            resolvedTheme={resolvedTheme}
            isPduToolActive={isPduToolActive}
            setIsPduToolActive={setIsPduToolActive}
            activePingAnimation={activePingAnimation}
            onTriggerPing={handleTriggerPing}
            isSimulationMode={isSimulationMode}
            highlightedFilter={highlightedFilter}
            onRecordPdu={recordPdu}
          />
        )}

        {activeView === 'dossier' && (
          <DocumentationView
            resolvedTheme={resolvedTheme}
            onSelectProject={handleSelectProject}
            onSelectCompetence={handleSelectCompetence}
            onViewDocument={setDocumentToView}
            onOpenTopology={handleOpenTopology}
          />
        )}
      </main>

      {/* 3. PACKET TRACER BOTTOM DEVICE SHELF (Visible in topology view) */}
      {activeView === 'topology' && (
        <BottomDeviceShelf
          resolvedTheme={resolvedTheme}
          highlightedFilter={highlightedFilter}
          onToggleHighlight={setHighlightedFilter}
          onTriggerPing={handleTriggerPing}
          isSimulationMode={isSimulationMode}
          setIsSimulationMode={setIsSimulationMode}
          pduLogs={pduLogs}
          onClearPduLogs={handleClearPduLogs}
        />
      )}

      {/* 4. MODALS */}
      {selectedDevice && (
        <DeviceModal
          device={selectedDevice}
          resolvedTheme={resolvedTheme}
          onClose={() => setSelectedDevice(null)}
          onSelectCompetence={handleSelectCompetence}
          onViewDocument={setDocumentToView}
        />
      )}

      {isAboutOpen && (
        <HelpAboutModal
          resolvedTheme={resolvedTheme}
          onClose={() => setIsAboutOpen(false)}
        />
      )}

      {documentToView && (
        <PdfViewerModal
          doc={documentToView}
          resolvedTheme={resolvedTheme}
          onClose={() => setDocumentToView(null)}
        />
      )}
    </div>
  )
}

export default App
