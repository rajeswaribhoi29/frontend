export const API = import.meta.env.VITE_API_URL || "http://localhost:3500"

export const getToken = () => localStorage.getItem("token")
export const setToken = (token) => localStorage.setItem("token", token)
export const clearToken = () => localStorage.removeItem("token")

export async function api(path, body) {
  const token = getToken()
  const res = await fetch(API + path, {
    method: body ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  })
  if (res.status === 401 && token) clearToken()
  return res.json()
}
