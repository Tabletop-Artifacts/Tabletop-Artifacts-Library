/**
 * Entry point for Tabletop Artifacts Lib (Foundry VTT v14).
 */

import { openFilePicker } from './filePicker.js';
import {
  DEFAULT_PARENT_FOLDER_NAME,
  ensureSecretJournal,
  ensureSecretJournalFolder,
  findSecretJournal,
  getFolderId,
  migrateSecretJournalFolder,
} from './journals.js';
import { ArtifactPopoutShell, ArtifactStudioShell, hoistTailwindProperties, themes } from './shell.js';
import { MODULE_ID, emit, initSocket, registerHandler } from './socket.js';
import { STUDIO_TOKENS } from './studioTokens.js';
import { LIVE_PANEL_CSS, createBroadcastCard, getNonGmPlayers } from './live.js';
import { DESIGN_PANEL_CSS, createThemePicker } from './design.js';
import { initToolbar, listTools, registerTool, unregisterTool } from './toolbar.js';

const socket = Object.freeze({
  initSocket,
  registerHandler,
  emit,
});

const toolbar = Object.freeze({
  registerTool,
  unregisterTool,
  listTools,
});

const filePicker = Object.freeze({
  open: openFilePicker,
});

const journals = Object.freeze({
  DEFAULT_PARENT_FOLDER_NAME,
  getFolderId,
  ensureSecretJournalFolder,
  findSecretJournal,
  ensureSecretJournal,
  migrateSecretJournalFolder,
});

const live = Object.freeze({
  css: LIVE_PANEL_CSS,
  getNonGmPlayers,
  createBroadcastCard,
});

const design = Object.freeze({
  css: DESIGN_PANEL_CSS,
  createThemePicker,
});

Hooks.once('init', () => {
  initSocket();
  initToolbar();

  const mod = game.modules.get(MODULE_ID);
  if (mod) {
    mod.api = Object.freeze({
      socket,
      toolbar,
      filePicker,
      journals,
      live,
      design,
      ArtifactPopoutShell,
      ArtifactStudioShell,
      hoistTailwindProperties,
      themes,
      studioTokens: STUDIO_TOKENS,
    });
  }
});
