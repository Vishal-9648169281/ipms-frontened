const API_URL = "https://ip-guard-dashboards.onrender.com"

export const loginUser = async (name: string) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name })
  })

  if (!res.ok) {
    throw new Error("Login failed")
  }

  return res.json()
}