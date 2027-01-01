/**
 * Shared ApplicationV2 popout shell, Shadow DOM studio shell, and theme registry
 * for Tabletop Artifacts modules.
 */

import { STUDIO_TOKENS_CSS } from './studioTokens.js';
import { LIVE_PANEL_CSS } from './live.js';
import { DESIGN_PANEL_CSS } from './design.js';
import { ARTIFACT_THEMES_CSS, THEME_LIST, themes } from './themes.js';

export { THEME_LIST, themes };

const SHORT_CSS_VAR_MAP = Object.freeze({
  primary: '--artifact-primary',
  accent: '--artifact-accent',
  surface: '--artifact-surface',
  text: '--artifact-text',
  border: '--artifact-border',
});

/**
 * @typedef {Object} ArtifactThemeDefinition
 * @property {string} id
 * @property {string} labelKey
 * @property {Readonly<Record<'primary' | 'accent' | 'surface' | 'text' | 'border', string>>} tokens
 */

/**
 * @typedef {Object} ChromelessFrameControl
 * @property {string} [label]
 * @property {string} [icon]
 * @property {string} [title]
 * @property {'default' | 'danger'} [variant='default']
 * @property {(event: MouseEvent) => void} onClick
 */

/**
 * @typedef {Object} ChromelessFrameOptions
 * @property {string} [title]
 * @property {boolean} [showTitle=true]
 * @property {ChromelessFrameControl[]} [controls]
 * @property {HTMLElement | null} [body]
 * @property {() => void} [onClose]
 */

/**
 * @typedef {Object} ChromelessFrameParts
 * @property {HTMLElement} frame
 * @property {HTMLElement} header
 * @property {HTMLElement | null} titleEl
 * @property {HTMLElement} controlsEl
 * @property {HTMLElement} bodyEl
 */

