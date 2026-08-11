// Persistent Cloud & Local Storage Sync Service

const BINDER_STORAGE_KEY = 'pokevault_user_binder_v1';
const WALLET_STORAGE_KEY = 'pokevault_user_wallet_v1';

export function loadSavedBinder(defaultBinder) {
  try {
    const saved = localStorage.getItem(BINDER_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to load saved binder from storage:', err);
  }
  return defaultBinder;
}

export function saveBinderToCloud(binder) {
  try {
    localStorage.setItem(BINDER_STORAGE_KEY, JSON.stringify(binder));
  } catch (err) {
    console.warn('Failed to save binder to storage:', err);
  }
}

export function loadSavedWallet(defaultWallet = 500.00) {
  try {
    const saved = localStorage.getItem(WALLET_STORAGE_KEY);
    if (saved !== null) {
      const val = parseFloat(saved);
      if (!isNaN(val)) return val;
    }
  } catch (err) {
    console.warn('Failed to load saved wallet balance:', err);
  }
  return defaultWallet;
}

export function saveWalletToCloud(walletBalance) {
  try {
    localStorage.setItem(WALLET_STORAGE_KEY, walletBalance.toString());
  } catch (err) {
    console.warn('Failed to save wallet balance to storage:', err);
  }
}

export function resetCloudData() {
  try {
    localStorage.removeItem(BINDER_STORAGE_KEY);
    localStorage.removeItem(WALLET_STORAGE_KEY);
  } catch (err) {
    // Ignore
  }
}
