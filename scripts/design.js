/**
 * Shared DHS-style Design Tab Theme Picker primitive (`lib.design`) and
 * canonical `.ta-design-*` stylesheet auto-injected into Shadow DOM by `ArtifactStudioShell`.
 */

import { THEME_CATEGORIES, THEME_LIST, resolveThemeId, themes as themeRegistry } from './themes.js';

export const DESIGN_PANEL_CSS = `
.ta-design-panel {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  color: var(--ta-text, #f4f4f5);
  font-family: var(--ta-font-sans, 'Inter', 'Noto Sans Thai', system-ui, -apple-system, sans-serif);
  box-sizing: border-box;
}

.ta-design-panel *,
.ta-design-panel *::before,
.ta-design-panel *::after {
  box-sizing: border-box;
}

.ta-design-section {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.ta-design-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.ta-design-title {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #d4d4d8;
}

.ta-design-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.ta-design-search-icon {
  position: absolute;
  left: 0.625rem;
  color: #71717a;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
}

.ta-design-search-input {
  width: 100%;
  border-radius: 0.375rem;
  border: 1px solid var(--ta-border, #27272a);
  background: var(--ta-surface, #18181b);
  padding: 0.375rem 1.75rem 0.375rem 1.875rem;
  font-size: 0.75rem;
  color: var(--ta-text, #f4f4f5);
  outline: none;
  transition: border-color 150ms ease;
}

.ta-design-search-input::placeholder {
  color: #71717a;
}

.ta-design-search-input:focus {
  border-color: rgba(245, 158, 11, 0.7);
}

.ta-design-search-clear {
  position: absolute;
  right: 0.45rem;
  border: none;
  background: transparent;
  padding: 0.125rem;
  color: #71717a;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
}

.ta-design-search-clear:hover {
  color: #e4e4e7;
}

.ta-design-favorites {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(245, 158, 11, 0.25);
  background: rgba(245, 158, 11, 0.05);
  padding: 0.5rem;
}

.ta-design-favorites-header {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #fbbf24;
}

.ta-design-cat-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.25rem;
  border-radius: 0.375rem;
  border: 1px solid var(--ta-border, #27272a);
  background: var(--ta-surface, #18181b);
  padding: 0.25rem;
}

.ta-design-cat-btn {
  border: none;
  border-radius: 0.25rem;
  padding: 0.25rem 0.375rem;
  font-size: 11px;
  font-weight: 600;
  background: transparent;
  color: var(--ta-text-muted, #a1a1aa);
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: background-color 150ms ease, color 150ms ease;
}

.ta-design-cat-btn:hover {
  color: #e4e4e7;
}

.ta-design-cat-btn.is-active {
  background: var(--ta-accent, #f59e0b);
  color: #09090b;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}

.ta-design-cat-desc {
  font-size: 10px;
  color: #71717a;
}

.ta-design-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.375rem;
}

.ta-design-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.375rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(39, 39, 42, 0.9);
  background: rgba(24, 24, 27, 0.55);
  padding: 0.375rem 0.5rem;
  transition: border-color 150ms ease, background-color 150ms ease;
  min-width: 0;
}

.ta-design-card:hover {
  border-color: var(--ta-border-strong, #3f3f46);
  background: var(--ta-surface, #18181b);
}

.ta-design-card.is-active {
  border-color: var(--ta-accent, #f59e0b);
  background: rgba(245, 158, 11, 0.12);
}

.ta-design-card-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1 1 0%;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0;
  text-align: left;
  color: inherit;
  cursor: pointer;
}

.ta-design-swatch {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.25rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.ta-design-swatch-bars {
  display: flex;
  width: 100%;
  height: 0.35rem;
}

.ta-design-swatch-bar {
  flex: 1 1 0%;
}

.ta-design-card-text {
  min-width: 0;
  flex: 1 1 0%;
}

.ta-design-card-name {
  font-size: 0.75rem;
  font-weight: 600;
  color: #e4e4e7;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.2;
}

.ta-design-card.is-active .ta-design-card-name {
  color: #fef3c7;
}

.ta-design-star-btn {
  border: none;
  background: transparent;
  padding: 0.125rem;
  color: #52525b;
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  transition: color 150ms ease;
}

.ta-design-star-btn:hover {
  color: #fcd34d;
}

.ta-design-star-btn.is-fav {
  color: #fbbf24;
}

.ta-design-empty {
  border-radius: 0.5rem;
  border: 1px dashed var(--ta-border, #27272a);
  padding: 1rem;
  text-align: center;
  font-size: 0.75rem;
  color: #71717a;
}

.ta-design-overrides {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-radius: 0.5rem;
  border: 1px solid var(--ta-border, #27272a);
  background: rgba(24, 24, 27, 0.45);
  padding: 0.75rem;
}

.ta-design-reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border: none;
  background: transparent;
  padding: 0;
  font-size: 11px;
  font-weight: 500;
  color: #a1a1aa;
  cursor: pointer;
  transition: color 150ms ease;
}

.ta-design-reset-btn:hover {
  color: #f4f4f5;
}

.ta-design-color-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

.ta-design-color-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  border-radius: 0.375rem;
  border: 1px solid var(--ta-border, #27272a);
  background: var(--ta-bg, #09090b);
  padding: 0.3rem 0.5rem;
  font-size: 11px;
  color: #d4d4d8;
}

.ta-design-color-item input[type='color'] {
  width: 1.375rem;
  height: 1.125rem;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
}
`;

