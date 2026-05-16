import { useState, useRef, useCallback, useEffect } from "react";

const techStack = [
  { name: "Python",      icon: "https://cdn.simpleicons.org/python/3776AB",      color: "#3776AB" },
  { name: "Flask",       icon: "https://cdn.simpleicons.org/flask/FFFFFF",        color: "#FFFFFF" },
  { name: "React",       icon: "https://cdn.simpleicons.org/react/61DAFB",        color: "#61DAFB" },
  { name: "TypeScript",  icon: "https://cdn.simpleicons.org/typescript/3178C6",   color: "#3178C6" },
  { name: "JavaScript",  icon: "https://cdn.simpleicons.org/javascript/F7DF1E",   color: "#F7DF1E" },
  { name: "Arduino",     icon: "https://cdn.simpleicons.org/arduino/00979D",      color: "#00979D" },
  { name: "Node.js",     icon: "https://cdn.simpleicons.org/nodedotjs/339933",    color: "#339933" },
  { name: "MongoDB",     icon: "https://cdn.simpleicons.org/mongodb/47A248",      color: "#47A248" },
  { name: "TailwindCSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",  color: "#06B6D4" },
  { name: "OpenCV",      icon: "https://cdn.simpleicons.org/opencv/5C3EE8",       color: "#5C3EE8" },
  { name: "Vite",        icon: "https://cdn.simpleicons.org/vite/646CFF",         color: "#646CFF" },
  { name: "SQLite",      icon: "https://cdn.simpleicons.org/sqlite/003B57",       color: "#003B57" },
  { name: "Git",         icon: "https://cdn.simpleicons.org/git/F05032",          color: "#F05032" },
  { name: "GitHub",      icon: "https://cdn.simpleicons.org/github/FFFFFF",       color: "#FFFFFF" },
  { name: "Vercel",      icon: "https://cdn.simpleicons.org/vercel/FFFFFF",       color: "#FFFFFF" },
];

const projects = [
  {
    title: "NOVA AI Assistant",
    desc: "Browser-based offline AI assistant with Flask + Ollama backend, 6-mode voice system including Gemini TTS, and dark/light cyberpunk UI.",
    tech: "Flask · Ollama · Python · JS",
    color: "#22d3ee",
    github: "https://github.com/kunal",
    icon: "🤖",
  },
  {
    title: "IoT Air Quality Monitor",
    desc: "Real-time air quality monitoring using Arduino UNO, DHT11 (temp/humidity) & MQ135 (CO₂/gas) sensors with live data dashboard.",
    tech: "Arduino · C++ · DHT11 · MQ135",
    color: "#4ade80",
    github: "https://github.com/kunal",
    icon: "🌡️",
  },
  {
    title: "Gesture Laptop Controller",
    desc: "Hand gesture-based laptop control using MediaPipe & OpenCV — swipe, push, and pinch to control your PC with an Iron Man HUD overlay.",
    tech: "MediaPipe · OpenCV · PyAutoGUI",
    color: "#f59e0b",
    github: "https://github.com/kunal",
    icon: "🖐️",
  },
  {
    title: "Academic Results Portal",
    desc: "Full-featured student results portal with role-based auth, Recharts graphs, CSV/PDF export, and admin panel. Built with React + TypeScript.",
    tech: "React · TypeScript · Recharts · Vite",
    color: "#a78bfa",
    github: "https://github.com/kunal",
    icon: "📊",
  },
  {
    title: "NebulaStore E-Commerce",
    desc: "Single-page e-commerce app with category-specific color theming, animated card preview, login flow, payment page, and confetti success overlay.",
    tech: "React · Tailwind · JavaScript",
    color: "#fb7185",
    github: "https://github.com/kunal",
    icon: "🛍️",
  },
  {
    title: "Phone Usage Detector",
    desc: "Flask + scapy/nmap classroom phone usage detector that scans the network for student devices and logs activity to SQLite with a Bootstrap dashboard.",
    tech: "Flask · scapy · nmap · SQLite",
    color: "#34d399",
    github: "https://github.com/kunal",
    icon: "📡",
  },
];

const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

