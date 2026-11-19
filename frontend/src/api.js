// Base URL of the backend. Empty in development (Vite proxy), set via VITE_API_URL in production.
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
export const apiUrl = (path) => `${API_URL}${path}`
