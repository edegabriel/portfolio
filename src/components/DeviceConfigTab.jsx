import React from 'react'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { IconCopy, IconCheck } from './UiIcons'

export function DeviceConfigTab({ device, connectedLinks, theme }) {
  const { copied, copy } = useCopyToClipboard(1800)

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className={`border rounded-lg p-3.5 space-y-2 ${theme.panel}`}>
          <h4 className={`font-bold text-[11px] uppercase tracking-wider ${theme.accent}`}>
            Paramètres Généraux
          </h4>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="flex justify-between">
              <span className={theme.muted}>Hostname</span>
              <span className={`font-bold ${theme.title}`}>{device.name}</span>
            </div>
            <div className="flex justify-between">
              <span className={theme.muted}>Modèle</span>
              <span className={theme.body}>{device.model}</span>
            </div>
            <div className="flex justify-between">
              <span className={theme.muted}>Segment</span>
              <span className={`font-semibold ${theme.accent}`}>{device.vlan}</span>
            </div>
            <div className="flex justify-between">
              <span className={theme.muted}>Statut</span>
              <span className={`font-bold ${theme.statusGreen}`}>UP / UP</span>
            </div>
          </div>
        </div>

        <div className={`border rounded-lg p-3.5 space-y-2 ${theme.panel}`}>
          <div className="flex items-center justify-between">
            <h4 className={`font-bold text-[11px] uppercase tracking-wider ${theme.accent}`}>
              Adressage IPv4
            </h4>
            <button
              type="button"
              onClick={() => copy(device.ip)}
              className={`text-[10.5px] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer ${theme.accent}`}
            >
              {copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
              <span>{copied ? 'Copié' : 'Copier IP'}</span>
            </button>
          </div>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="flex justify-between">
              <span className={theme.muted}>Adresse IP</span>
              <span className={`font-bold ${theme.statusGreen}`}>{device.ip}</span>
            </div>
            <div className="flex justify-between">
              <span className={theme.muted}>Masque</span>
              <span className={theme.body}>{device.mask}</span>
            </div>
            <div className="flex justify-between">
              <span className={theme.muted}>Passerelle</span>
              <span className={theme.body}>{device.gateway}</span>
            </div>
            <div className="flex justify-between">
              <span className={theme.muted}>Adresse MAC</span>
              <span className={theme.body}>{device.mac}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Connected Interfaces Table */}
      <div className={`border rounded-lg overflow-hidden ${theme.divider}`}>
        <div className={`px-3.5 py-2 border-b font-bold text-[11px] uppercase tracking-wider ${theme.tableHead}`}>
          Interfaces &amp; Voisins CDP ({connectedLinks.length})
        </div>
        <table className="w-full text-left font-mono text-[11px]">
          <thead className={`border-b ${theme.tableSubHead}`}>
            <tr>
              <th className="px-3.5 py-2">Port local</th>
              <th className="px-3.5 py-2">Équipement voisin</th>
              <th className="px-3.5 py-2">Port distant</th>
              <th className="px-3.5 py-2">Média</th>
              <th className="px-3.5 py-2">État</th>
            </tr>
          </thead>
          <tbody className={theme.tableDivider}>
            {connectedLinks.map(link => (
              <tr key={link.id} className={theme.tableRowHover}>
                <td className={`px-3.5 py-2 font-bold ${theme.accent}`}>{link.localPort}</td>
                <td className={`px-3.5 py-2 ${theme.title}`}>
                  {link.neighborName}{' '}
                  <span className={theme.muted}>({link.neighborIp})</span>
                </td>
                <td className={`px-3.5 py-2 ${theme.body}`}>{link.remotePort}</td>
                <td className={`px-3.5 py-2 capitalize ${theme.body}`}>{link.type}</td>
                <td className={`px-3.5 py-2 font-semibold ${theme.statusGreen}`}>Up/Up</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
