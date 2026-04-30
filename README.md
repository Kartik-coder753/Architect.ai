# Architect.AI

**Architect.AI** is a high‑performance AI system that generates complete application blueprints — including UI, API, database schemas, and authentication — directly from natural language instructions. Powered by Google Gemini, it acts as an intelligent architect that translates your ideas into ready‑to‑use code and configurations.

[![AI Studio](https://img.shields.io/badge/View%20in-AI%20Studio-4285F4?logo=google)](https://ai.studio/apps/f85bd205-5e77-4ba6-97de-5e517cd48433)

---

## ✨ Features

- **AI Architect Engine** – Describe your app in plain English, and Architect.AI designs the full blueprint.
- **Multi‑stage Pipeline** – Plans, validates, and generates UI components, API endpoints, database models, and auth rules.
- **Auto‑repair Engine** – Detects and fixes common issues in generated blueprints.
- **Real‑time Preview** – See generated UIs instantly with React + Tailwind CSS.
- **Export Ready** – Outputs a functional project structure that you can run immediately.

---

## 🧰 Tech Stack

| Area          | Technologies |
|---------------|--------------|
| Frontend      | React 19, Vite, TypeScript, Tailwind CSS, Framer Motion |
| AI            | Google Gemini API (`@google/genai`) |
| Styling       | Tailwind CSS 4, `clsx`, `tailwind-merge` |
| Icons         | Lucide React |
| Validation    | Zod |
| Backend (optional) | Express (ready for extension) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v20 or later)
- **npm** or **yarn**
- A **Gemini API key** from [Google AI Studio](https://aistudio.google.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd architect-ai
Install dependencies

bash
npm install
Set up environment variables

Copy .env.example to .env.local:

bash
cp .env.example .env.local
Edit .env.local and add your Gemini API key:

text
GEMINI_API_KEY=your_key_here
Optionally set APP_URL if you deploy the app (default http://localhost:3000).

Run the development server

bash
npm run dev
The app will be available at http://localhost:3000.

Building for Production
bash
npm run build
npm run preview   # preview the built app locally
📁 Project Structure
text
architect-ai/
├── .env.example          # Environment variables template
├── index.html            # Entry HTML
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite + Tailwind + React plugin setup
├── metadata.json         # AI Studio metadata (name, description, capabilities)
├── public/               # Static assets (if any)
└── src/                  # Source code (not shown, but typical React app)
    ├── main.tsx          # App entry point
    ├── App.tsx           # Main component
    └── ...               # Components, hooks, AI integration, etc.
🔧 Usage
Enter a description of the application you want to build.
Example: “A task management app with user authentication, project boards, and team chat”

Architect.AI will:

Parse your requirements

Generate a data model (entities, fields, relationships)

Design API endpoints (REST or GraphQL)

Create UI layouts (pages, forms, dashboards)

Define authentication & authorization rules

Review and refine – The AI can adjust the blueprint based on your feedback.

Export or deploy – Download the generated code or run it directly in AI Studio.

All generated artifacts are validated by the Auto‑repair Engine to ensure consistency and best practices.

🌐 Deployment
This project is designed to run anywhere – locally, on your own server, or in Google AI Studio (one‑click deployment).

To deploy outside AI Studio, simply build the app and serve the dist/ folder with any static hosting (e.g., Vercel, Netlify, Firebase Hosting). If you need backend APIs, extend the included Express server.

🤝 Contributing
Contributions are welcome! Please open an issue or submit a pull request.
For major changes, discuss them first via the AI Studio community or GitHub Issues.

📄 License
This project is provided as a template for AI Studio applications.
Refer to the original repository for licensing information. All rights reserved unless otherwise stated.

🙏 Acknowledgements
Google AI Studio – Hosting and seamless deployment.

Gemini API – AI capabilities.

Vite, React, Tailwind CSS, Framer Motion – Core libraries.
