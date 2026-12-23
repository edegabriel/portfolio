// Import optimized WebP logos
import cCppLogo from '../assets/c-cpp.webp'
import pythonLogo from '../assets/python.webp'
import bashLogo from '../assets/bash.webp'
import htmlcssLogo from '../assets/html-css.webp'
import ciscoLogo from '../assets/cisco.webp'
import rustLogo from '../assets/rust.webp'
import javascriptLogo from '../assets/javascript.webp'

const publicAsset = (file) => `${import.meta.env.BASE_URL}${file}`

export const PROFILE = {
  name: "Enzo Degabriel",
  title: "Développeur Junior & Administrateur Réseau",
  subtitle: "Réseaux & Systèmes | Administration Linux | Développement Front-end & Conduite de Projet",
  location: "IUT du Limousin – Limoges, France",
  email: "enzodegabriel@orange.fr",
  github: "https://github.com/edegabriel",
  githubUser: "edegabriel",
  availability: "Recherche stage 16 semaines • Administration Réseau Junior • Février 2027",
  bio: "Étudiant en BUT Informatique passionné par l'architecture réseau, l'administration système Linux, le développement front-end et la conduite de projets techniques. Je recherche un stage de 16 semaines en administration réseau junior à partir de février 2027, avec pour ambition à terme de piloter la conception et la maintenance d'infrastructures réseau d'envergure.",
  currentProject: "UNILISTE – Application numérique d'appel",
  currentProjectId: 4
}

export const TECH_STACK = [
  {
    id: 'cisco-ios',
    name: 'Cisco IOS',
    logo: ciscoLogo,
    category: 'Réseau',
    desc: 'Packet Tracer, routage inter-VLAN, VTP, STP, DHCP, commutation L2/L3',
    references: [
      { section: 'projects', id: 1, label: 'PROJ-01 • Hot-spot & Cœur de réseau' },
      { section: 'projects', id: 2, label: 'PROJ-02 • Supervision distribuée Zabbix' }
    ]
  },
  {
    id: 'bash-linux',
    name: 'Bash / Linux',
    logo: bashLogo,
    category: 'Système',
    desc: 'Scripts shell, administration Linux (Arch), automatisation & virtualisation',
    references: [
      { section: 'projects', id: 2, label: 'PROJ-02 • Supervision distribuée Zabbix' },
      { section: 'loisirs', id: 5, label: 'Labo • Arch Linux (Install manuelle)' },
      { section: 'loisirs', id: 6, label: 'Labo • Environnement Linux sur-mesure' }
    ]
  },
  {
    id: 'c-cpp',
    name: 'C / C++',
    logo: cCppLogo,
    category: 'Système',
    desc: 'Programmation bas niveau, gestion mémoire et algorithmique (Jeu de la vie)',
    references: [
      { section: 'loisirs', id: 3, label: 'Projet perso • Jeu de la vie (C)' }
    ]
  },
  {
    id: 'python',
    name: 'Python',
    logo: pythonLogo,
    category: 'Langage',
    desc: "POO, scripts d'administration et interfaces graphiques (Snake)",
    references: [
      { section: 'loisirs', id: 4, label: 'Projet perso • Snake (Python)' }
    ]
  },
  {
    id: 'rust',
    name: 'Rust',
    logo: rustLogo,
    category: 'Backend',
    desc: "Développement d'API back-end performantes et sécurisées (UNILISTE)",
    references: [
      { section: 'projects', id: 4, label: 'PROJ-04 • UNILISTE (API REST)' }
    ]
  },
  {
    id: 'vuejs-js',
    name: 'Vue.js / JS',
    logo: javascriptLogo,
    category: 'Frontend',
    desc: "Développement d'interfaces web réactives et modulaires",
    references: [
      { section: 'projects', id: 4, label: 'PROJ-04 • UNILISTE (Front-End Secrétariat)' }
    ]
  },
  {
    id: 'html-css',
    name: 'HTML5 / CSS3',
    logo: htmlcssLogo,
    category: 'Frontend',
    desc: 'Structuration sémantique, ergonomie et design responsive',
    references: [
      { section: 'projects', id: 4, label: 'PROJ-04 • UNILISTE (Interfaces Web)' }
    ]
  }
]

