// ============================================
// MOCK API LAYER
// ============================================
// This file simulates backend responses using fake delays.
// When the real backend (Cognee + FastAPI) is ready, your
// teammate only needs to replace the INSIDE of these functions
// with real fetch() calls — the function names and what they
// return should stay the same so nothing else in the app breaks.
// ============================================

const fakeReplies = [
  "Based on your GitHub and resume, I'd suggest looking into:\n\n- **Backend engineering** internships\n- Roles involving **Python** and cloud infrastructure\n- Companies with strong mentorship programs",
  "Your certificates show strong data analysis skills. Consider highlighting them more prominently on your resume's top section.",
  "A good next step would be contributing to 2-3 open source projects related to your target role — it strengthens both your GitHub and your interview stories.",
]

// Simulates submitting Dashboard form data to the backend.
// Real version: POST the form data (resume, certs, linkedin, github) to FastAPI.
export async function submitCareerData(formData) {
  await new Promise((resolve) => setTimeout(resolve, 800))
  return { status: "success", memoryId: "mock-memory-123" }
}

// Simulates sending a chat message and getting an AI reply.
// Real version: POST the message + conversation history to the
// Cognee-powered chat endpoint, and return its real response.
export async function sendChatMessage(message, history = []) {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  const randomReply = fakeReplies[Math.floor(Math.random() * fakeReplies.length)]
  return { text: randomReply, sources: ["Resume", "GitHub"] }
}

// Simulates fetching the user's career profile summary.
// Real version: GET the extracted profile (name, role, skills,
// completeness) that Cognee built from their uploaded data.
export async function getProfileSummary() {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return {
    name: "Simran Sajid",
    targetRole: "Aspiring SDE / Backend Engineer",
    topSkills: ["Python", "React", "SQL"],
    completeness: 85,
  }
}