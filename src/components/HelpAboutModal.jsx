import React from 'react'
import ciscoLogo from '../assets/cisco.webp'
import { PROFILE } from '../data/networkData'
import { getThemeStyles } from '../utils/themeClasses'
import { ModalShell } from './ModalShell'
import { IconMail, IconGitHub, IconNetwork, IconTerminal, IconFileText } from './UiIcons'

export function HelpAboutModal({ resolvedTheme = 'light', onClose }) {
  const theme = getThemeStyles(resolvedTheme)

  return (
    <ModalShell
      resolvedTheme={resolvedTheme}
      onClose={onClose}
      ariaLabel="À propos du portfolio"
      maxWidthClass="max-w-xl"
      titleContent={<span>À propos — Portfolio Cisco Packet Tracer</span>}
    >
      <div className={`p-6 space-y-5 text-xs overflow-y-auto ${theme.modalBody}`}>
        <div className={`flex flex-col items-center gap-2.5 border-b pb-4 ${theme.divider}`}>
          <div className={theme.isDark ? 'bg-white/95 px-3 py-1.5 rounded-md' : ''}>
            <img src={ciscoLogo} alt="Cisco" className="h-10 w-auto object-contain" />
          </div>
          <div className="text-center">
            <div className={`font-bold text-sm ${theme.accent}`}>
              Cisco Packet Tracer 8.2 — Portfolio Edition
            </div>
            <div className={`text-[11px] font-mono mt-0.5 ${theme.muted}`}>
              {PROFILE.name} • {PROFILE.location}
            </div>
          </div>
        </div>

        <div className={`space-y-2 text-[13px] leading-relaxed ${theme.body}`}>
          <p>
            Conçu et développé par <strong className={theme.title}>{PROFILE.name}</strong>, étudiant en BUT Informatique à l&apos;
            <strong className={theme.title}>IUT du Limousin</strong>, ce portfolio transpose l&apos;ergonomie et l&apos;esprit de{' '}
            <strong className={theme.title}>Cisco Packet Tracer</strong> pour présenter son parcours, ses projets réseau et ses compétences.
          </p>
          <p className={`text-xs font-semibold rounded-lg px-3 py-2 border ${theme.badgeSky}`}>
            {PROFILE.availability}
          </p>
        </div>

        <div className={`border p-4 rounded-lg space-y-2.5 ${theme.panel}`}>
          <div className={`font-bold text-xs uppercase tracking-wide ${theme.accent}`}>
            Guide d&apos;exploration
          </div>
          <ul className={`space-y-2 ${theme.body}`}>
            <li className="flex items-start gap-2">
              <IconFileText size={14} className={`${theme.accent} mt-0.5 shrink-0`} />
              <span>
                <strong className={theme.title}>Dossier Technique :</strong> synthèse complète des projets, compétences BUT, parcours et rapports PDF consultables directement.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <IconNetwork size={14} className={`${theme.accent} mt-0.5 shrink-0`} />
              <span>
                <strong className={theme.title}>Topologie Logique :</strong> architecture multi-VLAN interactive avec filtrage depuis le dock, modes d&apos;éclairage et outil <em>Simple PDU</em> point-à-point.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <IconTerminal size={14} className={`${theme.accent} mt-0.5 shrink-0`} />
              <span>
                <strong className={theme.title}>Console Cisco IOS :</strong> cliquez sur n&apos;importe quel routeur, switch ou serveur pour inspecter ses interfaces et exécuter des commandes IOS.
              </span>
            </li>
          </ul>
        </div>

        <div className={`border-t pt-3 flex flex-wrap items-center justify-between gap-2 text-xs ${theme.divider}`}>
          <a
            href={`mailto:${PROFILE.email}`}
            className={`hover:underline font-semibold inline-flex items-center gap-1.5 ${theme.accent}`}
          >
            <IconMail size={14} />
            <span>{PROFILE.email}</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold inline-flex items-center gap-1.5 ${theme.title} hover:underline`}
          >
            <IconGitHub size={14} />
            <span>github.com/{PROFILE.githubUser}</span>
          </a>
        </div>
      </div>
    </ModalShell>
  )
}
