/**
 * PICSEL Hackathon - Three Worlds. One Big Idea.
 * Presented by VESIT-MCA & SPICE (Students' Personality, Intellect and Creativity Enhancement)
 */

export const REGISTRATION_URL = process.env.NEXT_PUBLIC_PICSEL_REGISTRATION_URL ?? ''
export const COMMUNITY_URL = process.env.NEXT_PUBLIC_PICSEL_COMMUNITY_URL ?? ''
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** Prefix root-relative public asset paths with basePath for subpath deployments (e.g. GitHub Pages). */
export function assetPath(path: string): string {
  if (!BASE_PATH || !path.startsWith('/')) return path
  return `${BASE_PATH}${path}`
}

export const SITE_CONFIG = {
  name: 'PICSEL',
  subtitle: 'THREE WORLDS. ONE BIG IDEA.',
  institution: 'VESIT-MCA',
  institutionFull: "Vivekanand Education Society's Institute of Technology",
  society: 'SPICE',
  societyFull: "Students' Personality, Intellect and Creativity Enhancement",
  location: 'VESIT Campus, Chembur, Mumbai',
  dates: 'First week of November 2026 · exact date TBA',
  status: 'Event week announced · more details soon',
}

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#worlds', label: 'Problem Statements' },
  { href: '#sponsors', label: 'Sponsors' },
  { href: '#prizes', label: 'Prizes' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#faq', label: 'FAQ' },
  { href: '#team', label: 'Team' },
  { href: '#gallery', label: 'Gallery' },
] as const

export type WorldId = 'hub' | 'overworld' | 'nether' | 'the-end'

export interface WorldData {
  id: WorldId
  number: string
  name: string
  badge: string
  subtitle: string
  tagline: string
  description: string
  image: string
  themeColor: string
  glowColor: string
  accentColor: string
  character: string
  characterSpeech: string
  cardSubtitle: string
  buttonLabel: string
  tracks: {
    code: string
    title: string
    category: string
    difficulty: 'Normal' | 'Hard' | 'Hardcore'
    summary: string
    bullets: string[]
    techFocus: string[]
  }[]
}