export const PROJECTS = [
  {
    id: 1,
    code: 'PROJ-01',
    nodeId: 'srv-netadmin',
    status: 'Validé',
    title: "Implémentation d'un hot-spot réseau",
    subtitle: "Conception et migration d'un nouveau cœur de réseau",
    context: "Projet de veille technologique sur un réseau public visant le déploiement d'un cœur de réseau moderne, segmenté et résilient.",
    description: "Conception complète d'une infrastructure multi-zones (serveurs, personnel, clients) avec adressage dynamique, transfert sécurisé et bascule progressive sur un nouveau châssis.",
    tags: 'VLAN, VTP, STP, DHCP, FTP, Virtualisation, Cisco IOS',
    technologies: ['Cisco IOS', 'VLAN / Trunk', 'VTP', 'Spanning Tree', 'DHCP', 'FTP', 'Virtualisation'],
    roles: ['Administrateur réseau', 'Architecte réseau'],
    types: ['Réseau'],
    skillIds: [2, 3, 6],
    links: [
      { label: 'Rapport Hotspot Wi-Fi', url: publicAsset('Rapport_hotspot_wifi.pdf'), type: 'pdf' }
    ],
    sections: [
      {
        heading: 'Réalisation technique',
        items: [
          "Analyse de l'architecture existante et conception d'un nouveau cœur de réseau sur châssis vierge",
          "Découpage logique en VLANs et déploiement des liaisons Trunk 802.1Q entre équipements",
          "Centralisation de l'administration via le protocole VTP en mode serveur/client",
          "Sécurisation de la topologie contre les boucles de niveau 2 grâce à Spanning Tree (STP)",
          "Adressage dynamique par pools DHCP et relais IP-helper pour le routage inter-VLAN L3",
          "Déploiement, sécurisation des flux FTP et validation complète sous machines virtuelles",
          "Pilotage de la migration progressive des flux critiques vers le nouveau châssis"
        ]
      },
      {
        heading: 'Mon rôle',
        items: [
          "Conception architecturale de la nouvelle infrastructure réseau",
          "Élaboration et justification du plan d'adressage IP et de la segmentation",
          "Prise des décisions techniques et conduite de la migration",
          "Rédaction intégrale du rapport technique d'exploitation"
        ]
      }
    ],
    details: `RÉALISATION TECHNIQUE :
- Analyse de l'architecture existante et conception d'un nouveau cœur de réseau sur châssis vierge
- Découpage logique en VLANs et liaisons Trunk 802.1Q pour segmenter et interconnecter les zones
- Optimisation de l'administration via le protocole VTP en mode serveur/client
- Sécurisation de la topologie niveau 2 par l'implémentation de Spanning Tree (STP)
- Adressage dynamique via pools DHCP et IP-helper pour le routage inter-VLAN de niveau 3
- Déploiement et sécurisation des transferts FTP, tests sur machines virtuelles
- Pilotage de la migration progressive des flux critiques vers le nouveau châssis

MON RÔLE :
- Conception architecturale de la nouvelle infrastructure
- Choix stratégique et justification du plan d'adressage IP
- Prise des décisions techniques et pilotage de la migration
- Rédaction intégrale du rapport technique détaillé`,
    iosConfig: `!
hostname R-NETADMIN
!
vtp domain ENZO-CORP
vtp mode server
spanning-tree mode rapid-pvst
!
interface GigabitEthernet0/0
 description Liaison vers Zone Serveurs (VLAN 10)
 ip address 192.168.10.1 255.255.255.0
 duplex auto
 speed auto
 no shutdown
!
interface GigabitEthernet0/1
 description Liaison Zone Personnel & Clients (VLAN 20)
 ip address 192.168.20.1 255.255.255.0
 ip helper-address 192.168.10.10
 no shutdown
!
ip dhcp pool POOL_CLIENTS
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 192.168.10.10
!
ip ftp username ftpuser
!
banner motd ^C
=====================================================
PROJET RESEAU PROFESSIONNEL - ENZO DEGABRIEL
Coeur de reseau, VLANs, VTP, STP, DHCP & FTP actifs
=====================================================
^C`
  },
  {
    id: 2,
    code: 'PROJ-02',
    nodeId: 'srv-zabbix',
    status: 'Validé',
    title: 'Infrastructure de supervision distribuée',
    subtitle: "Déploiement et optimisation d'une plateforme Zabbix",
    context: "Mise en place d'une plateforme de supervision centralisée sous Zabbix pour rendre la surveillance réseau plus réactive, fiable et exploitable.",
    description: "Architecture distribuée séparant le frontal applicatif Apache/PHP, le serveur Zabbix et la base de données PostgreSQL/TimescaleDB sur des machines virtuelles dédiées.",
    tags: 'Zabbix, Apache, PHP, PostgreSQL, TimescaleDB, Supervision',
    technologies: ['Zabbix', 'Apache', 'PHP', 'PostgreSQL', 'TimescaleDB', 'Linux'],
    roles: ['Administrateur système', 'Administrateur réseau'],
    types: ['Réseau', 'Backend'],
    skillIds: [2, 3, 6],
    links: [
      { label: 'Rapport Supervision Zabbix', url: publicAsset('Rapport_superviseur.pdf'), type: 'pdf' }
    ],
    sections: [
      {
        heading: 'Architecture distribuée',
        items: [
          "Conception et déploiement d'une infrastructure de supervision distribuée sous Zabbix",
          "Séparation des services applicatifs (Apache/PHP) et du serveur de base de données PostgreSQL",
          "Segmentation des rôles sur des machines virtuelles distinctes",
          "Configuration des flux de communication distants et durcissement des accès système"
        ]
      },
      {
        heading: 'Administration & optimisation',
        items: [
          "Création d'items et de triggers personnalisés pour un suivi granulaire des équipements réseau",
          "Mise en place d'une gestion proactive des incidents avec alertes automatisées",
          "Optimisation des performances de collecte et de rétention des métriques",
          "Intégration de l'extension TimescaleDB pour accélérer l'exploitation des séries temporelles"
        ]
      }
    ],
    details: `ARCHITECTURE :
- Conception et mise en place d'une infrastructure de supervision distribuée sous Zabbix
- Séparation des services applicatifs Apache/PHP et du serveur de base de données PostgreSQL
- Segmentation des services sur des machines virtuelles distinctes
- Configuration des flux de communication distants entre les différents services
- Sécurisation des accès via les fichiers de configuration système

ADMINISTRATION ET OPTIMISATION :
- Développement d'items et de triggers personnalisés pour un suivi granulaire du réseau
- Mise en place d'une gestion proactive des erreurs avec des alertes
- Pilotage d'une phase d'optimisation des performances
- Intégration de l'extension TimescaleDB pour améliorer la gestion et l'exploitation des données de supervision`,
    iosConfig: `!
hostname SRV-ZABBIX-MON
!
interface GigabitEthernet0/0
 description Supervision SNMP/Agent VLAN 10 -> Core
 ip address 192.168.10.15 255.255.255.0
 no shutdown
!
snmp-server community RO_SUPERVISION RO
snmp-server enable traps snmp linkdown linkup
snmp-server host 192.168.10.15 version 2c RO_SUPERVISION
!
! Services actifs :
!  - zabbix-server (TCP 10051)
!  - apache2 / php-fpm (HTTPS 443)
!  - postgresql + timescaledb (VM dediee TCP 5432)
!
banner motd ^C
=====================================================
SUPERVISION DISTRIBUEE ZABBIX - ENZO DEGABRIEL
Stack: Zabbix | Apache/PHP | PostgreSQL + TimescaleDB
=====================================================
^C`
  },
  {
    id: 3,
    code: 'PROJ-03',
    nodeId: 'srv-immo',
    status: 'Validé',
    title: 'Gestion de projet immobilier',
    subtitle: "Pilotage et préparation d'une application immobilière",
    context: "Projet tutoré de conduite de projet visant à cadrer, planifier et préparer le développement d'une application moderne de gestion de portefeuille immobilier.",
    description: "Cadrage complet des besoins clients, formalisation des livrables et pilotage d'équipe selon une démarche structurée (SMART, SWOT, CQQCOQP, Gantt).",
    tags: 'SWOT, CQQCOQP, SMART, Gestion de Projet, Agile, Gantt',
    technologies: ['Trello', 'Gantt', 'SMART', 'SWOT', 'Agile'],
    roles: ['Chef de projet', "Pilote d'équipe"],
    types: ['Gestion de projet'],
    skillIds: [5, 6],
    links: [
      { label: 'Rapport SAE Gestion de Projet', url: publicAsset('SAE_gestion_projet_S2.pdf'), type: 'pdf' },
      { label: 'Présentation finale (Diaporama)', url: publicAsset('diapo_gestion_projet.pdf'), type: 'pdf' }
    ],
    sections: [
      {
        heading: 'Réalisation',
        items: [
          "Analyse approfondie des besoins clients et recueil des cas d'usage",
          "Formalisation des exigences fonctionnelles et techniques du cahier des charges",
          "Mise en place d'outils de pilotage collaboratif (Trello, diagramme de Gantt)",
          "Suivi rigoureux de l'avancement, des jalons et des risques projet",
          "Lancement de la phase de conception de l'application de gestion immobilière"
        ]
      },
      {
        heading: 'Mon rôle',
        items: [
          "Pilote de l'équipe projet et garant du respect des délais",
          "Définition des objectifs SMART et arbitrage des décisions stratégiques",
          "Organisation, animation des réunions d'équipe et rédaction des comptes-rendus",
          "Élaboration du plan de communication interne/externe et soutenance des livrables finaux"
        ]
      }
    ],
    details: `RÉALISATION :
- Analyse des besoins clients et recueil des cas d'usage
- Formalisation des exigences fonctionnelles et techniques
- Mise en place des outils de gestion collaborative (Trello/Gantt)
- Suivi et pilotage rigoureux de l'avancement du projet
- Lancement de la conception de l'application de gestion immobilière

MON RÔLE :
- Pilote de l'équipe projet
- Définition des objectifs SMART
- Organisation, animation et supervision des réunions d'équipe
- Rédaction méthodique des comptes-rendus
- Élaboration du plan de communication interne et externe
- Arbitrage des décisions stratégiques
- Conception et livraison des livrables finaux et de la soutenance`,
    iosConfig: `!
hostname SRV-PROJET-IMMO
!
service project-management
 method agile
 framework smart-cqqcoqp-swot
!
interface FastEthernet0/1
 description Liaison Equipe Projet Immobilier
 ip address 192.168.10.20 255.255.255.0
 no shutdown
!
banner motd ^C
=====================================================
PROJET IMMOBILIER - PILOTE : ENZO DEGABRIEL
Outils : SWOT | CQQCOQP | SMART | Gantt | Trello
Statut : Objectifs atteints & Livrables valides
=====================================================
^C`
  },
  {
    id: 4,
    code: 'PROJ-04',
    nodeId: 'srv-uniliste',
    status: 'En cours',
    title: "UNILISTE – Application numérique d'appel",
    subtitle: "Moderniser la gestion numérique des appels dans un établissement scolaire",
    context: "L'IUT du Limousin ne disposant pas de gestionnaire d'appel numérique dédié, ce projet tutoré conçoit une application web fiable destinée aux enseignants et au secrétariat.",
    description: "Application full-stack associant un front-end Vue.js réactif, une API REST en Rust et une base MongoDB, avec un module complet dédié à l'import annuel massif côté secrétariat.",
    tags: 'Vue.js, Rust, MongoDB, Frontend, API REST, Git',
    technologies: ['Vue.js', 'Rust', 'MongoDB', 'API REST', 'Git'],
    roles: ['Développeur frontend', 'Développeur backend'],
    types: ['Frontend', 'Backend'],
    skillIds: [1, 4, 6],
    links: [
      { label: 'Dépôt GitHub UNILISTE', url: 'https://github.com/2ulian/uniliste', type: 'github' }
    ],
    sections: [
      {
        heading: 'Architecture applicative',
        items: [
          "Modélisation et structuration globale de la base de données NoSQL (MongoDB)",
          "Développement d'une API back-end REST performante et sécurisée en Rust",
          "Développement d'interfaces front-end réactives et modulaires sous Vue.js",
          "Organisation Agile et gestion rigoureuse du workflow Git en équipe"
        ]
      },
      {
        heading: 'Mon rôle — Responsable Front-End Secrétariat',
        items: [
          "Conception et développement des interfaces dédiées aux personnels de secrétariat",
          "Implémentation de l'import annuel massif des étudiants, personnels et matières",
          "Tests d'ergonomie, de cohérence fonctionnelle et d'accessibilité",
          "Respect strict des exigences définies dans le cahier des charges"
        ]
      }
    ],
    details: `ARCHITECTURE :
- Conception globale de la base de données (MongoDB)
- Développement de l'API back-end performante en Rust
- Développement front-end réactif en Vue.js
- Organisation agile et structuration complète du dépôt Git

MON RÔLE :
Responsable du développement front-end pour l'interface secrétariat :
- Conception et développement des interfaces utilisateurs dédiées
- Gestion des fonctionnalités avancées (import annuel massif des étudiants, des personnels et des matières)
- Tests d'ergonomie et accessibilité
- Intégration rigoureuse de l'ensemble des exigences du cahier des charges`,
    iosConfig: `!
hostname SRV-UNILISTE-PROD
!
ip host uniliste-app.internal 192.168.10.30
!
interface GigabitEthernet0/0
 description Stack : Vue.js + Rust API + MongoDB
 ip address 192.168.10.30 255.255.255.0
 no shutdown
!
banner motd ^C
=====================================================
UNILISTE - GESTION NUMERIQUE DE L'APPEL (EN COURS)
Responsable Front-End Secretariat : Enzo Degabriel
Stack : Vue.js | Rust | MongoDB
Code source : https://github.com/2ulian/uniliste
=====================================================
^C`
  }
]