const SVG_NS = 'http://www.w3.org/2000/svg';

const DESIGN_ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  star:
    '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  rotateCcw:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
};

const OVERRIDE_KEYS = [
  { key: 'primary', label: 'Primary' },
  { key: 'accent', label: 'Accent' },
  { key: 'surface', label: 'Surface' },
  { key: 'text', label: 'Text' },
  { key: 'border', label: 'Border' },
];

/**
 * @param {keyof typeof DESIGN_ICONS} name
 * @param {number} [size=12]
 * @param {boolean} [filled=false]
 */
function createDesignSvg(name, size = 12, filled = false) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', filled ? 'currentColor' : 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = DESIGN_ICONS[name] ?? '';
  return svg;
}

/**
 * @param {string} storageKey
 * @returns {string[]}
 */
function readStoredFavorites(storageKey) {
  try {
    const raw = globalThis.localStorage?.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x) => typeof x === 'string');
  } catch {
    return [];
  }
}

/**
 * @param {string} storageKey
 * @param {string[]} ids
 */
function writeStoredFavorites(storageKey, ids) {
  try {
    globalThis.localStorage?.setItem(storageKey, JSON.stringify(ids));
  } catch {
    // ignore storage quota / private mode failures
  }
}

/**
 * @param {string} value
 * @returns {string}
 */
function toHexColor(value, fallback = '#000000') {
  if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.trim())) {
    return value.trim();
  }
  return fallback;
}

/**
 * Creates a self-contained DHS-style Design Tab Theme Picker widget
 * with search, pinned favorites, 3-category tabs, visual swatch cards,
 * and optional Color Overrides.
 *
 * @param {object} options
 * @param {string} options.activeThemeId
 * @param {string} [options.storageKey]
 * @param {readonly any[]} [options.themes]
 * @param {readonly any[]} [options.categories]
 * @param {boolean} [options.showSearch=true]
 * @param {boolean} [options.showFavorites=true]
 * @param {boolean} [options.showColorOverrides=true]
 * @param {Record<string, string | undefined>} [options.customCssVars]
 * @param {(themeId: string) => void} options.onSelectTheme
 * @param {(nextVars: Record<string, string | undefined>) => void} [options.onChangeColorOverrides]
 * @param {() => void} [options.onResetColorOverrides]
 */
