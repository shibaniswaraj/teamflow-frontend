import { apiFetch } from "./apiClient";

export async function fetchDashboard() {
  const response = await apiFetch("/dashboard");

  if (!response.ok) {
    throw new Error("Failed to load dashboard");
  }

  return response.json();
}
