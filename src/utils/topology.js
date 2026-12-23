import {
  NETWORK_DEVICES,
  NETWORK_LINKS,
  TOPOLOGY_ZONES,
  PROJECTS,
  COMPETENCES,
  PARCOURS,
  LOISIRS
} from '../data/networkData'

// O(1) lookup maps precomputed once at module load
export const DEVICES_BY_ID = new Map(NETWORK_DEVICES.map(d => [d.id, d]))
export const PROJECTS_BY_NODE_ID = new Map(PROJECTS.map(p => [p.nodeId, p]))
export const COMPETENCES_BY_ID = new Map(COMPETENCES.map(c => [c.id, c]))
export const COMPETENCES_BY_NODE_ID = new Map(COMPETENCES.map(c => [c.nodeId, c]))
export const PARCOURS_BY_NODE_ID = new Map(PARCOURS.map(p => [p.nodeId, p]))

// Precompute containing zone ID for each device (avoids scanning TOPOLOGY_ZONES per frame)
export const DEVICE_ZONE_ID = new Map(
  NETWORK_DEVICES.map(device => {
    const centerX = device.x + 28
    const centerY = device.y + 28
    const zone = TOPOLOGY_ZONES.find(
      z =>
        centerX >= z.x &&
        centerX <= z.x + z.width &&
        centerY >= z.y &&
        centerY <= z.y + z.height
    )
    return [device.id, zone?.id ?? null]
  })
)

// Precomputed adjacency list for shortest-path PDU routing (BFS)
const NETWORK_ADJACENCY = (() => {
  const adjacency = new Map()
  for (const link of NETWORK_LINKS) {
    if (!adjacency.has(link.from)) adjacency.set(link.from, [])
    if (!adjacency.has(link.to)) adjacency.set(link.to, [])
    adjacency.get(link.from).push({ next: link.to, link, reversed: false })
    adjacency.get(link.to).push({ next: link.from, link, reversed: true })
  }
  return adjacency
})()

export function findShortestLinkPath(startId, endId) {
  if (!startId || !endId || startId === endId) return []

  const queue = [[startId, []]]
  const visited = new Set([startId])

  while (queue.length > 0) {
    const [current, path] = queue.shift()
    const neighbors = NETWORK_ADJACENCY.get(current) || []

    for (const edge of neighbors) {
      if (visited.has(edge.next)) continue
      const nextPath = [...path, edge]
      if (edge.next === endId) return nextPath
      visited.add(edge.next)
      queue.push([edge.next, nextPath])
    }
  }

  return []
}

// Resolve all linked portfolio entities & CDP neighbor links for a device
export function getDeviceDetails(device) {
  if (!device) {
    return {
      projectData: null,
      competenceData: null,
      parcoursData: null,
      loisirsForNode: [],
      connectedLinks: []
    }
  }

  const projectData =
    device.sectionType === 'project'
      ? PROJECTS_BY_NODE_ID.get(device.id) || PROJECTS.find(p => p.id === device.refId) || null
      : null

  const competenceData =
    device.sectionType === 'competence'
      ? COMPETENCES_BY_NODE_ID.get(device.id) || COMPETENCES_BY_ID.get(device.refId) || null
      : null

  const parcoursData =
    device.sectionType === 'parcours'
      ? PARCOURS_BY_NODE_ID.get(device.id) || PARCOURS.find(p => p.id === device.refId) || null
      : null

  const loisirsForNode =
    device.sectionType === 'loisir'
      ? LOISIRS.filter(l => l.nodeId === device.id)
      : []

  const connectedLinks = NETWORK_LINKS
    .filter(l => l.from === device.id || l.to === device.id)
    .map(link => {
      const isFrom = link.from === device.id
      const neighborId = isFrom ? link.to : link.from
      const neighbor = DEVICES_BY_ID.get(neighborId)
      return {
        id: link.id,
        localPort: isFrom ? link.fromPort : link.toPort,
        remotePort: isFrom ? link.toPort : link.fromPort,
        neighborName: neighbor?.name || neighborId,
        neighborIp: neighbor?.ip || '-',
        type: link.type,
        label: link.label
      }
    })

  return {
    projectData,
    competenceData,
    parcoursData,
    loisirsForNode,
    connectedLinks
  }
}
