import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react'
import {
  PROFILE,
  PROJECTS,
  COMPETENCES,
  PARCOURS,
  LOISIRS,
  TECH_STACK,
  NETWORK_DEVICES
} from '../data/networkData'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { getThemeStyles } from '../utils/themeClasses'
import { DEVICES_BY_ID } from '../utils/topology'
import { SkillLevelMeter } from './SkillLevelMeter'
import {
  IconMail,
  IconGitHub,
  IconFileText,
  IconTerminal,
  IconNetwork,
  IconExternalLink,
  IconCopy,
  IconCheck,
  IconChevronDown,
  IconMapPin,
  IconBriefcase,
  IconAward,
  IconGraduationCap,
  IconCpu,
  IconCode,
  IconActivity
} from './UiIcons'

const NAV_ITEMS = [
  { id: 'projects', label: 'Projets', count: PROJECTS.length, icon: IconBriefcase },
  { id: 'skills', label: 'Compétences BUT', count: COMPETENCES.length, icon: IconAward },
  { id: 'parcours', label: 'Parcours', count: PARCOURS.length, icon: IconGraduationCap },
  { id: 'stack', label: 'Stack Technique', count: TECH_STACK.length, icon: IconCpu },
  { id: 'loisirs', label: 'Loisirs & Labo', count: LOISIRS.length, icon: IconCode }
]

const PROJECT_TYPES = [...new Set(PROJECTS.flatMap(project => project.types))]
const PROJECT_UES = COMPETENCES.filter(competence =>
  PROJECTS.some(project => project.skillIds.includes(competence.id))
)

