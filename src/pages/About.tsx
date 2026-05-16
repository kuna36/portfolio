import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function About() {
  const navigate = useNavigate();
  const text = "About Me";
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    let interval: ReturnType<typeof setInterval>;
    const startTyping = () => {
      setDisplayedText("");
      interval = setInterval(() => {
        index++;
        setDisplayedText(text.slice(0, index));
        if (index === text.length) {
          clearInterval(interval);
          setTimeout(() => { index = 0; startTyping(); }, 5000);
        }
      }, 120);
    };
    startTyping();
    return () => clearInterval(interval);
  }, []);

  const skills = [
    { cat: "Languages",  items: ["Python", "JavaScript", "TypeScript", "C/C++"] },
    { cat: "Frontend",   items: ["React.js", "Tailwind CSS", "Vite", "Framer Motion"] },
    { cat: "Backend",    items: ["Flask", "Node.js", "Express", "REST APIs"] },
    { cat: "AI / ML",    items: ["Ollama", "MediaPipe", "OpenCV", "Gemini API"] },
    { cat: "Databases",  items: ["MongoDB", "SQLite", "Mongoose"] },
    { cat: "IoT / HW",   items: ["Arduino UNO", "DHT11", "MQ135", "C++ Embedded"] },
    { cat: "Tools",      items: ["Git", "GitHub", "Vercel", "VS Code", "Postman"] },
  ];

  const projects = [
    {
      name: "NOVA AI Assistant",
      desc: "Browser-based offline AI assistant with Flask + Ollama backend. Features 6-mode voice system (Female, Male, Vijay, Tamil, Gemini, Custom), dark/light cyberpunk theme toggle, and real-time streaming.",
      tags: ["Python", "Flask", "Ollama", "Gemini TTS", "JavaScript"],
    },
    {
      name: "IoT Air Quality Monitor",
      desc: "Arduino UNO-based real-time monitoring system using DHT11 (temperature/humidity) and MQ135 (CO₂/gas) sensors, with live data visualization and formal project presentation for college and national institute.",
      tags: ["Arduino", "C++", "DHT11", "MQ135", "IoT"],
    },
    {
      name: "Gesture Laptop Controller",
      desc: "Hand gesture-based laptop control using MediaPipe & OpenCV. Four-gesture system (swipe/push movements) for app switching, scrolling, volume control. Includes Iron Man HUD overlay.",
      tags: ["Python", "MediaPipe", "OpenCV", "PyAutoGUI"],
    },
    {
      name: "Academic Results Portal",
      desc: "Full-featured student results portal with role-based auth, interactive Recharts graphs, CSV/PDF export, and admin panel. Built for institutional use with React + TypeScript + Vite.",
      tags: ["React", "TypeScript", "Vite", "Recharts"],
    },
    {
      name: "NebulaStore E-Commerce",
      desc: "Single-page e-commerce app with category-specific color theming, animated card preview, login/payment pages, and confetti success overlay. Full shopping cart flow.",
      tags: ["React", "Tailwind CSS", "JavaScript"],
    },
    {
      name: "Phone Usage Detector",
      desc: "Flask + scapy/nmap classroom network scanner that detects student phones on the local network and logs activity to SQLite with a Bootstrap dashboard. Full project report included.",
      tags: ["Flask", "scapy", "nmap", "SQLite", "Bootstrap"],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: "40vw" }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: "40vw" }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-black text-white"
    >
      {/* Sticky nav */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <span className="text-xs tracking-[0.3em] text-white/40 uppercase font-mono">
          {displayedText}
          <span className="animate-pulse">|</span>
        </span>
        <div />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-16">

        {/* Header */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="font-display text-[clamp(48px,8vw,96px)] leading-none tracking-tight uppercase">
              <span className="text-white">KUNAL</span>
            </h1>
            <p className="text-white/50 text-lg font-medium tracking-wide mt-2">
              Full-Stack Developer · AI Builder · IoT Enthusiast
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap gap-3 text-xs font-mono"
          >
            {[
              "📍 Chennai, Tamil Nadu",
              "🎓 B.Tech CSE",
              "✉️ kunal@email.com",
              "🐙 github.com/kunal",
            ].map((item) => (
              <span key={item} className="px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-white/60">
                {item}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-white/60 leading-relaxed max-w-2xl"
          >
            I'm a college student passionate about building things that think — offline AI assistants,
            intelligent web apps, and hardware sensor systems. I work across the full stack from Python Flask
            backends to React frontends and down to Arduino embedded code.
          </motion.p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-[10px] tracking-[0.5em] text-white/30 uppercase font-mono">Skills &amp; Technologies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map(({ cat, items }) => (
              <div key={cat} className="space-y-2">
                <p className="text-xs text-white/40 font-mono tracking-widest uppercase">{cat}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-lg border border-white/10 bg-white/[0.04] text-xs text-white/70 hover:border-cyan-400/30 hover:text-white transition-all duration-200 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-[10px] tracking-[0.5em] text-white/30 uppercase font-mono">Projects</h2>
          <div className="space-y-5">
            {projects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                viewport={{ once: true }}
                className="group relative border border-white/10 rounded-2xl p-6 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">{p.name}</h3>
                </div>
                <p className="text-sm text-white/45 leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full border border-white/10 text-white/40 font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-[10px] tracking-[0.5em] text-white/30 uppercase font-mono">Education</h2>
          <div className="border border-white/10 rounded-2xl p-6 bg-white/[0.03] space-y-1">
            <p className="font-semibold text-white">B.Tech in Computer Science &amp; Engineering</p>
            <p className="text-sm text-white/50">Chennai, Tamil Nadu, India</p>
            <p className="text-xs text-white/30 font-mono mt-2">2023 – Present</p>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="text-center pt-8 border-t border-white/10">
          <p className="text-xs text-white/20 tracking-widest font-mono uppercase">
            Kunal · Chennai · 2025
          </p>
        </div>
      </div>
    </motion.div>
  );
}
