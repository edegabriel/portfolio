import { PROFILE } from '../data/networkData'

export function buildDeviceSummary(device, { projectData, competenceData, parcoursData, loisirsForNode }) {
  if (device.id === 'r1-core' || device.id === 'sw-core') {
    return `${PROFILE.name} — ${PROFILE.title}\n${PROFILE.availability}\n\n${PROFILE.bio}\n\nÉtablissement : ${PROFILE.location}\nProjet en cours : ${PROFILE.currentProject}\nE-mail : ${PROFILE.email}\nGitHub : ${PROFILE.github}`
  }

  if (device.id === 'cloud-internet') {
    return `PASSERELLE WAN & COORDONNÉES\n\nE-mail : ${PROFILE.email}\nGitHub : ${PROFILE.github}\nLocalisation : ${PROFILE.location}`
  }

  let detailsText = `${device.title}\n${device.subtitle}\n\n`
  if (projectData) {
    detailsText += `${projectData.context || ''}\n${projectData.description ? projectData.description + '\n' : ''}\n${projectData.details}`
  } else if (competenceData) {
    detailsText += `COMPÉTENCE ${competenceData.code} (${competenceData.level})\n${competenceData.details}`
  } else if (parcoursData) {
    detailsText += `FORMATION : ${parcoursData.title} — ${parcoursData.institution} (${parcoursData.period})\n${parcoursData.details}`
  } else if (loisirsForNode.length > 0) {
    detailsText += loisirsForNode.map(l => `${l.title} (${l.subtitle})\n${l.details}`).join('\n\n')
  } else {
    detailsText += device.summary
  }
  return detailsText.trim()
}

export function createInitialCliBanner(device, { projectData, competenceData }) {
  const banner = [
    { text: `Cisco IOS Software, ${device.model} (Version 15.2(4)M), Cisco Packet Tracer 8.2`, type: 'system' },
    { text: `%LINK-3-UPDOWN: Interface GigabitEthernet0/0, changed state to up`, type: 'success' },
    { text: `Hostname : ${device.name} | IPv4 : ${device.ip} | ${device.vlan}`, type: 'info' }
  ]

  if (projectData) {
    banner.push({ text: `[SERVICE ACTIF] ${projectData.code} — ${projectData.title}`, type: 'highlight' })
  }
  if (competenceData) {
    banner.push({ text: `[PÔLE BUT] ${competenceData.code} — ${competenceData.title} (${competenceData.level})`, type: 'highlight' })
  }

  banner.push({
    text: `Tapez 'help' pour la liste des commandes IOS ('show run', 'show info', 'show ip int brief', 'show vlan brief', 'ping').\n`,
    type: 'info'
  })

  return banner
}

const MAX_CMD_LENGTH = 120
const SAFE_HOST_PATTERN = /^[a-zA-Z0-9.:-]{1,64}$/

