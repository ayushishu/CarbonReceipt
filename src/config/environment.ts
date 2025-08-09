// Environment configuration for Railway deployment
const getApiUrl = () => {
  // In production (Railway), use the backend service URL
  if (import.meta.env?.PROD) {
    return import.meta.env?.VITE_API_URL || 'https://carbonreceipt-backend-production.up.railway.app/api';
  }
  // In development, use localhost
  return 'http://localhost:3000/api';
};

export const API_BASE_URL = getApiUrl();

export const config = {
  API_BASE_URL,
  IS_PRODUCTION: import.meta.env?.PROD || false,
  IS_DEVELOPMENT: import.meta.env?.DEV || false,
};
