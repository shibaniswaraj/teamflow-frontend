import { apiFetch } from "./apiClient";

export async function fetchUsers(page = 0, size = 8) {
  const response = await apiFetch(`/users?page=${page}&size=${size}`);

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Failed to fetch users");
  }

  return response.json();
}

export async function createUser(payload) {
  const response = await apiFetch("/auth/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Failed to create user");

  return data;
}

/* ✅ For project edit/create */
export async function fetchMembers() {
  const response = await apiFetch("/users/members");

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Failed to fetch members");
  }

  return response.json();
}
