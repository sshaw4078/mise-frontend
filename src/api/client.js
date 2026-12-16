const API = import.meta.env.VITE_API;

export async function apiFetch(path, { token, method = "GET", body } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(API + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const isJson = response.headers.get("Content-Type")?.includes("application/json");
  const result = isJson ? await response.json() : await response.text();
  if (!response.ok) throw Error(isJson ? result.message : result);
  return result;
}