const SAFE_CSS_VALUE_RE = /^[#(),.%+\-\w\s/'"]+$/;
const APPLIED_VARS_KEY = Symbol('tabletopArtifactsAppliedCssVars');

/**
 * Normalizes a customCssVars key to a safe --artifact-* CSS custom property name.
 * Accepts short keys (primary, accent, surface, text, border) or explicit --artifact-* keys.
 *
 * @param {string} key
 * @returns {string | null}
 */
function normalizeArtifactCssVar(key) {
  if (typeof key !== 'string') return null;
  const trimmed = key.trim();
  if (Object.prototype.hasOwnProperty.call(SHORT_CSS_VAR_MAP, trimmed)) {
    return SHORT_CSS_VAR_MAP[/** @type {keyof typeof SHORT_CSS_VAR_MAP} */ (trimmed)];
  }
  if (/^--artifact-[a-z0-9-]+$/i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * @param {unknown} value
 * @returns {string | null}
 */
function sanitizeCssValue(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 120) return null;
  if (!SAFE_CSS_VALUE_RE.test(trimmed)) return null;
  if (/url\s*\(|expression\s*\(|javascript:/i.test(trimmed)) return null;
  return trimmed;
}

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

const BaseApplicationV2 = globalThis.foundry?.applications?.api?.ApplicationV2 ?? class {};

/**
 * Shared stack of open chromeless popout shells so pressing Escape closes only the
 * topmost popout and never interferes with inputs, dialogs, or inner popovers.
 * @type {Array<{ shell: ArtifactPopoutShell, onClose?: () => void }>}
 */
const openChromelessStack = [];
let globalChromelessEscBound = false;

/**
 * Returns true if the event originated inside an interactive form control or
 * nested dialog/popover that should consume Escape itself.
 *
 * @param {KeyboardEvent} event
 * @returns {boolean}
 */
function shouldIgnoreEscapeTarget(event) {
  const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
  const rawTarget = /** @type {HTMLElement | null} */ (path[0] ?? event.target);
  if (!rawTarget || typeof rawTarget !== 'object') return false;

  const tag = typeof rawTarget.tagName === 'string' ? rawTarget.tagName.toUpperCase() : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (rawTarget.isContentEditable) return true;
  if (typeof rawTarget.closest === 'function') {
    if (rawTarget.closest('[data-ta-esc-trap], .ta-popover, .cs-popover, [role="dialog"]')) {
      return true;
    }
  }
  return false;
}

/** @param {KeyboardEvent} e */
function handleGlobalChromelessEscape(e) {
  if (e.key !== 'Escape') return;
  if (openChromelessStack.length === 0) return;
  if (shouldIgnoreEscapeTarget(e)) return;

  const top = openChromelessStack[openChromelessStack.length - 1];
  if (!top) return;

  e.preventDefault();
  e.stopPropagation();
  if (typeof top.onClose === 'function') {
    top.onClose();
  } else if (typeof top.shell.close === 'function') {
    void top.shell.close();
  }
}

function registerChromelessEscEntry(entry) {
  unregisterChromelessEscEntry(entry.shell);
  openChromelessStack.push(entry);
  if (!globalChromelessEscBound && typeof window !== 'undefined') {
    window.addEventListener('keydown', handleGlobalChromelessEscape, true);
    globalChromelessEscBound = true;
  }
}

function unregisterChromelessEscEntry(shell) {
  for (let i = openChromelessStack.length - 1; i >= 0; i -= 1) {
    if (openChromelessStack[i].shell === shell) {
      openChromelessStack.splice(i, 1);
    }
  }
  if (openChromelessStack.length === 0 && globalChromelessEscBound && typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleGlobalChromelessEscape, true);
    globalChromelessEscBound = false;
  }
}

/**
 * Extracts Tailwind v4 `@property --tw-*` declarations into `document.head` once
 * so Chromium registers custom properties used inside Shadow DOM without leaking
 * any global selectors or Preflight resets into Foundry's outer UI.
 *
 * @param {string} styleId
 * @param {string} css
 */
export function hoistTailwindProperties(styleId, css) {
  if (typeof document === 'undefined' || !css) return;
  if (document.getElementById(styleId)) return;
  const matches = css.match(/@property\s+--tw-[^{]+\{[^}]*\}/g);
  if (!matches || matches.length === 0) return;

  const styleEl = document.createElement('style');
  styleEl.id = styleId;
  styleEl.textContent = matches.join('\n');
  document.head.appendChild(styleEl);
}

/**
 * Base ApplicationV2 shell for themed, optionally chromeless Tabletop Artifacts popouts.
 */
export class ArtifactPopoutShell extends BaseApplicationV2 {
  static DEFAULT_OPTIONS = {
    classes: ['artifact-popout-shell'],
    tag: 'div',
    window: {
      resizable: true,
    },
  };

  /** @type {(() => void) | null} */
  _chromelessDragCleanup = null;

  /** @type {boolean} */
  _chromelessEscRegistered = false;

  /**
   * Applies a shared Tabletop Artifacts theme and optional custom CSS variable overrides
   * to the target element, clearing any stale inline --artifact-* overrides first.
   *
   * @param {HTMLElement | null | undefined} element
   * @param {string} themeId
   * @param {Record<string, string | undefined> | null} [customCssVars]
   */
  applyTheme(element, themeId, customCssVars = null) {
    if (!element) return;

    const resolvedTheme = themes.resolve(themeId);
    element.setAttribute('data-artifact-theme', resolvedTheme);

    /** @type {Set<string> | undefined} */
    const previousVars = /** @type {Record<symbol, Set<string> | undefined>} */ (
      /** @type {unknown} */ (element)
    )[APPLIED_VARS_KEY];
    if (previousVars) {
      for (const prop of previousVars) {
        element.style.removeProperty(prop);
      }
      previousVars.clear();
    }

    if (!customCssVars || typeof customCssVars !== 'object') return;

    const applied = previousVars ?? new Set();
    for (const [rawKey, rawVal] of Object.entries(customCssVars)) {
      const cssVar = normalizeArtifactCssVar(rawKey);
      if (!cssVar) continue;
      const safeVal = sanitizeCssValue(rawVal);
      if (safeVal) {
        element.style.setProperty(cssVar, safeVal);
        applied.add(cssVar);
      } else {
        element.style.removeProperty(cssVar);
      }
    }

    /** @type {Record<symbol, Set<string>>} */ (/** @type {unknown} */ (element))[APPLIED_VARS_KEY] =
      applied;
  }

  /**
   * Toggles chromeless mode (.is-chromeless) to strip default Foundry window chrome
   * for diegetic popouts.
   *
   * @param {HTMLElement | null | undefined} element
   * @param {boolean} enabled
   */
  setChromeless(element, enabled) {
    if (!element) return;
    element.classList.toggle('is-chromeless', Boolean(enabled));
  }

  /**
   * Builds the shared blurred-glass floating chromeless frame (minimal draggable header,
   * consumer-supplied action buttons, close button, and scrollable body slot).
   *
   * @param {ChromelessFrameOptions} [options]
   * @returns {ChromelessFrameParts}
   */
  buildChromelessFrame(options = {}) {
    const {
      title = '',
      showTitle = true,
      controls = [],
      body = null,
      onClose,
    } = options;

    const frame = document.createElement('div');
    frame.className = 'artifact-chromeless-frame';

    const header = document.createElement('div');
    header.className = 'artifact-chromeless-header';
    header.title = 'Drag to move';

    let titleEl = null;
    if (showTitle && title.trim()) {
      titleEl = document.createElement('span');
      titleEl.className = 'artifact-chromeless-title';
      titleEl.textContent = title.trim();
      header.appendChild(titleEl);
    } else {
      const spacer = document.createElement('span');
      spacer.className = 'artifact-chromeless-spacer';
      header.appendChild(spacer);
    }

    const controlsEl = document.createElement('div');
    controlsEl.className = 'artifact-chromeless-controls';

    for (const ctrl of controls) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        ctrl.variant === 'danger'
          ? 'artifact-chromeless-btn artifact-chromeless-btn--danger'
          : 'artifact-chromeless-btn';
      if (ctrl.title) btn.title = ctrl.title;

      if (ctrl.icon) {
        const iconEl = document.createElement('i');
        iconEl.className = ctrl.icon;
        btn.appendChild(iconEl);
      }
      if (ctrl.label) {
        const labelEl = document.createElement('span');
        labelEl.textContent = ctrl.label;
        btn.appendChild(labelEl);
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        ctrl.onClick(e);
      });
      controlsEl.appendChild(btn);
    }

    const closeLabel = localizeOrFallback('TABLETOP_ARTIFACTS.Controls.Close', 'Close');
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'artifact-chromeless-btn artifact-chromeless-btn--close';
    closeBtn.setAttribute('aria-label', closeLabel);
    closeBtn.title = `${closeLabel} (ESC)`;
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof onClose === 'function') {
        onClose();
      } else if (typeof this.close === 'function') {
        void this.close();
      }
    });
    controlsEl.appendChild(closeBtn);

    header.appendChild(controlsEl);

    const bodyEl = document.createElement('div');
    bodyEl.className = 'artifact-chromeless-body';
    if (body) {
      bodyEl.appendChild(body);
    }

    frame.appendChild(header);
    frame.appendChild(bodyEl);

    return { frame, header, titleEl, controlsEl, bodyEl };
  }

  /**
   * Wires pointer-drag window movement on a chromeless header and optional ESC dismissal,
   * automatically cleaned up on _onClose().
   *
   * @param {HTMLElement | null | undefined} winElement
   * @param {HTMLElement | null | undefined} handleElement
   * @param {{ enableEsc?: boolean, onClose?: () => void }} [options]
   */
  attachChromelessInteractions(winElement, handleElement, options = {}) {
    this._cleanupChromelessInteractions();

    if (winElement && handleElement) {
      let dragging = false;
      let offsetX = 0;
      let offsetY = 0;

      /** @param {PointerEvent} e */
      const onPointerMove = (e) => {
        if (!dragging) return;
        const rect = winElement.getBoundingClientRect();
        const maxLeft = Math.max(0, window.innerWidth - Math.min(rect.width, 160));
        const maxTop = Math.max(0, window.innerHeight - 48);
        const nextLeft = Math.max(-rect.width + 160, Math.min(maxLeft, e.clientX - offsetX));
        const nextTop = Math.max(0, Math.min(maxTop, e.clientY - offsetY));

        if (typeof this.setPosition === 'function') {
          this.setPosition({ left: Math.round(nextLeft), top: Math.round(nextTop) });
        } else {
          winElement.style.left = `${Math.round(nextLeft)}px`;
          winElement.style.top = `${Math.round(nextTop)}px`;
        }
        winElement.style.transform = 'none';
      };

      const onPointerUp = () => {
        if (!dragging) return;
        dragging = false;
        handleElement.classList.remove('is-dragging');
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        window.removeEventListener('blur', onPointerUp);
      };

      /** @param {PointerEvent} e */
      const onPointerDown = (e) => {
        if (e.button !== 0) return;
        const target = /** @type {HTMLElement | null} */ (e.target);
        if (target?.closest('button, a, input, select')) return;

        const rect = winElement.getBoundingClientRect();
        if (typeof this.setPosition === 'function') {
          this.setPosition({ left: Math.round(rect.left), top: Math.round(rect.top) });
        } else {
          winElement.style.left = `${Math.round(rect.left)}px`;
          winElement.style.top = `${Math.round(rect.top)}px`;
        }
        winElement.style.transform = 'none';

        dragging = true;
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        handleElement.classList.add('is-dragging');
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('pointercancel', onPointerUp);
        window.addEventListener('blur', onPointerUp);
      };

      handleElement.addEventListener('pointerdown', onPointerDown);
      this._chromelessDragCleanup = () => {
        dragging = false;
        handleElement.classList.remove('is-dragging');
        handleElement.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        window.removeEventListener('blur', onPointerUp);
      };
    }

    if (options.enableEsc !== false) {
      this._chromelessEscRegistered = true;
      registerChromelessEscEntry({ shell: this, onClose: options.onClose });
    }
  }

  _cleanupChromelessInteractions() {
    if (this._chromelessDragCleanup) {
      this._chromelessDragCleanup();
      this._chromelessDragCleanup = null;
    }
    if (this._chromelessEscRegistered) {
      this._chromelessEscRegistered = false;
      unregisterChromelessEscEntry(this);
    }
  }

  /**
   * @param {unknown} options
   */
  _onClose(options) {
    this._cleanupChromelessInteractions();
    if (typeof super._onClose === 'function') {
      super._onClose(options);
    }
  }
}

