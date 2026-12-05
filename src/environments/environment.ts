export const environment = {
production: true,
apiUrl: 'https://kontagro-backend.onrender.com/api',
  session: {
    idleTimeoutMs: 30 * 60 * 1000,
    warningBeforeMs: 2 * 60 * 1000,
    refreshBeforeExpiryMs: 5 * 60 * 1000
  }
};
