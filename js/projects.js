/**
 * PROJECTS DATA
 * Edit this array to update projects.
 *
 * Every card always shows four actions. If a link is null the slot still
 * shows, greyed out, so the space is kept until the link is ready.
 *
 *   repoUrl   – "Source code"  → public GitHub repository
 *   (details) – "Details"      → opens the modal (always available)
 *   videoUrl  – "Demo video"   → YouTube / Drive / Loom link (null = "Coming soon")
 *   tryUrl    – "Try it live"  → Appetize.io link, runs the app in the browser
 *
 * Other fields:
 *   id, number, title, tagline, summary, description, features[], tech[],
 *   repoNote   – shown instead of a repo link (e.g. "Private client project")
 *   thesisUrl  – optional extra document link
 *   highlights – three short points previewed on the card
 *   facts      – "At a glance" panel in Details (type, year, status, role, platforms, code)
 *   learned    – "What I learned" list in Details
 *   featured   – true = shown in the first row
 *   logo       – the app's real launcher icon (null = show the SVG icon instead)
 *   color      – the logo's main colour, used for a soft tint on the card
 *   icon       – inline SVG fallback
 */

const PROJECTS = [
  {
    id: "volterra-vim-solver",
    facts: {"type": "Final year project", "year": "2026", "status": "Completed", "role": "Solo developer", "platforms": "Android · iOS · Web", "code": "15.6k lines · 36 files · 16 tests"},
    learned: ["Turning a maths method from class into working, tested code", "Typesetting equations cleanly on a small screen", "Reading handwritten or printed equations from a photo"],
    highlights: ["Solves first- and second-kind equations", "Scan a photo of the equation", "Step-by-step VIM working"],
    logo: "assets/images/projects/volterra-vim-solver.png",
    color: "#2dd4bf",
    number: "01",
    title: "Volterra VIM Solver",
    tagline: "Final year project · B.Sc. Mathematics",
    summary: "My final year maths project. Solves first- and second-kind Volterra integral equations on your phone and shows every VIM step.",
    description: "This started as my final year project for my B.Sc. Mathematics at the University of Ilorin. I wanted to build something that came straight out of what I was studying, so I built a Flutter app that solves linear and non-linear Volterra integral equations with the Variational Iteration Method (VIM). You can type an equation in field by field, or take a photo of a handwritten or printed one, and the app walks through each iteration with properly typeset maths. The full thesis is in the repository.",
    features: [
      "Solves first-kind and second-kind Volterra integral equations",
      "Enter f(x), the kernel K(x,t), limits and iterations, or scan a photo of the equation",
      "Step-by-step iterations (y₀, y₁ … yₙ) with typeset maths",
      "Residual check on the final answer",
      "History of past solves, light and dark themes",
    ],
    tech: ["Flutter", "Dart", "OpenAI API", "Provider", "Math typesetting"],
    repoUrl: "https://github.com/oyeniyi66/volterra-vim-solver-app",
    videoUrl: "assets/demo/volterra-vim-solver.mp4",
    tryUrl: "https://appetize.io/app/b_hgqzjgbr2enwoq7d5queqe3xoq",
    thesisUrl: "https://github.com/oyeniyi66/volterra-vim-solver-app/blob/main/Volterra_VIM_Project_Thesis.pdf",
    featured: true,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M4 7h16M4 12h16M4 17h10"/>
      <circle cx="19" cy="17" r="3"/>
    </svg>`,
  },
  {
    id: "skyline",
    facts: {"type": "Personal project", "year": "2026", "status": "Completed", "role": "Solo developer", "platforms": "Android · iOS · Web", "code": "4.9k lines · 42 files"},
    learned: ["Blending several live data sources into one score", "Reading real steps from the phone's motion sensors", "GPS, reverse geocoding and local notifications in Flutter"],
    highlights: ["Live weather plus step tracking", "A walkability score out of 100", "Best time of day to go walking"],
    logo: "assets/images/projects/skyline.png",
    color: "#5aa9ff",
    number: "02",
    title: "Skyline",
    tagline: "Weather and walking in one app",
    summary: "A Flutter app that pairs live weather with step tracking, then tells you not just what the weather is, but whether it's a good time to go for a walk.",
    description: "Skyline pairs live weather with step tracking and connects the two. It pulls current conditions, hourly data and a 7-day forecast from Open-Meteo (no API key needed), finds your real location with GPS, and counts your real steps from the phone's motion sensors. It then blends temperature, rain, UV, wind and air quality into a single walkability score from 0 to 100, and a best-time-to-walk timeline that colours each upcoming hour so you can pick the nicest window at a glance. Every screen has its own sky-inspired colour with glass panels, and the weather icons are day and night aware. I built the whole thing from scratch.",
    features: [
      "Live weather from Open-Meteo: current, hourly and a 7-day forecast, no API key",
      "Real location with GPS, reverse-geocoded to your actual town",
      "Step counter that reads real walking from the phone's motion sensors",
      "Walkability score (0 to 100) from temperature, rain, UV, wind and air quality",
      "Best-time-to-walk timeline, plus an air quality and UV screen",
      "Notifications for step goals and a morning weather greeting, with a completion chime",
      "Celsius/Fahrenheit, 12h/24h, km/miles toggles and an adjustable step goal",
    ],
    tech: ["Flutter", "Dart", "Open-Meteo API", "Provider", "Geolocator", "sensors_plus"],
    repoUrl: "https://github.com/oyeniyi66/Skyline",
    videoUrl: "assets/demo/skyline.mp4",
    tryUrl: "https://appetize.io/app/b_gn4a7ad4cguwwebwhvtmzjsa24",
    thesisUrl: null,
    featured: true,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/>
    </svg>`,
  },
  {
    id: "country-explorer",
    facts: {"type": "HNG Internship · Stage 2", "year": "2025", "status": "Completed", "role": "Solo developer", "platforms": "Android · iOS", "code": "2.5k lines · 14 files · 1 test"},
    learned: ["Paging, caching and refreshing data from a public REST API", "Search, filters and sorting that stay fast on 250+ items", "Offline-first design with a daily refresh"],
    highlights: ["All 254 countries, live data", "Filter by continent and language", "Works offline"],
    logo: "assets/images/projects/country-explorer.png",
    color: "#4f7fe0",
    number: "03",
    title: "Country Explorer",
    tagline: "HNG Internship · Mobile Stage 2",
    summary: "Explore all 254 countries and territories with live data: search, filter by continent or language, and save favourites.",
    description: "Built for the HNG Internship Mobile Stage Two task. Country Explorer pulls live data from the REST Countries API and lets you browse every country in the world, grouped A to Z. You can search by name or capital, filter by continent, language or time zone, sort by population or area, and switch between list and grid. Each country has its own page with the flag, key stats, languages, currencies and neighbouring countries you can tap through to. Data is cached on the phone so it still works offline.",
    features: [
      "All 254 countries and territories, grouped A–Z with search by name or capital",
      "Filter by continent, language and time zone; sort by name, population or area",
      "Country page with flag, population, area, density, languages, currencies and neighbours",
      "Favourites and light/dark theme, saved between launches",
      "Works offline: data is cached on the device and refreshed daily",
      "\"Surprise me\" opens a random country",
    ],
    tech: ["Flutter", "Dart", "REST API", "Provider", "Offline cache"],
    repoUrl: "https://github.com/oyeniyi66/Country-Explorer",
    videoUrl: "assets/demo/country-explorer.mp4",
    tryUrl: "https://appetize.io/app/b_nfs4hefvzgd6uq4u3x44pmvaz4",
    thesisUrl: null,
    featured: true,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="12" cy="12" r="10"/>
      <path d="M2 12h20"/>
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
    </svg>`,
  },
  {
    id: "laundry-management-app",
    facts: {"type": "Client project", "year": "2026", "status": "In development", "role": "Solo developer for a local business", "platforms": "Android · iOS", "code": "13.7k lines · 72 files"},
    learned: ["Building for a real client and their day-to-day workflow", "Multi-step order flows with scheduling rules", "Push notifications and generating PDF receipts"],
    highlights: ["Book pickups and track orders", "Wallet, cards and PDF receipts", "Admin dashboard for staff"],
    logo: null,
    color: null,
    number: "06",
    title: "Laundry Management App",
    tagline: "Built for a real local laundry business",
    summary: "A full ordering app for a local laundry: book pickups, track orders, pay from a wallet, and run it all from an admin dashboard.",
    description: "A local laundry business needed a proper way to take and manage orders, so I built this app for them. Customers pick the clothes they want cleaned, choose an address and a pickup time, review and confirm, then track the order through each stage or reschedule it. There are ironing packages with their own schedule, a wallet, saved cards and PDF receipts, and push notifications for order updates. Staff get an admin dashboard to see and update every order. It was my first app for a real client, and it taught me what actually matters when you build for someone else.",
    features: [
      "Order flow: pick items, choose address and pickup time, review and confirm",
      "Order tracking, rescheduling and order history",
      "Ironing packages with their own schedule",
      "Wallet, saved cards and downloadable PDF receipts",
      "Push notifications with Firebase Cloud Messaging",
      "Sign-up with email and phone verification, refer-and-earn",
      "Admin dashboard to manage every order",
    ],
    tech: ["Flutter", "Dart", "Firebase Messaging", "REST API", "Provider", "PDF"],
    repoUrl: null,
    repoNote: "Private client project",
    videoUrl: null,
    tryUrl: null,
    thesisUrl: null,
    featured: false,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M3 6l3 13h12l3-13H3z"/>
      <path d="M8 6V5a2 2 0 012-2h4a2 2 0 012 2v1"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>`,
  },
  {
    id: "paybridge",
    facts: {"type": "Hackathon project · NEAR", "year": "2026", "status": "In development", "role": "Solo developer", "platforms": "Android · iOS", "code": "44+ files"},
    learned: ["Connecting a Flutter app to a blockchain wallet", "Generating and reading QR codes for payments", "Riverpod and go_router on a larger app"],
    highlights: ["Crypto payments on NEAR", "QR invoices for customers", "Live NEAR price conversion"],
    logo: null,
    color: "#00ec97",
    number: "07",
    title: "PayBridge",
    tagline: "NEAR Hackathon 2026 · crypto payments for business",
    summary: "A crypto payments app for small businesses on the NEAR blockchain: connect a wallet, send and request payments, and bill customers with QR invoices.",
    description: "PayBridge is a payments app I built for the NEAR Hackathon 2026, aimed at small businesses that want to get paid in crypto without the usual hassle. You connect a NEAR wallet, then send and request payments, create invoices with a QR code a customer can scan to pay, and track every transaction. There's a dashboard with your balances, live NEAR price conversion so amounts show in a currency you understand, and simple analytics. The whole idea was \"smart payments, simple business\".",
    features: [
      "Connect a NEAR wallet to send, request and receive payments",
      "Create invoices with a scannable QR code for customers to pay",
      "Transaction history and detail, with a dashboard of balances",
      "Live NEAR price conversion to a familiar currency",
      "Business profile, analytics and secure token storage",
    ],
    tech: ["Flutter", "Dart", "NEAR / Web3", "Riverpod", "go_router", "REST APIs"],
    repoUrl: null,
    repoNote: "Built for NEAR Hackathon 2026",
    videoUrl: null,
    tryUrl: null,
    thesisUrl: null,
    featured: false,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="2" y="5" width="20" height="14" rx="2"/>
      <path d="M2 10h20"/>
      <path d="M6 15h4"/>
    </svg>`,
  },
  {
    id: "3d-avatar-studio",
    facts: {"type": "HNG Internship · Stage 3", "year": "2025", "status": "Completed", "role": "Solo developer", "platforms": "Android · iOS · Web", "code": "870 lines · 6 files · 1 test"},
    learned: ["Loading and controlling animated 3D models in Flutter", "Responsive layouts that change from phone to tablet", "Saving user preferences and theming with Material 3"],
    highlights: ["2 characters, 5 animations each", "Drag to rotate, pinch to zoom", "Sync both avatars in one tap"],
    logo: null,
    color: null,
    number: "04",
    title: "3D Avatar Studio",
    tagline: "HNG Internship · Mobile Stage 3",
    summary: "Two animated 3D characters you can rotate, zoom and make idle, walk, run, jump or dance, right on your phone.",
    description: "Built for the HNG Internship Mobile Stage Three task. The app renders two 3D characters (male and female) and lets you switch between five animations, drag to rotate and pinch to zoom. On phones you see one avatar at a time; on tablets, desktop and web both sit side by side, and a sync mode plays the same action on both. Getting 3D to load and run smoothly inside Flutter, with progress and retry when a model fails, taught me a lot about rendering and performance.",
    features: [
      "Two 3D characters with five animations each: idle, walk, run, jump, dance",
      "Drag to rotate, pinch to zoom, play/pause and reset camera",
      "Responsive: one avatar on phones, side by side on wider screens",
      "Sync mode plays the same action on both avatars",
      "Light/dark theme and six accent colours, saved between launches",
    ],
    tech: ["Flutter", "Dart", "Material 3", "3D (.glb)", "shared_preferences"],
    repoUrl: "https://github.com/oyeniyi66/flutter-3d-project",
    videoUrl: "assets/demo/3d-avatar-studio.mp4",
    tryUrl: "https://appetize.io/app/b_lk7vu6qdqvedumedssuy4pgxie",
    thesisUrl: null,
    featured: false,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
      <path d="M2 17l10 5 10-5"/>
      <path d="M2 12l10 5 10-5"/>
    </svg>`,
  },
  {
    id: "dice-tower-clash",
    facts: {"type": "Personal project", "year": "2026", "status": "Completed", "role": "Solo developer", "platforms": "Android · iOS", "code": "2.2k lines · 9 files · 2 tests"},
    learned: ["Physics-style 3D dice animation in pure Flutter", "Writing a computer opponent with three difficulty levels", "Adding sound, music and haptics without slowing the app"],
    highlights: ["Real tumbling 3D dice", "Build your tower or sabotage", "Play a friend or the computer"],
    logo: "assets/images/projects/dice-tower-clash.png",
    color: "#8b6cff",
    number: "09",
    title: "Dice: Tower Clash",
    tagline: "Two-player dice battle game",
    summary: "Roll real 3D dice, build your tower floor by floor, and sabotage your rival when you roll doubles or a seven.",
    description: "A two-player dice battle built with Flutter. You roll two 3D dice and either add the total to your own tower or, if you roll doubles or a seven, knock that many floors off your rival's tower. First tower to the goal wins. You can play the computer on Easy, Medium or Hard, or pass the phone to a friend. I used it to push Flutter animation as far as I could: the dice tumble and bounce with shadows, and the towers grow, shake and flash when they get hit.",
    features: [
      "Real tumbling 3D dice with bounces, shadows and six dice skins",
      "Build or sabotage: doubles or a 7 unlock an attack on your rival",
      "Computer opponent on Easy, Medium and Hard, or two players on one phone",
      "Original sound effects, music and vibration feedback",
      "Win/loss record and streaks per difficulty, saved between launches",
    ],
    tech: ["Flutter", "Dart", "Animation", "audioplayers", "vector_math"],
    repoUrl: null,
    repoNote: "Not on GitHub yet",
    videoUrl: "assets/demo/dice-tower-clash.mp4",
    tryUrl: "https://appetize.io/app/b_qy4wewd3yck3th6pmwmazcjitu",
    thesisUrl: null,
    featured: false,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="2" y="2" width="20" height="20" rx="4"/>
      <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
      <circle cx="16" cy="8" r="1.5" fill="currentColor"/>
      <circle cx="8" cy="16" r="1.5" fill="currentColor"/>
      <circle cx="16" cy="16" r="1.5" fill="currentColor"/>
    </svg>`,
  },
  {
    id: "quiz-app",
    facts: {"type": "Personal project", "year": "2026", "status": "Completed", "role": "Solo developer", "platforms": "Android · iOS", "code": "1.4k lines · 13 files · 1 test"},
    learned: ["Keeping state across several screens", "Designing a clear review screen for results"],
    highlights: ["20 true-or-fake questions", "Go back and change answers", "Full review with the facts"],
    logo: "assets/images/projects/quiz-app.png",
    color: "#d6d3d1",
    number: "10",
    title: "Quiz: Fake or True?",
    tagline: "20 facts that sound fake but are true",
    summary: "A quiz of 20 facts that sound made up but are real. Answer them all, then see your score and the story behind each one.",
    description: "A Flutter quiz built around 20 facts that sound fake but are true. You pick an answer for each question and move freely with Back and Next; nothing tells you right or wrong until the end. Then you get your score, and the results screen shows every question, your answer, the correct one and the fact behind it. It was good practice for keeping state across several screens and for building a clean, black-themed UI.",
    features: [
      "20 surprising true-or-fake questions",
      "Move back and forth between questions before you finish",
      "Score screen, then a full review with the fact behind each answer",
      "Widget tests included",
    ],
    tech: ["Flutter", "Dart", "State management", "Google Fonts"],
    repoUrl: "https://github.com/oyeniyi66/Quiz-App",
    videoUrl: "assets/demo/quiz.mp4",
    tryUrl: "https://appetize.io/app/b_or2r6fvtokomc2vks53uks2zvm",
    thesisUrl: null,
    featured: false,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="12" cy="12" r="10"/>
      <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/>
      <line x1="12" y1="17" x2="12.01" y2="17" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: "dormio-app",
    facts: {"type": "Team project · Dormio Rentals", "year": "2026", "status": "In development", "role": "Mobile developer in a team", "platforms": "Android · iOS", "code": "1.3k lines · 6 files · 1 test"},
    learned: ["Working in a team with branches and pull requests", "Building reusable widgets for other developers"],
    highlights: ["Login and registration", "Account verification", "Built with a team"],
    logo: null,
    color: null,
    number: "08",
    title: "Dormio",
    tagline: "Team project · Dormio Rentals",
    summary: "A Flutter app, built with a team, to help students find and manage accommodation.",
    description: "Dormio is a student accommodation app I'm building as part of the Dormio Rentals team. The goal is to make it easier for students to find somewhere to stay and manage their housing. My work so far covers the sign-in and registration flow, account verification and the first version of the dashboard, plus reusable custom widgets for the rest of the team. Still in active development.",
    features: [
      "Login and registration screens",
      "Account verification flow",
      "Dashboard (first version)",
      "Shared custom button and text-field widgets",
    ],
    tech: ["Flutter", "Dart", "Team / Git workflow"],
    repoUrl: null,
    repoNote: "Private team repository",
    videoUrl: null,
    tryUrl: null,
    thesisUrl: null,
    featured: false,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>`,
  },
  {
    id: "nexplay",
    facts: {"type": "Flagship project", "year": "2026", "status": "In development", "role": "Solo developer", "platforms": "Android · iOS", "code": "12 games · 50+ files"},
    learned: ["Structuring a large app with many features and screens", "Writing game logic and computer opponents from scratch", "Supporting online, local and solo play in one codebase"],
    highlights: ["12 games in one app", "Online, local or solo play", "Nigerian classics and arcade games"],
    logo: null,
    color: "#6366f1",
    number: "05",
    title: "Next Play",
    tagline: "Currently building · 12-game play platform",
    summary: "The biggest thing I'm building right now: one app with a whole arcade of 12 games you can play online, locally on one phone, or solo against the computer.",
    description: "Next Play is the project I'm pouring the most into at the moment. It's a single app with a whole arcade of games inside it, twelve at launch, that you can play online against other people, locally on one phone, or solo against the computer. Around the games it has the full experience: onboarding, a home and discovery screen, categories, a wallet, a social screen and player profiles. The line-up mixes Nigerian favourites with classics, each with its own board, rules and computer opponent. It's still in active development.",
    features: [
      "Twelve games: Ludo, Whot, Ayo, Draughts, X and O, Four in a Row, Word Battle, Sea Battle, Penalty Shootout, Tower Battle, Air Hockey and 8-Ball Pool",
      "Three ways to play: online multiplayer, local pass-and-play, or solo vs the computer",
      "Computer opponents with difficulty levels on the strategy games",
      "Full app around the games: onboarding, home, discovery, categories, wallet, social and profiles",
      "Custom game boards, rules sheets and match-result screens",
    ],
    tech: ["Flutter", "Dart", "Online multiplayer", "Game logic", "Custom AI", "Animation"],
    repoUrl: null,
    repoNote: "In active development",
    videoUrl: null,
    tryUrl: null,
    thesisUrl: null,
    featured: false,
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="2" y="6" width="20" height="12" rx="4"/>
      <line x1="7" y1="11" x2="7" y2="13"/>
      <line x1="6" y1="12" x2="8" y2="12"/>
      <circle cx="16" cy="11" r="1" fill="currentColor"/>
      <circle cx="18" cy="13" r="1" fill="currentColor"/>
    </svg>`,
  },
];

/* ─────────────────────────────────────────────────────────
   RENDER
   ───────────────────────────────────────────────────────── */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildTechBadges(techArray) {
  return techArray.map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join("");
}

const ICONS = {
  code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
  details: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16" stroke-width="2.5"/></svg>`,
  video: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><polygon points="10.5 9 15 12 10.5 15" fill="currentColor" stroke="none"/></svg>`,
  doc: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
};

/* One action tile. `href` null → greyed-out placeholder that keeps the space. */
function actionTile({ kind, label, sub, href, offSub, projectId, title, primary }) {
  const cls = `pa pa--${kind}${primary ? " pa--primary" : ""}`;
  const inner = `<span class="pa-icon">${ICONS[kind === "try" ? "phone" : kind]}</span>
      <span class="pa-text"><span class="pa-label">${label}</span><span class="pa-sub">${escapeHtml(href || projectId ? sub : offSub)}</span></span>`;

  if (projectId) {
    return `<button type="button" class="${cls}" data-project-id="${escapeHtml(projectId)}" aria-label="Details for ${escapeHtml(title)}">${inner}</button>`;
  }
  if (href) {
    return `<a class="${cls}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="${label}: ${escapeHtml(title)} (opens in a new tab)">${inner}</a>`;
  }
  return `<span class="${cls} is-off" aria-disabled="true" aria-label="${label}: ${escapeHtml(offSub)}">${inner}</span>`;
}

