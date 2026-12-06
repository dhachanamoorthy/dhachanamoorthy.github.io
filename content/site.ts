export const site = {
  name: "moorthy",
  githubUser: "dhachanamoorthy",
  url: "https://dhachanamoorthy.github.io",
  email: "dhachanamoorthy3@gmail.com",
  linkedin: "", // TODO: add LinkedIn URL
  // TODO: replace with your own one-line intro (max ~140 chars)
  tagline: "Software developer building web apps, developer tools and AI-powered products.",
  // TODO: replace with your own 60-90 word about paragraph
  about:
    "I build full-stack web apps and developer tools with TypeScript, React and NestJS. Recent work includes a chess analyzer that pairs Stockfish with Claude, peer-to-peer file transfer over WebRTC, and a bridge for driving coding agents from a phone.",
  skills: {
    Frontend: ["TypeScript", "React", "Next.js", "Material UI", "Ant Design"],
    Backend: ["Node.js", "NestJS", "Spring Boot", "PostgreSQL", "Sequelize", "Firebase", "JWT"],
    "Real-time & P2P": ["WebRTC", "Socket.IO"],
    "AI & tooling": ["Claude API", "Stockfish", "VS Code extensions", "Chrome extensions"],
    "Cloud & DevOps": ["Vercel", "Netlify", "AWS Elastic Beanstalk", "GitHub Actions"],
    "Also used": ["Java", "PHP", "Solana Pay"],
  } as Record<string, string[]>,
};

export type Featured = {
  slug: string;
  repo: string; // GitHub repo name
  title: string;
  blurb: string;
  stack: string[];
  live?: string;
  highlights: string[];
};

// Hand-picked projects. Descriptions come from the repos' own descriptions/topics;
// expand `highlights` with real details (architecture, challenges, results) over time.
export const featured: Featured[] = [
  {
    slug: "chess-analyzer",
    repo: "chess-analyzer",
    title: "Chess Analyzer",
    blurb: "Free chess game review in the browser: Stockfish finds the mistakes, Claude explains them.",
    stack: ["JavaScript", "Stockfish", "Claude API"],
    live: "https://mychess-analyzer.vercel.app",
    highlights: [
      "Runs the Stockfish engine in the browser to flag mistakes in a game.",
      "Uses Claude to explain each mistake in plain language.",
    ],
  },
  {
    slug: "agent-bridge",
    repo: "agent-bridge",
    title: "Agent Bridge",
    blurb:
      "Control coding agents running in VS Code from your phone, over your own private network. Supports Claude Code and any ACP agent.",
    stack: ["TypeScript", "VS Code extension", "PWA"],
    highlights: [
      "Self-hosted: traffic stays on your own private network.",
      "Works with Claude Code and any ACP-compatible agent.",
    ],
  },
  {
    slug: "dropit",
    repo: "dropit",
    title: "Dropit",
    blurb: "Peer-to-peer file transfers without relay servers or any other intermediaries.",
    stack: ["TypeScript", "WebRTC"],
    live: "https://dropit-direct.vercel.app",
    highlights: ["Direct device-to-device transfer over WebRTC, no relay in the middle."],
  },
  {
    slug: "qr-file-transfer",
    repo: "qr-file-transfer",
    title: "QR File Transfer",
    blurb: "Visual optical air-gap file transfer between devices using an animated stream of QR codes.",
    stack: ["React", "TypeScript", "Ant Design", "qrcode.react", "@zxing/library"],
    live: "https://qr-file-stream.vercel.app",
    highlights: ["Moves files between devices with no network connection, using only a screen and a camera."],
  },
  {
    slug: "linktre",
    repo: "linktre",
    title: "Linktre",
    blurb: "Share multiple links under one link. NestJS API plus a React frontend.",
    stack: ["NestJS", "PostgreSQL", "Sequelize", "Firebase", "JWT", "Swagger", "React", "Material UI"],
    live: "https://link-post.netlify.app/",
    highlights: [
      "REST API with JWT auth, Firebase and PostgreSQL, documented with Swagger.",
      "Separate React client (linktre-app) deployed on Netlify.",
    ],
  },
  {
    slug: "profile-groups",
    repo: "profile-groups",
    title: "Profile Groups",
    blurb: "Chrome extension to isolate the session of each tab group.",
    stack: ["JavaScript", "Chrome extension"],
    highlights: ["Keeps cookies and sessions separate per tab group so you can use several accounts side by side."],
  },
];
