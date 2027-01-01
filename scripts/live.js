/**
 * Shared Live Broadcast UI primitive, canonical `.ta-live-*` stylesheet,
 * and non-GM player discovery helpers for Tabletop Artifacts studios.
 */

export const LIVE_PANEL_CSS = `
.ta-live-page {
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  background: var(--ta-bg, #09090b);
  color: var(--ta-text, #f4f4f5);
  font-family: var(--ta-font-sans, 'Inter', 'Noto Sans Thai', system-ui, -apple-system, sans-serif);
  box-sizing: border-box;
}

.ta-live-page *,
.ta-live-page *::before,
.ta-live-page *::after {
  box-sizing: border-box;
}

.ta-live-container {
  max-width: 56rem;
  margin: 0 auto;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.ta-live-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--ta-border, #27272a);
}

.ta-live-header-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.ta-live-header-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.1);
  color: #34d399;
  flex-shrink: 0;
}

.ta-live-header-text {
  min-width: 0;
}

.ta-live-header-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--ta-text, #f4f4f5);
  line-height: 1.25;
}

.ta-live-header-subtitle {
  margin: 0.125rem 0 0;
  font-size: 0.75rem;
  color: var(--ta-text-muted, #a1a1aa);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ta-live-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  border-radius: 0.375rem;
  border: 1px solid var(--ta-border, #27272a);
  background: var(--ta-surface, #18181b);
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: #e4e4e7;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.ta-live-back-btn:hover {
  background: var(--ta-surface-elevated, #27272a);
  border-color: var(--ta-border-strong, #3f3f46);
}

.ta-live-dirty-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.08);
  padding: 0.75rem 1rem;
  font-size: 0.75rem;
  color: #fde68a;
}

.ta-live-broadcast-card {
  border-radius: 0.5rem;
  border: 1px solid rgba(16, 185, 129, 0.3);
  background: rgba(16, 185, 129, 0.05);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.ta-live-broadcast-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.ta-live-broadcast-title {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  margin: 0;
  color: #6ee7b7;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.ta-live-refresh-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border-radius: 0.25rem;
  border: 1px solid var(--ta-border, #27272a);
  background: var(--ta-surface, #18181b);
  padding: 0.1875rem 0.5rem;
  font-size: 10px;
  font-weight: 500;
  color: #d4d4d8;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.ta-live-refresh-btn:hover {
  background: var(--ta-surface-elevated, #27272a);
}

.ta-live-field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.ta-live-label {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ta-text-muted, #a1a1aa);
}

.ta-live-segmented {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.25rem;
  border-radius: 0.375rem;
  border: 1px solid var(--ta-border, #27272a);
  background: var(--ta-bg, #09090b);
  padding: 0.25rem;
}

.ta-live-seg-btn {
  border: none;
  border-radius: 0.25rem;
  padding: 0.375rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  background: transparent;
  color: var(--ta-text-muted, #a1a1aa);
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}

.ta-live-seg-btn:hover {
  color: #e4e4e7;
}

.ta-live-seg-btn.is-active {
  background: var(--ta-live, #10b981);
  color: #09090b;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}

.ta-live-checklist {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-radius: 0.375rem;
  border: 1px solid var(--ta-border, #27272a);
  background: rgba(9, 9, 11, 0.8);
  padding: 0.625rem;
}

.ta-live-checklist-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 10px;
  color: var(--ta-text-muted, #a1a1aa);
}

.ta-live-checklist-heading {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.ta-live-checklist-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.ta-live-link-btn {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 10px;
  font-weight: 500;
  cursor: pointer;
  transition: color 150ms ease;
}

.ta-live-link-btn.is-all {
  color: #34d399;
}

.ta-live-link-btn.is-all:hover {
  color: #6ee7b7;
}

.ta-live-link-btn.is-clear {
  color: #a1a1aa;
}

.ta-live-link-btn.is-clear:hover {
  color: #e4e4e7;
}

.ta-live-checklist-empty {
  margin: 0;
  padding: 0.5rem 0;
  font-size: 0.75rem;
  font-style: italic;
  color: var(--ta-text-subtle, #71717a);
}

.ta-live-checklist-list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  max-height: 12rem;
  overflow-y: auto;
  padding-right: 0.25rem;
}

.ta-live-player-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  border-radius: 0.25rem;
  border: 1px solid rgba(39, 39, 42, 0.8);
  background: rgba(24, 24, 27, 0.5);
  padding: 0.375rem 0.625rem;
  font-size: 0.75rem;
  color: #d4d4d8;
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
}

.ta-live-player-row:hover {
  border-color: var(--ta-border-strong, #3f3f46);
}

.ta-live-player-row.is-checked {
  border-color: rgba(16, 185, 129, 0.5);
  background: rgba(16, 185, 129, 0.1);
  color: var(--ta-text, #f4f4f5);
}

.ta-live-player-left {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.ta-live-player-left input[type='checkbox'] {
  accent-color: var(--ta-live, #10b981);
  margin: 0;
  cursor: pointer;
}

.ta-live-player-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.ta-live-player-status {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 10px;
  flex-shrink: 0;
  color: var(--ta-text-subtle, #71717a);
}

.ta-live-player-status.is-online {
  color: #34d399;
}

.ta-live-player-dot {
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 9999px;
  background: #52525b;
}

.ta-live-player-status.is-online .ta-live-player-dot {
  background: #34d399;
}

.ta-live-actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-top: 0.25rem;
}

.ta-live-cta-primary {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  border: none;
  border-radius: 0.375rem;
  background: var(--ta-live, #10b981);
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #09090b;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  transition: background-color 150ms ease, opacity 150ms ease;
}

.ta-live-cta-primary:hover:not(:disabled) {
  background: var(--ta-live-hover, #34d399);
}

.ta-live-cta-primary:disabled {
  opacity: 0.4;
  pointer-events: none;
}

.ta-live-cta-close {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  border-radius: 0.375rem;
  border: 1px solid rgba(244, 63, 94, 0.4);
  background: rgba(76, 5, 25, 0.4);
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fecdd3;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.ta-live-cta-close:hover {
  background: rgba(136, 19, 55, 0.5);
}

.ta-live-card {
  border-radius: 0.5rem;
  border: 1px solid var(--ta-border, #27272a);
  background: rgba(24, 24, 27, 0.4);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.ta-live-card-title {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #d4d4d8;
}

.ta-live-icon {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
}
`;

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Crisp inline Lucide SVGs so icons always render cleanly inside Shadow DOM
 * without relying on external icon fonts.
 */
