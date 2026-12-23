import React, { useState, useEffect, useRef } from 'react'
import { createInitialCliBanner, executeIosCommand } from '../utils/iosCli'

const CLI_LINE_CLASSES = {
  system: 'text-slate-400 whitespace-pre-wrap',
  prompt: 'text-sky-400 font-bold pt-1',
  highlight: 'text-amber-200 whitespace-pre-wrap leading-relaxed',
  config: 'text-emerald-400 whitespace-pre-wrap',
  success: 'text-emerald-400 whitespace-pre-wrap',
  error: 'text-red-400',
  info: 'text-sky-300 whitespace-pre-wrap'
}

export function DeviceCliTab({ device, projectData, competenceData, connectedLinks, summaryText }) {
  const [cliHistory, setCliHistory] = useState([])
  const [cliInput, setCliInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalEndRef = useRef(null)

  useEffect(() => {
    setCliHistory(createInitialCliBanner(device, { projectData, competenceData }))
    setCliInput('')
    setHistoryIndex(-1)
  }, [device, projectData, competenceData])

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [cliHistory])

  const runCommand = (cmdStr) => {
    const rawCmd = (cmdStr ?? cliInput).trim()
    if (!rawCmd) return

    setCmdHistory(prev => [rawCmd, ...prev.slice(0, 19)])
    setHistoryIndex(-1)

    const result = executeIosCommand(rawCmd, device, {
      projectData,
      connectedLinks,
      summaryText
    })

    setCliHistory(prev => (result.clear ? [] : [...prev, ...result.entries].slice(-100)))
    setCliInput('')
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      runCommand()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (cmdHistory.length === 0) return
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1)
      setHistoryIndex(nextIndex)
      setCliInput(cmdHistory[nextIndex])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex <= 0) {
        setHistoryIndex(-1)
        setCliInput('')
      } else {
        const nextIndex = historyIndex - 1
        setHistoryIndex(nextIndex)
        setCliInput(cmdHistory[nextIndex])
      }
    }
  }

  const quickCommands = [
    { label: 'sh run', cmd: 'show running-config', cls: 'text-sky-300' },
    { label: 'show info', cmd: 'show info', cls: 'text-amber-300' },
    { label: 'sh ip int', cmd: 'show ip int brief', cls: 'text-emerald-300' },
    { label: 'sh vlan', cmd: 'show vlan brief', cls: 'text-violet-300' },
    { label: 'sh ip route', cmd: 'show ip route', cls: 'text-cyan-300' },
    { label: 'ping gw', cmd: `ping ${device.gateway}`, cls: 'text-teal-300' }
  ]

  return (
    <div className="flex flex-col h-[370px] bg-[#0b111a] rounded-lg border border-slate-700 overflow-hidden text-xs shadow-inner">
      {/* Quick Commands Bar */}
      <div className="bg-[#131d2b] border-b border-slate-700/80 px-2.5 py-1.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] text-slate-400 font-mono mr-1">Commandes :</span>
        {quickCommands.map(btn => (
          <button
            key={btn.label}
            type="button"
            onClick={() => runCommand(btn.cmd)}
            className={`px-2 py-0.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 ${btn.cls} rounded text-[10.5px] font-mono cursor-pointer transition-colors`}
          >
            {btn.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => runCommand('clear')}
          className="ml-auto px-2 py-0.5 bg-slate-900 hover:bg-red-950 border border-slate-700 text-slate-300 rounded text-[10.5px] font-mono cursor-pointer"
        >
          clear
        </button>
      </div>

      {/* Terminal Output */}
      <div className="flex-1 p-3.5 overflow-y-auto font-cli space-y-1.5 text-[11.5px] select-text">
        {cliHistory.map((item, idx) => (
          <div key={idx} className={`${CLI_LINE_CLASSES[item.type] || 'text-slate-300'} leading-snug`}>
            {item.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Command Prompt Input */}
      <div className="bg-[#070b12] border-t border-slate-800 px-3 py-2 flex items-center gap-2 font-cli text-sky-300">
        <span className="font-bold select-none shrink-0">{device.name}#</span>
        <input
          type="text"
          value={cliInput}
          maxLength={120}
          onChange={(e) => setCliInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Entrez une commande IOS (ex: show run, show vlan, ping 10.0.0.1)..."
          className="flex-1 bg-transparent border-none outline-none text-emerald-300 font-cli placeholder-slate-600 text-xs"
          autoFocus
        />
      </div>
    </div>
  )
}
