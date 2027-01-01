/**
 * Canonical unified theme catalog for Tabletop Artifacts (`tabletop-artifacts-lib` v1.3.0+).
 * Consolidates all 31 deduplicated themes across Fantasy, Sci-Fi, and Universal categories
 * with backwards-compatible aliases for legacy module theme IDs.
 */

export const THEME_CATEGORIES = Object.freeze([
  Object.freeze({
    id: 'fantasy',
    label: 'Fantasy & Dark Occult',
    shortLabel: 'Fantasy',
    description: 'Parchment, alchemy, arcane stone, tavern boards, blueprints, bestiaries & ledgers',
  }),
  Object.freeze({
    id: 'scifi',
    label: 'Sci-Fi & Cyberpunk',
    shortLabel: 'Sci-Fi',
    description: 'CRT terminals, industrial metal, phones, holoboards, CCTV, data shards & passes',
  }),
  Object.freeze({
    id: 'universal',
    label: 'Universal & Analog',
    shortLabel: 'Universal',
    description: 'Evidence dossiers, microfiche, receipts, newspapers, polaroids, postcards & telegrams',
  }),
]);

/**
 * Legacy theme ID aliases mapped to canonical theme IDs.
 * Ensures zero breakage for existing saved handouts, puzzles, boards, and casefiles.
 */
export const THEME_ALIASES = Object.freeze({
  'parchment-cipher': 'parchment',
  crt: 'cyber-crt',
  'netrunner-terminal': 'cyber-crt',
  'weathered-metal': 'rusted-boiler',
  'archival-dossier': 'evidence',
});

/**
 * Helper to freeze a theme definition with complete --artifact-* tokens.
 */
function defTheme(spec) {
  return Object.freeze({
    id: spec.id,
    name: spec.name,
    shortName: spec.shortName ?? spec.name,
    category: spec.category,
    description: spec.description,
    keywords: Object.freeze(spec.keywords ?? []),
    labelKey: spec.labelKey ?? `TABLETOP_ARTIFACTS.Themes.${spec.id}`,
    tokens: Object.freeze({
      primary: spec.tokens.primary,
      accent: spec.tokens.accent,
      surface: spec.tokens.surface,
      surfaceElevated: spec.tokens.surfaceElevated ?? null,
      surfaceRecessed: spec.tokens.surfaceRecessed ?? null,
      text: spec.tokens.text,
      border: spec.tokens.border,
      fontDisplay: spec.tokens.fontDisplay ?? "Georgia, 'Times New Roman', serif",
      fontBody: spec.tokens.fontBody ?? "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
      radius: spec.tokens.radius ?? '8px',
    }),
  });
}