export const WORLDS: Record<'overworld' | 'nether' | 'the-end', WorldData> = {
  overworld: {
    id: 'overworld',
    number: 'WORLD 1',
    name: 'OVERWORLD',
    badge: 'WORLD 1 · OVERWORLD',
    subtitle: 'EXPLORE REAL-WORLD CHALLENGES',
    tagline: 'Gather resources, build foundations, solve daily friction.',
    description:
      'Tackle grounded, tangible problems that impact human lives every day. From campus utilities and accessible learning tools to community climate resilience, the Overworld is your sandbox for practical innovation.',
    image: assetPath('/picsel/clean-overworld.jpg'),
    themeColor: '#5da433',
    glowColor: 'rgba(93, 164, 51, 0.4)',
    accentColor: '#88e33e',
    character: 'Villager',
    characterSpeech: 'Ready to solve a challenge from the Overworld? Hrmmm...',
    cardSubtitle: 'Real-world problems. Practical solutions. Lasting impact.',
    buttonLabel: 'VIEW FULL PROBLEM STATEMENT →',
    tracks: [
      {
        code: 'OW-01',
        title: 'Smart Campus & Daily Logistics',
        category: 'Everyday Systems',
        difficulty: 'Normal',
        summary: 'Streamline the bottlenecks students and faculty face daily.',
        bullets: [
          'Dynamic lab allocation & real-time seat tracking',
          'Autonomous lost-and-found matching with image recognition',
          'Intelligent canteen token dispatch to eliminate 30-min queues',
        ],
        techFocus: ['Next.js / React', 'Node.js', 'PostgreSQL', 'WebSockets'],
      },
      {
        code: 'OW-02',
        title: 'Accessible Learning & Assistive Tech',
        category: 'Education & Inclusion',
        difficulty: 'Normal',
        summary: 'Break digital barriers for neurodivergent and differently-abled students.',
        bullets: [
          'Instant offline sign-language translator for lecture streams',
          'Haptic and screen-reader optimized study environments',
          'Adaptive reading tools for dyslexia and visual impairments',
        ],
        techFocus: ['Computer Vision', 'Web Speech API', 'Accessible UI/ARIA'],
      },
      {
        code: 'OW-03',
        title: 'Community Ecology & Resource Circularity',
        category: 'Green Tech & Civic Impact',
        difficulty: 'Hard',
        summary: 'Empower neighborhoods and universities to conserve water, energy, and food.',
        bullets: [
          'Peer-to-peer campus surplus food and textbook sharing',
          'IoT-driven greywater monitoring for community gardens',
          'Neighborhood e-waste triage and micro-recycling pathways',
        ],
        techFocus: ['Geo-spatial API', 'IoT Sensors', 'Mobile PWA'],
      },
    ],
  },
  nether: {
    id: 'nether',
    number: 'WORLD 2',
    name: 'NETHER',
    badge: 'WORLD 2 · NETHER',
    subtitle: 'BUILD BOLDER SOLUTIONS',
    tagline: 'High-heat crucible. Mission-critical systems and zero-latency engineering.',
    description:
      'Take on complex, high-stakes challenges that push you to think beyond the obvious. The Nether challenges you to design bold, resilient, fault-tolerant solutions for real-world enterprise and high-pressure domains.',
    image: assetPath('/picsel/clean-nether.jpg'),
    themeColor: '#e64326',
    glowColor: 'rgba(230, 67, 38, 0.45)',
    accentColor: '#ff773d',
    character: 'Piglin',
    characterSpeech: 'Bold ideas thrive in the Nether. Ready to take on the challenge? EXPLORE THE CHALLENGE →',
    cardSubtitle: 'High stakes. Resilient engineering. Zero compromise.',
    buttonLabel: 'VIEW PROBLEM STATEMENT →',
    tracks: [
      {
        code: 'NTR-01',
        title: 'Fraud Detection & Financial Telemetry',
        category: 'FinTech & Cryptosecurity',
        difficulty: 'Hard',
        summary: 'Detect anomalous fund routing and identity spoofing under sub-100ms latency constraints.',
        bullets: [
          'Graph neural network for detecting coordinated ring transactions',
          'Biometric and behavioural anomaly scoring without storing raw PII',
          'Decentralized dispute resolution protocols with escrow safety nets',
        ],
        techFocus: ['Python / PyTorch', 'Go / Rust', 'Kafka', 'Redis'],
      },
      {
        code: 'NTR-02',
        title: 'Zero-Trust Vaults & Automated Cyber Defense',
        category: 'Security & Infrastructure',
        difficulty: 'Hardcore',
        summary: 'Build proactive shield mechanisms that repel DDoS and credential credential-stuffing.',
        bullets: [
          'Automated honeytoken traps that quarantine malicious actors',
          'Post-quantum lightweight cryptographic signatures for internal APIs',
          'Self-healing container orchestrator upon memory intrusion',
        ],
        techFocus: ['eBPF', 'Rust', 'Docker / K8s', 'Zero-Knowledge Proofs'],
      },
      {
        code: 'NTR-03',
        title: 'Real-Time Emergency Logistics & Disaster Dispatch',
        category: 'Distributed Systems',
        difficulty: 'Hardcore',
        summary: 'Coordinate first-responders, hospital beds, and supply chains when networks collapse.',
        bullets: [
          'Mesh-networking emergency sync over Bluetooth LE & LoRa',
          'Dynamic routing around blocked infrastructure with real-time crowd alerts',
          'Priority triage algorithmic engine for critical resource allocation',
        ],
        techFocus: ['WebRTC Mesh', 'Offline-First DB (CRDTs)', 'FastAPI'],
      },
    ],
  },
  'the-end': {
    id: 'the-end',
    number: 'WORLD 3',
    name: 'THE END',
    badge: 'WORLD 3 · THE END',
    subtitle: 'INNOVATE BEYOND BOUNDARIES',
    tagline: 'The outer void. Autonomous swarms, spatial frontiers, and uncharted ideas.',
    description:
      "Take on open-ended, future-focused challenges that push you to reimagine what's possible. The End challenges you to think beyond limits and build solutions for a brighter tomorrow.",
    image: assetPath('/picsel/clean-the-end.jpg'),
    themeColor: '#9c38cf',
    glowColor: 'rgba(156, 56, 207, 0.45)',
    accentColor: '#d670ff',
    character: 'Enderman',
    characterSpeech: 'The End holds secrets from beyond the void. Venture into uncharted code...',
    cardSubtitle: 'Future-focused problem spaces. Creative and unconventional solutions.',
    buttonLabel: 'VIEW PROBLEM STATEMENT →',
    tracks: [
      {
        code: 'END-01',
        title: 'Autonomous Multi-Agent AI Swarms',
        category: 'Next-Gen Intelligence',
        difficulty: 'Hardcore',
        summary: 'Orchestrate teams of specialized autonomous agents that plan, verify, and execute complex workflows.',
        bullets: [
          'Self-debugging code repair swarm with continuous integration test runners',
          'Multi-perspective market and research synthesizers with cross-debate logic',
          'Autonomous disaster simulation agent sandbox with human-in-the-loop overrides',
        ],
        techFocus: ['LLM Orchestration', 'LangGraph / AutoGen', 'Embeddings', 'Python'],
      },
      {
        code: 'END-02',
        title: 'Spatial Web & WebGPU Immersion',
        category: 'Spatial Computing',
        difficulty: 'Hard',
        summary: 'Bring high-performance 3D spatial experiences straight into the browser without native app downloads.',
        bullets: [
          'Interactive 3D digital twins of university campuses and scientific instruments',
          'WebXR spatial collaborative workspace with spatial audio & hand tracking',
          'Voxel-based collaborative data visualization engines running at 60fps',
        ],
        techFocus: ['Three.js / WebGPU', 'WebXR', 'GLSL Shaders', 'WebSockets'],
      },
      {
        code: 'END-03',
        title: 'Decentralized Sovereignty & Verifiable Data',
        category: 'Decentralized Web & Privacy',
        difficulty: 'Hardcore',
        summary: 'Restore digital sovereignty with verifiable credentials and cryptographic proofs.',
        bullets: [
          'Verifiable tamper-proof academic degree credentials on public ledgers',
          'Decentralized peer-to-peer storage vault with zero-knowledge retrieval',
          'Private verifiable voting mechanism for student councils and DAOs',
        ],
        techFocus: ['ZK-SNARKs', 'Solidity / EVM', 'IPFS / Arweave', 'Ethers.js'],
      },
    ],
  },
}

