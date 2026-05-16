import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function DeveloperSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  const [goAbout, setGoAbout] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (goAbout) {
      const t = setTimeout(() => navigate("/about"), 1800);
      return () => clearTimeout(t);
    }
  }, [goAbout, navigate]);

  return (
    <motion.section
      ref={ref}
      id="developer"
      initial={{ x: 0, scale: 1, opacity: 1, filter: "blur(0px)" }}
      animate={
        goAbout
          ? { x: "-40vw", scale: 0.92, opacity: 0, filter: "blur(8px)" }
          : { x: 0, scale: 1, opacity: 1, filter: "blur(0px)" }
      }
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full min-h-screen bg-black text-white overflow-hidden flex items-start px-6 md:px-20 pt-16 md:pt-28 select-none"
    >
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(34,211,238,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.2) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Corner glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-2xl">
        {/* Available badge */}
        <motion.div className="flex items-center mb-6">
          <motion.span
            animate={{
              width: ["0ch", "30ch", "30ch", "0ch"],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.3, 0.8, 1],
            }}
            className="inline-block overflow-hidden whitespace-nowrap text-[11px] tracking-[0.3em] uppercase text-cyan-400/70 font-mono"
          >
            ✦ Open to collaborations
          </motion.span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-cyan-400/70 font-mono ml-[2px]"
          >
            |
          </motion.span>
        </motion.div>

        {/* Heading */}
        <div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 50 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.05] tracking-tight text-white text-[clamp(48px,8vw,110px)]"
          >
            Full-Stack
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: -80, rotate: -4 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: -80, rotate: -4 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.05] tracking-tight text-white/60 text-[clamp(48px,8vw,110px)] mb-6"
          >
            &amp; AI Dev
          </motion.h1>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-sm sm:text-base lg:text-xl leading-relaxed max-w-md font-[Poppins] font-medium tracking-wide text-white/60"
        >
          Building intelligent web apps, offline AI assistants, and IoT systems.
          From Flask backends to Arduino sensors — turning ideas into{" "}
          <em className="not-italic text-white">working, thinking things.</em>
        </motion.p>

        {/* Tech tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 flex flex-wrap gap-4"
        >
          {["Python", "React.js", "Flask", "TypeScript", "Arduino"].map((tech) => (
            <div
              key={tech}
              className="relative group px-5 py-2.5 rounded-2xl text-sm font-medium text-white/90 bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden transition-all duration-300"
            >
              <span className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-gradient-to-r from-cyan-400/20 via-cyan-400/10 to-transparent" />
              <span className="absolute inset-0 rounded-2xl border border-cyan-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10">{tech}</span>
            </div>
          ))}
        </motion.div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col [@media(min-width:540px)]:flex-row items-start md:items-center gap-4">
          <motion.a
            href="https://github.com/kunal"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="inline-flex items-center gap-2 border border-cyan-400/40 text-cyan-400 px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-cyan-400 hover:text-black transition-all duration-200 rounded-full relative z-20"
          >
            GitHub ↗
          </motion.a>

          <motion.button
            initial={{ opacity: 0, x: 80 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, delay: 1.4 }}
            onClick={() => setGoAbout(true)}
            className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 text-xs uppercase font-bold hover:bg-white hover:text-black rounded-full transition"
          >
            About Me
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
