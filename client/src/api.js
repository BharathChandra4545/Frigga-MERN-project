const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers }
    });
  } catch {
    throw new Error("Cannot connect to the backend. Check that the server is running.");
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = result.errors ? Object.values(result.errors).join(", ") : "";
    throw new Error(details || result.message || "Request failed");
  }
  return result;
}

export const taskApi = {
  list: (status = "All") => request(`/tasks${status === "All" ? "" : `?status=${status}`}`),
  create: data => request("/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => request(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: id => request(`/tasks/${id}`, { method: "DELETE" })
};