export const TIMELINE_STAGES = [
  {
    phase: '01',
    name: 'Spawn Point & The Signal',
    world: 'Overworld',
    day: 'Day 1 · 08:30 AM',
    desc: 'Adventurers check-in at VESIT campus. Kit collection, network setup, breakfast buffet, and the grand opening ceremony.',
    tag: 'Spawning',
    icon: 'compass',
  },
  {
    phase: '02',
    name: 'Crafting Table & Hacking Kickoff',
    world: 'Overworld',
    day: 'Day 1 · 11:00 AM',
    desc: 'The official 24-hour sprint begins! Teams lock down problem statements, open GitHub repos, and formulate architecture.',
    tag: 'Crafting',
    icon: 'pickaxe',
  },
  {
    phase: '03',
    name: 'Mentor Round & Nether Inspection',
    world: 'Nether',
    day: 'Day 1 · 04:30 PM',
    desc: 'Senior industry engineers and VESIT alumni review Git commits, refine project trajectories, and unblock architectural bottlenecks.',
    tag: 'Crucible',
    icon: 'fire',
  },
  {
    phase: '04',
    name: 'Midnight Nether Speedrun',
    world: 'Nether',
    day: 'Day 1 · 11:59 PM',
    desc: 'Hot midnight snacks, Red Bull/coffee stations, secret gaming tournaments, mini speed-coding quizzes, and nighttime bug squashing.',
    tag: 'Night Run',
    icon: 'sword',
  },
  {
    phase: '05',
    name: 'Sunrise Enchantments & Feature Freeze',
    world: 'The End',
    day: 'Day 2 · 08:00 AM',
    desc: 'Final touches, README polish, demo video exports, and code repository lockdown. Breakfast served at campus lawn.',
    tag: 'Enchanting',
    icon: 'potion',
  },
  {
    phase: '06',
    name: 'The Ender Dragon Pitch & Victory Gala',
    world: 'The End',
    day: 'Day 2 · 11:30 AM',
    desc: 'Top finalist teams pitch live on main auditorium stage before the jury. Grand prize distribution, trophies, and celebration!',
    tag: 'Boss Battle',
    icon: 'dragon',
  },
]

