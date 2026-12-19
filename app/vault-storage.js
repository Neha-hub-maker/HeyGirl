/* ============================================================================
   VERA Encrypted On-Device Vault Storage (Tier 1 Local Persistence)
   - Encrypts user state locally via Web Crypto API (AES-256-GCM)
   - Stores ciphertext + non-extractable device key in IndexedDB
   - Graceful fallback to localStorage if IndexedDB/SubtleCrypto is unavailable
   - Enforces automatic 24-hour TTL purge on ephemeral Bestie chat messages
   ============================================================================ */

(function (global) {
  const DB_NAME = 'vera_encrypted_vault_v1';
  const STORE_NAME = 'vault_records';
  const KEY_RECORD = 'device_aes_key';
  const DATA_RECORD = 'encrypted_state_blob';
  const FALLBACK_KEY = 'vera_vault_fallback_v1';
  const CHAT_TTL_MS = 24 * 60 * 60 * 1000;

  let activeEngine = 'Initializing...';
  let lastSavedBytes = 0;
  let lastSavedAt = null;

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!global.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = global.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB open error'));
    });
  }

  function idbGet(db, key) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function idbSet(db, key, val) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const req = tx.objectStore(STORE_NAME).put(val, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function getOrCreateKey(db) {
    let key = await idbGet(db, KEY_RECORD);
    if (!key) {
      key = await global.crypto.subtle.generateKey(
        { name: 'AES-GCM', length: 256 },
        false, // non-extractable on-device key
        ['encrypt', 'decrypt']
      );
      await idbSet(db, KEY_RECORD, key);
    }
    return key;
  }

  function pruneExpiredMessages(payload) {
    if (!payload || !Array.isArray(payload.messages)) return payload;
    const now = Date.now();
    payload.messages = payload.messages.filter((m) => !m.expiresAt || m.expiresAt > now);
    return payload;
  }

  function hasWebCrypto() {
    return Boolean(global.crypto && global.crypto.subtle && global.TextEncoder && global.TextDecoder);
  }

  async function save(stateObj) {
    const clean = pruneExpiredMessages(JSON.parse(JSON.stringify(stateObj)));
    clean.savedAt = Date.now();
    const jsonStr = JSON.stringify(clean);

    try {
      if (hasWebCrypto() && global.indexedDB) {
        const db = await openDB();
        const key = await getOrCreateKey(db);
        const iv = global.crypto.getRandomValues(new Uint8Array(12));
        const encoded = new TextEncoder().encode(jsonStr);
        const cipherBuf = await global.crypto.subtle.encrypt(
          { name: 'AES-GCM', iv },
          key,
          encoded
        );
        const record = {
          alg: 'AES-256-GCM',
          iv: Array.from(iv),
          ciphertext: Array.from(new Uint8Array(cipherBuf)),
          updatedAt: clean.savedAt
        };
        await idbSet(db, DATA_RECORD, record);
        db.close();

        activeEngine = 'IndexedDB · AES-256-GCM';
        lastSavedBytes = cipherBuf.byteLength;
        lastSavedAt = clean.savedAt;
        return getStatus();
      }
    } catch (_) {
      // Fallback smoothly below if running inside a restricted sandboxed iframe
    }

    try {
      global.localStorage.setItem(FALLBACK_KEY, jsonStr);
      activeEngine = 'LocalStorage · On-Device';
      lastSavedBytes = jsonStr.length;
      lastSavedAt = clean.savedAt;
    } catch (_) {
      activeEngine = 'Session RAM (Storage blocked by sandbox)';
      lastSavedBytes = jsonStr.length;
      lastSavedAt = clean.savedAt;
    }
    return getStatus();
  }

  async function load() {
    try {
      if (hasWebCrypto() && global.indexedDB) {
        const db = await openDB();
        const record = await idbGet(db, DATA_RECORD);
        const key = await idbGet(db, KEY_RECORD);
        db.close();

        activeEngine = 'IndexedDB · AES-256-GCM';
        if (record && key && record.ciphertext && record.iv) {
          const cipherBytes = new Uint8Array(record.ciphertext);
          const ivBytes = new Uint8Array(record.iv);
          const plainBuf = await global.crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: ivBytes },
            key,
            cipherBytes
          );
          const decoded = new TextDecoder().decode(plainBuf);
          const parsed = pruneExpiredMessages(JSON.parse(decoded));
          lastSavedBytes = cipherBytes.byteLength;
          lastSavedAt = record.updatedAt || parsed.savedAt || Date.now();
          return parsed;
        }
        return null;
      }
    } catch (_) {
      // Fallback below
    }

    try {
      const raw = global.localStorage.getItem(FALLBACK_KEY);
      activeEngine = 'LocalStorage · On-Device';
      if (raw) {
        const parsed = pruneExpiredMessages(JSON.parse(raw));
        lastSavedBytes = raw.length;
        lastSavedAt = parsed.savedAt || Date.now();
        return parsed;
      }
    } catch (_) {
      activeEngine = 'Session RAM (Sandbox restricted)';
    }
    return null;
  }

  async function wipe() {
    lastSavedBytes = 0;
    lastSavedAt = null;
    try {
      global.localStorage.removeItem(FALLBACK_KEY);
    } catch (_) {}

    try {
      if (global.indexedDB) {
        await new Promise((resolve) => {
          const req = global.indexedDB.deleteDatabase(DB_NAME);
          req.onsuccess = () => resolve();
          req.onerror = () => resolve();
          req.onblocked = () => resolve();
        });
      }
    } catch (_) {}
  }

  async function exportSnapshot() {
    try {
      if (global.indexedDB) {
        const db = await openDB();
        const record = await idbGet(db, DATA_RECORD);
        db.close();
        if (record) {
          return JSON.stringify(
            {
              format: 'vera-encrypted-vault-backup',
              version: 1,
              cipher: record.alg,
              exportedAt: new Date().toISOString(),
              iv_hex: record.iv.map((b) => b.toString(16).padStart(2, '0')).join(''),
              ciphertext_bytes: record.ciphertext.length,
              note: 'Raw closet photos, calendar titles, and personal secrets are never uploaded to Vera servers.'
            },
            null,
            2
          );
        }
      }
    } catch (_) {}
    return JSON.stringify(
      {
        format: 'vera-local-vault-summary',
        engine: activeEngine,
        bytes: lastSavedBytes,
        exportedAt: new Date().toISOString()
      },
      null,
      2
    );
  }

  function getStatus() {
    return {
      engine: activeEngine,
      bytes: lastSavedBytes,
      kbLabel: lastSavedBytes > 0 ? `${(lastSavedBytes / 1024).toFixed(1)} KB` : '0.0 KB',
      savedAt: lastSavedAt,
      chatTtlMs: CHAT_TTL_MS
    };
  }

  global.VeraVault = {
    save,
    load,
    wipe,
    exportSnapshot,
    getStatus,
    CHAT_TTL_MS
  };
})(window);