export function createThemePicker(options) {
  const storageKey = options.storageKey ?? 'ta-favorite-themes';
  const state = {
    activeThemeId: resolveThemeId(options.activeThemeId),
    themes: Array.isArray(options.themes) && options.themes.length > 0 ? options.themes : THEME_LIST,
    categories:
      Array.isArray(options.categories) && options.categories.length > 0
        ? options.categories
        : THEME_CATEGORIES,
    showSearch: options.showSearch !== false,
    showFavorites: options.showFavorites !== false,
    showColorOverrides: options.showColorOverrides !== false,
    customCssVars: { ...(options.customCssVars || {}) },
    onSelectTheme: options.onSelectTheme,
    onChangeColorOverrides: options.onChangeColorOverrides,
    onResetColorOverrides: options.onResetColorOverrides,
    search: '',
    categoryTab: '',
    favorites: readStoredFavorites(storageKey),
  };

  // Initialize category tab to active theme's category
  const activeDef = state.themes.find((t) => t.id === state.activeThemeId) || state.themes[0];
  state.categoryTab = activeDef?.category || state.categories[0]?.id || 'fantasy';

  const root = document.createElement('div');
  root.className = 'ta-design-panel';

  const matchesSearch = (theme, query) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      theme.id,
      theme.name,
      theme.shortName,
      theme.category,
      theme.description,
      ...(theme.keywords || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  };

  const toggleFavorite = (themeId) => {
    if (state.favorites.includes(themeId)) {
      state.favorites = state.favorites.filter((id) => id !== themeId);
    } else {
      state.favorites = [...state.favorites, themeId];
    }
    writeStoredFavorites(storageKey, state.favorites);
    render();
  };

  const createThemeCard = (theme, compact = false) => {
    const isActive = theme.id === state.activeThemeId;
    const isFav = state.favorites.includes(theme.id);

    const card = document.createElement('div');
    card.className = `ta-design-card${isActive ? ' is-active' : ''}`;
    card.title = theme.description || theme.name;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ta-design-card-btn';
    btn.addEventListener('click', () => {
      state.activeThemeId = theme.id;
      if (typeof state.onSelectTheme === 'function') {
        state.onSelectTheme(theme.id);
      }
      render();
    });

    const swatch = document.createElement('span');
    swatch.className = 'ta-design-swatch';
    swatch.style.backgroundColor = theme.tokens?.surface || '#18181b';
    swatch.style.borderColor = theme.tokens?.border || '#3f3f46';

    const bars = document.createElement('span');
    bars.className = 'ta-design-swatch-bars';
    const barPrimary = document.createElement('span');
    barPrimary.className = 'ta-design-swatch-bar';
    barPrimary.style.backgroundColor = theme.tokens?.primary || '#f59e0b';
    const barAccent = document.createElement('span');
    barAccent.className = 'ta-design-swatch-bar';
    barAccent.style.backgroundColor = theme.tokens?.accent || '#fbbf24';
    bars.appendChild(barPrimary);
    bars.appendChild(barAccent);
    swatch.appendChild(bars);

    const textWrap = document.createElement('span');
    textWrap.className = 'ta-design-card-text';
    const nameEl = document.createElement('div');
    nameEl.className = 'ta-design-card-name';
    nameEl.textContent = compact ? theme.shortName || theme.name : theme.shortName || theme.name;
    textWrap.appendChild(nameEl);

    btn.appendChild(swatch);
    btn.appendChild(textWrap);
    card.appendChild(btn);

    if (state.showFavorites) {
      const starBtn = document.createElement('button');
      starBtn.type = 'button';
      starBtn.className = `ta-design-star-btn${isFav ? ' is-fav' : ''}`;
      starBtn.title = isFav ? `Unpin ${theme.name}` : `Pin ${theme.name} to favorites`;
      starBtn.setAttribute('aria-label', starBtn.title);
      starBtn.appendChild(createDesignSvg('star', 12, isFav));
      starBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(theme.id);
      });
      card.appendChild(starBtn);
    }

    return card;
  };

  const render = () => {
    const activeSearchInput = root.querySelector('.ta-design-search-input');
    const hadSearchFocus =
      activeSearchInput &&
      (document.activeElement === activeSearchInput ||
        root.getRootNode?.()?.activeElement === activeSearchInput);
    const selStart =
      hadSearchFocus && 'selectionStart' in activeSearchInput
        ? activeSearchInput.selectionStart
        : null;

    root.replaceChildren();

    // Theme Presets section
    const section = document.createElement('section');
    section.className = 'ta-design-section';

    const header = document.createElement('div');
    header.className = 'ta-design-header';
    const title = document.createElement('h3');
    title.className = 'ta-design-title';
    title.textContent = `Theme Presets (${state.themes.length})`;
    header.appendChild(title);
    section.appendChild(header);

    // Search bar
    if (state.showSearch) {
      const searchWrap = document.createElement('div');
      searchWrap.className = 'ta-design-search-wrap';

      const iconWrap = document.createElement('span');
      iconWrap.className = 'ta-design-search-icon';
      iconWrap.appendChild(createDesignSvg('search', 13));
      searchWrap.appendChild(iconWrap);

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'ta-design-search-input';
      input.value = state.search;
      input.placeholder = 'Search themes (parchment, cyber, dossier, blueprint...)';
      input.setAttribute('aria-label', 'Search themes');
      input.addEventListener('input', () => {
        state.search = input.value;
        render();
      });
      searchWrap.appendChild(input);

      if (state.search) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'ta-design-search-clear';
        clearBtn.setAttribute('aria-label', 'Clear theme search');
        clearBtn.appendChild(createDesignSvg('x', 13));
        clearBtn.addEventListener('click', () => {
          state.search = '';
          render();
        });
        searchWrap.appendChild(clearBtn);
      }

      section.appendChild(searchWrap);

      if (hadSearchFocus) {
        input.focus();
        if (typeof selStart === 'number') {
          try {
            input.setSelectionRange(selStart, selStart);
          } catch {
            // ignore
          }
        }
      }
    }

    // Favorites
    if (state.showFavorites && state.favorites.length > 0) {
      const favThemes = state.favorites
        .map((id) => state.themes.find((t) => t.id === id))
        .filter((t) => Boolean(t) && matchesSearch(t, state.search));

      if (favThemes.length > 0) {
        const favBox = document.createElement('div');
        favBox.className = 'ta-design-favorites';

        const favHeader = document.createElement('div');
        favHeader.className = 'ta-design-favorites-header';
        favHeader.appendChild(createDesignSvg('star', 11, true));
        const favLabel = document.createElement('span');
        favLabel.textContent = `Favorites (${favThemes.length})`;
        favHeader.appendChild(favLabel);
        favBox.appendChild(favHeader);

        const favGrid = document.createElement('div');
        favGrid.className = 'ta-design-grid';
        for (const t of favThemes) {
          favGrid.appendChild(createThemeCard(t, true));
        }
        favBox.appendChild(favGrid);
        section.appendChild(favBox);
      }
    }

    // Category tabs (when not searching globally)
    const searching = state.search.trim().length > 0;
    if (!searching && state.categories.length > 1) {
      const tabs = document.createElement('div');
      tabs.className = 'ta-design-cat-tabs';
      tabs.style.gridTemplateColumns = `repeat(${state.categories.length}, minmax(0, 1fr))`;

      for (const cat of state.categories) {
        const count = state.themes.filter((t) => t.category === cat.id).length;
        const active = state.categoryTab === cat.id;
        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.className = `ta-design-cat-btn${active ? ' is-active' : ''}`;
        tabBtn.title = cat.label;
        tabBtn.textContent = `${cat.shortLabel || cat.label} (${count})`;
        tabBtn.addEventListener('click', () => {
          state.categoryTab = cat.id;
          render();
        });
        tabs.appendChild(tabBtn);
      }
      section.appendChild(tabs);

      const activeCat = state.categories.find((c) => c.id === state.categoryTab);
      if (activeCat?.label) {
        const desc = document.createElement('div');
        desc.className = 'ta-design-cat-desc';
        desc.textContent = activeCat.label;
        section.appendChild(desc);
      }
    }

    // Theme Cards Grid
    const visible = searching
      ? state.themes.filter((t) => matchesSearch(t, state.search))
      : state.themes.filter((t) => t.category === state.categoryTab);

    if (visible.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'ta-design-empty';
      empty.textContent = `No themes match "${state.search}".`;
      section.appendChild(empty);
    } else {
      const grid = document.createElement('div');
      grid.className = 'ta-design-grid';
      for (const t of visible) {
        grid.appendChild(createThemeCard(t, false));
      }
      section.appendChild(grid);
    }

    root.appendChild(section);

    // Optional Color Overrides
    if (state.showColorOverrides && typeof state.onChangeColorOverrides === 'function') {
      const currentTheme = themeRegistry.get(state.activeThemeId) || state.themes[0];
      const overridesBox = document.createElement('section');
      overridesBox.className = 'ta-design-overrides';

      const ovHeader = document.createElement('div');
      ovHeader.className = 'ta-design-header';
      const ovTitle = document.createElement('h3');
      ovTitle.className = 'ta-design-title';
      ovTitle.textContent = 'Color Overrides';
      ovHeader.appendChild(ovTitle);

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'ta-design-reset-btn';
      resetBtn.appendChild(createDesignSvg('rotateCcw', 11));
      const resetSpan = document.createElement('span');
      resetSpan.textContent = 'Reset Colors';
      resetBtn.appendChild(resetSpan);
      resetBtn.addEventListener('click', () => {
        state.customCssVars = {};
        if (typeof state.onResetColorOverrides === 'function') {
          state.onResetColorOverrides();
        } else if (typeof state.onChangeColorOverrides === 'function') {
          state.onChangeColorOverrides({});
        }
        render();
      });
      ovHeader.appendChild(resetBtn);
      overridesBox.appendChild(ovHeader);

      const colorGrid = document.createElement('div');
      colorGrid.className = 'ta-design-color-grid';

      for (const { key, label } of OVERRIDE_KEYS) {
        const item = document.createElement('label');
        item.className = 'ta-design-color-item';

        const lbl = document.createElement('span');
        lbl.textContent = label;
        item.appendChild(lbl);

        const baseVal = currentTheme?.tokens?.[key] || '#ffffff';
        const val = toHexColor(state.customCssVars[key] || baseVal, toHexColor(baseVal));

        const picker = document.createElement('input');
        picker.type = 'color';
        picker.value = val;
        picker.addEventListener('input', () => {
          state.customCssVars = { ...state.customCssVars, [key]: picker.value };
          state.onChangeColorOverrides({ ...state.customCssVars });
        });
        item.appendChild(picker);
        colorGrid.appendChild(item);
      }

      overridesBox.appendChild(colorGrid);
      root.appendChild(overridesBox);
    }
  };

  render();

  return {
    element: root,
    update(patch = {}) {
      if (patch.activeThemeId !== undefined) {
        const nextId = resolveThemeId(patch.activeThemeId);
        if (nextId !== state.activeThemeId) {
          state.activeThemeId = nextId;
        }
      }
      if (Array.isArray(patch.themes) && patch.themes.length > 0) state.themes = patch.themes;
      if (Array.isArray(patch.categories) && patch.categories.length > 0) {
        state.categories = patch.categories;
      }
      if (patch.showSearch !== undefined) state.showSearch = Boolean(patch.showSearch);
      if (patch.showFavorites !== undefined) state.showFavorites = Boolean(patch.showFavorites);
      if (patch.showColorOverrides !== undefined) {
        state.showColorOverrides = Boolean(patch.showColorOverrides);
      }
      if (patch.customCssVars !== undefined) {
        state.customCssVars = { ...(patch.customCssVars || {}) };
      }
      if (typeof patch.onSelectTheme === 'function') state.onSelectTheme = patch.onSelectTheme;
      if (patch.onChangeColorOverrides !== undefined) {
        state.onChangeColorOverrides = patch.onChangeColorOverrides;
      }
      if (patch.onResetColorOverrides !== undefined) {
        state.onResetColorOverrides = patch.onResetColorOverrides;
      }
      render();
    },
    destroy() {
      root.remove();
    },
  };
}
