import React, { useState } from 'react'
import {
  CiscoRouterIcon,
  CiscoSwitchIcon,
  CiscoServerIcon,
  CiscoPCIcon,
  CiscoLaptopIcon,
  CiscoCloudIcon,
  CiscoSmartDeviceIcon,
  CopperCableIcon,
  SerialCableIcon,
  FiberCableIcon,
  SimplePduIcon
} from './CiscoIcons'
import { TECH_STACK, NETWORK_DEVICES, NETWORK_LINKS } from '../data/networkData'

const DEVICE_PALETTES = {
  network: [
    { key: 'router', label: 'ISR 2911', sub: 'Core', Icon: CiscoRouterIcon, iconSize: 24 },
    { key: 'switch', label: 'Catalyst L2/L3', sub: '3560 / 2960', Icon: CiscoSwitchIcon, iconSize: 24 },
    { key: 'cloud', label: 'Cloud-PT', sub: 'WAN Public', Icon: CiscoCloudIcon, iconSize: 24 }
  ],
  end: [
    { key: 'server', label: 'Server-PT', sub: 'Projets & Lab', Icon: CiscoServerIcon, iconSize: 22 },
    { key: 'pc', label: 'Workstation', sub: 'BUT & Parcours', Icon: CiscoPCIcon, iconSize: 22 },
    { key: 'laptop', label: 'Laptop-PT', sub: 'Projets Perso', Icon: CiscoLaptopIcon, iconSize: 22 },
    { key: 'mobile', label: 'SmartDevice', sub: 'Sport / IoT', Icon: CiscoSmartDeviceIcon, iconSize: 22 }
  ],
  connections: [
    { key: 'copper', label: 'Cuivre Droit', sub: 'Ethernet 1G', Icon: CopperCableIcon, iconSize: 20 },
    { key: 'serial', label: 'Trunk 802.1Q', sub: 'L3 Core', Icon: SerialCableIcon, iconSize: 20 },
    { key: 'fiber', label: 'Fibre Optique', sub: 'Uplink WAN', Icon: FiberCableIcon, iconSize: 20 }
  ]
}

const DEVICE_COUNTS = NETWORK_DEVICES.reduce((acc, device) => {
  acc[device.category] = (acc[device.category] || 0) + 1
  return acc
}, {})

const LINK_COUNTS = NETWORK_LINKS.reduce((acc, link) => {
  acc[link.type] = (acc[link.type] || 0) + 1
  return acc
}, {})