const ICON_PATHS = {
  radio:
    '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
  refresh:
    '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  eye:
    '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:
    '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  send:
    '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
};

/**
 * @param {keyof typeof ICON_PATHS} name
 * @param {number} [size=14]
 * @returns {SVGSVGElement}
 */
function createIconSvg(name, size = 14) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'ta-live-icon');
  svg.innerHTML = ICON_PATHS[name] ?? ICON_PATHS.radio;
  return svg;
}

/**
 * Returns all non-GM Foundry users in the current world.
 *
 * @returns {Array<{ id: string, name: string, active: boolean }>}
 */
export function getNonGmPlayers() {
  const users = globalThis.game?.users;
  if (!users) return [];

  /** @type {Array<{ id?: string, name?: string, isGM?: boolean, active?: boolean }>} */
  let list = [];
  if (Array.isArray(users)) {
    list = users;
  } else if (Array.isArray(users.contents)) {
    list = users.contents;
  } else if (typeof users.filter === 'function') {
    list = users.filter(() => true);
  } else if (typeof users[Symbol.iterator] === 'function') {
    list = Array.from(users);
  }

  return list
    .filter((u) => u && !u.isGM && typeof u.id === 'string' && u.id.length > 0)
    .map((u) => ({
      id: /** @type {string} */ (u.id),
      name: String(u.name || 'Player'),
      active: Boolean(u.active),
    }));
}

