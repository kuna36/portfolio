import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSend = () => {
    if (!form.name || !form.message) return;
    const text = `Hello, my name is ${form.name}%0A%0A${form.message}`;
    const phone = "91XXXXXXXXXX"; // Replace with your actual number
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  const socials = [
    { icon: FaGithub,    href: "https://github.com/kunal",     label: "GitHub" },
    { icon: FaLinkedin,  href: "https://linkedin.com/in/kunal", label: "LinkedIn" },
    { icon: FaInstagram, href: "https://instagram.com/kunal",   label: "Instagram" },
    { icon: FaEnvelope,  href: "mailto:kunal@email.com",        label: "Email" },
  ];

  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden px-4 sm:px-8 md:px-16 lg:px-24 py-24 text-white">
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-180px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[140px] opacity-20" />
        <div className="absolute bottom-[-220px] right-[-120px] w-[350px] h-[350px] rounded-full bg-cyan-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center space-y-5 mb-16">
          <div className="relative flex items-center justify-center gap-4 opacity-0 animate-[fadeSlideDown_0.8s_ease_forwards]">
            <div className="relative overflow-hidden">
              <div className="w-10 h-px bg-white/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-[lineMove_2s_linear_infinite]" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.45em] text-white/35 font-mono">Contact</span>
            <div className="relative overflow-hidden">
              <div className="w-10 h-px bg-white/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-[lineMove_2s_linear_infinite]" />
            </div>
          </div>

          <div className="relative overflow-hidden">
            <h1
              className="font-black tracking-tight leading-none drop-shadow-[0_0_25px_rgba(34,211,238,0.15)] text-white opacity-0 animate-[headingReveal_1s_cubic-bezier(0.22,1,0.36,1)_0.15s_forwards]"
              style={{ fontSize: "clamp(38px,6vw,80px)" }}
            >
              <span className="inline-block bg-gradient-to-b from-white via-white to-white/45 bg-clip-text text-transparent">
                Let's Build Together
              </span>
            </h1>
          </div>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left gap-8"
          >
            <div className="space-y-4">
              <p className="text-sm sm:text-base lg:text-xl leading-relaxed max-w-md font-[Poppins] font-medium tracking-wide text-white/60">
                Have an idea for an AI app, a web project, or an IoT system?
                Send me a message and let's{" "}
                <em className="not-italic text-white">build something intelligent together.</em>
              </p>

              <div className="flex items-center gap-2 text-xs text-white/40 font-mono">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Chennai, Tamil Nadu, India
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-cyan-400/40 hover:bg-cyan-400/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            {/* Info strip */}
            <div className="flex flex-col gap-3 text-left w-full max-w-xs">
              {[
                { label: "AVAILABILITY", value: "Open to Projects" },
                { label: "RESPONSE TIME", value: "Within 24 hrs" },
                { label: "STACK",         value: "Python · React · Flask" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-[10px] tracking-[0.3em] text-white/30 font-mono uppercase">{label}</span>
                  <span className="text-xs text-white/70 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            viewport={{ once: true }}
            className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 flex flex-col gap-5 shadow-2xl"
          >
            <div className="absolute inset-0 rounded-3xl pointer-events-none border border-cyan-400/5" />

            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-mono">Your Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Kunal / Your Name"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-400/40 focus:bg-white/8 transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-mono">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Hey Kunal, I have an idea for..."
                rows={5}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-400/40 focus:bg-white/8 transition-all duration-200 resize-none"
              />
            </div>

            <button
              onClick={handleSend}
              disabled={!form.name || !form.message}
              className="mt-2 w-full py-4 rounded-xl text-sm font-bold tracking-[0.15em] uppercase transition-all duration-300
                bg-white text-black hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]
                disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:shadow-none"
            >
              Send via WhatsApp ↗
            </button>

            <p className="text-center text-[10px] text-white/20 tracking-wider font-mono">
              OR EMAIL DIRECTLY · kunal@email.com
            </p>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-24 text-center border-t border-white/10 pt-10">
        <p className="text-[11px] tracking-[0.35em] text-white/20 uppercase font-mono">
          © 2025 Kunal · Built with React + Vite + Tailwind
        </p>
      </div>
    </section>
  );
}
