# Cisco Packet Tracer - Portfolio Enzo Degabriel

Portfolio interactif développé sous forme d'application **Cisco Packet Tracer 8.2**, reprenant l'intégralité des informations, projets, compétences, parcours et loisirs d'Enzo Degabriel.

---

## 🚀 Fonctionnalités & Expérience Packet Tracer

1. **Topologie Logique Réseau (Logical Workspace)** :
   - Schéma d'architecture complet avec zones VLAN découpées :
     - **VLAN 10** : Projets professionnels & tutorés (`SRV-NETADMIN`, `SRV-PROJET-IMMO`, `SRV-UNILISTE`)
     - **VLAN 20** : Compétences BUT Informatique (`C1` à `C6`)
     - **VLAN 30** : Parcours académique (`PC-BAC-MAX-LINDER`, `PC-BUT-LIMOUSIN`)
     - **VLAN 40** : Loisirs & Passions (`SRV-ARCH-LINUX`, `LAPTOP-PROJ-PERSO`, `STATION-SPORT`)
     - **Core & WAN** : Routeur de bordure `R1-CORE-ENZO` et passerelle `INTERNET-WAN`
   - Câblage authentique avec voyants LED verts clignotants (Link Up/Up) et libellés d'interfaces (`Gi0/1`, `Fa0/1`, `Se0/1/0`).
   - Zoom interactif (60% à 180%), déplacement par glisser-déposer (pan) et recentrage.

2. **Fenêtre de Configuration d'Équipement Cisco (Device Modal)** :
   - **Onglet Physical** : Châssis matériel 19" avec interrupteur à bascule fonctionnel (on/off), voyants LED système et baies d'extension.
   - **Onglet Config** : Statut d'interface, masques de sous-réseau, adresses MAC et passerelles par défaut.
   - **Onglet CLI (Console IOS)** : Terminal interactif exécutant les commandes réelles Cisco (`show running-config`, `show info`, `show ip int brief`, `ping`, `links`, etc.).
   - **Onglet Desktop** : Grille d'applications Cisco Packet Tracer (Navigateur Web, Bloc-notes, Livrables PDF, Invite de commandes, Compétences associées).
   - **Onglet Services** (Serveurs) : Gestion des protocoles HTTP, DHCP et serveur FTP avec téléchargement direct des fichiers PDF originaux.

3. **Simulation & Enveloppes PDU ICMP** :
   - Bouton **"Test ICMP Réseau"** et outil PDU Enveloppe pour déclencher l'animation fluide de paquets IP circulant le long des câbles.
   - Tableau d'événements PDU en temps réel en bas à droite (`Successful`, type ICMP/HTTP/DHCP/DNS, temps d'aller-retour).

4. **Espace Physique (Physical Workspace)** :
   - Vue baie de brassage serveur 19" (Rack 42U) avec commutateurs Catalyst, routeurs Cisco ISR et serveurs d'application 1U cliquables.

5. **Dossier Technique & Audit (Documentation View)** :
   - Vue synthétique complète pour les recruteurs ou évaluateurs souhaitant lire l'intégralité du dossier d'un seul coup, avec téléchargement des rapports PDF (`Rapport_reseau.pdf`, `diapo_gestion_projet.pdf`, `SAE_gestion_projet_S2.pdf`).

---

## 🛠️ Lancement du Projet

```bash
# Se déplacer dans le dossier
cd portfolio_network

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Compiler pour la production
npm run build

# Prévisualiser la version de production
npm run preview
```