/** @type {readonly ReturnType<typeof defTheme>[]} */
export const THEME_LIST = Object.freeze([
  // === FANTASY & DARK OCCULT (12) ===
  defTheme({
    id: 'parchment',
    name: 'Parchment Scroll',
    shortName: 'Parchment',
    category: 'fantasy',
    labelKey: 'TABLETOP_ARTIFACTS.Themes.ParchmentCipher',
    description: 'Aged vellum paper, crimson wax accents, and classic serif calligraphy.',
    keywords: ['scroll', 'vellum', 'letter', 'cipher', 'fantasy', 'paper'],
    tokens: {
      primary: '#8c2f39',
      accent: '#b45309',
      surface: '#f4ead5',
      surfaceElevated: '#fbf5e6',
      surfaceRecessed: '#e6d6b5',
      text: '#2c2015',
      border: '#a68b67',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      fontBody: "Georgia, 'Palatino Linotype', serif",
      radius: '8px',
    },
  }),
  defTheme({
    id: 'brass-alchemy',
    name: 'Brass Alchemy',
    shortName: 'Brass Alchemy',
    category: 'fantasy',
    labelKey: 'TABLETOP_ARTIFACTS.Themes.BrassAlchemy',
    description: 'Warm dark obsidian inlaid with tarnished brass and alchemical amber.',
    keywords: ['brass', 'gold', 'alchemy', 'steampunk', 'dark'],
    tokens: {
      primary: '#d4a24c',
      accent: '#f59e0b',
      surface: '#1c1712',
      text: '#f5ead6',
      border: '#7c5a2b',
      fontDisplay: "Georgia, 'Palatino Linotype', serif",
      radius: '10px',
    },
  }),
  defTheme({
    id: 'arcane-stone',
    name: 'Arcane Stone',
    shortName: 'Arcane Stone',
    category: 'fantasy',
    labelKey: 'TABLETOP_ARTIFACTS.Themes.ArcaneStone',
    description: 'Deep slate monolith etched with violet and celestial azure runes.',
    keywords: ['arcane', 'magic', 'rune', 'violet', 'stone'],
    tokens: {
      primary: '#8b5cf6',
      accent: '#38bdf8',
      surface: '#141521',
      text: '#e8e7f7',
      border: '#46436b',
      fontDisplay: "'Palatino Linotype', Georgia, serif",
      radius: '10px',
    },
  }),
  defTheme({
    id: 'obsidian-vault',
    name: 'Obsidian Vault',
    shortName: 'Obsidian Vault',
    category: 'fantasy',
    labelKey: 'TABLETOP_ARTIFACTS.Themes.ObsidianVault',
    description: 'Pitch obsidian lacquer trimmed with crimson seal and gilded amber.',
    keywords: ['obsidian', 'gothic', 'vampire', 'crimson', 'occult'],
    tokens: {
      primary: '#e11d48',
      accent: '#fbbf24',
      surface: '#0d0c12',
      text: '#f3f1f5',
      border: '#4b2334',
      fontDisplay: 'Georgia, serif',
      radius: '10px',
    },
  }),
  defTheme({
    id: 'tavern-wood',
    name: 'Tavern Wood',
    shortName: 'Tavern Wood',
    category: 'fantasy',
    description: 'Dark timber notice board with warm iron tacks and parchment trim.',
    keywords: ['tavern', 'wood', 'inn', 'quest', 'guild', 'board'],
    tokens: {
      primary: '#b45309',
      accent: '#d97706',
      surface: '#2b1b12',
      surfaceElevated: '#3a2619',
      surfaceRecessed: '#1f130c',
      text: '#f5e7d0',
      border: '#6b4423',
      fontDisplay: "Georgia, 'Palatino Linotype', serif",
      radius: '6px',
    },
  }),
  defTheme({
    id: 'specimen',
    name: 'Anatomical Specimen',
    shortName: 'Specimen',
    category: 'fantasy',
    description: 'Dark field dossier with amber specimen grid and alchemical markings.',
    keywords: ['specimen', 'anatomy', 'occult', 'alchemy', 'dossier'],
    tokens: {
      primary: '#d97706',
      accent: '#f59e0b',
      surface: '#1f1912',
      surfaceElevated: '#2a2219',
      surfaceRecessed: '#16110c',
      text: '#efe2c6',
      border: '#6b4f2b',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      radius: '6px',
    },
  }),
  defTheme({
    id: 'wanted',
    name: 'Wanted Poster',
    shortName: 'Wanted Poster',
    category: 'fantasy',
    description: 'Heavy woodcut bounty notice on sun-baked tavern parchment.',
    keywords: ['wanted', 'bounty', 'poster', 'outlaw', 'frontier'],
    tokens: {
      primary: '#92400e',
      accent: '#b91c1c',
      surface: '#efe0be',
      surfaceElevated: '#f6ebd2',
      surfaceRecessed: '#dec89b',
      text: '#291a0d',
      border: '#78552b',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'blueprint',
    name: 'Alchemical Blueprint',
    shortName: 'Blueprint',
    category: 'fantasy',
    description: 'Prussian-blue cyanotype drafting sheet with crisp technical white lines.',
    keywords: ['blueprint', 'cyanotype', 'schematic', 'map', 'drafting'],
    tokens: {
      primary: '#38bdf8',
      accent: '#0284c7',
      surface: '#0f2942',
      surfaceElevated: '#163859',
      surfaceRecessed: '#0a1e33',
      text: '#e0f2fe',
      border: '#3b82b6',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'bestiary',
    name: 'Monster Bestiary',
    shortName: 'Bestiary',
    category: 'fantasy',
    description: 'Field naturalist manuscript with sage-stained parchment and crimson notes.',
    keywords: ['bestiary', 'monster', 'field', 'journal', 'nature'],
    tokens: {
      primary: '#991b1b',
      accent: '#4d7c0f',
      surface: '#ece4cc',
      surfaceElevated: '#f5efe0',
      surfaceRecessed: '#dcd1b2',
      text: '#262118',
      border: '#8c7d5c',
      fontDisplay: "Georgia, 'Palatino Linotype', serif",
      radius: '6px',
    },
  }),
  defTheme({
    id: 'tablet',
    name: 'Carved Stone Tablet',
    shortName: 'Stone Tablet',
    category: 'fantasy',
    description: 'Weathered limestone stele with chiseled ochre and mossy crevices.',
    keywords: ['tablet', 'stone', 'ruin', 'ancient', 'stele'],
    tokens: {
      primary: '#a8a29e',
      accent: '#d97706',
      surface: '#292524',
      surfaceElevated: '#36312f',
      surfaceRecessed: '#1c1917',
      text: '#e7e5e4',
      border: '#57534e',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      radius: '6px',
    },
  }),
  defTheme({
    id: 'pamphlet',
    name: 'Broadsheet Pamphlet',
    shortName: 'Pamphlet',
    category: 'fantasy',
    description: 'Cheap woodblock street tract printed in soot ink and vermilion.',
    keywords: ['pamphlet', 'flyer', 'broadsheet', 'cult', 'propaganda'],
    tokens: {
      primary: '#b91c1c',
      accent: '#a16207',
      surface: '#f2ead7',
      surfaceElevated: '#faf4e6',
      surfaceRecessed: '#e2d6bc',
      text: '#1f1b16',
      border: '#78716c',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      radius: '2px',
    },
  }),
  defTheme({
    id: 'ledger',
    name: 'Merchant Ledger',
    shortName: 'Ledger',
    category: 'fantasy',
    description: 'Ruled accounting folio with emerald ink columns and crimson tallies.',
    keywords: ['ledger', 'merchant', 'accounting', 'book', 'manifest'],
    tokens: {
      primary: '#047857',
      accent: '#b91c1c',
      surface: '#f3efe2',
      surfaceElevated: '#faf7ee',
      surfaceRecessed: '#e4decb',
      text: '#1f2924',
      border: '#8b9b8e',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      radius: '4px',
    },
  }),

  // === SCI-FI & CYBERPUNK (12) ===
  defTheme({
    id: 'cyber-crt',
    name: 'Cyber CRT Terminal',
    shortName: 'Cyber CRT',
    category: 'scifi',
    labelKey: 'TABLETOP_ARTIFACTS.Themes.CyberCrt',
    description: 'Phosphor green-and-cyan CRT terminal with crisp monospace readout.',
    keywords: ['crt', 'terminal', 'cyber', 'netrunner', 'hacker', 'matrix', 'scifi'],
    tokens: {
      primary: '#22c55e',
      accent: '#06b6d4',
      surface: '#09110d',
      surfaceElevated: '#0f1d16',
      surfaceRecessed: '#040a07',
      text: '#d1fae5',
      border: '#1f6f46',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'rusted-boiler',
    name: 'Rusted Boiler / Metal',
    shortName: 'Rusted Metal',
    category: 'scifi',
    labelKey: 'TABLETOP_ARTIFACTS.Themes.RustedBoiler',
    description: 'Weathered industrial bulkhead steel with oxidized rust and hazard amber.',
    keywords: ['rusted', 'boiler', 'metal', 'weathered', 'industrial', 'dieselpunk'],
    tokens: {
      primary: '#c25934',
      accent: '#fb923c',
      surface: '#1a1413',
      surfaceElevated: '#261e1c',
      surfaceRecessed: '#120d0c',
      text: '#efe2dc',
      border: '#6b3b2c',
      fontDisplay: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      radius: '6px',
    },
  }),
  defTheme({
    id: 'phone',
    name: 'Mobile Comms / Phone',
    shortName: 'Phone',
    category: 'scifi',
    description: 'Sleek dark-glass mobile interface with electric blue message highlights.',
    keywords: ['phone', 'mobile', 'sms', 'chat', 'comms', 'modern'],
    tokens: {
      primary: '#3b82f6',
      accent: '#60a5fa',
      surface: '#0f172a',
      surfaceElevated: '#1e293b',
      surfaceRecessed: '#090f1d',
      text: '#f1f5f9',
      border: '#334155',
      fontDisplay: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      radius: '14px',
    },
  }),
  defTheme({
    id: 'netlog',
    name: 'Net Breach Log',
    shortName: 'Breach Log',
    category: 'scifi',
    description: 'High-contrast crimson intrusion console for system alerts and logs.',
    keywords: ['netlog', 'breach', 'firewall', 'security', 'cyberpunk'],
    tokens: {
      primary: '#f43f5e',
      accent: '#fb7185',
      surface: '#12090d',
      surfaceElevated: '#1e0f16',
      surfaceRecessed: '#0a0507',
      text: '#ffe4e6',
      border: '#881337',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'holoboard',
    name: 'Holo Display',
    shortName: 'Holoboard',
    category: 'scifi',
    description: 'Translucent cyan-violet holographic projection frame.',
    keywords: ['holo', 'hologram', 'hud', 'neon', 'futuristic'],
    tokens: {
      primary: '#06b6d4',
      accent: '#a855f7',
      surface: '#071521',
      surfaceElevated: '#0c2235',
      surfaceRecessed: '#040d15',
      text: '#e0f2fe',
      border: '#0e7490',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '8px',
    },
  }),
  defTheme({
    id: 'memo',
    name: 'Corporate Memo',
    shortName: 'Corp Memo',
    category: 'scifi',
    description: 'Sterile corporate internal dispatch in cool slate and cobalt.',
    keywords: ['memo', 'corporate', 'office', 'email', 'megacorp'],
    tokens: {
      primary: '#2563eb',
      accent: '#475569',
      surface: '#f8fafc',
      surfaceElevated: '#ffffff',
      surfaceRecessed: '#e2e8f0',
      text: '#0f172a',
      border: '#cbd5e1',
      fontDisplay: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'laptop',
    name: 'Workstation OS',
    shortName: 'Workstation',
    category: 'scifi',
    description: 'Modern dark desktop window with indigo window chrome.',
    keywords: ['laptop', 'desktop', 'computer', 'os', 'window'],
    tokens: {
      primary: '#6366f1',
      accent: '#818cf8',
      surface: '#11131a',
      surfaceElevated: '#1b1f2b',
      surfaceRecessed: '#0a0c11',
      text: '#e2e8f0',
      border: '#31374a',
      fontDisplay: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      radius: '8px',
    },
  }),
  defTheme({
    id: 'cctv',
    name: 'CCTV Feed',
    shortName: 'CCTV Feed',
    category: 'scifi',
    description: 'Low-light monochrome surveillance feed with recording-red telemetry.',
    keywords: ['cctv', 'camera', 'surveillance', 'security', 'monitor'],
    tokens: {
      primary: '#ef4444',
      accent: '#a3e635',
      surface: '#0b0e0c',
      surfaceElevated: '#151a17',
      surfaceRecessed: '#050706',
      text: '#d4d4d8',
      border: '#3f3f46',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '2px',
    },
  }),
  defTheme({
    id: 'datashard',
    name: 'Encrypted Datashard',
    shortName: 'Datashard',
    category: 'scifi',
    description: 'Cyberpunk yellow-on-carbon neural shard readout.',
    keywords: ['datashard', 'chip', 'cyberpunk', 'yellow', 'encrypted'],
    tokens: {
      primary: '#eab308',
      accent: '#06b6d4',
      surface: '#121210',
      surfaceElevated: '#1d1d19',
      surfaceRecessed: '#090908',
      text: '#fef9c3',
      border: '#713f12',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'contract',
    name: 'Fixer Contract',
    shortName: 'Fixer Contract',
    category: 'scifi',
    description: 'High-stakes black-market job dossier in neon magenta and charcoal.',
    keywords: ['contract', 'fixer', 'mercenary', 'job', 'neon'],
    tokens: {
      primary: '#ec4899',
      accent: '#f59e0b',
      surface: '#141118',
      surfaceElevated: '#201b27',
      surfaceRecessed: '#0b090e',
      text: '#f5f3ff',
      border: '#6b21a8',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'pass',
    name: 'Security Pass',
    shortName: 'Security Pass',
    category: 'scifi',
    description: 'Laminated clearance badge in crisp teal and white.',
    keywords: ['pass', 'badge', 'id', 'clearance', 'ticket'],
    tokens: {
      primary: '#0d9488',
      accent: '#f59e0b',
      surface: '#f0fdfa',
      surfaceElevated: '#ffffff',
      surfaceRecessed: '#ccfbf1',
      text: '#134e4a',
      border: '#5eead4',
      fontDisplay: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      radius: '8px',
    },
  }),
  defTheme({
    id: 'medical',
    name: 'Med-Bay Biometric',
    shortName: 'Med-Bay',
    category: 'scifi',
    description: 'Clinical diagnostic monitor in sterile ice-white and vitals teal.',
    keywords: ['medical', 'medbay', 'bio', 'hospital', 'lab'],
    tokens: {
      primary: '#0284c7',
      accent: '#10b981',
      surface: '#f0f9ff',
      surfaceElevated: '#ffffff',
      surfaceRecessed: '#e0f2fe',
      text: '#0c4a6e',
      border: '#7dd3fc',
      fontDisplay: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      radius: '6px',
    },
  }),

  // === UNIVERSAL & ANALOG (7) ===
  defTheme({
    id: 'evidence',
    name: 'Archival Evidence Dossier',
    shortName: 'Evidence Dossier',
    category: 'universal',
    description: 'Manila casefile folder with crimson classification stamp and typewriter ink.',
    keywords: ['evidence', 'dossier', 'archival', 'casefile', 'police', 'classified'],
    tokens: {
      primary: '#991b1b',
      accent: '#b45309',
      surface: '#f1e5cb',
      surfaceElevated: '#f8efe0',
      surfaceRecessed: '#e2d1ae',
      text: '#231b12',
      border: '#9c835e',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'espionage-microfiche',
    name: 'Espionage Microfiche',
    shortName: 'Microfiche',
    category: 'universal',
    description: 'Cold-war negative film reader in steel-blue slate and crisp silver ink.',
    keywords: ['espionage', 'microfiche', 'spy', 'noir', 'film', 'classified'],
    tokens: {
      primary: '#cbd5e1',
      accent: '#94a3b8',
      surface: '#161b22',
      surfaceElevated: '#1e2530',
      surfaceRecessed: '#0f1318',
      text: '#e2e8f0',
      border: '#475569',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '3px',
    },
  }),
  defTheme({
    id: 'receipt',
    name: 'Thermal Receipt',
    shortName: 'Receipt',
    category: 'universal',
    description: 'Faded thermal paper slip with dot-matrix monospace ink.',
    keywords: ['receipt', 'invoice', 'bill', 'shop', 'thermal'],
    tokens: {
      primary: '#374151',
      accent: '#6b7280',
      surface: '#f9fafb',
      surfaceElevated: '#ffffff',
      surfaceRecessed: '#f3f4f6',
      text: '#111827',
      border: '#d1d5db',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '2px',
    },
  }),
  defTheme({
    id: 'newspaper',
    name: 'Broadsheet Newspaper',
    shortName: 'Newspaper',
    category: 'universal',
    description: 'Newsprint grey-cream broadsheet with bold editorial masthead ink.',
    keywords: ['newspaper', 'press', 'gazette', 'article', 'news'],
    tokens: {
      primary: '#18181b',
      accent: '#71717a',
      surface: '#eae6dc',
      surfaceElevated: '#f4f1ea',
      surfaceRecessed: '#dcd6c8',
      text: '#18181b',
      border: '#a19b8e',
      fontDisplay: "Georgia, 'Times New Roman', serif",
      fontBody: "Georgia, 'Times New Roman', serif",
      radius: '2px',
    },
  }),
  defTheme({
    id: 'polaroid',
    name: 'Instant Polaroid',
    shortName: 'Polaroid',
    category: 'universal',
    description: 'Glossy off-white instant photo border with darkroom charcoal notes.',
    keywords: ['polaroid', 'photo', 'snapshot', 'camera', 'clue'],
    tokens: {
      primary: '#27272a',
      accent: '#d97706',
      surface: '#fafaf9',
      surfaceElevated: '#ffffff',
      surfaceRecessed: '#e7e5e4',
      text: '#1c1917',
      border: '#d6d3d1',
      fontDisplay: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'postcard',
    name: 'Vintage Postcard',
    shortName: 'Postcard',
    category: 'universal',
    description: 'Warm cream travel postcard with airmail crimson and postage navy.',
    keywords: ['postcard', 'mail', 'travel', 'vintage', 'letter'],
    tokens: {
      primary: '#be123c',
      accent: '#1d4ed8',
      surface: '#fdf6e7',
      surfaceElevated: '#fffdf7',
      surfaceRecessed: '#f1e4c9',
      text: '#292524',
      border: '#c7b299',
      fontDisplay: "Georgia, 'Palatino Linotype', serif",
      radius: '4px',
    },
  }),
  defTheme({
    id: 'telegram',
    name: 'Telegraph Dispatch',
    shortName: 'Telegram',
    category: 'universal',
    description: 'Ochre-tinted Western wire slip with bold stamped telegraph ink.',
    keywords: ['telegram', 'telegraph', 'wire', 'dispatch', 'vintage'],
    tokens: {
      primary: '#92400e',
      accent: '#b45309',
      surface: '#f5e6c4',
      surfaceElevated: '#fcf2d9',
      surfaceRecessed: '#e7d2a4',
      text: '#291f14',
      border: '#a18150',
      fontDisplay: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      fontBody: "ui-monospace, 'Cascadia Code', Consolas, monospace",
      radius: '3px',
    },
  }),
]);

/** @type {ReadonlyMap<string, ReturnType<typeof defTheme>>} */
const THEME_MAP = new Map(THEME_LIST.map((theme) => [theme.id, theme]));

/**
 * Resolves a theme ID (including legacy aliases) to a canonical theme ID.
 * Falls back to `'brass-alchemy'` if unknown.
 *
 * @param {string | null | undefined} id
 * @returns {string}
 */
export function resolveThemeId(id) {
  if (typeof id !== 'string') return 'brass-alchemy';
  const trimmed = id.trim();
  if (THEME_MAP.has(trimmed)) return trimmed;
  const aliased = THEME_ALIASES[/** @type {keyof typeof THEME_ALIASES} */ (trimmed)];
  if (aliased && THEME_MAP.has(aliased)) return aliased;
  return 'brass-alchemy';
}

/**
 * Builds the canonical `[data-artifact-theme='...']` CSS stylesheet for all 31
 * themes plus legacy aliases, ready for Shadow DOM injection by `ArtifactStudioShell`.
 */
function buildThemesCss() {
  const aliasByCanonical = new Map();
  for (const [alias, canonical] of Object.entries(THEME_ALIASES)) {
    const list = aliasByCanonical.get(canonical) || [];
    list.push(alias);
    aliasByCanonical.set(canonical, list);
  }

  const blocks = [
    `[data-artifact-theme] {
  --artifact-primary: #d4a24c;
  --artifact-accent: #f59e0b;
  --artifact-surface: #1c1712;
  --artifact-text: #f5ead6;
  --artifact-border: #7c5a2b;
  --artifact-surface-elevated: color-mix(in srgb, var(--artifact-surface) 82%, var(--artifact-text) 18%);
  --artifact-surface-recessed: color-mix(in srgb, var(--artifact-surface) 88%, #000 12%);
  --artifact-muted: color-mix(in srgb, var(--artifact-text) 65%, transparent);
  --artifact-font-display: Georgia, 'Times New Roman', serif;
  --artifact-font-body: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --artifact-radius: 10px;
}`,
  ];

  for (const theme of THEME_LIST) {
    const selectors = [`[data-artifact-theme='${theme.id}']`];
    for (const alias of aliasByCanonical.get(theme.id) || []) {
      selectors.push(`[data-artifact-theme='${alias}']`);
    }
    const t = theme.tokens;
    const lines = [
      `  --artifact-primary: ${t.primary};`,
      `  --artifact-accent: ${t.accent};`,
      `  --artifact-surface: ${t.surface};`,
      `  --artifact-text: ${t.text};`,
      `  --artifact-border: ${t.border};`,
      `  --artifact-font-display: ${t.fontDisplay};`,
      `  --artifact-font-body: ${t.fontBody};`,
      `  --artifact-radius: ${t.radius};`,
    ];
    if (t.surfaceElevated) {
      lines.push(`  --artifact-surface-elevated: ${t.surfaceElevated};`);
    }
    if (t.surfaceRecessed) {
      lines.push(`  --artifact-surface-recessed: ${t.surfaceRecessed};`);
    }
    blocks.push(`${selectors.join(',\n')} {\n${lines.join('\n')}\n}`);
  }

  return blocks.join('\n\n');
}

export const ARTIFACT_THEMES_CSS = buildThemesCss();

export const themes = Object.freeze({
  list: THEME_LIST,
  ids: Object.freeze(THEME_LIST.map((theme) => theme.id)),
  categories: THEME_CATEGORIES,
  aliases: THEME_ALIASES,
  css: ARTIFACT_THEMES_CSS,
  /**
   * @param {string | null | undefined} id
   * @returns {string}
   */
  resolve: resolveThemeId,
  /**
   * @param {string | null | undefined} id
   * @returns {ReturnType<typeof defTheme> | undefined}
   */
  get(id) {
    if (typeof id !== 'string') return undefined;
    const trimmed = id.trim();
    if (THEME_MAP.has(trimmed)) return THEME_MAP.get(trimmed);
    const aliased = THEME_ALIASES[/** @type {keyof typeof THEME_ALIASES} */ (trimmed)];
    return aliased ? THEME_MAP.get(aliased) : undefined;
  },
  /**
   * @param {string | null | undefined} id
   * @returns {boolean}
   */
  has(id) {
    return Boolean(this.get(id));
  },
  /**
   * @param {string} categoryId
   * @returns {readonly ReturnType<typeof defTheme>[]}
   */
  byCategory(categoryId) {
    return THEME_LIST.filter((t) => t.category === categoryId);
  },
});