function ProjectCard({ item }: { item: typeof projects[0] }) {
  return (
    <div
      className="group relative rounded-2xl border border-white/10 overflow-hidden bg-white/[0.04] hover:border-white/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl backdrop-blur-md flex flex-col"
      style={{ boxShadow: `0 0 0 0 ${item.color}00` }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px -20px ${item.color}30`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 0 transparent";
      }}
    >
      {/* Icon header */}
      <div
        className="relative h-32 flex items-center justify-center overflow-hidden"
        style={{ background: `radial-gradient(ellipse at 50% 50%, ${item.color}15, transparent 70%)` }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(${item.color}40 1px, transparent 1px), linear-gradient(90deg, ${item.color}40 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <span className="text-5xl z-10">{item.icon}</span>
        <div
          className="absolute bottom-0 left-0 right-0 h-8"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        <h3 className="font-bold text-white text-sm tracking-wide">{item.title}</h3>
        <p className="text-xs text-white/45 leading-relaxed flex-1">{item.desc}</p>

        <div className="flex items-center justify-between mt-2">
          <span
            className="text-[10px] uppercase tracking-[0.2em] font-mono"
            style={{ color: `${item.color}aa` }}
          >
            {item.tech}
          </span>
          <a
            href={item.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/15 text-white/50 hover:bg-white/10 hover:text-white hover:border-white/30 transition-all duration-200 active:scale-95"
          >
            <GithubIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

function TechGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center gap-3 text-white/40">
        <div className="h-px w-10 bg-gradient-to-r from-transparent to-white/30" />
        <span className="text-[10px] uppercase tracking-[0.4em] font-mono">
          {techStack.length} technologies · daily stack
        </span>
        <div className="h-px w-10 bg-gradient-to-l from-transparent to-white/30" />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-5">
        {techStack.map((tech, i) => (
          <div
            key={tech.name}
            onTouchStart={() => setActiveIndex(i)}
            onTouchEnd={() => setActiveIndex(null)}
            className="group relative opacity-0"
            style={{ animation: `techIn 0.5s ease ${i * 0.04}s forwards` }}
          >
            {/* Glow ring */}
            <div
              className={`pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-500 ${
                activeIndex === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
              style={{
                background: `conic-gradient(from 0deg, transparent 0%, ${tech.color}66 25%, transparent 50%, ${tech.color}33 75%, transparent 100%)`,
                animation: "techSpin 4s linear infinite",
                filter: "blur(6px)",
              }}
            />

            {/* Card */}
            <div className="relative flex flex-col items-center gap-3 p-4 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-1.5deg]">
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ borderColor: `${tech.color}80`, boxShadow: `0 10px 30px -10px ${tech.color}55` }}
              />
              <div
                className="relative w-12 h-12 flex items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110"
                style={{ background: `radial-gradient(circle at 50% 30%, ${tech.color}22, transparent 70%)` }}
              >
                <img src={tech.icon} alt={tech.name} className="w-7 h-7 object-contain drop-shadow" loading="lazy" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.18em] text-white/45 group-hover:text-white transition-colors font-mono text-center leading-tight">
                {tech.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type TabId = "projects" | "tech";
const tabs = [
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Tech Stack" },
];

export default function ShowcaseSection() {
  const [active, setActive] = useState<TabId>("projects");
  const [animKey, setAnimKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const switchTab = useCallback(
    (id: TabId) => {
      if (id === active) return;
      setActive(id);
      setAnimKey((k) => k + 1);
    },
    [active]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) < 50) return;
    const order = tabs.map((t) => t.id) as TabId[];
    const idx = order.indexOf(active);
    if (dx < 0 && idx < order.length - 1) switchTab(order[idx + 1]);
    if (dx > 0 && idx > 0) switchTab(order[idx - 1]);
    touchStartX.current = null;
  };

  const activePillLeft = active === "projects" ? "8px" : "calc(50% + 4px)";

  return (
    <section className="relative w-full min-h-[85vh] md:min-h-screen bg-black overflow-hidden text-white px-4 sm:px-8 md:px-16 lg:px-24 py-0 md:py-12">
      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto">

        {/* Label */}
        <div className="relative flex items-center justify-center gap-4 mb-5 opacity-0 animate-[fadeSlideDown_0.8s_ease_forwards]">
          <div className="relative overflow-hidden">
            <div className="w-10 h-px bg-white/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-[lineMove_2s_linear_infinite]" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.45em] text-white/35 font-mono">Showcase</span>
          <div className="relative overflow-hidden">
            <div className="w-10 h-px bg-white/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-[lineMove_2s_linear_infinite]" />
          </div>
        </div>

        {/* Heading */}
        <div className="relative overflow-hidden mb-12">
          <h1
            className="text-center font-black tracking-tight leading-none text-white opacity-0 whitespace-nowrap animate-[headingReveal_1s_cubic-bezier(0.22,1,0.36,1)_0.15s_forwards]"
            style={{ fontSize: "clamp(32px,6vw,80px)" }}
          >
            <span className="inline-block bg-gradient-to-b from-white via-white to-white/45 bg-clip-text text-transparent">
              Portfolio Showcase
            </span>
          </h1>
        </div>

        {/* Tab switcher */}
        <div
          className="relative flex items-center p-1.5 rounded-full border border-white/20 bg-white/[0.06] mb-14 w-full max-w-xs opacity-0 animate-[fadeSlideUp_0.6s_ease_0.3s_forwards] shadow-2xl shadow-black/40"
          style={{ backdropFilter: "blur(30px)" }}
        >
          <div
            className="absolute top-1.5 bottom-1.5 rounded-full bg-white/20 border border-white/40 transition-[left] duration-300 ease-out shadow-xl shadow-white/10"
            style={{ width: "calc(50% - 4px)", left: activePillLeft, backdropFilter: "blur(15px)" }}
          />
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id as TabId)}
              className="relative z-10 flex-1 h-12 rounded-full text-xs font-medium tracking-wide transition-colors duration-200"
            >
              <span className={active === tab.id ? "text-white font-semibold" : "text-white/35 hover:text-white/60"}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          key={animKey}
          className="w-full opacity-0 animate-[contentIn_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {active === "projects" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {projects.map((item, i) => (
                <div
                  key={i}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <ProjectCard item={item} />
                </div>
              ))}
            </div>
          )}

          {active === "tech" && (
            <div className="opacity-0" style={{ animation: "fadeSlideUp 0.5s ease forwards" }}>
              <TechGrid />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
