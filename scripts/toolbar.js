/**
 * Shared Foundry VTT v14 Scene Controls toolbar registry for Tabletop Artifacts modules.
 *
 * Hosts a single top-level "Tabletop Artifacts" Scene Controls group whose native
 * sub-tool column dynamically renders one-click buttons for all active consumer tools.
 */

export const TOOLBAR_CONTROL_NAME = 'tabletop-artifacts';
export const TOOLBAR_ICON = 'fa-solid fa-box-archive';
const DEFAULT_TOOL_ORDER = 100;

/**
 * @typedef {Object} ArtifactToolbarTool
 * @property {string} id - Unique tool identifier (e.g. 'diegetic-handout-studio', 'puzzle-forge', 'board-forge').
 * @property {string} label - Display label shown in the Foundry Scene Controls sub-tool tooltip.
 * @property {string} icon - FontAwesome icon class (e.g. 'fa-solid fa-scroll').
 * @property {string} [description] - Optional short subtitle appended to the tooltip.
 * @property {number} [order=100] - Sort order ascending (lower appears first).
 * @property {boolean} [gmOnly=true] - When true (default), only visible to GM users.
 * @property {() => void | Promise<void>} onClick - Callback invoked when the user clicks the tool button.
 */

/** @type {Map<string, Readonly<ArtifactToolbarTool>>} */
const registeredTools = new Map();

let hookRegistered = false;
let refreshScheduled = false;

/**
 * @param {string} key
 * @param {string} fallback
 * @returns {string}
 */
function localizeOrFallback(key, fallback) {
  const i18n = globalThis.game?.i18n;
  if (i18n && typeof i18n.has === 'function' && i18n.has(key)) {
    return i18n.localize(key);
  }
  return fallback;
}

/**
 * Returns registered tools sorted by `order` ascending (default 100), tie-breaking by `label`.
 *
 * @returns {readonly Readonly<ArtifactToolbarTool>[]}
 */
export function listTools() {
  const sorted = Array.from(registeredTools.values()).sort((a, b) => {
    const orderA = typeof a.order === 'number' ? a.order : DEFAULT_TOOL_ORDER;
    const orderB = typeof b.order === 'number' ? b.order : DEFAULT_TOOL_ORDER;
    if (orderA !== orderB) return orderA - orderB;
    return a.label.localeCompare(b.label);
  });
  return Object.freeze(sorted);
}

/**
 * Schedules a single debounced re-render of Foundry's Scene Controls after tools change.
 */
function scheduleControlsRefresh() {
  if (refreshScheduled) return;
  const controls = globalThis.ui?.controls;
  if (!controls || typeof controls.render !== 'function') return;

  refreshScheduled = true;
  queueMicrotask(() => {
    refreshScheduled = false;
    try {
      void globalThis.ui?.controls?.render({ reset: true });
    } catch {
      try {
        void globalThis.ui?.controls?.render(true);
      } catch (err) {
        console.warn('[tabletop-artifacts-lib] Failed to refresh Scene Controls:', err);
      }
    }
  });
}

/**
 * Registers (or overwrites) a tool in the shared "Tabletop Artifacts" Scene Controls group.
 *
 * @param {ArtifactToolbarTool} tool
 */
export function registerTool(tool) {
  if (!tool || typeof tool !== 'object') {
    throw new TypeError('[tabletop-artifacts-lib] registerTool(tool) requires a tool object.');
  }
  if (typeof tool.id !== 'string' || !tool.id.trim()) {
    throw new TypeError('[tabletop-artifacts-lib] registerTool(tool) requires a non-empty string "id".');
  }
  if (typeof tool.label !== 'string' || !tool.label.trim()) {
    throw new TypeError('[tabletop-artifacts-lib] registerTool(tool) requires a non-empty string "label".');
  }
  if (typeof tool.icon !== 'string' || !tool.icon.trim()) {
    throw new TypeError('[tabletop-artifacts-lib] registerTool(tool) requires a non-empty string "icon".');
  }
  if (typeof tool.onClick !== 'function') {
    throw new TypeError('[tabletop-artifacts-lib] registerTool(tool) requires an "onClick" function.');
  }

  /** @type {Readonly<ArtifactToolbarTool>} */
  const normalized = Object.freeze({
    id: tool.id.trim(),
    label: tool.label.trim(),
    icon: tool.icon.trim(),
    description: typeof tool.description === 'string' && tool.description.trim()
      ? tool.description.trim()
      : undefined,
    order: typeof tool.order === 'number' && Number.isFinite(tool.order)
      ? tool.order
      : DEFAULT_TOOL_ORDER,
    gmOnly: tool.gmOnly !== false,
    onClick: tool.onClick,
  });

  registeredTools.set(normalized.id, normalized);
  scheduleControlsRefresh();
}