function buildActions(project, { inModal = false } = {}) {
  const t = project.title;
  const m = inModal; // longer hints in the modal, short ones on cards
  const tiles = [
    actionTile({ kind: "try", label: "Try it live", sub: m ? "Runs in your browser, no install" : "No install", offSub: m ? "Not available yet" : "Not yet", href: project.tryUrl, title: t, primary: !!project.tryUrl }),
    actionTile({ kind: "code", label: "Source code", sub: m ? "View the repository on GitHub" : "GitHub", offSub: m ? (project.repoNote || "Not public yet") : (/^private/i.test(project.repoNote || "") ? "Private" : "Not public"), href: project.repoUrl, title: t }),
    actionTile({ kind: "video", label: "Demo video", sub: m ? "Watch it in action" : "Watch", offSub: "Coming soon", href: project.videoUrl, title: t }),
    m
      ? (project.thesisUrl
          ? actionTile({ kind: "doc", label: "Read thesis", sub: "Full project write-up (PDF)", href: project.thesisUrl, title: t })
          : "")
      : actionTile({ kind: "details", label: "Details", sub: "Features", projectId: project.id, title: t }),
  ];
  return tiles.filter(Boolean).join("");
}

function buildLogo(project, size = "card") {
  return project.logo
    ? `<img src="${escapeHtml(project.logo)}" alt="" width="64" height="64" loading="lazy" decoding="async" />`
    : `<span class="pc-logo-fallback">${project.icon}</span>`;
}

