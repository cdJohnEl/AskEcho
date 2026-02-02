# 🎯 AskEcho.cv - Digital Twin Career Agent

> **Chat with Chimdike John's AI-powered Digital Twin** - An innovative portfolio experience that lets recruiters, developers, and curious minds interact with an AI agent representing Chimdike John, a Software Engineer from Port Harcourt, Nigeria.

![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4.5-blue?style=flat-square&logo=typescript)
![Groq AI](https://img.shields.io/badge/Groq-AI-orange?style=flat-square)
![ElevenLabs](https://img.shields.io/badge/ElevenLabs-Voice-purple?style=flat-square)

---

## ✨ Features

### 🤖 AI-Powered Conversations
- **Intelligent Chat Interface**: Powered by Groq's Llama 3.3 70B model for fast, context-aware responses
- **Personality-Driven**: The AI speaks as Chimdike himself - professional, witty, and approachable
- **GitHub-Aware**: Real-time integration with GitHub activity to prove active development

### 🎙️ Voice Synthesis
- **Text-to-Speech**: Browser-based speech synthesis for natural voice playback
- **Voice Visualizer**: Animated visual feedback during AI speech
- **Optimized for Voice**: Concise responses (2-3 sentences) designed for voice synthesis

### 📊 Live GitHub Activity Feed
- **Real-Time Updates**: "Live Pulse" sidebar showing recent commits and activity
- **Auto-Refresh**: Updates every 5 minutes to display the latest work
- **Interactive Links**: Direct links to commits and repositories

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Beautiful glass-effect components with backdrop blur
- **Gradient Accents**: Vibrant violet-to-fuchsia gradients throughout
- **Responsive Layout**: Mobile-first design that works on all devices
- **Animated Orb**: Pulsing visual element that responds to AI speech
- **Dark Theme**: Eye-friendly dark mode with carefully chosen colors

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn** package manager
- API keys for:
  - [Groq AI](https://console.groq.com/) (for chat)
  - [GitHub Personal Access Token](https://github.com/settings/tokens) (for activity feed)
  - [ElevenLabs](https://elevenlabs.io/) (optional, for enhanced voice)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/cdJohnEl/AskEcho.git
   cd VIBE
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Required
   GROQ_API_KEY=your_groq_api_key_here
   GITHUB_TOKEN=your_github_token_here
   GITHUB_USERNAME=cdJohnEl
   
   # Optional
   ELEVENLABS_API_KEY=your_elevenlabs_key_here
   PERSONA=Chimdike John, Software Engineer in Port Harcourt, Nigeria
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Tech Stack

### Frontend
- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[React 18](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first styling
- **[Lucide React](https://lucide.dev/)** - Beautiful icons

### Backend & APIs
- **[Groq SDK](https://console.groq.com/)** - Ultra-fast LLM inference (Llama 3.3 70B)
- **[Octokit](https://github.com/octokit/octokit.js)** - GitHub API integration
- **[ElevenLabs](https://elevenlabs.io/)** - Advanced voice synthesis (optional)
- **Web Speech API** - Browser-native text-to-speech

### Key Features
- **Server-Side Rendering** - Fast initial page loads
- **API Routes** - Serverless functions for chat and GitHub data
- **Real-Time Updates** - Automatic refresh of GitHub activity
- **Responsive Design** - Mobile-first approach

---

## 📁 Project Structure

```
VIBE/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts          # Chat API endpoint (Groq integration)
│   │   └── github/
│   │       └── activity/
│   │           └── route.ts      # GitHub activity API endpoint
│   ├── components/
│   │   ├── LivePulse.tsx         # GitHub activity feed component
│   │   └── VoiceVisualizer.tsx   # Voice animation component
│   ├── globals.css               # Global styles and animations
│   ├── layout.tsx                # Root layout with metadata
│   └── page.tsx                  # Main chat interface
├── lib/
│   └── github.ts                 # GitHub API utilities
├── .env.local                    # Environment variables (not in git)
├── .gitignore                    # Git ignore rules
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies and scripts
├── tailwind.config.ts            # Tailwind CSS configuration
└── tsconfig.json                 # TypeScript configuration
```

---

## 🔌 API Endpoints

### POST `/api/chat`
Handles chat conversations with the AI digital twin.

**Request Body:**
```json
{
  "message": "What are your main skills?",
  "history": [
    { "role": "user", "content": "Hello!" },
    { "role": "assistant", "content": "Hey there! I'm Chimdike's Digital Twin..." }
  ]
}
```

**Response:**
```json
{
  "reply": "I'm a full-stack developer with expertise in React, Next.js, Node.js, and Python...",
  "githubActivity": "## Recent GitHub Activity\n..."
}
```

### GET `/api/github/activity`
Fetches recent GitHub commits for the Live Pulse feed.

**Response:**
```json
{
  "commits": [
    {
      "sha": "abc1234",
      "message": "Add voice synthesis feature",
      "repo": "AskEcho",
      "date": "2026-02-02T18:30:00Z",
      "url": "https://github.com/cdJohnEl/AskEcho/commit/abc1234"
    }
  ]
}
```

---

## 🎨 Customization

### Modify the AI Persona

Edit the system prompt in [`app/api/chat/route.ts`](app/api/chat/route.ts):

```typescript
const SYSTEM_PROMPT = `You are the Digital Twin of [Your Name]...`;
```

### Change Color Scheme

Update Tailwind config in [`tailwind.config.ts`](tailwind.config.ts) or modify CSS variables in [`app/globals.css`](app/globals.css).

### Adjust Voice Settings

Modify voice parameters in [`app/page.tsx`](app/page.tsx):

```typescript
utterance.rate = 0.9;  // Speech rate (0.1 to 10)
utterance.pitch = 1.0; // Pitch (0 to 2)
utterance.volume = 1.0; // Volume (0 to 1)
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Visit [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Add environment variables from `.env.local`
   - Deploy!

### Deploy to Other Platforms

The app can be deployed to any platform that supports Next.js:
- **Netlify**: Use the Next.js plugin
- **Railway**: Auto-detects Next.js projects
- **AWS Amplify**: Full Next.js support
- **Self-hosted**: Build with `npm run build` and serve with `npm start`

---

## 🧪 Development

### Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ Yes | API key from Groq Console |
| `GITHUB_TOKEN` | ✅ Yes | GitHub Personal Access Token |
| `GITHUB_USERNAME` | ✅ Yes | Your GitHub username |
| `ELEVENLABS_API_KEY` | ❌ No | For enhanced voice synthesis |
| `PERSONA` | ❌ No | Custom persona description |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Chimdike John**
- GitHub: [@cdJohnEl](https://github.com/cdJohnEl)
- LinkedIn: [cdJohnEl](https://linkedin.com/in/cdJohnEl)
- Email: contact@chimdike.dev
- Location: Port Harcourt, Nigeria 🇳🇬

---

## 🙏 Acknowledgments

- **Groq** - For blazing-fast LLM inference
- **ElevenLabs** - For natural voice synthesis
- **GitHub** - For the amazing API
- **Vercel** - For seamless deployment
- **AI-VIBE Hackathon** - For the inspiration

---

## 📸 Screenshots

### Chat Interface
![Chat Interface](docs/screenshots/chat-interface.png)

### Live Pulse Feed
![Live Pulse](docs/screenshots/live-pulse.png)

### Voice Visualizer
![Voice Visualizer](docs/screenshots/voice-visualizer.png)

---

## 🔮 Future Enhancements

- [ ] Add conversation history persistence
- [ ] Implement user authentication
- [ ] Add more voice options and languages
- [ ] Create admin dashboard for analytics
- [ ] Add video call simulation feature
- [ ] Integrate with LinkedIn API
- [ ] Add downloadable resume/CV
- [ ] Multi-language support

---

<div align="center">

**Built with ❤️ using Vibe Coding**

[Report Bug](https://github.com/cdJohnEl/AskEcho/issues) · [Request Feature](https://github.com/cdJohnEl/AskEcho/issues)

</div>