export const COMPETENCES = [
  {
    id: 1,
    code: 'UE-C1',
    nodeId: 'node-dev',
    title: "Développement d'application",
    category: 'RÉALISER',
    level: 'Niveau 3 / 5',
    levelNumber: 3,
    maxLevel: 5,
    description: 'Concevoir, coder, tester et intégrer une solution informatique pour un client.',
    associatedProject: 'UNILISTE',
    associatedProjectId: 4,
    highlights: [
      "Élaboration méthodique des spécifications techniques et fonctionnelles",
      "Application des bonnes pratiques de programmation (Clean Code, architecture par composants)",
      "Développement d'interfaces utilisateurs intuitives, accessibles et performantes"
    ],
    details: `RÉALISER :
- Élaboration méthodique des spécifications techniques et fonctionnelles
- Application stricte des bonnes pratiques de programmation (Clean Code, architecture composants)
- Développement d'interfaces utilisateurs intuitives et performantes

Projet de référence : UNILISTE (Interface secrétariat en Vue.js)`
  },
  {
    id: 2,
    code: 'UE-C2',
    nodeId: 'node-opti',
    title: 'Optimisation',
    category: 'OPTIMISER',
    level: 'Niveau 3 / 5',
    levelNumber: 3,
    maxLevel: 5,
    description: 'Sélectionner des algorithmes, architectures et structures adaptées aux enjeux de performance.',
    associatedProject: 'Hot-spot réseau & Supervision Zabbix',
    associatedProjectId: 1,
    highlights: [
      "Analyse des enjeux de sécurisation et de fiabilité des flux réseau",
      "Anticipation et optimisation des performances réseau, système et stockage (TimescaleDB)",
      "Choix de topologies et de segmentations VLAN limitant la congestion"
    ],
    details: `OPTIMISER :
- Compréhension aiguë des enjeux de sécurisation des flux
- Anticipation et optimisation des performances réseau et système
- Choix de topologies et de découpages limitant la congestion

Projets de référence : Hot-spot réseau & Infrastructure de supervision Zabbix`
  },
  {
    id: 3,
    code: 'UE-C3',
    nodeId: 'node-sysadmin',
    title: 'Administration des systèmes',
    category: 'ADMINISTRER',
    level: 'Niveau 4 / 5',
    levelNumber: 4,
    maxLevel: 5,
    description: 'Installer, configurer, sécuriser et superviser des systèmes et réseaux communicants.',
    associatedProject: 'Hot-spot réseau & Supervision Zabbix',
    associatedProjectId: 1,
    highlights: [
      "Installation, durcissement et administration avancée de systèmes Linux et d'équipements Cisco",
      "Déploiement complet de réseaux d'entreprise (VLAN, VTP, STP, DHCP, FTP, routage L3)",
      "Administration d'environnements multi-utilisateurs, virtualisés et supervisés (Zabbix)"
    ],
    details: `ADMINISTRER :
- Installation et configuration système avancée
- Configuration complète d'un réseau d'entreprise (DHCP, FTP, VLANs, VTP, STP, routage)
- Utilisation et administration d'environnements multi-utilisateurs
- Sécurisation des services, contrôle des accès et déploiement virtualisé

Projets de référence : Hot-spot réseau & Supervision Zabbix`
  },
  {
    id: 4,
    code: 'UE-C4',
    nodeId: 'node-data',
    title: 'Gestion de données',
    category: 'GÉRER',
    level: 'Niveau 2 / 5',
    levelNumber: 2,
    maxLevel: 5,
    description: 'Concevoir, modéliser, interroger et administrer des données relationnelles et NoSQL.',
    associatedProject: 'UNILISTE',
    associatedProjectId: 4,
    highlights: [
      "Conception et modélisation de bases de données relationnelles (PostgreSQL) et NoSQL (MongoDB)",
      "Écriture de requêtes optimisées et structuration des schémas de données",
      "Intégration fiable dans les couches applicatives et supervision"
    ],
    details: `GÉRER :
- Conception et modélisation de bases de données relationnelles et NoSQL
- Écriture de requêtes SQL optimisées et manipulation des données
- Intégration dans le projet applicatif

Projet de référence : UNILISTE`
  },
  {
    id: 5,
    code: 'UE-C5',
    nodeId: 'node-project',
    title: 'Conduite de projet',
    category: 'CONDUIRE',
    level: 'Niveau 4 / 5',
    levelNumber: 4,
    maxLevel: 5,
    description: 'Organiser et piloter un projet informatique avec des méthodes agiles et classiques.',
    associatedProject: 'Gestion de projet immobilier',
    associatedProjectId: 3,
    highlights: [
      "Analyse approfondie des besoins clients et formalisation du cahier des charges",
      "Déploiement d'outils de suivi et planification (Agile, Gantt, Trello, SMART, SWOT)",
      "Pilotage d'équipe, animation de réunions et livraison des soutenances"
    ],
    details: `CONDUIRE :
- Analyse approfondie des besoins clients
- Formalisation des exigences et cahier des charges
- Mise en place d'outils de gestion et suivi (méthodes agiles, Gantt)
- Suivi et pilotage d'équipe en tant que chef de projet

Projet de référence : Gestion de projet immobilier`
  },
  {
    id: 6,
    code: 'UE-C6',
    nodeId: 'node-collab',
    title: 'Collaborer',
    category: 'COLLABORER',
    level: 'Niveau 3 / 5',
    levelNumber: 3,
    maxLevel: 5,
    description: 'Situer son rôle dans une équipe informatique et communiquer efficacement.',
    associatedProject: 'Projet immobilier & Réseau pro',
    associatedProjectId: 3,
    highlights: [
      "Répartition claire des responsabilités et coordination technique sur Git",
      "Communication proactive, constructive et orientée résolution de problèmes",
      "Exigence de qualité sur les livrables techniques et présentations"
    ],
    details: `COLLABORER :
- Gestion et attribution claire des rôles au sein de l'équipe
- Communication proactive et résolutive en équipe
- Développement continu des compétences interpersonnelles
- Travail d'équipe efficace et bienveillant
- Rendu professionnel et soigné de chaque livrable

Projets de référence : Gestion de projet immobilier, Hot-spot réseau, UNILISTE`
  }
]

