
const SESSION_KEY = '8miles_auth_token';
const ATTEMPTS_KEY = '8miles_auth_attempts';
const LOCK_KEY = '8miles_auth_lockout';
const MASTER_KEY_STORAGE = '8miles_master_access_key';

// Helper to notify all listeners that auth state changed
const notifyAuthChange = () => {
  window.dispatchEvent(new Event('auth-change'));
};

export const authService = {
  getAccessKey: (): string => {
    // Priority: LocalStorage (Updated) -> Default
    return localStorage.getItem(MASTER_KEY_STORAGE) || 'admin123';
  },

  updateAccessKey: (newKey: string) => {
    // Explicitly set the new key in persistent storage
    localStorage.setItem(MASTER_KEY_STORAGE, newKey);
    // Log for debugging in development (can be removed in production)
    console.debug('System: Master Access Key has been overridden and saved.');
  },

  login: async (key: string): Promise<boolean> => {
    const lockout = localStorage.getItem(LOCK_KEY);
    if (lockout && Date.now() < parseInt(lockout)) {
      throw new Error('SYSTEM_LOCKED');
    }

    // Artificial security delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const currentValidKey = authService.getAccessKey();

    if (key === currentValidKey) {
      const token = btoa(Date.now().toString() + Math.random().toString());
      sessionStorage.setItem(SESSION_KEY, token);
      localStorage.setItem(ATTEMPTS_KEY, '0');
      notifyAuthChange();
      return true;
    } else {
      const attempts = parseInt(localStorage.getItem(ATTEMPTS_KEY) || '0') + 1;
      localStorage.setItem(ATTEMPTS_KEY, attempts.toString());
      
      if (attempts >= 3) {
        const lockUntil = Date.now() + 30000;
        localStorage.setItem(LOCK_KEY, lockUntil.toString());
        throw new Error('MAX_ATTEMPTS');
      }
      return false;
    }
  },

  logout: () => {
    // 1. Clear entire session storage
    sessionStorage.clear();
    
    // 2. Notify local components
    notifyAuthChange();
    
    // 3. Navigate to root using Hash strategy. 
    // This is crucial for HashRouter apps and prevents 'Refused to connect' 
    // errors in iframe/preview environments.
    window.location.hash = '/';
  },

  isAuthenticated: (): boolean => {
    return !!sessionStorage.getItem(SESSION_KEY);
  },

  getLockoutTime: (): number => {
    const lock = localStorage.getItem(LOCK_KEY);
    if (!lock) return 0;
    const remaining = parseInt(lock) - Date.now();
    return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
  }
};
