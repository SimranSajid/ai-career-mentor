# AI Career Mentor — Frontend

An AI-powered career mentor that remembers your resume, certificates, GitHub, and LinkedIn profile — then gives personalized career guidance through natural conversation.

Built for a hackathon. This repo contains the **frontend only**. The backend (Django + Cognee) lives in a separate repo.

![Status](https://img.shields.io/badge/status-active-brightgreen)

---

## What It Does

Upload your resume, certificates, and professional profiles once — the AI remembers everything and answers career questions grounded in your actual background, not generic advice.

- **Dashboard** — upload resume, certificates, LinkedIn & GitHub details
- **Processing** — animated pipeline showing your career memory being built
- **Chat** — ask questions, get personalized answers with markdown formatting, suggested prompts, and a live "Career Memory" panel
- **Profile Summary** — auto-extracted skills and a completeness score

## Tech Stack

- **React + Vite** — UI framework and build tool
- **Tailwind CSS v4** — styling
- **React Router** — page navigation
- **Framer Motion** — animations
- **Lucide React** — icons
- **React Markdown** — formatted AI responses

## Getting Started

```bash
git clone https://github.com/SimranSajid/ai-career-mentor.git
cd ai-career-mentor
npm install
npm run dev
```

Open the printed `http://localhost:5173` link in your browser.

## Project Structure

```
src/
├── components/
│   ├── common/      → Shared UI: buttons, inputs, sidebar, etc.
│   ├── dashboard/   → Upload cards, LinkedIn/GitHub forms
│   └── chat/        → Chat bubbles, memory panel, profile card
├── pages/           → Landing, Dashboard, Processing, Chat
├── mock/
│   └── mockApi.js   → API layer — connects to the backend
```

## Backend

The backend (Django REST Framework + Cognee for AI memory) lives at:
`https://github.com/SimranSajid/ai-career-mentor-backend` *(update this link once pushed)*

All API calls are centralized in `src/mock/mockApi.js` — this is the single file that connects to the live backend.

## Notes

- Theme colors are defined in `src/index.css` under the `@theme` block.
- Icons come from `lucide-react` — brand/logo icons (e.g. GitHub, LinkedIn logos) aren't available in this version; generic icons are used instead.