export function DocumentationView({
  resolvedTheme = 'light',
  onSelectProject,
  onSelectCompetence,
  onViewDocument,
  onOpenTopology
}) {
  const [activeSection, setActiveSection] = useState('projects')
  const [expandedCards, setExpandedCards] = useState({})
  const [highlightedCardKey, setHighlightedCardKey] = useState(null)
  const [pendingScrollKey, setPendingScrollKey] = useState(null)
  const { copied: copiedEmail, copy: copyEmail } = useCopyToClipboard(2000)
  const [projectFilters, setProjectFilters] = useState({
    type: 'all',
    ue: 'all'
  })
  const highlightTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current)
    }
  }, [])

  // Smoothly scroll to a target card after switching section and expanding it
  useEffect(() => {
    if (!pendingScrollKey) return
    const raf = requestAnimationFrame(() => {
      const target = document.getElementById(`card-${pendingScrollKey}`)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      setPendingScrollKey(null)
    })
    return () => cancelAnimationFrame(raf)
  }, [pendingScrollKey, activeSection])

  const theme = getThemeStyles(resolvedTheme)
  const { isDark, isMidnight } = theme
  const t = {
    ...theme,
    subPanel: theme.panel,
    subtitle: theme.accent
  }

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        project =>
          (projectFilters.type === 'all' || project.types.includes(projectFilters.type)) &&
          (projectFilters.ue === 'all' || project.skillIds.includes(Number(projectFilters.ue)))
      ),
    [projectFilters]
  )

  const toggleCard = useCallback((cardKey) => {
    setExpandedCards(current => ({
      ...current,
      [cardKey]: !current[cardKey]
    }))
  }, [])

  const handleCardKeyDown = (event, cardKey) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleCard(cardKey)
    }
  }

  const navigateToReference = useCallback((section, itemId) => {
    const prefix = section === 'projects' ? 'project' : section === 'loisirs' ? 'loisir' : section
    const cardKey = `${prefix}-${itemId}`

    if (section === 'projects') {
      setProjectFilters({ type: 'all', ue: 'all' })
    }
    setActiveSection(section)
    setExpandedCards(current => ({ ...current, [cardKey]: true }))
    setHighlightedCardKey(cardKey)
    setPendingScrollKey(cardKey)

    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current)
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedCardKey(null)
      highlightTimerRef.current = null
    }, 2200)
  }, [])

  const handleCopyEmail = () => copyEmail(PROFILE.email)
  const getDeviceForNode = (nodeId) => DEVICES_BY_ID.get(nodeId)

  return (
    <div className={`w-full h-full overflow-y-auto px-4 py-6 md:px-8 md:py-8 select-text transition-colors duration-200 ${t.pageBg}`}>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* 1. EXECUTIVE CISCO ARCHITECTURE HERO CARD */}
        <section className={`rounded-xl overflow-hidden border shadow-sm transition-colors ${t.card}`}>
          {/* Dark Cisco Navy Top Band with Blueprint Grid */}
          <div className="bg-[#0b2239] pt-hero-grid text-white px-6 py-6 md:px-8 md:py-7 relative">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    {PROFILE.availability}
                  </span>
                </div>

                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                    {PROFILE.name}
                  </h1>
                  <p className="text-sm md:text-base font-medium text-sky-200 mt-1">
                    {PROFILE.title}
                  </p>
                </div>

                <p className="text-xs md:text-[13px] text-slate-200/95 leading-relaxed">
                  {PROFILE.bio}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-sky-100/85 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <IconMapPin size={13} className="text-sky-300" />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                    Core Router : R1-CORE-ENZO (10.0.0.1)
                  </span>
                </div>
              </div>

              {/* Action Column */}
              <div className="flex flex-col gap-2 shrink-0 lg:w-60">
                <button
                  type="button"
                  onClick={onOpenTopology}
                  className="w-full px-4 py-2.5 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs rounded-lg shadow-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <IconNetwork size={15} />
                  <span>Explorer la Topologie PT</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 truncate"
                  >
                    <IconMail size={14} />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-2.5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-colors cursor-pointer shrink-0"
                    title="Copier l'adresse e-mail"
                  >
                    {copiedEmail ? <IconCheck size={14} className="text-emerald-300" /> : <IconCopy size={14} />}
                  </button>
                </div>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-3 py-2 bg-slate-950/55 hover:bg-slate-950/80 border border-white/15 text-slate-100 text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                >
                  <IconGitHub size={14} />
                  <span>GitHub — {PROFILE.githubUser}</span>
                  <IconExternalLink size={12} className="opacity-70" />
                </a>
              </div>
            </div>
          </div>

          {/* Telemetry / KPI Summary Strip (clickable quick shortcuts) */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-x border-b ${
              isMidnight
                ? 'bg-[#0b2136] divide-[#183a5c] border-[#183a5c]'
                : isDark
                  ? 'bg-[#162235] divide-[#25344b] border-[#25344b]'
                  : 'bg-slate-50/90 divide-slate-200 border-slate-200'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveSection('projects')}
              className={`px-4 py-3 text-left transition-colors cursor-pointer ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100/80'}`}
            >
              <div className={`text-[10px] font-mono uppercase tracking-wider ${t.muted}`}>VLAN 10 • Projets</div>
              <div className={`text-base font-extrabold mt-0.5 ${t.title}`}>{PROJECTS.length} réalisations</div>
              <div className={`text-[11px] ${t.muted}`}>Réseau, Zabbix, Agile, Web</div>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('skills')}
              className={`px-4 py-3 text-left transition-colors cursor-pointer ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100/80'}`}
            >
              <div className={`text-[10px] font-mono uppercase tracking-wider ${t.muted}`}>VLAN 20 • BUT Info</div>
              <div className={`text-base font-extrabold mt-0.5 ${t.title}`}>{COMPETENCES.length} compétences</div>
              <div className={`text-[11px] ${t.muted}`}>Niv. 4/5 Admin &amp; Projet</div>
            </button>
            <button
              type="button"
              onClick={onOpenTopology}
              className={`px-4 py-3 text-left transition-colors cursor-pointer ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100/80'}`}
            >
              <div className={`text-[10px] font-mono uppercase tracking-wider ${t.muted}`}>Topologie Logique</div>
              <div className={`text-base font-extrabold mt-0.5 ${t.subtitle}`}>{NETWORK_DEVICES.length} équipements</div>
              <div className={`text-[11px] ${t.muted}`}>Console Cisco IOS interactive</div>
            </button>
            <button
              type="button"
              onClick={() => navigateToReference('projects', PROFILE.currentProjectId)}
              className={`px-4 py-3 text-left transition-colors cursor-pointer ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100/80'}`}
            >
              <div className={`text-[10px] font-mono uppercase tracking-wider ${t.muted}`}>Projet en cours</div>
              <div className={`text-base font-extrabold mt-0.5 truncate ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                UNILISTE
              </div>
              <div className={`text-[11px] ${t.muted}`}>Vue.js • Rust • MongoDB</div>
            </button>
          </div>

          {/* Section Navigation Bar */}
          <nav className="px-4 py-2.5 flex flex-wrap items-center gap-1.5">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-sky-500 text-slate-950 shadow-2xs'
                        : 'bg-[#005073] text-white shadow-2xs'
                      : isDark
                        ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? isDark
                          ? 'bg-slate-950/20 text-slate-950'
                          : 'bg-white/20 text-white'
                        : isDark
                          ? 'bg-white/10 text-slate-300'
                          : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              )
            })}
          </nav>
        </section>

        {/* 2. PROJETS SECTION */}
        {activeSection === 'projects' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
              <h2 className={`text-lg font-bold flex items-center gap-2 ${t.title}`}>
                <span className="w-2.5 h-2.5 rounded-xs bg-[#0284c7]"></span>
                <span>Projets Réalisés &amp; En Cours</span>
                <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${t.badgeSky}`}>
                  VLAN 10
                </span>
              </h2>
              <span className={`text-xs font-mono ${t.muted}`}>
                {filteredProjects.length} / {PROJECTS.length} affichés
              </span>
            </div>

            {/* Filter Bar */}
            <div className={`border rounded-xl px-4 py-3 flex flex-wrap items-end gap-3 shadow-2xs ${t.card}`}>
              {[
                ['type', 'Domaine', PROJECT_TYPES],
                ['ue', 'Compétence BUT (UE)', PROJECT_UES]
              ].map(([filterKey, label, options]) => (
                <label key={filterKey} className={`flex flex-col gap-1 text-[11px] font-semibold ${t.muted}`}>
                  {label}
                  <select
                    value={projectFilters[filterKey]}
                    onChange={event =>
                      setProjectFilters(current => ({
                        ...current,
                        [filterKey]: event.target.value
                      }))
                    }
                    className={`min-w-44 rounded-lg border px-3 py-1.5 text-xs outline-none cursor-pointer ${t.select}`}
                  >
                    <option value="all">Tous</option>
                    {options.map(option => (
                      <option
                        key={filterKey === 'ue' ? option.id : option}
                        value={filterKey === 'ue' ? option.id : option}
                      >
                        {filterKey === 'ue' ? `${option.code} — ${option.title}` : option}
                      </option>
                    ))}
                  </select>
                </label>
              ))}

              {(projectFilters.type !== 'all' || projectFilters.ue !== 'all') && (
                <button
                  type="button"
                  onClick={() => setProjectFilters({ type: 'all', ue: 'all' })}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${t.pill}`}
                >
                  Réinitialiser
                </button>
              )}
            </div>

            {/* Project Engineering Sheets */}
            <div className="grid grid-cols-1 gap-5">
              {filteredProjects.map(project => {
                const node = getDeviceForNode(project.nodeId)
                const cardKey = `project-${project.id}`
                const isHighlighted = highlightedCardKey === cardKey
                const linkedSkills = COMPETENCES.filter(c => project.skillIds.includes(c.id))

                return (
                  <article
                    id={`card-${cardKey}`}
                    key={project.id}
                    className={`border rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-all ${t.card} ${t.cardHover} ${
                      isHighlighted ? 'ring-2 ring-sky-400 shadow-lg' : ''
                    }`}
                  >
                    {/* Card Header Strip */}
                    <div className={`px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${t.subPanel}`}>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${t.badgeSky}`}>
                          {project.code}
                        </span>
                        {node && (
                          <span className={`text-[11px] font-mono border px-2 py-0.5 rounded ${t.pill}`}>
                            {node.name} • {node.ip}
                          </span>
                        )}
                        {project.roles.map((role, idx) => (
                          <span
                            key={idx}
                            className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                              isDark ? 'bg-white/10 text-slate-200' : 'bg-slate-200/70 text-slate-600'
                            }`}
                          >
                            {role}
                          </span>
                        ))}
                      </div>

                      {project.status === 'En cours' ? (
                        <span className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-[10.5px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                          En cours
                        </span>
                      ) : (
                        <span className={`inline-flex items-center gap-1 border text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full ${t.pill}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          {project.status}
                        </span>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-5 space-y-4">
                      <div>
                        <h3 className={`text-lg font-bold ${t.title}`}>{project.title}</h3>
                        <p className={`text-xs font-medium mt-0.5 ${t.subtitle}`}>{project.subtitle}</p>
                        {project.context && (
                          <p className={`text-[13px] mt-2.5 leading-relaxed ${t.body}`}>
                            {project.context}
                          </p>
                        )}
                        {project.description && (
                          <p className={`text-[13px] mt-1.5 leading-relaxed ${t.muted}`}>
                            {project.description}
                          </p>
                        )}
                      </div>

                      {/* Technologies & Linked Skills */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className={`text-[11px] font-medium px-2.5 py-0.5 rounded-md border ${t.pill}`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {linkedSkills.map(skill => (
                            <button
                              key={skill.id}
                              type="button"
                              onClick={() => onSelectCompetence(skill)}
                              className={`text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded border transition-colors cursor-pointer ${t.badgeEmeraldInteractive}`}
                              title={`Voir la compétence ${skill.title}`}
                            >
                              {skill.code} • {skill.category}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Structured Technical Details (Always Visible) */}
                      {project.sections && (
                        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 border rounded-lg p-4 ${t.subPanel}`}>
                          {project.sections.map((section, idx) => (
                            <div key={idx} className="space-y-2">
                              <h4 className={`text-[11.5px] font-bold uppercase tracking-wide ${t.subtitle}`}>
                                {section.heading}
                              </h4>
                              <ul className={`space-y-1.5 text-xs leading-relaxed ${t.body}`}>
                                {section.items.map((item, itemIdx) => (
                                  <li key={itemIdx} className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0"></span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Action Bar */}
                      <div className={`flex flex-wrap items-center justify-between gap-2 pt-3 border-t ${t.softDivider}`}>
                        <div className="flex flex-wrap items-center gap-2">
                          {project.links?.map((link, idx) =>
                            link.type === 'pdf' ? (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => onViewDocument(link)}
                                className="px-3.5 py-1.5 bg-[#005073] hover:bg-[#006694] text-white rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
                              >
                                <IconFileText size={14} />
                                <span>{link.label}</span>
                              </button>
                            ) : (
                              <a
                                key={idx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-2xs ${t.darkActionBtn}`}
                              >
                                <IconGitHub size={14} />
                                <span>{link.label}</span>
                                <IconExternalLink size={12} className="opacity-75" />
                              </a>
                            )
                          )}
                        </div>

                        {node && (
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className={`px-3 py-1.5 border rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                              isDark
                                ? 'bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border-sky-500/35'
                                : 'bg-white hover:bg-sky-50 text-[#005073] border-slate-300 hover:border-sky-400'
                            }`}
                          >
                            <IconTerminal size={13} />
                            <span>Console IOS ({node.name})</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            {filteredProjects.length === 0 && (
              <div className={`rounded-xl border border-dashed p-8 text-center text-sm ${t.card} ${t.muted}`}>
                Aucun projet ne correspond aux filtres sélectionnés.
              </div>
            )}
          </section>
        )}

        {/* 3. COMPÉTENCES BUT INFORMATIQUE SECTION */}
        {activeSection === 'skills' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
              <h2 className={`text-lg font-bold flex items-center gap-2 ${t.title}`}>
                <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500"></span>
                <span>Compétences BUT Informatique</span>
                <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${t.badgeEmerald}`}>
                  VLAN 20
                </span>
              </h2>
              <span className={`text-xs font-mono ${t.muted}`}>6 UE • Cliquez une carte pour développer</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {COMPETENCES.map(skill => {
                const cardKey = `skill-${skill.id}`
                const isExpanded = Boolean(expandedCards[cardKey])
                const matchingProjects = PROJECTS.filter(p => p.skillIds.includes(skill.id))

                return (
                  <article
                    id={`card-${cardKey}`}
                    key={skill.id}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onClick={() => toggleCard(cardKey)}
                    onKeyDown={(e) => handleCardKeyDown(e, cardKey)}
                    className={`border rounded-xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-3 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${t.card} ${
                      isDark ? 'hover:border-emerald-500/50' : 'hover:border-emerald-400/80'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${t.badgeEmerald}`}>
                            {skill.code}
                          </span>
                          <span className={`text-[11px] font-bold tracking-wide uppercase ${t.muted}`}>
                            {skill.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <SkillLevelMeter
                            levelNumber={skill.levelNumber}
                            maxLevel={skill.maxLevel}
                            label={skill.level}
                            isDark={isDark}
                            compact
                          />
                          <IconChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${t.muted} ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </div>
                      </div>

                      <div>
                        <h3 className={`text-base font-bold ${t.title}`}>{skill.title}</h3>
                        <p className={`text-xs mt-0.5 leading-relaxed ${t.muted} ${isExpanded ? '' : 'line-clamp-2'}`}>
                          {skill.description}
                        </p>
                      </div>

                      {isExpanded && (
                        <div className="space-y-3 pt-1 animate-fade-in">
                          <ul className={`space-y-1.5 border rounded-lg p-3 text-xs leading-relaxed ${t.subPanel} ${t.body}`}>
                            {skill.highlights.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {matchingProjects.length > 0 && (
                            <div className="space-y-1.5">
                              <div className={`text-[10.5px] font-semibold uppercase tracking-wide ${t.muted}`}>
                                Projets associés :
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {matchingProjects.map(proj => (
                                  <button
                                    key={proj.id}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      navigateToReference('projects', proj.id)
                                    }}
                                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border transition-colors cursor-pointer inline-flex items-center gap-1 ${t.badgeSky}`}
                                  >
                                    <span>{proj.code} • {proj.title}</span>
                                    <span aria-hidden="true">→</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className={`pt-2.5 border-t flex items-center justify-between gap-2 text-xs ${t.softDivider}`}>
                      <span className={`truncate ${t.muted}`}>
                        {isExpanded ? 'Nœud réseau' : <>Réf. : <strong className={t.title}>{skill.associatedProject}</strong></>}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectCompetence(skill)
                        }}
                        className={`font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer hover:underline ${t.subtitle}`}
                      >
                        <IconTerminal size={12} />
                        <span>Inspecter</span>
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* 4. PARCOURS ACADÉMIQUE SECTION (TIMELINE) */}
        {activeSection === 'parcours' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
              <h2 className={`text-lg font-bold flex items-center gap-2 ${t.title}`}>
                <span className="w-2.5 h-2.5 rounded-xs bg-violet-500"></span>
                <span>Parcours Académique &amp; Diplômes</span>
                <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${t.badgeViolet}`}>
                  VLAN 30
                </span>
              </h2>
              <span className={`text-xs font-mono ${t.muted}`}>Cliquez une étape pour développer</span>
            </div>

            <div
              className={`relative pl-6 space-y-4 before:content-[''] before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-0.5 ${
                isDark ? 'before:bg-slate-700' : 'before:bg-slate-300'
              }`}
            >
              {PARCOURS.map(p => {
                const isOngoing = p.badge === 'En cours'
                const cardKey = `parcours-${p.id}`
                const isExpanded = Boolean(expandedCards[cardKey])

                return (
                  <article
                    id={`card-${cardKey}`}
                    key={p.id}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onClick={() => toggleCard(cardKey)}
                    onKeyDown={(e) => handleCardKeyDown(e, cardKey)}
                    className={`relative border rounded-xl p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${t.card} ${
                      isDark ? 'hover:border-violet-500/50' : 'hover:border-violet-300'
                    }`}
                  >
                    <span
                      className={`absolute -left-[21px] top-6 w-3.5 h-3.5 rounded-full border-2 shadow-xs ${
                        isDark ? 'border-slate-900' : 'border-white'
                      } ${
                        isOngoing
                          ? isDark
                            ? 'bg-emerald-400 ring-4 ring-emerald-500/20'
                            : 'bg-emerald-500 ring-4 ring-emerald-100'
                          : 'bg-violet-500'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border ${t.badgeViolet}`}>
                        {p.period}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            isOngoing ? t.badgeEmerald : t.pill
                          }`}
                        >
                          {p.badge}
                        </span>
                        <IconChevronDown
                          size={15}
                          className={`transition-transform duration-200 ${t.muted} ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </div>
                    </div>

                    <h3 className={`text-base font-bold ${t.title}`}>{p.title}</h3>
                    <div className={`text-xs font-semibold mt-0.5 ${t.subtitle}`}>{p.institution}</div>

                    {isExpanded ? (
                      <div className="mt-3 space-y-3 animate-fade-in">
                        <p className={`text-[13px] leading-relaxed border rounded-lg p-3.5 ${t.subPanel} ${t.body}`}>
                          {p.details}
                        </p>
                      </div>
                    ) : (
                      <p className={`text-xs mt-2 line-clamp-1 ${t.muted}`}>{p.details}</p>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* 5. STACK TECHNIQUE SECTION (LINKS TO PROJECTS!) */}
        {activeSection === 'stack' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
              <h2 className={`text-lg font-bold flex items-center gap-2 ${t.title}`}>
                <span className="w-2.5 h-2.5 rounded-xs bg-sky-500"></span>
                <span>Technologies &amp; Environnements Maîtrisés</span>
              </h2>
              <span className={`text-xs font-mono ${t.muted}`}>
                Cliquez une techno pour voir les projets associés
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
              {TECH_STACK.map(tech => {
                const cardKey = `stack-${tech.id}`
                const isExpanded = Boolean(expandedCards[cardKey])
                const refs = tech.references || []

                return (
                  <article
                    id={`card-${cardKey}`}
                    key={tech.id}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onClick={() => toggleCard(cardKey)}
                    onKeyDown={(e) => handleCardKeyDown(e, cardKey)}
                    className={`border p-4 rounded-xl flex flex-col gap-3 shadow-2xs hover:shadow-md transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${t.card} ${t.cardHover}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 p-2 ${
                          isDark ? 'bg-white/95 border-slate-600' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <img src={tech.logo} alt={tech.name} className="max-h-7 max-w-7 object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                            <span className={`text-sm font-bold ${t.title}`}>{tech.name}</span>
                            <span className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${t.badgeSky}`}>
                              {tech.category}
                            </span>
                          </div>
                          <IconChevronDown
                            size={15}
                            className={`shrink-0 transition-transform duration-200 ${t.muted} ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </div>
                        <p className={`text-xs mt-1 leading-relaxed ${t.muted} ${isExpanded ? '' : 'line-clamp-2'}`}>
                          {tech.desc}
                        </p>
                      </div>
                    </div>

                    {!isExpanded && refs.length > 0 && (
                      <div className={`pt-2 border-t flex items-center justify-between text-[11px] ${t.softDivider}`}>
                        <span className={`font-mono ${t.muted}`}>
                          {refs.length} {refs.length > 1 ? 'projets liés' : 'projet lié'}
                        </span>
                        <span className={`font-semibold ${t.subtitle}`}>Voir les projets →</span>
                      </div>
                    )}

                    {isExpanded && refs.length > 0 && (
                      <div className={`pt-2.5 border-t space-y-2 animate-fade-in ${t.softDivider}`}>
                        <div className={`text-[10.5px] font-bold uppercase tracking-wide ${t.muted}`}>
                          Utilisé dans :
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {refs.map((ref, refIdx) => (
                            <button
                              key={refIdx}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                navigateToReference(ref.section, ref.id)
                              }}
                              className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                ref.section === 'projects'
                                  ? isDark
                                    ? 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border-sky-500/35'
                                    : 'bg-sky-50 hover:bg-sky-100 text-[#005073] border-sky-200'
                                  : isDark
                                    ? 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border-amber-500/35'
                                    : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200'
                              }`}
                            >
                              <span className="truncate">{ref.label}</span>
                              <span className="shrink-0 font-bold" aria-hidden="true">→</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* 6. LOISIRS & LABO PERSO SECTION */}
        {activeSection === 'loisirs' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
              <h2 className={`text-lg font-bold flex items-center gap-2 ${t.title}`}>
                <span className="w-2.5 h-2.5 rounded-xs bg-amber-500"></span>
                <span>Labo Linux, Projets Personnels &amp; Sport</span>
                <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${t.badgeAmber}`}>
                  VLAN 40
                </span>
              </h2>
              <span className={`text-xs font-mono ${t.muted}`}>Cliquez une carte pour développer</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
              {LOISIRS.map(loisir => {
                const cardKey = `loisir-${loisir.id}`
                const isExpanded = Boolean(expandedCards[cardKey])
                const isHighlighted = highlightedCardKey === cardKey
                const node = getDeviceForNode(loisir.nodeId)

                return (
                  <article
                    id={`card-${cardKey}`}
                    key={loisir.id}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onClick={() => toggleCard(cardKey)}
                    onKeyDown={(e) => handleCardKeyDown(e, cardKey)}
                    className={`border rounded-xl p-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-2.5 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${t.card} ${
                      isDark ? 'hover:border-amber-500/50' : 'hover:border-amber-300'
                    } ${isHighlighted ? 'ring-2 ring-amber-400 shadow-lg' : ''}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${t.badgeAmber}`}>
                          {loisir.category}
                        </span>
                        <IconChevronDown
                          size={15}
                          className={`transition-transform duration-200 ${t.muted} ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </div>
                      <h3 className={`text-sm font-bold mt-2.5 ${t.title}`}>{loisir.title}</h3>
                      <div className={`text-xs font-medium mt-0.5 ${t.subtitle}`}>{loisir.subtitle}</div>
                      <p className={`text-xs mt-2 leading-relaxed ${t.body} ${isExpanded ? 'animate-fade-in' : 'line-clamp-2 opacity-85'}`}>
                        {loisir.details}
                      </p>
                    </div>

                    {isExpanded && node && (
                      <div className={`pt-2 border-t flex items-center justify-between text-[11px] font-mono ${t.softDivider} ${t.muted}`}>
                        <span>{node.name}</span>
                        <span>{node.ip}</span>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* 7. EXECUTIVE CONTACT FOOTER */}
        <footer className="bg-[#0b2239] pt-hero-grid text-white rounded-xl p-6 shadow-sm border border-[#1a3a58] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
              <IconActivity size={13} />
              <span>Disponible pour un stage de 16 semaines — Février 2027</span>
            </div>
            <h3 className="text-base font-bold">Échangeons sur vos projets d&apos;infrastructure réseau</h3>
            <p className="text-xs text-slate-300">
              Administration réseau junior, supervision Zabbix, Linux ou développement d&apos;outils internes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <IconMail size={14} />
              <span>Envoyer un e-mail</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <IconGitHub size={14} />
              <span>GitHub</span>
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
