export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// Stats come from the Azure Function in azure_func/. Set VITE_STATS_URL to its URL (including the function key).
export const STATS_URL = import.meta.env.VITE_STATS_URL || `${API_BASE_URL}/api/GetStats`;

// Demo builds answer API calls in the browser with sample data (see src/demo/mockApi.js).
export const IS_DEMO = import.meta.env.VITE_DEMO === "true";

// Prefixes a file in public/ with the base path the app is served from.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