/**
 * Creates a self-contained DHS-styled Live Popout Broadcast Card DOM widget.
 * Manages `recipientMode`, `selectedUserIds`, and player list `Refresh` internally,
 * notifying the host via `onBroadcast`, `onCloseAll`, and `onSelectionChange`.
 *
 * @param {object} options
 * @param {string} [options.title]
 * @param {string} [options.broadcastAllLabel]
 * @param {string | ((count: number) => string)} [options.broadcastSelectedLabel]
 * @param {string} [options.closeAllLabel]
 * @param {'eye' | 'send' | 'radio'} [options.broadcastIcon]
 * @param {boolean} [options.disabled]
 * @param {'all' | 'selected'} [options.initialMode]
 * @param {string[]} [options.initialSelectedUserIds]
 * @param {() => Array<{ id: string, name: string, active: boolean }>} [options.getPlayers]
 * @param {(selection: { mode: 'all' | 'selected', userIds: string[] | undefined }) => void | Promise<void>} options.onBroadcast
 * @param {() => void | Promise<void>} options.onCloseAll
 * @param {(selection: { mode: 'all' | 'selected', userIds: string[] | undefined }) => void} [options.onSelectionChange]
 */
export function createBroadcastCard(options) {
  const state = {
    title: options.title ?? 'Live Popout Broadcast',
    broadcastAllLabel: options.broadcastAllLabel ?? 'Show to All Players',
    broadcastSelectedLabel:
      options.broadcastSelectedLabel ?? ((count) => `Show to Selected (${count})`),
    closeAllLabel: options.closeAllLabel ?? 'Close for All Players',
    broadcastIcon: options.broadcastIcon ?? 'eye',
    disabled: Boolean(options.disabled),
    mode: /** @type {'all' | 'selected'} */ (options.initialMode === 'selected' ? 'selected' : 'all'),
    selectedUserIds: Array.isArray(options.initialSelectedUserIds)
      ? Array.from(new Set(options.initialSelectedUserIds))
      : [],
    getPlayers: typeof options.getPlayers === 'function' ? options.getPlayers : getNonGmPlayers,
    onBroadcast: options.onBroadcast,
    onCloseAll: options.onCloseAll,
    onSelectionChange: options.onSelectionChange,
    players: /** @type {Array<{ id: string, name: string, active: boolean }>} */ ([]),
  };

  const root = document.createElement('section');
  root.className = 'ta-live-broadcast-card';

  const getSelectionPayload = () => ({
    mode: state.mode,
    userIds: state.mode === 'selected' ? [...state.selectedUserIds] : undefined,
  });

  const emitSelectionChange = () => {
    if (typeof state.onSelectionChange === 'function') {
      state.onSelectionChange(getSelectionPayload());
    }
  };

  const formatSelectedLabel = (count) =>
    typeof state.broadcastSelectedLabel === 'function'
      ? state.broadcastSelectedLabel(count)
      : state.broadcastSelectedLabel;

  const refreshPlayers = () => {
    state.players = state.getPlayers() || [];
    const validIds = new Set(state.players.map((p) => p.id));
    const pruned = state.selectedUserIds.filter((id) => validIds.has(id));
    if (pruned.length !== state.selectedUserIds.length) {
      state.selectedUserIds = pruned;
      emitSelectionChange();
    }
  };

  const render = () => {
    root.replaceChildren();

    // Header row
    const header = document.createElement('div');
    header.className = 'ta-live-broadcast-header';

    const titleEl = document.createElement('h2');
    titleEl.className = 'ta-live-broadcast-title';
    titleEl.appendChild(createIconSvg('radio', 14));
    const titleSpan = document.createElement('span');
    titleSpan.textContent = state.title;
    titleEl.appendChild(titleSpan);

    const refreshBtn = document.createElement('button');
    refreshBtn.type = 'button';
    refreshBtn.className = 'ta-live-refresh-btn';
    refreshBtn.title = 'Refresh player list';
    refreshBtn.appendChild(createIconSvg('refresh', 12));
    const refreshSpan = document.createElement('span');
    refreshSpan.textContent = 'Refresh';
    refreshBtn.appendChild(refreshSpan);
    refreshBtn.addEventListener('click', () => {
      refreshPlayers();
      render();
    });

    header.appendChild(titleEl);
    header.appendChild(refreshBtn);
    root.appendChild(header);

    // Recipients segmented toggle
    const field = document.createElement('div');
    field.className = 'ta-live-field';

    const label = document.createElement('div');
    label.className = 'ta-live-label';
    label.textContent = 'Recipients';
    field.appendChild(label);

    const segmented = document.createElement('div');
    segmented.className = 'ta-live-segmented';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `ta-live-seg-btn${state.mode === 'all' ? ' is-active' : ''}`;
    allBtn.textContent = 'All Players';
    allBtn.addEventListener('click', () => {
      if (state.mode === 'all') return;
      state.mode = 'all';
      emitSelectionChange();
      render();
    });

    const selectedBtn = document.createElement('button');
    selectedBtn.type = 'button';
    selectedBtn.className = `ta-live-seg-btn${state.mode === 'selected' ? ' is-active' : ''}`;
    selectedBtn.textContent = `Selected (${state.selectedUserIds.length})`;
    selectedBtn.addEventListener('click', () => {
      if (state.mode === 'selected') return;
      state.mode = 'selected';
      refreshPlayers();
      emitSelectionChange();
      render();
    });

    segmented.appendChild(allBtn);
    segmented.appendChild(selectedBtn);
    field.appendChild(segmented);
    root.appendChild(field);

    // Collapsible Non-GM Players checklist
    if (state.mode === 'selected') {
      const checklist = document.createElement('div');
      checklist.className = 'ta-live-checklist';

      const checklistHeader = document.createElement('div');
      checklistHeader.className = 'ta-live-checklist-header';

      const heading = document.createElement('span');
      heading.className = 'ta-live-checklist-heading';
      heading.appendChild(createIconSvg('users', 12));
      const headingText = document.createElement('span');
      headingText.textContent = `Non-GM Players (${state.players.length})`;
      heading.appendChild(headingText);
      checklistHeader.appendChild(heading);

      if (state.players.length > 0) {
        const quickActions = document.createElement('div');
        quickActions.className = 'ta-live-checklist-actions';

        const selectAllBtn = document.createElement('button');
        selectAllBtn.type = 'button';
        selectAllBtn.className = 'ta-live-link-btn is-all';
        selectAllBtn.textContent = 'All';
        selectAllBtn.addEventListener('click', () => {
          state.selectedUserIds = state.players.map((p) => p.id);
          emitSelectionChange();
          render();
        });

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'ta-live-link-btn is-clear';
        clearBtn.textContent = 'Clear';
        clearBtn.addEventListener('click', () => {
          state.selectedUserIds = [];
          emitSelectionChange();
          render();
        });

        quickActions.appendChild(selectAllBtn);
        quickActions.appendChild(clearBtn);
        checklistHeader.appendChild(quickActions);
      }

      checklist.appendChild(checklistHeader);

      if (state.players.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'ta-live-checklist-empty';
        empty.textContent = 'No non-GM player users found in this world.';
        checklist.appendChild(empty);
      } else {
        const listEl = document.createElement('div');
        listEl.className = 'ta-live-checklist-list';

        for (const user of state.players) {
          const checked = state.selectedUserIds.includes(user.id);
          const row = document.createElement('label');
          row.className = `ta-live-player-row${checked ? ' is-checked' : ''}`;

          const left = document.createElement('span');
          left.className = 'ta-live-player-left';

          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.checked = checked;
          checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
              if (!state.selectedUserIds.includes(user.id)) {
                state.selectedUserIds = [...state.selectedUserIds, user.id];
              }
            } else {
              state.selectedUserIds = state.selectedUserIds.filter((id) => id !== user.id);
            }
            emitSelectionChange();
            render();
          });

          const nameSpan = document.createElement('span');
          nameSpan.className = 'ta-live-player-name';
          nameSpan.textContent = user.name;

          left.appendChild(checkbox);
          left.appendChild(nameSpan);

          const status = document.createElement('span');
          status.className = `ta-live-player-status${user.active ? ' is-online' : ''}`;
          const dot = document.createElement('span');
          dot.className = 'ta-live-player-dot';
          status.appendChild(dot);
          status.appendChild(document.createTextNode(user.active ? 'Online' : 'Offline'));

          row.appendChild(left);
          row.appendChild(status);
          listEl.appendChild(row);
        }

        checklist.appendChild(listEl);
      }

      root.appendChild(checklist);
    }

    // Primary Broadcast & Close All Actions
    const actions = document.createElement('div');
    actions.className = 'ta-live-actions';

    const primaryBtn = document.createElement('button');
    primaryBtn.type = 'button';
    primaryBtn.className = 'ta-live-cta-primary';
    primaryBtn.disabled =
      state.disabled || (state.mode === 'selected' && state.selectedUserIds.length === 0);
    primaryBtn.appendChild(createIconSvg(state.broadcastIcon, 14));
    const primarySpan = document.createElement('span');
    primarySpan.textContent =
      state.mode === 'selected'
        ? formatSelectedLabel(state.selectedUserIds.length)
        : state.broadcastAllLabel;
    primaryBtn.appendChild(primarySpan);
    primaryBtn.addEventListener('click', () => {
      if (primaryBtn.disabled) return;
      if (typeof state.onBroadcast === 'function') {
        void state.onBroadcast(getSelectionPayload());
      }
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ta-live-cta-close';
    closeBtn.appendChild(createIconSvg('eyeOff', 14));
    const closeSpan = document.createElement('span');
    closeSpan.textContent = state.closeAllLabel;
    closeBtn.appendChild(closeSpan);
    closeBtn.addEventListener('click', () => {
      if (typeof state.onCloseAll === 'function') {
        void state.onCloseAll();
      }
    });

    actions.appendChild(primaryBtn);
    actions.appendChild(closeBtn);
    root.appendChild(actions);
  };

  refreshPlayers();
  render();

  return {
    element: root,
    update(patch = {}) {
      if (patch.title !== undefined) state.title = patch.title;
      if (patch.broadcastAllLabel !== undefined) state.broadcastAllLabel = patch.broadcastAllLabel;
      if (patch.broadcastSelectedLabel !== undefined) {
        state.broadcastSelectedLabel = patch.broadcastSelectedLabel;
      }
      if (patch.closeAllLabel !== undefined) state.closeAllLabel = patch.closeAllLabel;
      if (patch.broadcastIcon !== undefined) state.broadcastIcon = patch.broadcastIcon;
      if (patch.disabled !== undefined) state.disabled = Boolean(patch.disabled);
      if (typeof patch.getPlayers === 'function') state.getPlayers = patch.getPlayers;
      if (typeof patch.onBroadcast === 'function') state.onBroadcast = patch.onBroadcast;
      if (typeof patch.onCloseAll === 'function') state.onCloseAll = patch.onCloseAll;
      if (patch.onSelectionChange !== undefined) state.onSelectionChange = patch.onSelectionChange;
      render();
    },
    refresh() {
      refreshPlayers();
      render();
    },
    getSelection() {
      return {
        mode: state.mode,
        userIds: state.mode === 'selected' ? [...state.selectedUserIds] : undefined,
        selectedUserIds: [...state.selectedUserIds],
      };
    },
    destroy() {
      root.remove();
    },
  };
}