function buildProjectCard(project, index) {
  const t = escapeHtml(project.title);
  const chips = project.tech.map((x) => `<span class="pc-chip"><i aria-hidden="true"></i>${escapeHtml(x)}</span>`).join("");
  const highlights = (project.highlights || []).length
    ? `<ul class="pc-hl">${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
    : "";

  const tryBtn = project.tryUrl
    ? `<a class="pc-try" href="${escapeHtml(project.tryUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Try ${t} live in your browser (opens in a new tab)">
         <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
         Try it live
       </a>`
    : "";
  const details = `<button type="button" class="pc-more" data-project-id="${escapeHtml(project.id)}" aria-label="Details for ${t}">Details</button>`;
  const repo = project.repoUrl
    ? `<a class="pc-gh" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${t} source code on GitHub" title="Source code">${ICONS.code}</a>`
    : "";

  const style = `transition-delay:${(index % 3) * 80}ms${project.color ? `;--c:${project.color}` : ""}`;

  return `
    <article class="pc" data-animate="fade-up" data-card-id="${escapeHtml(project.id)}" style="${style}" aria-label="${t}">
      <div class="pc-cover" aria-hidden="true">
        <span class="pc-num">${escapeHtml(project.number)}</span>
        <div class="pc-logo pc-logo--xl${project.logo ? "" : " pc-logo--none"}">${buildLogo(project)}</div>
      </div>
      <div class="pc-body">
        <h3 class="pc-title">${t}</h3>
        ${project.tagline ? `<p class="pc-tag">${escapeHtml(project.tagline)}</p>` : ""}
        <p class="pc-summary">${escapeHtml(project.summary)}</p>
        ${highlights}
        <div class="pc-chips" aria-label="Built with">${chips}</div>
        <div class="pc-foot">
          <div class="pc-foot-main">${tryBtn}${details}</div>
          ${repo}
        </div>
      </div>
    </article>
  `;
}

