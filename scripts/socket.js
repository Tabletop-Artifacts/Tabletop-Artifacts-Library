/**
 * Shared namespaced game.socket bus for Tabletop Artifacts modules.
 * Channel: module.tabletop-artifacts-lib
 */

export const MODULE_ID = 'tabletop-artifacts-lib';
export const SOCKET_EVENT = `module.${MODULE_ID}`;

/**
 * @typedef {Object} SocketEnvelope
 * @property {string} namespace
 * @property {string} action
 * @property {unknown} data
 * @property {string | null} senderUserId
 * @property {string[] | null} targetUserIds
 */

/**
 * @typedef {Object} SocketEmitOptions
 * @property {boolean} [includeSelf=true]
 * @property {string[] | null} [targetUserIds=null]
 */

/**
 * @callback SocketHandlerCallback
 * @param {unknown} data
 * @param {{ namespace: string, action: string, senderUserId: string | null, targetUserIds: string[] | null, isLocal: boolean }} meta
 * @returns {void | Promise<void>}
 */

/** @type {Map<string, Set<SocketHandlerCallback>>} */
const handlers = new Map();

let initialized = false;
let socketBound = false;

/**
 * @param {string} namespace
 * @param {string} action
 * @returns {string}
 */
function handlerKey(namespace, action) {
  return `${namespace}:${action}`;
}

/**
 * @param {string[] | null | undefined} targetUserIds
 * @returns {boolean}
 */
function isTargetedToCurrentUser(targetUserIds) {
  if (!Array.isArray(targetUserIds)) return true;
  const currentUserId = globalThis.game?.user?.id;
  if (!currentUserId) return false;
  return targetUserIds.includes(currentUserId);
}

/**
 * @param {SocketEnvelope} envelope
 * @param {boolean} isLocal
 */
function dispatchEnvelope(envelope, isLocal) {
  if (!envelope || typeof envelope !== 'object') return;
  const { namespace, action, data, senderUserId = null, targetUserIds = null } = envelope;
  if (typeof namespace !== 'string' || typeof action !== 'string') return;
  if (!isTargetedToCurrentUser(targetUserIds)) return;

  const set = handlers.get(handlerKey(namespace, action));
  if (!set || set.size === 0) return;

  const meta = { namespace, action, senderUserId, targetUserIds, isLocal };
  for (const callback of set) {
    try {
      const result = callback(data, meta);
      if (result && typeof result.catch === 'function') {
        result.catch((err) => {
          console.error(`[${MODULE_ID}] Async socket handler error (${namespace}:${action})`, err);
        });
      }
    } catch (err) {
      console.error(`[${MODULE_ID}] Socket handler error (${namespace}:${action})`, err);
    }
  }
}

function bindFoundrySocket() {
  if (socketBound) return true;
  const foundrySocket = globalThis.game?.socket;
  if (!foundrySocket || typeof foundrySocket.on !== 'function') return false;

  foundrySocket.on(SOCKET_EVENT, (raw) => {
    dispatchEnvelope(/** @type {SocketEnvelope} */ (raw), false);
  });
  socketBound = true;
  return true;
}

/**
 * Initializes the shared module.tabletop-artifacts-lib socket listener.
 * Safe to call during Hooks.once("init"): if game.socket is not yet connected,
 * automatically defers binding to Hooks.once("ready").
 */
export function initSocket() {
  if (initialized) {
    if (!socketBound) bindFoundrySocket();
    return;
  }
  initialized = true;

  if (!bindFoundrySocket() && globalThis.Hooks?.once) {
    globalThis.Hooks.once('ready', () => {
      bindFoundrySocket();
    });
  }
}

/**
 * Registers a handler for a specific (namespace, action) pair.
 * Returns an unsubscribe function.
 *
 * @param {string} namespace
 * @param {string} action
 * @param {SocketHandlerCallback} callback
 * @returns {() => void}
 */
export function registerHandler(namespace, action, callback) {
  if (!namespace || typeof namespace !== 'string') {
    throw new TypeError(`[${MODULE_ID}] registerHandler requires a non-empty namespace string.`);
  }
  if (!action || typeof action !== 'string') {
    throw new TypeError(`[${MODULE_ID}] registerHandler requires a non-empty action string.`);
  }
  if (typeof callback !== 'function') {
    throw new TypeError(`[${MODULE_ID}] registerHandler requires a callback function.`);
  }

  const key = handlerKey(namespace, action);
  let set = handlers.get(key);
  if (!set) {
    set = new Set();
    handlers.set(key, set);
  }
  set.add(callback);

  return () => {
    set.delete(callback);
    if (set.size === 0) {
      handlers.delete(key);
    }
  };
}

/**
 * Emits a namespaced message over module.tabletop-artifacts-lib.
 * When targetUserIds is non-null, both remote receivers and local includeSelf echo
 * filter against targetUserIds.
 *
 * @param {string} namespace
 * @param {string} action
 * @param {unknown} data
 * @param {SocketEmitOptions} [options]
 */
export function emit(namespace, action, data, { includeSelf = true, targetUserIds = null } = {}) {
  if (!socketBound) {
    bindFoundrySocket();
  }

  /** @type {SocketEnvelope} */
  const envelope = {
    namespace,
    action,
    data,
    senderUserId: globalThis.game?.user?.id ?? null,
    targetUserIds: Array.isArray(targetUserIds) ? [...targetUserIds] : null,
  };

  const foundrySocket = globalThis.game?.socket;
  if (foundrySocket && typeof foundrySocket.emit === 'function') {
    foundrySocket.emit(SOCKET_EVENT, envelope);
  } else {
    console.warn(`[${MODULE_ID}] game.socket is not ready; skipped remote emit for ${namespace}:${action}`);
  }

  if (includeSelf) {
    dispatchEnvelope(envelope, true);
  }
}