export const PRIZES = [
  {
    tier: 'Ender Dragon Slayer (1st Place)',
    rank: '01',
    reward: '₹45,000+',
    badge: 'Diamond Trophy Tier',
    color: '#4dedf4',
    loot: [
      'Custom Carved Minecraft Diamond Champion Trophy',
      'Direct Mentorship & Fast-Track Incubator Access',
      'Exclusive SPICE & PICSEL Hacker Hoodies & Swag Kit',
      'Cloud Server Credits + Premium API Credits Bundle',
    ],
  },
  {
    tier: 'Nether Fortress Conqueror (2nd Place)',
    rank: '02',
    reward: '₹25,000+',
    badge: 'Netherite Ingot Tier',
    color: '#e64326',
    loot: [
      'Handcrafted Netherite Plaque of Excellence',
      'Sponsor Hardware Perks & Dev Goodies',
      'Hacker Swag Box + Certificate of Distinction',
      'Cloud Compute Credits',
    ],
  },
  {
    tier: 'Redstone Grandmaster (3rd Place)',
    rank: '03',
    reward: '₹15,000+',
    badge: 'Redstone Torch Tier',
    color: '#ffaa00',
    loot: [
      'Redstone Innovator Keepsake Trophy',
      'Tech Accessories Bundle & Mechanical Keyboards',
      'Certificate of Merit & Recognition',
    ],
  },
]

export const SPECIAL_BOUNTIES = [
  {
    title: 'Best Texture Pack (UI/UX Excellence)',
    reward: '₹5,000',
    icon: 'paint',
    description: 'Awarded to the project with the most immersive, polished, and delightful user interface.',
  },
  {
    title: 'Redstone Architecture (Cleanest Code)',
    reward: '₹5,000',
    icon: 'cpu',
    description: 'For modular, maintainable, production-ready codebase with test coverage and CI/CD.',
  },
  {
    title: 'Overworld Community Choice',
    reward: '₹5,000',
    icon: 'heart',
    description: 'Voted on-site by all participating hackers during the expo walkthrough.',
  },
  {
    title: 'Best Solo/Duo Speedrunner',
    reward: 'Special Loot Box',
    icon: 'zap',
    description: 'Honoring small 1 or 2-person squads that build an extraordinary prototype against the odds.',
  },
]

export const FAQS = [
  {
    tag: 'SPAWN RULES',
    item: 'compass',
    q: 'How do I spawn into PICSEL? (Who can participate?)',
    a: 'PICSEL is an original Minecraft-themed student hackathon presented by VESIT-MCA in collaboration with the SPICE student enhancement committee. Any undergraduate or postgraduate student across India ready to code, craft, and ship can enter the server.',
  },
  {
    tag: 'PARTY SIZE',
    item: 'banner',
    q: 'How many adventurers can form a guild party?',
    a: 'Parties can hold 2 to 4 builders. If you spawn solo during registration, our Guild Lounge (Discord / WhatsApp) helps you team up with fellow adventurers before the opening bell.',
  },
  {
    tag: 'CRAFTING STACK',
    item: 'redstone',
    q: 'Do we have to craft a Minecraft mod, or can we use any tech stack?',
    a: 'No Minecraft mod required! The Three Worlds (Overworld = Real-World Web/Mobile, Nether = High-Stakes FinTech & Security, The End = DeepTech & AI) are your quest tracks. Craft with React, Python, AI agents, hardware, or any stack you love.',
  },
  {
    tag: 'SERVER COORDS',
    item: 'map',
    q: 'Where are the server coordinates? (Online or on-campus?)',
    a: 'PICSEL is an in-person, 24-hour LAN-style sprint hosted on-campus at Vivekanand Education Society’s Institute of Technology (VESIT), Chembur, Mumbai. Fast Wi-Fi, power, food chests, and rest zones are all provided.',
  },
  {
    tag: 'BOSS RUBRIC',
    item: 'star',
    q: 'How do the Council of Elders judge our final builds?',
    a: 'Industry veterans, founders, and VESIT alumni score builds across four pillars: Working Prototype (30%), Innovation & Creativity (25%), Redstone Architecture & Code Quality (25%), and Real-World Impact & Pitch (20%).',
  },
  {
    tag: 'EMERALD COST',
    item: 'emerald',
    q: 'Does stepping through the portal cost emeralds? (Entry fee)',
    a: 'Zero emeralds! Participation in PICSEL is 100% free for all shortlisted teams—meals, swag loot, Wi-Fi, and mentor workshops are covered by VESIT-MCA and our guild partners.',
  },
]

export function seeded(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