export const PARCOURS = [
  {
    id: 3,
    nodeId: 'pc-but',
    title: 'BUT Informatique',
    institution: 'IUT du Limousin – Limoges',
    period: '2024 – 2027',
    badge: 'En cours',
    details: "Bachelor Universitaire de Technologie en Informatique. Parcours orienté déploiement et administration d'applications communicantes, réseaux, systèmes Linux, génie logiciel et conduite de projet."
  },
  {
    id: 2,
    nodeId: 'pc-dut',
    title: 'DUT Informatique',
    institution: 'IUT du Limousin – Limoges',
    period: '2024 – 2026',
    badge: 'Validé',
    details: "Diplôme Universitaire de Technologie en Informatique obtenu à l'issue des deux premières années du BUT : développement web & logiciel, administration réseau, bases de données et gestion de projet."
  },
  {
    id: 1,
    nodeId: 'pc-bac',
    title: 'Baccalauréat Général',
    institution: 'Lycée Max Linder',
    period: '2021 – 2024',
    badge: 'Validé',
    details: "Formation générale scientifique et numérique au Lycée Max Linder. Consolidation des bases en mathématiques, sciences et informatique."
  }
]

export const LOISIRS = [
  {
    id: 5,
    category: 'Linux & Système',
    nodeId: 'srv-arch',
    title: 'Arch Linux – Installation manuelle',
    subtitle: 'De archinstall au déploiement manuel en VM',
    icon: 'linux',
    details: "Initié sur Arch Linux via archinstall, j'ai approfondi ma compréhension du fonctionnement interne de Linux par l'installation manuelle complète sous VM : partitionnement fdisk/parted, montage, pacstrap, chroot, configuration GRUB et initramfs."
  },
  {
    id: 6,
    category: 'Linux & Système',
    nodeId: 'srv-arch',
    title: 'Environnement Linux sur-mesure',
    subtitle: 'Personnalisation avancée (Rice)',
    icon: 'terminal',
    details: "Appropriation complète d'un environnement de bureau Linux : configuration du gestionnaire de fenêtres, barre de statut, émulateur de terminal, raccourcis clavier productifs et cohérence graphique."
  },
  {
    id: 3,
    category: 'Projets personnels',
    nodeId: 'dev-perso',
    title: 'Jeu de la vie (C)',
    subtitle: 'Algorithmique et programmation bas niveau',
    icon: 'code',
    details: "Implémentation en langage C de l'automate cellulaire de Conway. Ce projet m'a permis d'approfondir la gestion mémoire, les pointeurs et l'optimisation des calculs matriciels."
  },
  {
    id: 4,
    category: 'Projets personnels',
    nodeId: 'dev-perso',
    title: 'Snake (Python)',
    subtitle: 'Programmation orientée objet & interface graphique',
    icon: 'gamepad',
    details: "Développement d'un jeu Snake en Python pour consolider la programmation orientée objet (POO), la boucle événementielle et la conception d'une interface utilisateur fluide."
  },
  {
    id: 1,
    category: 'Sport',
    nodeId: 'dev-sport',
    title: 'Musculation',
    subtitle: 'Discipline, progression & régularité',
    icon: 'dumbbell',
    details: "Pratique assidue depuis plus de 3 ans à raison de 3 à 4 séances par semaine, axée sur le développement de la force, la rigueur de programmation et le travail de la posture."
  },
  {
    id: 2,
    category: 'Sport',
    nodeId: 'dev-sport',
    title: 'Handball',
    subtitle: 'Esprit collectif & compétition régionale',
    icon: 'handball',
    details: "Pratique en club depuis l'âge de 10 ans (2 entraînements et 1 match par semaine). Évolution jusqu'au niveau Honneur Excellence Région (région bordelaise) au poste d'arrière, exigeant lecture de jeu, vitesse et cohésion d'équipe."
  }
]