function buildModalContent(project) {
  const FACT_LABELS = { type: "Type", year: "Year", status: "Status", role: "My role", platforms: "Platforms", code: "Dart code" };
  const f = project.facts || {};
  const factsHtml = Object.keys(FACT_LABELS).filter((k) => f[k]).length
    ? `<dl class="modal-facts">${Object.keys(FACT_LABELS).filter((k) => f[k]).map((k) =>
        `<div class="modal-fact${k === "status" ? ` is-${f[k] === "Completed" ? "done" : "wip"}` : ""}"><dt>${FACT_LABELS[k]}</dt><dd>${escapeHtml(f[k])}</dd></div>`).join("")}</dl>`
    : "";
  const learnedHtml = project.learned && project.learned.length
    ? `<h3 class="modal-subhead">What I learned</h3>
       <ul class="modal-features modal-learned">${project.learned.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>`
    : "";

  const features = project.features && project.features.length
    ? `<h3 class="modal-subhead">What it does</h3>
       <ul class="modal-features">${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
    : "";

  const isLocalVideo = project.videoUrl && /\.(mp4|webm|ogg)(\?|$)/i.test(project.videoUrl);
  const videoHtml = isLocalVideo
    ? `<div class="modal-video">
         <video controls preload="metadata" playsinline src="${escapeHtml(project.videoUrl)}"></video>
       </div>`
    : "";

  return `
    <div class="modal-head">
      <div class="pc-logo pc-logo--lg${project.logo ? "" : " pc-logo--none"}" aria-hidden="true">${buildLogo(project)}</div>
      <div>
        <span class="modal-number">${escapeHtml(project.number)}${project.tagline ? ` · ${escapeHtml(project.tagline)}` : ""}</span>
        <h2 class="modal-title">${escapeHtml(project.title)}</h2>
      </div>
    </div>
    ${factsHtml}
    ${videoHtml}
    <p class="modal-desc">${escapeHtml(project.description)}</p>
    ${features}
    ${learnedHtml}
    <div class="project-tech" style="margin-bottom:var(--space-5)">${buildTechBadges(project.tech)}</div>
    <div class="pa-grid pa-grid--modal">${buildActions(project, { inModal: true })}</div>
  `;
}

let showingAll = false;

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const toggleBtn = document.getElementById("projects-toggle");
  if (!grid) return;

  const ordered = [...PROJECTS].sort((a, b) => a.number.localeCompare(b.number));
  const toShow = showingAll ? ordered : ordered.filter((p) => p.featured);
  grid.innerHTML = toShow.map((p, i) => buildProjectCard(p, i)).join("");

  if (toggleBtn) {
    toggleBtn.textContent = showingAll
      ? "Show Less"
      : `View All ${PROJECTS.length} Projects`;
  }

  if (window._projectObserver) {
    grid.querySelectorAll("[data-animate]").forEach((el) => window._projectObserver.observe(el));
  }

  grid.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const project = PROJECTS.find((p) => p.id === btn.dataset.projectId);
      if (project) openModal(project);
    });
  });

  // Clicking anywhere else on a card also opens its details
  grid.querySelectorAll("[data-card-id]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const project = PROJECTS.find((p) => p.id === card.dataset.cardId);
      if (project) openModal(project);
    });
  });
}

let lastFocus = null;

function openModal(project) {
  const overlay = document.getElementById("modal-overlay");
  const content = document.getElementById("modal-content");
  if (!overlay || !content) return;
  lastFocus = document.activeElement;
  content.innerHTML = buildModalContent(project);
  overlay.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) closeBtn.focus();
}

function stopModalVideo() {
  const overlay = document.getElementById("modal-overlay");
  if (!overlay) return;
  overlay.querySelectorAll("video").forEach((vid) => {
    vid.pause();
    try { vid.currentTime = 0; } catch (e) {}
  });
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (!overlay || !overlay.classList.contains("open")) return;
  stopModalVideo();
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

document.addEventListener("DOMContentLoaded", () => {
  const closeBtn  = document.getElementById("modal-close");
  const overlay   = document.getElementById("modal-overlay");
  const toggleBtn = document.getElementById("projects-toggle");

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (overlay)  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  if (toggleBtn) toggleBtn.addEventListener("click", () => { showingAll = !showingAll; renderProjects(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Stop the demo video's sound when the tab/app is backgrounded
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopModalVideo();
  });

  renderProjects();
});