/**
 * Shared Shadow DOM ApplicationV2 base class for Tabletop Artifacts GM Studio windows.
 *
 * Subclasses override:
 * - `getStyles()`: returns array of inline CSS strings (or `{ id?, css }` objects) to inject into Shadow DOM.
 * - `mountContent(mountPoint, shadowRoot)`: mounts the studio UI and optionally returns an unmount callback.
 * - Optional `getTailwindPropertiesStyleId()`: string ID for hoisting Tailwind v4 `@property --tw-*` rules.
 */
export class ArtifactStudioShell extends BaseApplicationV2 {
  static DEFAULT_OPTIONS = {
    classes: ['ta-studio-window'],
    tag: 'div',
    window: {
      title: 'Tabletop Artifacts Studio',
      icon: 'fa-solid fa-box-archive',
      resizable: true,
      minimizable: true,
    },
    position: {
      width: 1280,
      height: 820,
    },
  };

  /** @type {ShadowRoot | null} */
  _shadowRoot = null;

  /** @type {HTMLElement | null} */
  _mountPoint = null;

  /** @type {(() => void) | null} */
  _unmountCallback = null;

  /** @returns {ShadowRoot | null} */
  getShadowRoot() {
    return this._shadowRoot;
  }

  /** @returns {HTMLElement | null} */
  getMountPoint() {
    return this._mountPoint;
  }

