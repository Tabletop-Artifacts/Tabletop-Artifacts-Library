/**
 * Unified Foundry VTT v14 FilePicker Promise wrapper for Tabletop Artifacts modules.
 */

/**
 * Opens Foundry's native FilePicker and resolves with the selected file path,
 * or `null` if the user cancels/closes without choosing a file.
 *
 * @param {{ type?: string, current?: string }} [options]
 * @returns {Promise<string | null>}
 */
export function openFilePicker(options = {}) {
  const type = typeof options?.type === 'string' && options.type.trim() ? options.type.trim() : 'image';
  const current = typeof options?.current === 'string' ? options.current : '';

  return new Promise((resolve) => {
    const FilePickerImpl =
      globalThis.foundry?.applications?.apps?.FilePicker?.implementation ??
      globalThis.foundry?.applications?.apps?.FilePicker ??
      (typeof globalThis.FilePicker !== 'undefined' ? globalThis.FilePicker : undefined);

    if (!FilePickerImpl) {
      globalThis.ui?.notifications?.warn?.('Foundry FilePicker is unavailable.');
      resolve(null);
      return;
    }

    let settled = false;
    /** @param {string | null} value */
    const finish = (value) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };

    const picker = new FilePickerImpl({
      type,
      current,
      callback: (path) => {
        finish(typeof path === 'string' && path.trim() ? path : null);
      },
    });

    if (typeof picker.addEventListener === 'function') {
      picker.addEventListener('close', () => finish(null), { once: true });
    } else if (typeof picker.close === 'function') {
      const origClose = picker.close.bind(picker);
      picker.close = async (closeOpts) => {
        const res = await origClose(closeOpts);
        finish(null);
        return res;
      };
    }

    if (typeof picker.render === 'function') {
      void picker.render(true);
    } else if (typeof picker.browse === 'function') {
      void picker.browse();
    } else {
      finish(null);
    }
  });
}
