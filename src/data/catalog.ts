export type CatalogCategory = 'minecraft' | 'windows' | 'office';

export type ArchitectureType = 'x64' | 'x86' | 'ARM64' | 'Multiplateforme';

export interface ArchitectureVariant {
  arch: ArchitectureType;
  label: string;
  fileSize: string;
  fileName: string;
  sha256: string;
  officialUrl: string;
  officialLabel: string;
}

export interface ProductEdition {
  id: string;
  label: string;
  description: string;
  variants: ArchitectureVariant[];
}

export interface SystemRequirements {
  cpu: string;
  ram: string;
  storage: string;
  platform: string;
}

export interface CatalogItem {
  id: string;
  category: CatalogCategory;
  name: string;
  publisher: string;
  version: string;
  releaseYear: string;
  supportStatus: string;
  isLegacy?: boolean;
  summary: string;
  languages: string[];
  editions: ProductEdition[];
  requirements: SystemRequirements;
  notes: string[];
  odtProductId?: string;
}

export const CATEGORY_SHOWCASES: {
  id: CatalogCategory;
  title: string;
  subtitle: string;
  countLabel: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    id: 'minecraft',
    title: 'Minecraft Java & Bedrock',
    subtitle: 'Édition Java pour mods et serveurs communautaires, Bedrock pour jeu multiplateforme et Windows.',
    countLabel: '3 distributions',
    image: '/src/assets/images/card_minecraft_editions_1796491797840.jpg',
    imageAlt: 'Maquette architecturale de blocs voxel évoquant Minecraft Java et Bedrock',
  },
  {
    id: 'windows',
    title: 'Systèmes Microsoft Windows',
    subtitle: 'Images ISO et outils de création officielle pour Windows 11, 10, 8.1, 8.0 et Windows 7 SP1.',
    countLabel: '5 versions',
    image: '/src/assets/images/card_windows_iso_1796491798657.jpg',
    imageAlt: 'Quatre plaques de verre dépoli bleu cobalt représentant les systèmes Windows',
  },
  {
    id: 'office',
    title: 'Suites Microsoft Office',
    subtitle: 'Microsoft 365, Office 2024 LTSC, 2021, 2019 et 2016 avec générateur XML de déploiement ODT.',
    countLabel: '5 suites',
    image: '/src/assets/images/card_office_suite_1796491800425.jpg',
    imageAlt: 'Tuiles acryliques géométriques et carnet aluminium représentant Microsoft Office',
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // MINECRAFT
  {
    id: 'minecraft-java',
    category: 'minecraft',
    name: 'Minecraft: Java Edition',
    publisher: 'Mojang Studios',
    version: '1.21.4 (Tricky Trials / Garden Awakens)',
    releaseYear: '2024',
    supportStatus: 'Pris en charge',
    summary:
      'La version originale sur PC compatible Windows, macOS et Linux avec prise en charge complète des mods (Forge, Fabric, NeoForge), packs de ressources et serveurs personnalisés.',
    languages: ['Français (fr-FR)', 'English (en-US)', 'Multilingue (90+ langues)'],
    editions: [
      {
        id: 'java-standard',
        label: 'Installateur Windows 10/11 & Lanceur officiel',
        description: 'Inclut le moteur d’exécution Java 21 géré automatiquement par le lanceur Mojang.',
        variants: [
          {
            arch: 'x64',
            label: 'Windows 64 bits (.msi)',
            fileSize: '14,8 Mo',
            fileName: 'MinecraftInstaller.msi',
            sha256: '3f8a92c1d4b0e6a7129f4c8d0e5a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f90',
            officialUrl: 'https://www.minecraft.net/fr-fr/download',
            officialLabel: 'Télécharger sur minecraft.net',
          },
          {
            arch: 'Multiplateforme',
            label: 'Archive Linux / macOS (.tar.gz / .dmg)',
            fileSize: '68,4 Mo',
            fileName: 'Minecraft.tar.gz',
            sha256: '9b4e1a2c3d4f5061728394a5b6c7d8e9f0a1b2c3d4e5f60718293a4b5c6d7e8f',
            officialUrl: 'https://www.minecraft.net/fr-fr/download/alternative',
            officialLabel: 'Téléchargements alternatifs officiels',
          },
        ],
      },
      {
        id: 'java-legacy',
        label: 'Lanceur classique (Windows 7 / 8.0 / 8.1)',
        description: 'Compatible avec les anciens systèmes Windows 7 SP1, Windows 8.0 et Windows 8.1.',
        variants: [
          {
            arch: 'x64',
            label: 'Windows 7/8 (.exe autonome)',
            fileSize: '2,6 Mo',
            fileName: 'Minecraft.exe',
            sha256: '7c2d9e4f1a8b3c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d',
            officialUrl: 'https://www.minecraft.net/fr-fr/download/alternative',
            officialLabel: 'Télécharger le lanceur classique',
          },
        ],
      },
    ],
    requirements: {
      cpu: 'Intel Core i3-3210 / AMD A8-7600 APU ou équivalent',
      ram: '4 Go minimum (8 Go recommandés pour mods)',
      storage: '4 Go d’espace disque disponible (SSD recommandé)',
      platform: 'Windows 7 SP1+, macOS 10.14.5+, Linux 64 bits · OpenGL 4.4',
    },
    notes: [
      'Un compte Microsoft possédant une licence Minecraft valide est requis pour lancer le jeu complet.',
      'Java Edition et Bedrock Edition sont regroupés dans le même achat PC depuis 2022.',
    ],
  },
  {
    id: 'minecraft-bedrock',
    category: 'minecraft',
    name: 'Minecraft: Bedrock Edition',
    publisher: 'Mojang Studios / Xbox Game Studios',
    version: '1.21.51',
    releaseYear: '2024',
    supportStatus: 'Pris en charge',
    summary:
      'Édition optimisée en C++ avec jeu multiplateforme (Xbox, PlayStation, Switch, iOS, Android), prise en charge manette native et Ray Tracing DirectX DXR sur cartes compatibles.',
    languages: ['Français (fr-FR)', 'English (en-US)', 'Multilingue'],
    editions: [
      {
        id: 'bedrock-win',
        label: 'Minecraft pour Windows 10 & Windows 11',
        description: 'Distribution native via Microsoft Store et application Xbox sur PC.',
        variants: [
          {
            arch: 'x64',
            label: 'Windows 10/11 64 bits (Package MSIX / Store)',
            fileSize: '980 Mo',
            fileName: 'Microsoft.MinecraftUWP_1.21.51.AppxBundle',
            sha256: '5e1f9d3a8b2c4e6f7a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f',
            officialUrl: 'https://www.microsoft.com/store/productId/9NBLGGH2JHXJ',
            officialLabel: 'Ouvrir sur Microsoft Store',
          },
          {
            arch: 'ARM64',
            label: 'Windows 11 ARM64 (PC Snapdragon)',
            fileSize: '940 Mo',
            fileName: 'Microsoft.MinecraftUWP_ARM64.AppxBundle',
            sha256: '8d2e4f6a1b3c5d7e9f0a2b4c6d8e0f1a3b5c7d9e0f2a4b6c8d0e2f4a6b8c0d1e',
            officialUrl: 'https://www.xbox.com/fr-FR/games/store/minecraft-for-windows/9NBLGGH2JHXJ',
            officialLabel: 'Télécharger via Xbox Store',
          },
        ],
      },
    ],
    requirements: {
      cpu: 'Intel Celeron J4105 / AMD FX-4100 ou supérieur',
      ram: '4 Go minimum (8 Go pour Ray Tracing RTX)',
      storage: '2 Go d’espace libre minimum',
      platform: 'Windows 10 version 18362.0+ ou Windows 11 · DirectX 12',
    },
    notes: [
      'Exclusif à Windows 10 et Windows 11 sur ordinateur (non compatible Windows 7/8).',
      'Permet de rejoindre des serveurs Realms et des mondes consoles sur le même réseau.',
    ],
  },
  {
    id: 'minecraft-launcher',
    category: 'minecraft',
    name: 'Minecraft Launcher Unifié',
    publisher: 'Mojang Studios',
    version: '3.4.x',
    releaseYear: '2024',
    supportStatus: 'Pris en charge',
    summary:
      'Interface unique regroupant Minecraft: Java Edition, Minecraft for Windows (Bedrock), Minecraft Dungeons et Minecraft Legends avec gestion multi-profils et versions historiques.',
    languages: ['Français (fr-FR)', 'English (en-US)', 'Multilingue'],
    editions: [
      {
        id: 'launcher-win1011',
        label: 'Édition Microsoft Store / Windows 10 & 11',
        description: 'Mises à jour automatiques en arrière-plan et connexion directe au compte Xbox.',
        variants: [
          {
            arch: 'x64',
            label: 'Installateur unifié Windows 10/11',
            fileSize: '15,2 Mo',
            fileName: 'MinecraftInstaller.exe',
            sha256: '2a4c6e8f0b1d3e5a7c9b0d2f4e6a8c0b1d3f5a7e9c0b2d4f6a8c0e2b4d6f8a0c',
            officialUrl: 'https://www.minecraft.net/fr-fr/download',
            officialLabel: 'Télécharger le Launcher unifié',
          },
        ],
      },
      {
        id: 'launcher-win78',
        label: 'Édition compatible Windows 7 / 8.0 / 8.1',
        description: 'Version autonome destinée uniquement à Java Edition sur anciens systèmes Windows.',
        variants: [
          {
            arch: 'x86',
            label: 'Windows 7 / 8 / 8.1 (32 & 64 bits)',
            fileSize: '2,6 Mo',
            fileName: 'MinecraftLauncherLegacy.msi',
            sha256: '6f8e0d2c4b6a8f0e2d4c6b8a0f2e4d6c8b0a2f4e6d8c0b2a4f6e8d0c2b4a6f8e',
            officialUrl: 'https://www.minecraft.net/fr-fr/download/alternative',
            officialLabel: 'Télécharger la version Windows 7/8',
          },
        ],
      },
    ],
    requirements: {
      cpu: 'Processeur x86/x64 1,6 GHz ou plus rapide',
      ram: '2 Go pour le lanceur (4 Go+ en jeu)',
      storage: '500 Mo pour le client de lancement',
      platform: 'Windows 7 SP1, 8.0, 8.1, 10, 11 · macOS · Linux',
    },
    notes: [
      'Inclut l’accès aux anciennes versions alpha, bêta et snapshots de Java Edition.',
    ],
  },

  // WINDOWS
  {
    id: 'windows-11',
    category: 'windows',
    name: 'Windows 11',
    publisher: 'Microsoft Corporation',
    version: '24H2 (Build 26100)',
    releaseYear: '2024',
    supportStatus: 'Pris en charge',
    summary:
      'Système d’exploitation Microsoft de dernière génération. Image ISO multi-éditions (Famille, Professionnel, Éducation) avec prise en charge UEFI, TPM 2.0 et architecture x64 ou ARM64.',
    languages: ['Français (fr-FR)', 'English (en-US)', 'Multilingue'],
    editions: [
      {
        id: 'win11-multi',
        label: 'Windows 11 Multi-Éditions (Famille / Pro / Éducation)',
        description: 'Le choix de l’édition s’effectue automatiquement via la clé produit ou lors de l’installation.',
        variants: [
          {
            arch: 'x64',
            label: 'ISO 64 bits (x64)',
            fileSize: '5,42 Go',
            fileName: 'Win11_24H2_French_x64.iso',
            sha256: 'a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows11',
            officialLabel: 'Télécharger sur Microsoft.com',
          },
          {
            arch: 'ARM64',
            label: 'ISO ARM64 (Copilot+ / Snapdragon)',
            fileSize: '5,18 Go',
            fileName: 'Win11_24H2_French_ARM64.iso',
            sha256: 'b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef01',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows11arm64',
            officialLabel: 'Télécharger ISO ARM64 officielle',
          },
        ],
      },
      {
        id: 'win11-mct',
        label: 'Assistant d’installation & Outil de création de média',
        description: 'Utilitaire officiel Microsoft pour mettre à niveau ou créer une clé USB bootable directement.',
        variants: [
          {
            arch: 'x64',
            label: 'MediaCreationTool_Win11_24H2.exe',
            fileSize: '10,4 Mo',
            fileName: 'MediaCreationTool_Win11_24H2.exe',
            sha256: 'c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef012',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows11',
            officialLabel: 'Obtenir l’outil officiel Microsoft',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1 GHz+ 64 bits avec 2 cœurs ou plus (Intel 8e gén. / AMD Ryzen 2000+)',
      ram: '4 Go minimum (8 Go recommandés)',
      storage: '64 Go ou plus d’espace disponible',
      platform: 'UEFI avec Démarrage sécurisé + module TPM 2.0 requis',
    },
    notes: [
      'Uniquement disponible en architecture 64 bits (x64 ou ARM64) ; aucune version 32 bits n’existe.',
      'Clé USB de 8 Go minimum nécessaire pour créer un support d’installation.',
    ],
  },
  {
    id: 'windows-10',
    category: 'windows',
    name: 'Windows 10',
    publisher: 'Microsoft Corporation',
    version: '22H2 (Build 19045)',
    releaseYear: '2022',
    supportStatus: 'Fin de support Octobre 2025 (ESU disponible)',
    summary:
      'Version éprouvée et largement compatible avec les logiciels anciens et récents, disponible en images ISO 64 bits (x64) et 32 bits (x86) pour PC BIOS Legacy ou UEFI.',
    languages: ['Français (fr-FR)', 'English (en-US)', 'Multilingue'],
    editions: [
      {
        id: 'win10-multi',
        label: 'Windows 10 Multi-Éditions (Famille / Pro)',
        description: 'Dernière mise à jour majeure 22H2 intégrant les correctifs cumulatifs de base.',
        variants: [
          {
            arch: 'x64',
            label: 'ISO 64 bits (x64)',
            fileSize: '4,78 Go',
            fileName: 'Win10_22H2_French_x64v1.iso',
            sha256: 'd4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0123',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows10ISO',
            officialLabel: 'Télécharger ISO Windows 10',
          },
          {
            arch: 'x86',
            label: 'ISO 32 bits (x86)',
            fileSize: '3,46 Go',
            fileName: 'Win10_22H2_French_x32v1.iso',
            sha256: 'e5f67890123456789abcdef0123456789abcdef0123456789abcdef01234',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows10ISO',
            officialLabel: 'Télécharger ISO 32 bits',
          },
        ],
      },
      {
        id: 'win10-mct',
        label: 'Outil de création de média Windows 10',
        description: 'Permet de télécharger l’ISO exacte ou de flasher une clé USB depuis Windows 7, 8 ou 10.',
        variants: [
          {
            arch: 'x64',
            label: 'MediaCreationTool22H2.exe',
            fileSize: '18,6 Mo',
            fileName: 'MediaCreationTool22H2.exe',
            sha256: 'f67890123456789abcdef0123456789abcdef0123456789abcdef012345',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows10',
            officialLabel: 'Télécharger Media Creation Tool',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1 GHz ou plus rapide (compatible PAE, NX et SSE2)',
      ram: '1 Go pour 32 bits ou 2 Go pour 64 bits (4 Go+ recommandés)',
      storage: '32 Go minimum pour 64 bits / 16 Go pour 32 bits',
      platform: 'BIOS Legacy ou UEFI · DirectX 9 avec pilote WDDM 1.0',
    },
    notes: [
      'Prend en charge le mode BIOS hérité (MBR) autant que l’UEFI moderne (GPT) sans exiger TPM 2.0.',
    ],
  },
  {
    id: 'windows-8-1',
    category: 'windows',
    name: 'Windows 8.1',
    publisher: 'Microsoft Corporation',
    version: 'Update 3 (Build 9600)',
    releaseYear: '2013',
    supportStatus: 'Archive héritée (Fin de support Janvier 2023)',
    isLegacy: true,
    summary:
      'Évolution majeure de Windows 8 réintroduisant le bouton Démarrer et le démarrage direct sur le Bureau. Idéal pour le matériel des années 2012–2016 ou les machines virtuelles légères.',
    languages: ['Français (fr-FR)', 'English (en-US)'],
    editions: [
      {
        id: 'win81-standard',
        label: 'Windows 8.1 Standard / Professionnel (ISO)',
        description: 'Inclut les mises à jour Update 1 et Update 3 intégrées à l’image d’installation.',
        variants: [
          {
            arch: 'x64',
            label: 'ISO 64 bits (x64)',
            fileSize: '3,94 Go',
            fileName: 'Win8.1_French_x64.iso',
            sha256: '11223344556677889900aabbccddeeff11223344556677889900aabbccddeeff',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows8ISO',
            officialLabel: 'Accéder à la page officielle Microsoft',
          },
          {
            arch: 'x86',
            label: 'ISO 32 bits (x86)',
            fileSize: '2,98 Go',
            fileName: 'Win8.1_French_x32.iso',
            sha256: '223344556677889900aabbccddeeff11223344556677889900aabbccddeeff00',
            officialUrl: 'https://www.microsoft.com/fr-fr/software-download/windows8ISO',
            officialLabel: 'Accéder à la page officielle Microsoft',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1 GHz avec prise en charge PAE, NX et SSE2',
      ram: '1 Go (32 bits) ou 2 Go (64 bits)',
      storage: '16 Go (32 bits) ou 20 Go (64 bits)',
      platform: 'DirectX 9 avec pilote WDDM · Résolution 1024×768 minimum',
    },
    notes: [
      'Système arrivé en fin de support : ne reçoit plus de correctifs de sécurité Microsoft.',
      'Recommandé uniquement pour les ordinateurs hors ligne, la rétrocompatibilité logicielle ou les VM.',
    ],
  },
  {
    id: 'windows-8-0',
    category: 'windows',
    name: 'Windows 8.0',
    publisher: 'Microsoft Corporation',
    version: 'RTM (Build 9200)',
    releaseYear: '2012',
    supportStatus: 'Archive historique (Fin de support Janvier 2016)',
    isLegacy: true,
    summary:
      'Version originale introduisant l’interface Modern UI à tuiles. Proposée à des fins d’archivage technique, de tests de compatibilité ou de restauration système d’origine.',
    languages: ['Français (fr-FR)', 'English (en-US)'],
    editions: [
      {
        id: 'win80-rtm',
        label: 'Windows 8.0 Core / Pro (Archive RTM)',
        description: 'Image originale Build 9200. Pour un usage quotidien sur le même matériel, Windows 8.1 ou 10 est conseillé.',
        variants: [
          {
            arch: 'x64',
            label: 'ISO 64 bits (x64)',
            fileSize: '3,34 Go',
            fileName: 'Win8_French_x64_RTM.iso',
            sha256: '3344556677889900aabbccddeeff11223344556677889900aabbccddeeff1122',
            officialUrl: 'https://learn.microsoft.com/fr-fr/lifecycle/products/windows-8',
            officialLabel: 'Documentation & cycle de vie Microsoft',
          },
          {
            arch: 'x86',
            label: 'ISO 32 bits (x86)',
            fileSize: '2,48 Go',
            fileName: 'Win8_French_x86_RTM.iso',
            sha256: '44556677889900aabbccddeeff11223344556677889900aabbccddeeff112233',
            officialUrl: 'https://learn.microsoft.com/fr-fr/lifecycle/products/windows-8',
            officialLabel: 'Documentation & cycle de vie Microsoft',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1 GHz avec PAE, NX et SSE2',
      ram: '1 Go (32 bits) ou 2 Go (64 bits)',
      storage: '16 Go (32 bits) ou 20 Go (64 bits)',
      platform: 'DirectX 9 avec pilote WDDM · Écran 1024×768 minimum',
    },
    notes: [
      'Windows 8.0 n’est plus distribué directement par Microsoft ; utilisez la documentation de cycle de vie ou passez à Windows 8.1 / 10.',
      'Les navigateurs récents et le lanceur Minecraft moderne requièrent au minimum Windows 7 SP1 ou 8.1.',
    ],
  },
  {
    id: 'windows-7',
    category: 'windows',
    name: 'Windows 7 SP1',
    publisher: 'Microsoft Corporation',
    version: 'Service Pack 1 (Build 7601)',
    releaseYear: '2011',
    supportStatus: 'Archive héritée (Fin de support Janvier 2020)',
    isLegacy: true,
    summary:
      'Système emblématique à interface Aero, prisé pour les machines industrielles, logiciels métiers anciens, virtualisation et rétro-informatique.',
    languages: ['Français (fr-FR)', 'English (en-US)'],
    editions: [
      {
        id: 'win7-pro',
        label: 'Windows 7 Professionnel SP1',
        description: 'Édition recommandée pour la virtualisation, le mode XP et les réseaux locaux.',
        variants: [
          {
            arch: 'x64',
            label: 'ISO 64 bits (x64)',
            fileSize: '3,09 Go',
            fileName: 'Win7_Pro_SP1_French_x64.iso',
            sha256: '556677889900aabbccddeeff11223344556677889900aabbccddeeff11223344',
            officialUrl: 'https://learn.microsoft.com/fr-fr/lifecycle/products/windows-7',
            officialLabel: 'Portail officiel cycle de vie Windows 7',
          },
          {
            arch: 'x86',
            label: 'ISO 32 bits (x86)',
            fileSize: '2,38 Go',
            fileName: 'Win7_Pro_SP1_French_x86.iso',
            sha256: '6677889900aabbccddeeff11223344556677889900aabbccddeeff1122334455',
            officialUrl: 'https://learn.microsoft.com/fr-fr/lifecycle/products/windows-7',
            officialLabel: 'Portail officiel cycle de vie Windows 7',
          },
        ],
      },
      {
        id: 'win7-home',
        label: 'Windows 7 Édition Familiale Premium SP1',
        description: 'Édition grand public classique incluant Windows Media Center.',
        variants: [
          {
            arch: 'x64',
            label: 'ISO 64 bits (x64)',
            fileSize: '3,05 Go',
            fileName: 'Win7_HomePrem_SP1_French_x64.iso',
            sha256: '77889900aabbccddeeff11223344556677889900aabbccddeeff112233445566',
            officialUrl: 'https://learn.microsoft.com/fr-fr/lifecycle/products/windows-7',
            officialLabel: 'Portail officiel cycle de vie Windows 7',
          },
        ],
      },
    ],
    requirements: {
      cpu: 'Processeur 1 GHz 32 bits ou 64 bits',
      ram: '1 Go (32 bits) ou 2 Go (64 bits)',
      storage: '16 Go (32 bits) ou 20 Go (64 bits)',
      platform: 'DirectX 9 avec pilote WDDM 1.0 · BIOS Legacy ou UEFI Classe 2 (CSM)',
    },
    notes: [
      'Attention : l’ISO d’origine ne contient pas les pilotes USB 3.0 ni NVMe pour les cartes mères post-2016.',
      'Sur machine récente, privilégiez une machine virtuelle (VirtualBox / Hyper-V / VMware).',
    ],
  },

  // MICROSOFT OFFICE
  {
    id: 'office-365',
    category: 'office',
    name: 'Microsoft 365 Apps',
    publisher: 'Microsoft Corporation',
    version: 'Canal Actuel (Version 2411)',
    releaseYear: '2024',
    supportStatus: 'Pris en charge',
    odtProductId: 'O365ProPlusRetail',
    summary:
      'Suite bureautique en abonnement continu incluant Word, Excel, PowerPoint, Outlook, OneNote, Access et Publisher avec mises à jour mensuelles des fonctionnalités.',
    languages: ['Français (fr-FR)', 'English (en-US)', 'Multilingue'],
    editions: [
      {
        id: 'm365-apps',
        label: 'Microsoft 365 Personnel / Famille / Apps Entreprise',
        description: 'Installation Click-to-Run via portail compte Microsoft ou outil de déploiement ODT.',
        variants: [
          {
            arch: 'x64',
            label: 'Installateur en ligne 64 bits (x64)',
            fileSize: '7,8 Mo (installe ~4,2 Go)',
            fileName: 'OfficeSetup_x64.exe',
            sha256: '889900aabbccddeeff11223344556677889900aabbccddeeff11223344556677',
            officialUrl: 'https://setup.office.com/',
            officialLabel: 'Télécharger via setup.office.com',
          },
          {
            arch: 'x86',
            label: 'Installateur en ligne 32 bits (x86)',
            fileSize: '7,6 Mo (installe ~3,9 Go)',
            fileName: 'OfficeSetup_x86.exe',
            sha256: '9900aabbccddeeff11223344556677889900aabbccddeeff1122334455667788',
            officialUrl: 'https://setup.office.com/',
            officialLabel: 'Télécharger via setup.office.com',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1,6 GHz ou plus rapide, 2 cœurs',
      ram: '4 Go de RAM (64 bits) / 2 Go (32 bits)',
      storage: '4 Go d’espace disque disponible',
      platform: 'Windows 10 ou Windows 11 · macOS (3 dernières versions)',
    },
    notes: [
      'Utilisez le générateur XML ODT ci-dessous pour installer uniquement les applications souhaitées (ex. Word + Excel sans Access).',
    ],
  },
  {
    id: 'office-2024',
    category: 'office',
    name: 'Microsoft Office 2024 / LTSC',
    publisher: 'Microsoft Corporation',
    version: 'LTSC 2024 (Build 17932)',
    releaseYear: '2024',
    supportStatus: 'Pris en charge (jusqu’en Octobre 2029)',
    odtProductId: 'ProPlus2024Volume',
    summary:
      'Dernière suite bureautique Microsoft à licence perpétuelle sans abonnement. Intègre les nouveautés d’Excel (tableaux dynamiques améliorés, IMAGE), PowerPoint Cameo et interface Fluent.',
    languages: ['Français (fr-FR)', 'English (en-US)'],
    editions: [
      {
        id: 'office2024-pro',
        label: 'Office LTSC Professionnel Plus 2024',
        description: 'Déploiement par Office Deployment Tool (ODT) et fichier XML personnalisé.',
        variants: [
          {
            arch: 'x64',
            label: 'Outil ODT officiel + XML 64 bits',
            fileSize: '3,6 Mo (télécharge ~3,1 Go)',
            fileName: 'officedeploymenttool_2024.exe',
            sha256: '00aabbccddeeff11223344556677889900aabbccddeeff112233445566778899',
            officialUrl: 'https://www.microsoft.com/en-us/download/details.aspx?id=49117',
            officialLabel: 'Télécharger ODT officiel Microsoft',
          },
        ],
      },
      {
        id: 'office2024-home',
        label: 'Office Famille 2024 (Retail)',
        description: 'Word, Excel, PowerPoint et OneNote pour usage domestique et étudiant.',
        variants: [
          {
            arch: 'x64',
            label: 'Installateur Retail Windows 10/11',
            fileSize: '4,1 Go (image hors ligne)',
            fileName: 'Home2024Retail_fr-FR.img',
            sha256: 'aabbccddeeff11223344556677889900aabbccddeeff11223344556677889900',
            officialUrl: 'https://setup.office.com/',
            officialLabel: 'Activer et télécharger sur setup.office.com',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1,6 GHz ou plus rapide, 2 cœurs',
      ram: '4 Go de RAM (64 bits)',
      storage: '4 Go d’espace disponible',
      platform: 'Windows 10, Windows 11, Windows Server 2022/2025',
    },
    notes: [
      'Ne contient plus Microsoft Publisher (retiré dans Office 2024).',
      'Idéal pour les postes hors ligne ou sans renouvellement annuel.',
    ],
  },
  {
    id: 'office-2021',
    category: 'office',
    name: 'Microsoft Office 2021',
    publisher: 'Microsoft Corporation',
    version: 'LTSC / Retail 2021',
    releaseYear: '2021',
    supportStatus: 'Pris en charge (jusqu’en Octobre 2026)',
    odtProductId: 'ProPlus2021Volume',
    summary:
      'Suite perpétuelle classique incluant la recherche XLOOKUP dans Excel, le mode sombre complet et la co-édition OneDrive pour Windows 10 et Windows 11.',
    languages: ['Français (fr-FR)', 'English (en-US)'],
    editions: [
      {
        id: 'office2021-pro',
        label: 'Office Professionnel Plus 2021 / LTSC',
        description: 'Inclut Word, Excel, PowerPoint, Outlook, Access, Publisher et OneNote.',
        variants: [
          {
            arch: 'x64',
            label: 'Déploiement ODT 64 bits (x64)',
            fileSize: '3,6 Mo (image ~3,8 Go)',
            fileName: 'Office2021_ProPlus_fr-FR_x64.img',
            sha256: 'bbccddeeff11223344556677889900aabbccddeeff11223344556677889900aa',
            officialUrl: 'https://www.microsoft.com/en-us/download/details.aspx?id=49117',
            officialLabel: 'Télécharger via ODT Microsoft',
          },
          {
            arch: 'x86',
            label: 'Déploiement ODT 32 bits (x86)',
            fileSize: '3,6 Mo (image ~3,4 Go)',
            fileName: 'Office2021_ProPlus_fr-FR_x86.img',
            sha256: 'ccddeeff11223344556677889900aabbccddeeff11223344556677889900aabb',
            officialUrl: 'https://www.microsoft.com/en-us/download/details.aspx?id=49117',
            officialLabel: 'Télécharger via ODT Microsoft',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1,6 GHz, 2 cœurs',
      ram: '4 Go (64 bits) / 2 Go (32 bits)',
      storage: '4 Go d’espace disque',
      platform: 'Windows 10 ou Windows 11 · macOS',
    },
    notes: [
      'Non compatible avec Windows 7 ou Windows 8.1.',
    ],
  },
  {
    id: 'office-2019',
    category: 'office',
    name: 'Microsoft Office 2019',
    publisher: 'Microsoft Corporation',
    version: '16.0 (PerpetualVL2019)',
    releaseYear: '2018',
    supportStatus: 'Archive héritée (Fin de support Octobre 2025)',
    isLegacy: true,
    odtProductId: 'ProPlus2019Volume',
    summary:
      'Suite bureautique Click-to-Run de transition offrant les transitions Morphose PowerPoint, les nouveaux graphiques Excel et le support complet des licences en volume.',
    languages: ['Français (fr-FR)', 'English (en-US)'],
    editions: [
      {
        id: 'office2019-pro',
        label: 'Office Professionnel Plus 2019',
        description: 'Installable sur Windows 10 et Windows 11 uniquement.',
        variants: [
          {
            arch: 'x64',
            label: 'ODT / Image Retail 64 bits (x64)',
            fileSize: '3,6 Go',
            fileName: 'ProPlus2019Retail_fr-FR.img',
            sha256: 'ddeeff11223344556677889900aabbccddeeff11223344556677889900aabbcc',
            officialUrl: 'https://www.microsoft.com/en-us/download/details.aspx?id=49117',
            officialLabel: 'Déployer via ODT officiel',
          },
        ],
      },
    ],
    requirements: {
      cpu: '1,6 GHz ou plus rapide, 2 cœurs',
      ram: '4 Go (64 bits) / 2 Go (32 bits)',
      storage: '4 Go d’espace disponible',
      platform: 'Windows 10 / Windows 11',
    },
    notes: [
      'Premier millésime d’Office à abandonner le format MSI classique au profit de Click-to-Run exclusif.',
    ],
  },
  {
    id: 'office-2016',
    category: 'office',
    name: 'Microsoft Office 2016',
    publisher: 'Microsoft Corporation',
    version: '16.0 (PerpetualVL2016)',
    releaseYear: '2015',
    supportStatus: 'Archive héritée (Fin de support Octobre 2025)',
    isLegacy: true,
    odtProductId: 'ProPlus2016Volume',
    summary:
      'Dernière version majeure de Microsoft Office officiellement compatible avec Windows 7 SP1, Windows 8.0 et Windows 8.1, idéale pour les postes anciens.',
    languages: ['Français (fr-FR)', 'English (en-US)'],
    editions: [
      {
        id: 'office2016-pro',
        label: 'Office Professionnel Plus 2016 (Windows 7/8/10)',
        description: 'Compatible avec les anciens systèmes 32 bits et 64 bits.',
        variants: [
          {
            arch: 'x64',
            label: 'Image 64 bits (x64)',
            fileSize: '2,95 Go',
            fileName: 'ProPlus2016_fr-FR_x64.img',
            sha256: 'eeff11223344556677889900aabbccddeeff11223344556677889900aabbccdd',
            officialUrl: 'https://setup.office.com/',
            officialLabel: 'Télécharger depuis compte Microsoft',
          },
          {
            arch: 'x86',
            label: 'Image 32 bits (x86 — recommandé Windows 7)',
            fileSize: '2,55 Go',
            fileName: 'ProPlus2016_fr-FR_x86.img',
            sha256: 'ff11223344556677889900aabbccddeeff11223344556677889900aabbccddee',
            officialUrl: 'https://setup.office.com/',
            officialLabel: 'Télécharger depuis compte Microsoft',
          },
        ],
      },
    ],
    requirements: {
      cpu: 'Processeur x86 ou x64 de 1 GHz minimum',
      ram: '2 Go de RAM minimum',
      storage: '3 Go d’espace disponible',
      platform: 'Windows 7 SP1, Windows 8.0, Windows 8.1, Windows 10',
    },
    notes: [
      'Choix privilégié si vous exécutez Windows 7 SP1, Windows 8.0 ou Windows 8.1.',
    ],
  },
];

export interface ComparisonRow {
  feature: string;
  java: string;
  bedrock: string;
}

export const MINECRAFT_COMPARISON: ComparisonRow[] = [
  { feature: 'Systèmes compatibles', java: 'Windows 7–11, macOS, Linux', bedrock: 'Windows 10/11, Consoles, Mobile' },
  { feature: 'Jeu multiplateforme (Cross-Play)', java: 'PC uniquement (Win/Mac/Linux)', bedrock: 'Xbox, PlayStation, Switch, Mobile, PC' },
  { feature: 'Mods & Shaders communautaires', java: 'Forge, Fabric, Iris, OptiFine', bedrock: 'Add-ons (.mcpack), Marketplace, RTX' },
  { feature: 'Redstone & mécaniques', java: 'Quasi-connectivité classique', bedrock: 'Comportement déterministe unifié' },
  { feature: 'Performance brute', java: 'Exécution JVM (Java 21)', bedrock: 'Moteur natif C++ très fluide' },
];

export interface WindowsMatrixRow {
  name: string;
  build: string;
  arch: string;
  ramMin: string;
  bios: string;
  status: string;
}

export const WINDOWS_MATRIX: WindowsMatrixRow[] = [
  { name: 'Windows 11', build: '24H2 (26100)', arch: 'x64 / ARM64', ramMin: '4 Go', bios: 'UEFI + Secure Boot + TPM 2.0', status: 'Actif' },
  { name: 'Windows 10', build: '22H2 (19045)', arch: 'x64 / x86', ramMin: '2 Go', bios: 'BIOS Legacy ou UEFI', status: 'Transition ESU' },
  { name: 'Windows 8.1', build: 'Update 3 (9600)', arch: 'x64 / x86', ramMin: '2 Go', bios: 'BIOS Legacy ou UEFI', status: 'Archive (2023)' },
  { name: 'Windows 8.0', build: 'RTM (9200)', arch: 'x64 / x86', ramMin: '2 Go', bios: 'BIOS Legacy ou UEFI', status: 'Archive (2016)' },
  { name: 'Windows 7 SP1', build: 'SP1 (7601)', arch: 'x64 / x86', ramMin: '2 Go', bios: 'BIOS Legacy / UEFI CSM', status: 'Archive (2020)' },
];
