import React, { useState, useEffect, useMemo } from 'react'
import { PROFILE, COMPETENCES } from '../data/networkData'
import { getThemeStyles } from '../utils/themeClasses'
import { getDeviceDetails } from '../utils/topology'
import { buildDeviceSummary } from '../utils/iosCli'
import { ModalShell } from './ModalShell'
import { DeviceCliTab } from './DeviceCliTab'
import { DeviceConfigTab } from './DeviceConfigTab'
import { SkillLevelMeter } from './SkillLevelMeter'
import {
  IconFileText,
  IconSliders,
  IconTerminal,
  IconGitHub,
  IconExternalLink,
  IconMail
} from './UiIcons'

const TABS = [
  { id: 'dossier', label: 'Fiche & Livrables', icon: IconFileText },
  { id: 'config', label: 'Config & Interfaces', icon: IconSliders },
  { id: 'cli', label: 'Console IOS (CLI)', icon: IconTerminal }
]

export function DeviceModal({
  device,
  resolvedTheme = 'light',
  onClose,
  onSelectCompetence,
  onViewDocument
}) {
  const [activeTab, setActiveTab] = useState('dossier')
  const theme = getThemeStyles(resolvedTheme)

  useEffect(() => {
    setActiveTab('dossier')
  }, [device])

  const details = useMemo(() => getDeviceDetails(device), [device])
  const { projectData, competenceData, parcoursData, loisirsForNode, connectedLinks } = details

  const summaryText = useMemo(
    () => (device ? buildDeviceSummary(device, details) : ''),
    [device, details]
  )

  const linkedSkills = useMemo(
    () => (projectData ? COMPETENCES.filter(c => projectData.skillIds.includes(c.id)) : []),
    [projectData]
  )

  if (!device) return null

  return (
    <ModalShell
      resolvedTheme={resolvedTheme}
      onClose={onClose}
      ariaLabel={`Configuration de ${device.name}`}
      titleContent={
        <>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_6px_#34d399]" />
          <span className="font-mono font-bold text-sky-200 shrink-0">{device.name}</span>
          <span className="text-sky-300/50 hidden sm:inline">•</span>
          <span className="text-white font-medium truncate hidden sm:inline">{device.title}</span>
          <span className="text-[10px] font-mono bg-white/15 px-1.5 py-0.5 rounded text-sky-100 shrink-0">
            {device.model}
          </span>
        </>
      }
      footerLeft={
        <div className="font-mono text-[11px] truncate">
          IP : {device.ip} &bull; MAC : {device.mac}
        </div>
      }
    >
      {/* Packet Tracer Device Tabs */}
      <div className={`flex items-center justify-between gap-2 px-4 pt-2 border-b shrink-0 ${theme.modalChrome}`}>
        <div className="flex items-center gap-1 text-xs font-semibold" role="tablist">
          {TABS.map(tab => {
            const TabIcon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-t-md inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? `${theme.modalBody} ${theme.accent} border-t-2 ${
                        theme.isDark ? 'border-t-sky-400' : 'border-t-[#005073]'
                      } border-x ${theme.divider} -mb-px`
                    : theme.isDark
                      ? 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <TabIcon size={14} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <span className={`hidden sm:inline text-[10.5px] font-mono pb-1.5 ${theme.muted}`}>
          {device.vlan}
        </span>
      </div>

      {/* Tab Body */}
      <div className={`flex-1 overflow-y-auto p-5 min-h-[380px] ${theme.modalBody}`}>
        {activeTab === 'dossier' && (
          <div className="space-y-4 text-xs">
            {/* Project Node */}
            {projectData && (
              <div className="space-y-4">
                <div className={`flex flex-wrap items-start justify-between gap-2 pb-3 border-b ${theme.divider}`}>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`font-mono font-bold px-2 py-0.5 rounded border ${theme.badgeSky}`}>
                        {projectData.code}
                      </span>
                      {projectData.roles.map((r, i) => (
                        <span key={i} className={`px-2 py-0.5 rounded font-medium border ${theme.pill}`}>
                          {r}
                        </span>
                      ))}
                    </div>
                    <h3 className={`text-base font-bold ${theme.title}`}>{projectData.title}</h3>
                    <p className={`text-xs font-medium mt-0.5 ${theme.accent}`}>{projectData.subtitle}</p>
                  </div>
                  <span
                    className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full ${
                      projectData.status === 'En cours'
                        ? 'bg-emerald-600 text-white'
                        : `border ${theme.pill}`
                    }`}
                  >
                    {projectData.status}
                  </span>
                </div>

                <p className={`text-[13px] leading-relaxed ${theme.body}`}>
                  {projectData.context} {projectData.description}
                </p>

                {projectData.sections && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {projectData.sections.map((section, idx) => (
                      <div key={idx} className={`border rounded-lg p-3.5 space-y-2 ${theme.panel}`}>
                        <h4 className={`font-bold text-[11px] uppercase tracking-wide ${theme.accent}`}>
                          {section.heading}
                        </h4>
                        <ul className={`space-y-1.5 leading-relaxed ${theme.body}`}>
                          {section.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {linkedSkills.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className={`text-[11px] font-semibold mr-1 ${theme.muted}`}>Compétences BUT :</span>
                    {linkedSkills.map(skill => (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => onSelectCompetence(skill)}
                        className={`text-[11px] font-mono font-semibold border px-2 py-0.5 rounded cursor-pointer ${theme.badgeEmeraldInteractive}`}
                      >
                        {skill.code} • {skill.title}
                      </button>
                    ))}
                  </div>
                )}

                {projectData.links?.length > 0 && (
                  <div className={`flex flex-wrap gap-2 pt-3 border-t ${theme.softDivider}`}>
                    {projectData.links.map((link, idx) =>
                      link.type === 'pdf' ? (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onViewDocument(link)}
                          className="px-3.5 py-2 bg-[#005073] hover:bg-[#006694] text-white rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
                        >
                          <IconFileText size={14} />
                          <span>Visualiser : {link.label}</span>
                        </button>
                      ) : (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-2xs ${theme.darkActionBtn}`}
                        >
                          <IconGitHub size={14} />
                          <span>{link.label}</span>
                          <IconExternalLink size={12} />
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Competence Node */}
            {competenceData && (
              <div className="space-y-4">
                <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${theme.divider}`}>
                  <div>
                    <span className={`font-mono font-bold px-2 py-0.5 rounded border ${theme.badgeEmerald}`}>
                      {competenceData.code} • {competenceData.category}
                    </span>
                    <h3 className={`text-base font-bold mt-1.5 ${theme.title}`}>{competenceData.title}</h3>
                    <p className={`text-xs mt-0.5 ${theme.muted}`}>{competenceData.description}</p>
                  </div>
                  <div className={`border px-3 py-1.5 rounded-lg ${theme.panel}`}>
                    <SkillLevelMeter
                      levelNumber={competenceData.levelNumber}
                      maxLevel={competenceData.maxLevel}
                      label={competenceData.level}
                      isDark={theme.isDark}
                    />
                  </div>
                </div>

                <div className={`border rounded-lg p-4 space-y-2 ${theme.panel}`}>
                  <h4 className={`font-bold text-[11px] uppercase tracking-wide ${theme.accent}`}>
                    Acquis démontrés
                  </h4>
                  <ul className={`space-y-2 leading-relaxed ${theme.body}`}>
                    {competenceData.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`text-xs border rounded-lg px-3.5 py-2.5 ${theme.badgeSky}`}>
                  Projet de référence : <strong className={theme.title}>{competenceData.associatedProject}</strong>
                </div>
              </div>
            )}

            {/* Parcours Node */}
            {parcoursData && (
              <div className="space-y-3">
                <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${theme.divider}`}>
                  <div>
                    <span className={`font-mono font-bold px-2 py-0.5 rounded border ${theme.badgeViolet}`}>
                      {parcoursData.period}
                    </span>
                    <h3 className={`text-base font-bold mt-1.5 ${theme.title}`}>{parcoursData.title}</h3>
                    <div className={`text-xs font-semibold mt-0.5 ${theme.accent}`}>{parcoursData.institution}</div>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${theme.badgeEmerald}`}>
                    {parcoursData.badge}
                  </span>
                </div>
                <p className={`text-[13px] leading-relaxed border rounded-lg p-4 ${theme.panel} ${theme.body}`}>
                  {parcoursData.details}
                </p>
              </div>
            )}

            {/* Loisir Node */}
            {loisirsForNode.length > 0 && (
              <div className="space-y-3">
                <div className={`pb-2 border-b ${theme.divider}`}>
                  <h3 className={`text-base font-bold ${theme.title}`}>{device.title}</h3>
                  <p className={`text-xs font-medium ${theme.accent}`}>{device.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {loisirsForNode.map(item => (
                    <div key={item.id} className={`border rounded-lg p-4 space-y-1.5 ${theme.panel}`}>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className={`font-bold text-sm ${theme.title}`}>{item.title}</h4>
                        <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${theme.badgeAmber}`}>
                          {item.category}
                        </span>
                      </div>
                      <div className={`text-xs font-medium ${theme.accent}`}>{item.subtitle}</div>
                      <p className={`text-xs leading-relaxed pt-1 ${theme.body}`}>{item.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Core Profile / Contact / Switch Node */}
            {!projectData && !competenceData && !parcoursData && loisirsForNode.length === 0 && (
              <div className="space-y-4">
                <div className={`pb-3 border-b ${theme.divider}`}>
                  <h3 className={`text-base font-bold ${theme.title}`}>{device.title}</h3>
                  <p className={`text-xs font-medium mt-0.5 ${theme.accent}`}>{device.subtitle}</p>
                </div>
                <div className={`border rounded-lg p-4 text-[13px] leading-relaxed whitespace-pre-wrap ${theme.panel} ${theme.body}`}>
                  {summaryText}
                </div>
                {(device.sectionType === 'contact' || device.sectionType === 'profile') && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="px-3.5 py-2 bg-[#005073] hover:bg-[#006694] text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <IconMail size={14} />
                      <span>{PROFILE.email}</span>
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${theme.darkActionBtn}`}
                    >
                      <IconGitHub size={14} />
                      <span>GitHub ({PROFILE.githubUser})</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'config' && (
          <DeviceConfigTab device={device} connectedLinks={connectedLinks} theme={theme} />
        )}

        {activeTab === 'cli' && (
          <DeviceCliTab
            device={device}
            projectData={projectData}
            competenceData={competenceData}
            connectedLinks={connectedLinks}
            summaryText={summaryText}
          />
        )}
      </div>
    </ModalShell>
  )
}