/**
 * Unregisters a previously registered tool by ID.
 *
 * @param {string} id
 * @returns {boolean}
 */
export function unregisterTool(id) {
  if (typeof id !== 'string' || !id.trim()) return false;
  const removed = registeredTools.delete(id.trim());
  if (removed) {
    scheduleControlsRefresh();
  }
  return removed;
}

/**
 * Builds the Foundry v14 Scene Controls entry for all tools visible to the current user.
 *
 * @param {Record<string, unknown> | unknown[]} controls
 */
function injectSceneControlButtons(controls) {
  if (!controls || typeof controls !== 'object') return;

  const isGM = Boolean(globalThis.game?.user?.isGM);
  const visibleTools = listTools().filter((tool) => !tool.gmOnly || isGM);

  // Auto-hide the Tabletop Artifacts group when 0 tools are visible to the current user.
  if (visibleTools.length === 0) return;

  const groupTitle = localizeOrFallback('TABLETOP_ARTIFACTS.Toolbar.Title', 'Tabletop Artifacts');

  const IDLE_TOOL_NAME = '__idle';

  /** @type {Record<string, Record<string, unknown>>} */
  const toolsRecord = {
    // Passive hidden default tool so Foundry v13/v14 SceneControls has a valid
    // non-button `activeTool` and never auto-triggers the first consumer button
    // when the user clicks the "Tabletop Artifacts" control group.
    [IDLE_TOOL_NAME]: {
      name: IDLE_TOOL_NAME,
      title: groupTitle,
      icon: TOOLBAR_ICON,
      order: -1,
      button: false,
      visible: false,
      onChange: () => {},
    },
  };

  visibleTools.forEach((tool, index) => {
    const tooltip = tool.description ? `${tool.label} — ${tool.description}` : tool.label;
    toolsRecord[tool.id] = {
      name: tool.id,
      title: tooltip,
      icon: tool.icon,
      order: index,
      button: true,
      visible: true,
      onChange: (event, active) => {
        if (active === false) return;
        // Guard against Foundry v13/v14 auto-activating a fallback tool when the
        // user actually clicked the top-level control group button instead of this
        // specific sub-tool button.
        const target = event?.target;
        if (target && typeof target.closest === 'function') {
          const clickedToolEl = target.closest('[data-tool]');
          if (clickedToolEl) {
            if (clickedToolEl.dataset?.tool !== tool.id) return;
          } else if (target.closest('[data-control]')) {
            return;
          }
        }
        try {
          const result = tool.onClick();
          if (result && typeof result.catch === 'function') {
            result.catch((err) => {
              console.error(`[tabletop-artifacts-lib] Toolbar tool "${tool.id}" failed:`, err);
            });
          }
        } catch (err) {
          console.error(`[tabletop-artifacts-lib] Toolbar tool "${tool.id}" failed:`, err);
        }
      },
    };
  });

  const controlGroup = {
    name: TOOLBAR_CONTROL_NAME,
    title: groupTitle,
    icon: TOOLBAR_ICON,
    order: 100,
    visible: true,
    activeTool: IDLE_TOOL_NAME,
    tools: toolsRecord,
  };

  if (Array.isArray(controls)) {
    controls.push({
      ...controlGroup,
      tools: Object.values(toolsRecord),
    });
  } else {
    controls[TOOLBAR_CONTROL_NAME] = controlGroup;
  }
}

/**
 * Registers the Foundry `getSceneControlButtons` hook once.
 */
export function initToolbar() {
  if (hookRegistered) return;
  hookRegistered = true;

  if (typeof globalThis.Hooks?.on === 'function') {
    globalThis.Hooks.on('getSceneControlButtons', injectSceneControlButtons);
  }
}
