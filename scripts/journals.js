/**
 * Race-safe nested JournalEntry folder & hidden GM secret vault helpers
 * for Tabletop Artifacts modules (`Tabletop Artifacts / <Module>`).
 */

export const DEFAULT_PARENT_FOLDER_NAME = 'Tabletop Artifacts';

/** @type {Map<string, Promise<unknown>>} */
const folderLocks = new Map();

/**
 * Serializes async work per key so concurrent module `ready` hooks never race
 * to create duplicate `Tabletop Artifacts` parent or module subfolders.
 *
 * @template T
 * @param {string} key
 * @param {() => Promise<T>} task
 * @returns {Promise<T>}
 */
function withFolderLock(key, task) {
  const prev = folderLocks.get(key) ?? Promise.resolve();
  const next = prev.catch(() => undefined).then(task);
  const cleanup = next.finally(() => {
    if (folderLocks.get(key) === cleanup) {
      folderLocks.delete(key);
    }
  });
  folderLocks.set(key, cleanup);
  return next;
}

/**
 * Extracts a folder ID from either a Folder document reference or raw string ID.
 *
 * @param {string | { id?: string | null } | null | undefined} folderRef
 * @returns {string | null}
 */
export function getFolderId(folderRef) {
  if (!folderRef) return null;
  if (typeof folderRef === 'string') return folderRef;
  return typeof folderRef.id === 'string' ? folderRef.id : null;
}

/**
 * Ensures the nested JournalEntry folder hierarchy `<parentFolderName> / <childFolderName>`
 * exists and returns the child folder ID (or `null` if unavailable / non-GM).
 *
 * @param {string} childFolderName
 * @param {string} [parentFolderName]
 * @returns {Promise<string | null>}
 */
export async function ensureSecretJournalFolder(
  childFolderName,
  parentFolderName = DEFAULT_PARENT_FOLDER_NAME,
) {
  if (!globalThis.game?.user?.isGM) return null;
  const FolderClass = globalThis.foundry?.documents?.Folder ?? globalThis.Folder;
  const folders = globalThis.game?.folders;
  if (!FolderClass || !folders) return null;

  const parentId = await withFolderLock(`parent:${parentFolderName}`, async () => {
    let parent = folders.find(
      (f) =>
        f.type === 'JournalEntry' &&
        f.name === parentFolderName &&
        getFolderId(f.folder) === null,
    );
    if (!parent) {
      parent = await FolderClass.create({
        name: parentFolderName,
        type: 'JournalEntry',
        folder: null,
      });
    }
    return parent?.id ?? null;
  });

  if (!parentId) return null;

  return withFolderLock(`child:${parentId}:${childFolderName}`, async () => {
    let child = folders.find(
      (f) =>
        f.type === 'JournalEntry' &&
        f.name === childFolderName &&
        getFolderId(f.folder) === parentId,
    );
    if (!child) {
      child = await FolderClass.create({
        name: childFolderName,
        type: 'JournalEntry',
        folder: parentId,
      });
    }
    return child?.id ?? null;
  });
}

/**
 * Finds an existing secret JournalEntry by exact name.
 *
 * @param {string} journalName
 * @returns {any | undefined}
 */
export function findSecretJournal(journalName) {
  return globalThis.game?.journal?.find?.((j) => j.name === journalName);
}

/**
 * Ensures a hidden GM-only JournalEntry (`ownership: { default: 0 }`) exists inside
 * `<parentFolderName> / <folderName>`, moving an existing root journal if needed.
 *
 * @param {{
 *   moduleId: string,
 *   folderName: string,
 *   journalName: string,
 *   parentFolderName?: string,
 *   defaultFlags?: Record<string, unknown>,
 * }} options
 * @returns {Promise<any | null>}
 */
export async function ensureSecretJournal(options) {
  if (!globalThis.game?.user?.isGM) return null;
  const {
    moduleId,
    folderName,
    journalName,
    parentFolderName = DEFAULT_PARENT_FOLDER_NAME,
    defaultFlags = {},
  } = options ?? {};

  if (!moduleId || !folderName || !journalName) {
    throw new TypeError(
      '[tabletop-artifacts-lib] ensureSecretJournal requires moduleId, folderName, and journalName.',
    );
  }

  return withFolderLock(`journal:${moduleId}:${journalName}`, async () => {
    const folderId = await ensureSecretJournalFolder(folderName, parentFolderName);
    const existing = findSecretJournal(journalName);
    if (existing) {
      if (folderId && getFolderId(existing.folder) !== folderId) {
        await existing.update({ folder: folderId });
      }
      return existing;
    }

    const JournalEntryClass = globalThis.foundry?.documents?.JournalEntry ?? globalThis.JournalEntry;
    if (!JournalEntryClass) return null;

    return JournalEntryClass.create({
      name: journalName,
      folder: folderId,
      ownership: { default: 0 },
      flags: {
        [moduleId]: defaultFlags,
      },
    });
  });
}

/**
 * Moves an already-existing hidden GM secret journal into `<parentFolderName> / <folderName>`.
 * Does NOT create a new journal if none exists yet.
 *
 * @param {{
 *   folderName: string,
 *   journalName: string,
 *   parentFolderName?: string,
 * }} options
 * @returns {Promise<any | null>}
 */
export async function migrateSecretJournalFolder(options) {
  const activeGM = globalThis.game?.users?.activeGM;
  const isActiveGM = Boolean(activeGM && globalThis.game?.user && activeGM.id === globalThis.game.user.id);
  if (!isActiveGM) return null;

  const {
    folderName,
    journalName,
    parentFolderName = DEFAULT_PARENT_FOLDER_NAME,
  } = options ?? {};

  const existing = findSecretJournal(journalName);
  if (!existing) return null;

  const folderId = await ensureSecretJournalFolder(folderName, parentFolderName);
  if (folderId && getFolderId(existing.folder) !== folderId) {
    await existing.update({ folder: folderId });
  }
  return existing;
}