export function executeIosCommand(rawCmd, device, context) {
  const { projectData, connectedLinks, summaryText } = context
  const sanitizedCmd = String(rawCmd || '').slice(0, MAX_CMD_LENGTH).trim()
  if (!sanitizedCmd) {
    return { clear: false, entries: [] }
  }
  const lower = sanitizedCmd.toLowerCase()

  if (lower === 'clear' || lower === 'cls') {
    return { clear: true, entries: [] }
  }

  const entries = [{ text: `${device.name}# ${sanitizedCmd}`, type: 'prompt' }]

  if (lower === 'help' || lower === '?') {
    entries.push({
      text: `Commandes Cisco IOS disponibles :
  show running-config   Affiche la configuration active de l'équipement
  show info             Affiche la fiche technique associée (projet / compétence)
  show ip int brief     Liste l'état et l'adressage des interfaces
  show vlan brief       Affiche la segmentation VLAN du portfolio
  show ip route         Affiche la table de routage vers les sous-réseaux
  ping <ip>             Teste la connectivité ICMP (ex: ping 10.0.0.1)
  links                 Liste les rapports PDF et liens externes disponibles
  clear                 Efface la console`,
      type: 'info'
    })
  } else if (lower.startsWith('show run') || lower === 'sh run') {
    const config = `${
      projectData?.iosConfig ||
      `!
hostname ${device.name}
!
interface GigabitEthernet0/0
 description ${device.title}
 ip address ${device.ip} ${device.mask}
 duplex auto
 speed auto
 no shutdown
!
ip default-gateway ${device.gateway}
!
banner motd ^C
=====================================================
${device.name} — ${device.title}
${device.summary}
=====================================================
^C`
    }
!
! Métadonnées réseau
! IPv4 : ${device.ip} / ${device.mask}
! Gateway : ${device.gateway} | MAC : ${device.mac}
! Segment : ${device.vlan} | État : UP/UP`
    entries.push({ text: config, type: 'config' })
  } else if (lower === 'show info' || lower === 'details' || lower === 'cat info') {
    entries.push({ text: summaryText, type: 'highlight' })
  } else if (lower.startsWith('show ip int') || lower.startsWith('sh ip int')) {
    const rows = connectedLinks.length
      ? connectedLinks
          .map(
            (l, idx) =>
              `${l.localPort.padEnd(22)} ${(idx === 0 ? device.ip : 'unassigned').padEnd(16)} YES manual up                    up`
          )
          .join('\n')
      : `GigabitEthernet0/0     ${device.ip.padEnd(16)} YES manual up                    up`
    entries.push({
      text: `Interface              IP-Address       OK? Method Status                Protocol\n${rows}`,
      type: 'system'
    })
  } else if (lower.startsWith('show vlan') || lower === 'sh vlan') {
    entries.push({
      text: `VLAN Name                             Status    Subnet
---- -------------------------------- --------- -----------------
1    CORE-BACKBONE                    active    10.0.0.0/24
10   PROJETS-PROFESSIONNELS           active    192.168.10.0/24
20   COMPETENCES-BUT                  active    192.168.20.0/24
30   PARCOURS-ACADEMIQUE              active    192.168.30.0/24
40   LABO-LINUX-LOISIRS               active    192.168.40.0/24`,
      type: 'config'
    })
  } else if (lower.startsWith('show ip route') || lower === 'sh ip route') {
    entries.push({
      text: `Gateway of last resort is ${device.gateway} to network 0.0.0.0

C    10.0.0.0/24 is directly connected, GigabitEthernet0/1
C    192.168.10.0/24 is directly connected, Vlan10 (Projets)
C    192.168.20.0/24 is directly connected, Vlan20 (Competences)
C    192.168.30.0/24 is directly connected, Vlan30 (Parcours)
C    192.168.40.0/24 is directly connected, Vlan40 (Labo & Loisirs)
S*   0.0.0.0/0 [1/0] via 203.0.113.1 (INTERNET-WAN)`,
      type: 'system'
    })
  } else if (lower.startsWith('ping')) {
    const rawTarget = sanitizedCmd.split(/\s+/)[1] || device.gateway
    if (!SAFE_HOST_PATTERN.test(rawTarget)) {
      entries.push({
        text: `% Adresse cible invalide. Format attendu : IPv4 ou nom d'hôte (ex: ping 10.0.0.1).`,
        type: 'error'
      })
    } else {
      entries.push({
        text: `Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to ${rawTarget}, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/3 ms`,
        type: 'success'
      })
    }
  } else if (lower === 'links') {
    if (projectData?.links?.length) {
      entries.push({
        text:
          `Livrables associés à ${projectData.title} :\n` +
          projectData.links.map(l => `  • ${l.label} -> ${l.url}`).join('\n'),
        type: 'info'
      })
    } else {
      entries.push({ text: `Aucun livrable externe attaché à cet équipement.`, type: 'info' })
    }
  } else {
    entries.push({
      text: `% Invalid input detected at '^' marker. Tapez 'help' pour voir les commandes disponibles.`,
      type: 'error'
    })
  }

  return { clear: false, entries }
}