export function BottomDeviceShelf({
  resolvedTheme = 'light',
  highlightedFilter,
  onToggleHighlight,
  onTriggerPing,
  isSimulationMode,
  setIsSimulationMode,
  pduLogs,
  onClearPduLogs
}) {
  const [selectedCategory, setSelectedCategory] = useState('network')
  const isDark = resolvedTheme !== 'light'
  const isMidnight = resolvedTheme === 'midnight'

  const getCountForKey = (category, key) =>
    category === 'connections' ? (LINK_COUNTS[key] || 0) : (DEVICE_COUNTS[key] || 0)

  const panelBg = isMidnight
    ? 'bg-[#071728] border-[#183a5c]'
    : isDark
      ? 'bg-[#111a29] border-[#25344b]'
      : 'bg-[#e9eff4] border-[#c1cfd9]'

  const centerBg = isMidnight
    ? 'bg-[#051220] border-[#183a5c]'
    : isDark
      ? 'bg-[#0d1522] border-[#25344b]'
      : 'bg-[#f1f5f9] border-[#c1cfd9]'

  const cardIdle = isMidnight
    ? 'bg-[#0b2136] border-[#1c4266] hover:border-sky-400 text-sky-100'
    : isDark
      ? 'bg-[#162235] border-[#2a3b56] hover:border-sky-400 text-slate-100'
      : 'bg-white border-slate-300/90 hover:border-sky-500 text-slate-800'

  const cardActive = isMidnight
    ? 'bg-[#103252] border-sky-400 ring-1 ring-sky-400/40 text-white'
    : isDark
      ? 'bg-sky-500/15 border-sky-400 ring-1 ring-sky-400/40 text-white'
      : 'bg-sky-50 border-[#005073] ring-1 ring-[#005073]/40 text-slate-900'

  return (
    <footer
      className={`border-t flex flex-col select-none text-xs shrink-0 h-[126px] transition-colors duration-200 ${
        isMidnight
          ? 'bg-[#061423] border-[#183a5c] text-sky-100'
          : isDark
            ? 'bg-[#0f1726] border-[#25344b] text-slate-200'
            : 'bg-[#e3eaf0] border-[#b8c6d2] text-slate-800'
      }`}
    >
      {/* MAIN 3-PANEL CISCO PACKET TRACER DOCK */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* 1. LEFT PANEL: CATEGORY SELECTOR */}
        <div className={`border-r px-2 py-1.5 flex flex-col justify-between shrink-0 w-[184px] ${panelBg}`}>
          <div className="flex items-center justify-between px-0.5">
            <span className={`text-[9.5px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Inventaire PT
            </span>
            {highlightedFilter && (
              <button
                type="button"
                onClick={() => onToggleHighlight(null)}
                className={`text-[9px] font-semibold hover:underline cursor-pointer ${
                  isDark ? 'text-sky-400' : 'text-[#005073]'
                }`}
              >
                Tout voir
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-1">
            {[
              { id: 'network', label: 'Réseau', title: 'Routeurs, Commutateurs et WAN', icon: <CiscoRouterIcon size={21} /> },
              { id: 'end', label: 'Terminaux', title: 'Serveurs, Postes et Terminaux', icon: <CiscoServerIcon size={20} /> },
              { id: 'connections', label: 'Liaisons', title: 'Câbles Cuivre, Trunk et Fibre', icon: <CopperCableIcon size={18} /> }
            ].map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`p-1 rounded flex flex-col items-center justify-center border transition-all cursor-pointer h-[48px] ${
                  selectedCategory === cat.id
                    ? isDark
                      ? 'bg-[#1a2c44] border-sky-400 text-sky-300 font-semibold'
                      : 'bg-white border-[#005073] shadow-2xs text-[#005073] font-semibold'
                    : isDark
                      ? 'bg-[#0e1a2b] hover:bg-[#16263d] border-[#25344b] text-slate-400'
                      : 'bg-[#f4f7fa] hover:bg-white border-slate-300 text-slate-600'
                }`}
                title={cat.title}
              >
                {cat.icon}
                <span className="text-[9px] mt-0.5">{cat.label}</span>
              </button>
            ))}
          </div>

          <div className={`text-[9px] px-0.5 truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Cliquez un modèle pour filtrer
          </div>
        </div>

        {/* 2. CENTER PANEL: SUB-MODELS PALETTE */}
        <div className={`flex-1 border-r px-2.5 py-1.5 flex items-center gap-2 overflow-x-auto ${centerBg}`}>
          {DEVICE_PALETTES[selectedCategory].map(item => {
            const filterType = selectedCategory === 'connections' ? 'link' : 'device'
            const isActive =
              highlightedFilter?.type === filterType && highlightedFilter?.value === item.key
            const count = getCountForKey(selectedCategory, item.key)

            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  onToggleHighlight(isActive ? null : { type: filterType, value: item.key })
                }
                className={`relative flex flex-col items-center justify-center px-2 py-1 rounded-md border transition-all cursor-pointer shrink-0 w-[94px] h-[72px] ${
                  isActive ? cardActive : cardIdle
                }`}
                title={`Mettre en surbrillance : ${item.label} (${count} actif${count > 1 ? 's' : ''})`}
              >
                <span
                  className={`absolute top-1 right-1 text-[8.5px] font-mono font-bold px-1 rounded border ${
                    isDark
                      ? 'bg-slate-900/80 text-sky-300 border-slate-700'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {count}
                </span>
                <item.Icon size={item.iconSize} />
                <span className="text-[9.5px] font-bold mt-1 leading-none">{item.label}</span>
                <span className={`text-[8.5px] leading-tight mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {item.sub}
                </span>
              </button>
            )
          })}
        </div>

        {/* 3. RIGHT PANEL: REALTIME / SIMULATION & LIVE PDU EVENT TABLE */}
        <div className={`px-2 py-1.5 flex flex-col justify-between shrink-0 w-[320px] sm:w-[350px] ${panelBg}`}>
          <div className={`flex items-center justify-between gap-1 pb-1 border-b ${isDark ? 'border-slate-700/80' : 'border-slate-300/80'}`}>
            <div className={`flex items-center p-0.5 rounded ${isDark ? 'bg-slate-900/80' : 'bg-slate-200/90'}`}>
              <button
                type="button"
                onClick={() => setIsSimulationMode(false)}
                className={`px-2 py-0.5 rounded-xs text-[9.5px] font-semibold transition-colors cursor-pointer ${
                  !isSimulationMode
                    ? 'bg-[#005073] text-white shadow-2xs'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Temps Réel
              </button>
              <button
                type="button"
                onClick={() => setIsSimulationMode(true)}
                className={`px-2 py-0.5 rounded-xs text-[9.5px] font-semibold transition-colors cursor-pointer ${
                  isSimulationMode
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Simulation
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onTriggerPing}
                className="px-2 py-0.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[9.5px] font-semibold rounded flex items-center gap-1 shadow-2xs cursor-pointer transition-colors"
                title="Envoyer un paquet ICMP Echo"
              >
                <SimplePduIcon size={11} />
                <span>Ping PDU</span>
              </button>
              <button
                type="button"
                onClick={onClearPduLogs}
                className={`px-1.5 py-0.5 border text-[9px] font-semibold rounded cursor-pointer ${
                  isDark
                    ? 'bg-[#172338] hover:bg-[#1f304d] text-slate-300 border-slate-700'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-300'
                }`}
                title="Vider le journal PDU"
              >
                RAZ
              </button>
            </div>
          </div>

          <div
            className={`overflow-y-auto rounded border font-mono text-[9px] mt-1 h-[54px] ${
              isDark
                ? 'bg-[#09111c] border-slate-700/80 text-slate-200'
                : 'bg-white border-slate-300 text-slate-700'
            }`}
          >
            <table className="w-full text-left border-collapse">
              <thead
                className={`border-b sticky top-0 ${
                  isDark
                    ? 'bg-[#111d2e] border-slate-700 text-slate-400'
                    : 'bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                <tr>
                  <th className="px-1.5 py-0.5 font-semibold">Statut</th>
                  <th className="px-1.5 py-0.5 font-semibold">Source</th>
                  <th className="px-1.5 py-0.5 font-semibold">Dest.</th>
                  <th className="px-1.5 py-0.5 font-semibold">Proto</th>
                </tr>
              </thead>
              <tbody className={isDark ? 'divide-y divide-slate-800' : 'divide-y divide-slate-100'}>
                {pduLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-2 py-2 text-center text-slate-400 font-sans">
                      Aucun paquet capturé. Utilisez Simple PDU ou Ping.
                    </td>
                  </tr>
                ) : (
                  pduLogs.map(log => (
                    <tr key={log.id} className={isDark ? 'hover:bg-sky-500/10' : 'hover:bg-sky-50/70'}>
                      <td className={`px-1.5 py-0.5 font-semibold whitespace-nowrap ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 align-middle"></span>
                        {log.status}
                      </td>
                      <td className="px-1.5 py-0.5 truncate max-w-[82px]" title={log.source}>
                        {log.source}
                      </td>
                      <td className="px-1.5 py-0.5 truncate max-w-[82px]" title={log.dest}>
                        {log.dest}
                      </td>
                      <td className={`px-1.5 py-0.5 font-bold whitespace-nowrap ${isDark ? 'text-sky-400' : 'text-[#005073]'}`}>
                        {log.type}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* COMPACT BOTTOM STATUS BAR */}
      <div
        className={`border-t px-3 h-[24px] flex items-center justify-between text-[10px] shrink-0 ${
          isMidnight
            ? 'bg-[#04101c] border-[#153352] text-sky-200/80'
            : isDark
              ? 'bg-[#0b1220] border-[#223047] text-slate-400'
              : 'bg-[#d7e2ec] border-[#bccad6] text-slate-600'
        }`}
      >
        <div className="flex items-center gap-2.5 overflow-hidden">
          <span className={`font-bold uppercase tracking-wider text-[9px] shrink-0 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Stack :
          </span>
          <div className="flex items-center gap-2.5 overflow-hidden">
            {TECH_STACK.map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1 shrink-0"
                title={`${tech.name} — ${tech.desc}`}
              >
                <span className={isDark ? 'bg-white/90 px-0.5 rounded-xs flex items-center' : 'flex items-center'}>
                  <img
                    src={tech.logo}
                    alt={tech.name}
                    className="pt-stack-icon"
                    style={{ height: '13px', maxHeight: '13px', width: 'auto', objectFit: 'contain' }}
                  />
                </span>
                <span className={`hidden xl:inline text-[9.5px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="font-mono text-[9.5px] shrink-0 flex items-center gap-2">
          <span className="hidden sm:inline">{NETWORK_DEVICES.length} nœuds</span>
          <span className="hidden sm:inline opacity-50">•</span>
          <span>{NETWORK_LINKS.length} liaisons Up/Up</span>
          <span className="opacity-50">•</span>
          <span className={`font-semibold ${isDark ? 'text-sky-400' : 'text-[#005073]'}`}>GW 10.0.0.1</span>
        </div>
      </div>
    </footer>
  )
}