  /**
   * Override to provide inline stylesheets injected inside the Shadow DOM.
   * @returns {Array<string | { id?: string, css: string }>}
   */
  getStyles() {
    return [];
  }

  /**
   * Override to customize the `<style id>` used when hoisting Tailwind v4 `@property --tw-*` rules.
   * Return `null` to disable hoisting.
   * @returns {string | null}
   */
  getTailwindPropertiesStyleId() {
    const appId = this.options?.id || this.constructor?.DEFAULT_OPTIONS?.id || 'ta-studio';
    return `${appId}-tw-properties`;
  }

  /**
   * Override to mount the Studio UI (e.g. React `createRoot`) into `mountPoint`.
   * Return an optional cleanup function invoked on re-render and `_onClose`.
   *
   * @param {HTMLElement} _mountPoint
   * @param {ShadowRoot} _shadowRoot
   * @returns {(() => void) | void}
   */
  mountContent(_mountPoint, _shadowRoot) {}

  async _renderHTML() {
    const host = document.createElement('div');
    host.className = 'ta-shadow-host';
    host.style.width = '100%';
    host.style.height = '100%';
    host.style.display = 'block';
    host.style.overflow = 'hidden';
    return host;
  }

  _replaceHTML(result, content) {
    this._runUnmount();

    content.style.padding = '0';
    content.style.overflow = 'hidden';
    content.replaceChildren(result);

    const shadow = result.attachShadow({ mode: 'open' });
    this._shadowRoot = shadow;

    // Inject canonical Dark Craft Studio tokens, artifact themes, Live & Design panel styles first
    const tokenStyle = document.createElement('style');
    tokenStyle.id = 'ta-studio-tokens';
    tokenStyle.textContent = STUDIO_TOKENS_CSS;
    shadow.appendChild(tokenStyle);

    const artifactThemesStyle = document.createElement('style');
    artifactThemesStyle.id = 'ta-artifact-themes';
    artifactThemesStyle.textContent = ARTIFACT_THEMES_CSS;
    shadow.appendChild(artifactThemesStyle);

    const liveStyle = document.createElement('style');
    liveStyle.id = 'ta-live-panel-styles';
    liveStyle.textContent = LIVE_PANEL_CSS;
    shadow.appendChild(liveStyle);

    const designStyle = document.createElement('style');
    designStyle.id = 'ta-design-panel-styles';
    designStyle.textContent = DESIGN_PANEL_CSS;
    shadow.appendChild(designStyle);

    const twStyleId = this.getTailwindPropertiesStyleId();
    const styles = this.getStyles() || [];
    const allCssForHoist = [];

    for (const entry of styles) {
      const css = typeof entry === 'string' ? entry : entry?.css;
      if (!css) continue;
      allCssForHoist.push(css);
      const styleEl = document.createElement('style');
      if (typeof entry === 'object' && entry?.id) {
        styleEl.id = entry.id;
      }
      styleEl.textContent = css;
      shadow.appendChild(styleEl);
    }

    if (twStyleId && allCssForHoist.length > 0) {
      hoistTailwindProperties(twStyleId, allCssForHoist.join('\n'));
    }

    const mountPoint = document.createElement('div');
    mountPoint.style.width = '100%';
    mountPoint.style.height = '100%';
    shadow.appendChild(mountPoint);
    this._mountPoint = mountPoint;

    const cleanup = this.mountContent(mountPoint, shadow);
    this._unmountCallback = typeof cleanup === 'function' ? cleanup : null;
  }

  _runUnmount() {
    if (this._unmountCallback) {
      try {
        this._unmountCallback();
      } catch (err) {
        console.error('[tabletop-artifacts-lib] Studio unmount failed:', err);
      }
      this._unmountCallback = null;
    }
    this._mountPoint = null;
    this._shadowRoot = null;
  }

  /** @param {unknown} options */
  async _onClose(options) {
    this._runUnmount();
    if (typeof super._onClose === 'function') {
      await super._onClose(options);
    }
  }
}