// Native logical topology canvas dimensions
export const TOPOLOGY_DIMENSIONS = {
  width: 1240,
  height: 750
}

// Network Devices for Topology (cleanly spaced in 1240x750 logical space)
export const NETWORK_DEVICES = [
  // --- CORE & GATEWAY ---
  {
    id: 'cloud-internet',
    name: 'INTERNET-WAN',
    model: 'Cloud-PT',
    category: 'cloud',
    ip: '203.0.113.1',
    mask: '255.255.255.0',
    gateway: '203.0.113.254',
    mac: '0001.96C2.2031',
    vlan: 'WAN Public',
    x: 592,
    y: 42,
    status: 'up',
    sectionType: 'contact',
    title: "Passerelle Internet & Contact",
    subtitle: "Messagerie directe & Profil GitHub",
    summary: "Liaison WAN vers l'extérieur : enzodegabriel@orange.fr & edegabriel.github.com"
  },
  {
    id: 'r1-core',
    name: 'R1-CORE-ENZO',
    model: 'Cisco 2911',
    category: 'router',
    ip: '10.0.0.1',
    mask: '255.255.255.252',
    gateway: '203.0.113.1',
    mac: '0010.7BA4.1001',
    vlan: 'VLAN 1 (Core)',
    x: 592,
    y: 118,
    status: 'up',
    sectionType: 'profile',
    title: "Routeur Central – Enzo Degabriel",
    subtitle: "Développeur Junior & Administrateur Réseau",
    summary: "Nœud central de routage reliant l'ensemble des VLANs Projets, Compétences, Parcours et Labo."
  },
  {
    id: 'sw-core',
    name: 'SW-DISTRIB-CORE',
    model: 'Cisco Catalyst 3560-24PS',
    category: 'switch',
    ip: '10.0.0.2',
    mask: '255.255.255.0',
    gateway: '10.0.0.1',
    mac: '000C.8512.3560',
    vlan: 'Trunk Multi-VLAN',
    x: 592,
    y: 196,
    status: 'up',
    sectionType: 'profile',
    title: "Commutateur de Distribution Core L3",
    subtitle: "Agrégation 802.1Q vers VLANs 10, 20, 30, 40",
    summary: "Distribue le trafic inter-VLAN vers les serveurs de projets, les compétences BUT et le parcours."
  },

  // --- VLAN 10: PROJETS PROFESSIONNELS ---
  {
    id: 'sw-projets',
    name: 'SW-VLAN10-PROJETS',
    model: 'Cisco Catalyst 2960-24TT',
    category: 'switch',
    ip: '192.168.10.1',
    mask: '255.255.255.0',
    gateway: '10.0.0.2',
    mac: '0060.2F32.1001',
    vlan: 'VLAN 10 (Projets)',
    x: 192,
    y: 332,
    status: 'up',
    sectionType: 'projects',
    title: "Switch Projets Réalisés",
    subtitle: "VLAN 10 – Projets Réseau, Supervision & Développement",
    summary: "Dessert les 4 serveurs applicatifs et d'infrastructure : Hot-spot, Zabbix, Immobilier et UNILISTE."
  },
  {
    id: 'srv-netadmin',
    name: 'SRV-NETADMIN',
    model: 'Server-PT',
    category: 'server',
    ip: '192.168.10.10',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    mac: '000A.411B.1010',
    vlan: 'VLAN 10 (Projets)',
    x: 68,
    y: 462,
    status: 'up',
    sectionType: 'project',
    refId: 1,
    title: "PROJ-01 : Hot-spot & Cœur de Réseau",
    subtitle: "VLAN, VTP, STP, DHCP & FTP",
    summary: "Conception d'un nouveau cœur de réseau sécurisé multi-zones sous châssis et virtualisation."
  },
  {
    id: 'srv-zabbix',
    name: 'SRV-ZABBIX',
    model: 'Server-PT (Monitoring)',
    category: 'server',
    ip: '192.168.10.15',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    mac: '000A.411B.1015',
    vlan: 'VLAN 10 (Projets)',
    x: 126,
    y: 590,
    status: 'up',
    sectionType: 'project',
    refId: 2,
    title: "PROJ-02 : Supervision Zabbix",
    subtitle: "Apache/PHP, PostgreSQL & TimescaleDB",
    summary: "Infrastructure de supervision distribuée multi-VM avec triggers personnalisés et TimescaleDB."
  },
  {
    id: 'srv-immo',
    name: 'SRV-PROJET-IMMO',
    model: 'Server-PT',
    category: 'server',
    ip: '192.168.10.20',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    mac: '000A.411B.1020',
    vlan: 'VLAN 10 (Projets)',
    x: 258,
    y: 590,
    status: 'up',
    sectionType: 'project',
    refId: 3,
    title: "PROJ-03 : Gestion Projet Immobilier",
    subtitle: "Méthodologie SMART, SWOT & Pilotage",
    summary: "Pilotage d'équipe, cadrage fonctionnel et livraison d'une démarche projet complète."
  },
  {
    id: 'srv-uniliste',
    name: 'SRV-UNILISTE',
    model: 'Server-PT (Web/App)',
    category: 'server',
    ip: '192.168.10.30',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    mac: '000A.411B.1030',
    vlan: 'VLAN 10 (Projets)',
    x: 314,
    y: 462,
    status: 'up',
    sectionType: 'project',
    refId: 4,
    title: "PROJ-04 : UNILISTE (En cours)",
    subtitle: "Vue.js + Rust + MongoDB",
    summary: "Application numérique d'appel pour l'IUT du Limousin. Responsable Front-End Secrétariat."
  },

  // --- VLAN 20: COMPÉTENCES BUT INFORMATIQUE ---
  {
    id: 'sw-comp',
    name: 'SW-VLAN20-SKILLS',
    model: 'Cisco Catalyst 2960-24TT',
    category: 'switch',
    ip: '192.168.20.1',
    mask: '255.255.255.0',
    gateway: '10.0.0.2',
    mac: '0060.2F32.2001',
    vlan: 'VLAN 20 (Compétences)',
    x: 984,
    y: 330,
    status: 'up',
    sectionType: 'competences',
    title: "Switch Compétences BUT",
    subtitle: "VLAN 20 – Référentiel National BUT Informatique",
    summary: "Interconnecte les 6 pôles de compétences du BUT Informatique (UE-C1 à UE-C6)."
  },
  {
    id: 'node-dev',
    name: 'NODE-DEV-APP',
    model: 'Workstation-PT',
    category: 'pc',
    ip: '192.168.20.11',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    mac: '0001.C744.2011',
    vlan: 'VLAN 20',
    x: 842,
    y: 422,
    status: 'up',
    sectionType: 'competence',
    refId: 1,
    title: "C1 : Développement d'application (3/5)",
    subtitle: "RÉALISER – Concevoir, coder & tester",
    summary: "Spécifications techniques, Clean Code et interfaces utilisateurs réactives (UNILISTE)."
  },
  {
    id: 'node-opti',
    name: 'NODE-OPTIMISATION',
    model: 'Workstation-PT',
    category: 'pc',
    ip: '192.168.20.12',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    mac: '0001.C744.2012',
    vlan: 'VLAN 20',
    x: 850,
    y: 540,
    status: 'up',
    sectionType: 'competence',
    refId: 2,
    title: "C2 : Optimisation (3/5)",
    subtitle: "OPTIMISER – Performance & sécurité des flux",
    summary: "Sécurisation des flux, choix de topologies et optimisation TimescaleDB."
  },
  {
    id: 'node-sysadmin',
    name: 'NODE-SYSADMIN',
    model: 'Workstation-PT',
    category: 'pc',
    ip: '192.168.20.13',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    mac: '0001.C744.2013',
    vlan: 'VLAN 20',
    x: 928,
    y: 616,
    status: 'up',
    sectionType: 'competence',
    refId: 3,
    title: "C3 : Administration Systèmes (4/5)",
    subtitle: "ADMINISTRER – Réseaux, OS & Virtualisation",
    summary: "Configuration Cisco IOS, réseaux multi-VLAN, Linux et supervision Zabbix."
  },
  {
    id: 'node-data',
    name: 'NODE-DATA-MGMT',
    model: 'Workstation-PT',
    category: 'pc',
    ip: '192.168.20.14',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    mac: '0001.C744.2014',
    vlan: 'VLAN 20',
    x: 1044,
    y: 616,
    status: 'up',
    sectionType: 'competence',
    refId: 4,
    title: "C4 : Gestion de Données (2/5)",
    subtitle: "GÉRER – SQL, PostgreSQL & MongoDB",
    summary: "Modélisation relationnelle et NoSQL, requêtes optimisées et intégration applicative."
  },
  {
    id: 'node-project',
    name: 'NODE-PROJ-MGMT',
    model: 'Workstation-PT',
    category: 'pc',
    ip: '192.168.20.15',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    mac: '0001.C744.2015',
    vlan: 'VLAN 20',
    x: 1120,
    y: 540,
    status: 'up',
    sectionType: 'competence',
    refId: 5,
    title: "C5 : Conduite de Projet (4/5)",
    subtitle: "CONDUIRE – Agilité, SMART & Pilotage",
    summary: "Recueil des besoins, cadrage, planification Gantt/Trello et pilotage d'équipe."
  },
  {
    id: 'node-collab',
    name: 'NODE-COLLAB',
    model: 'Workstation-PT',
    category: 'pc',
    ip: '192.168.20.16',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    mac: '0001.C744.2016',
    vlan: 'VLAN 20',
    x: 1126,
    y: 422,
    status: 'up',
    sectionType: 'competence',
    refId: 6,
    title: "C6 : Collaborer (3/5)",
    subtitle: "COLLABORER – Travail d'équipe & Git",
    summary: "Répartition des rôles, communication constructive et qualité des livrables."
  },

  // --- VLAN 30: PARCOURS ACADÉMIQUE ---
  {
    id: 'pc-bac',
    name: 'PC-BAC-LINDER',
    model: 'PC-PT',
    category: 'pc',
    ip: '192.168.30.1',
    mask: '255.255.255.0',
    gateway: '192.168.30.254',
    mac: '0002.B4A1.3001',
    vlan: 'VLAN 30 (Parcours)',
    x: 472,
    y: 368,
    status: 'up',
    sectionType: 'parcours',
    refId: 1,
    title: "Baccalauréat Général (2021 – 2024)",
    subtitle: "Lycée Max Linder",
    summary: "Baccalauréat Général obtenu au Lycée Max Linder."
  },
  {
    id: 'pc-dut',
    name: 'PC-DUT-LIMOUSIN',
    model: 'PC-PT',
    category: 'pc',
    ip: '192.168.30.2',
    mask: '255.255.255.0',
    gateway: '192.168.30.254',
    mac: '0002.B4A1.3002',
    vlan: 'VLAN 30 (Parcours)',
    x: 592,
    y: 356,
    status: 'up',
    sectionType: 'parcours',
    refId: 2,
    title: "DUT Informatique (2024 – 2026)",
    subtitle: "IUT du Limousin",
    summary: "Diplôme Universitaire de Technologie en Informatique – Validé."
  },
  {
    id: 'pc-but',
    name: 'PC-BUT-LIMOUSIN',
    model: 'PC-PT',
    category: 'pc',
    ip: '192.168.30.3',
    mask: '255.255.255.0',
    gateway: '192.168.30.254',
    mac: '0002.B4A1.3003',
    vlan: 'VLAN 30 (Parcours)',
    x: 710,
    y: 368,
    status: 'up',
    sectionType: 'parcours',
    refId: 3,
    title: "BUT Informatique (2024 – 2027)",
    subtitle: "IUT du Limousin – En cours",
    summary: "Bachelor Universitaire de Technologie : réseaux, systèmes, développement et projets."
  },

  // --- VLAN 40: LOISIRS & LABO PERSO ---
  {
    id: 'srv-arch',
    name: 'SRV-ARCH-LINUX',
    model: 'Server-PT (Linux Box)',
    category: 'server',
    ip: '192.168.40.10',
    mask: '255.255.255.0',
    gateway: '192.168.40.254',
    mac: '00E0.F901.4010',
    vlan: 'VLAN 40 (Loisirs)',
    x: 472,
    y: 586,
    status: 'up',
    sectionType: 'loisir',
    refId: 5,
    title: "Linux : Arch Linux & Rice",
    subtitle: "Installation manuelle & Customisation",
    summary: "Installation manuelle en VM (fdisk, chroot, GRUB) et environnement Linux personnalisé."
  },
  {
    id: 'dev-perso',
    name: 'LAPTOP-PROJ-PERSO',
    model: 'Laptop-PT',
    category: 'laptop',
    ip: '192.168.40.20',
    mask: '255.255.255.0',
    gateway: '192.168.40.254',
    mac: '00E0.F901.4020',
    vlan: 'VLAN 40 (Loisirs)',
    x: 592,
    y: 586,
    status: 'up',
    sectionType: 'loisir',
    refId: 3,
    title: "Projets Perso : Jeu de la vie & Snake",
    subtitle: "C (bas niveau) & Python (POO)",
    summary: "Jeu de la vie en C (pointeurs/matrices) et Snake en Python (POO et interface graphique)."
  },
  {
    id: 'dev-sport',
    name: 'STATION-SPORT',
    model: 'SmartDevice-PT',
    category: 'mobile',
    ip: '192.168.40.30',
    mask: '255.255.255.0',
    gateway: '192.168.40.254',
    mac: '00E0.F901.4030',
    vlan: 'VLAN 40 (Loisirs)',
    x: 710,
    y: 586,
    status: 'up',
    sectionType: 'loisir',
    refId: 1,
    title: "Sports : Musculation & Handball",
    subtitle: "Force & Compétition régionale",
    summary: "Musculation (3-4 séances/semaine) et Handball niveau Honneur Excellence Région."
  }
]

