import { apiRequest } from "./apiClient.js";

// Set VITE_API_PARTNER_REQUEST_PATH after the backend team confirms the endpoint.
export function submitPartnerRequest(payload, options) {
  const endpoint = import.meta.env.VITE_API_PARTNER_REQUEST_PATH;
  if (!endpoint) throw new Error("Partner request endpoint is not configured yet.");
  return apiRequest(endpoint, { method: "POST", body: payload, ...options });
}
