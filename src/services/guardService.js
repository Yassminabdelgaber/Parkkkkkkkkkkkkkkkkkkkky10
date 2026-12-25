import { apiRequest } from "./apiClient.js";

// Set VITE_API_GUARD_REQUEST_PATH after the backend team confirms the endpoint.
export function submitGuardAccountRequest(payload, options) {
  const endpoint = import.meta.env.VITE_API_GUARD_REQUEST_PATH;
  if (!endpoint) throw new Error("Guard account request endpoint is not configured yet.");
  return apiRequest(endpoint, { method: "POST", body: payload, ...options });
}