// Topology Links (Cables)
export const NETWORK_LINKS = [
  // WAN / Core
  { id: 'l-wan', from: 'cloud-internet', to: 'r1-core', type: 'fiber', fromPort: 'Eth0', toPort: 'Gi0/0', color: '#f59e0b', label: 'Fibre WAN' },
  { id: 'l-core', from: 'r1-core', to: 'sw-core', type: 'serial', fromPort: 'Gi0/1', toPort: 'Gi0/24', color: '#ef4444', label: 'Trunk 802.1Q' },

  // VLAN 10 Links
  { id: 'l-v10-trunk', from: 'sw-core', to: 'sw-projets', type: 'copper', fromPort: 'Gi0/1', toPort: 'Gi0/1', color: '#0284c7', label: 'VLAN 10 Trunk' },
  { id: 'l-p1', from: 'sw-projets', to: 'srv-netadmin', type: 'copper', fromPort: 'Fa0/10', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/10' },
  { id: 'l-p2', from: 'sw-projets', to: 'srv-zabbix', type: 'copper', fromPort: 'Fa0/15', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/15' },
  { id: 'l-p3', from: 'sw-projets', to: 'srv-immo', type: 'copper', fromPort: 'Fa0/20', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/20' },
  { id: 'l-p4', from: 'sw-projets', to: 'srv-uniliste', type: 'copper', fromPort: 'Gi0/2', toPort: 'Gi0', color: '#22c55e', label: 'Gi0/2' },

  // VLAN 20 Links
  { id: 'l-v20-trunk', from: 'sw-core', to: 'sw-comp', type: 'copper', fromPort: 'Gi0/2', toPort: 'Gi0/1', color: '#10b981', label: 'VLAN 20 Trunk' },
  { id: 'l-c1', from: 'sw-comp', to: 'node-dev', type: 'copper', fromPort: 'Fa0/1', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/1' },
  { id: 'l-c2', from: 'sw-comp', to: 'node-opti', type: 'copper', fromPort: 'Fa0/2', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/2' },
  { id: 'l-c3', from: 'sw-comp', to: 'node-sysadmin', type: 'copper', fromPort: 'Fa0/3', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/3' },
  { id: 'l-c4', from: 'sw-comp', to: 'node-data', type: 'copper', fromPort: 'Fa0/4', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/4' },
  { id: 'l-c5', from: 'sw-comp', to: 'node-project', type: 'copper', fromPort: 'Fa0/5', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/5' },
  { id: 'l-c6', from: 'sw-comp', to: 'node-collab', type: 'copper', fromPort: 'Fa0/6', toPort: 'Fa0', color: '#22c55e', label: 'Fa0/6' },

  // VLAN 30 Links (Parcours)
  { id: 'l-bac', from: 'sw-core', to: 'pc-bac', type: 'copper', fromPort: 'Fa0/11', toPort: 'Fa0', color: '#8b5cf6', label: 'Fa0/11' },
  { id: 'l-dut', from: 'sw-core', to: 'pc-dut', type: 'copper', fromPort: 'Fa0/12', toPort: 'Fa0', color: '#8b5cf6', label: 'Fa0/12' },
  { id: 'l-but', from: 'sw-core', to: 'pc-but', type: 'copper', fromPort: 'Fa0/13', toPort: 'Fa0', color: '#8b5cf6', label: 'Fa0/13' },
  { id: 'l-dut-but', from: 'pc-dut', to: 'pc-but', type: 'copper', fromPort: 'Fa1', toPort: 'Fa1', color: '#22c55e', label: 'DUT → BUT' },

  // VLAN 40 Links (Loisirs & Labo)
  { id: 'l-arch', from: 'pc-but', to: 'srv-arch', type: 'copper', fromPort: 'Fa0/2', toPort: 'Fa0', color: '#f59e0b', label: 'VM Lab' },
  { id: 'l-perso', from: 'pc-but', to: 'dev-perso', type: 'copper', fromPort: 'Fa0/3', toPort: 'Fa0', color: '#f59e0b', label: 'Dev Perso' },
  { id: 'l-sport', from: 'pc-but', to: 'dev-sport', type: 'copper', fromPort: 'Fa0/4', toPort: 'Fa0', color: '#f59e0b', label: 'IoT Sport' }
]

// VLAN Visual Shading Zones on the Canvas
export const TOPOLOGY_ZONES = [
  {
    id: 'zone-core',
    name: 'BACKBONE ROUTAGE & WAN',
    subnet: '10.0.0.0/24 • 203.0.113.0/24',
    x: 492,
    y: 14,
    width: 256,
    height: 266,
    color: '#005073'
  },
  {
    id: 'zone-vlan10',
    name: 'VLAN 10 — PROJETS PROFESSIONNELS',
    subnet: '192.168.10.0/24',
    x: 28,
    y: 298,
    width: 374,
    height: 416,
    color: '#0284c7'
  },
  {
    id: 'zone-vlan30',
    name: 'VLAN 30 — PARCOURS ACADÉMIQUE',
    subnet: '192.168.30.0/24',
    x: 428,
    y: 298,
    width: 372,
    height: 190,
    color: '#7c3aed'
  },
  {
    id: 'zone-vlan40',
    name: 'VLAN 40 — LABO LINUX & LOISIRS',
    subnet: '192.168.40.0/24',
    x: 428,
    y: 526,
    width: 372,
    height: 188,
    color: '#d97706'
  },
  {
    id: 'zone-vlan20',
    name: 'VLAN 20 — COMPÉTENCES BUT',
    subnet: '192.168.20.0/24',
    x: 816,
    y: 298,
    width: 396,
    height: 416,
    color: '#059669'
  }
]
