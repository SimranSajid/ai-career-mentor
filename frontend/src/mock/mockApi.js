const API_BASE = "http://localhost:8000/api"

export async function submitCareerData(formData) {
  const response = await fetch(`${API_BASE}/submit/`, {
    method: "POST",
    body: formData,
  })
  return await response.json()
}

export async function sendChatMessage(message, history, profileId) {
  const response = await fetch(`${API_BASE}/chat/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, profile_id: profileId }),
  })
  return await response.json()
}

export async function getProfileSummary(profileId) {
  const response = await fetch(`${API_BASE}/profile/?profile_id=${profileId}`)
  return await response.json()
}