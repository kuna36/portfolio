import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import WelcomeScreen from "@/components/WelcomeScreen";
import DeveloperSection from "@/components/DeveloperSection";
import Showcase from "./components/Showcase";
import ContactSection from "@/components/ContactSection";
import { Routes, Route } from "react-router-dom";
import About from "./pages/About";

const marqueeItems = ["KUNAL", "AI BUILDER", "FULL STACK", "DEVELOPER", "PYTHON", "REACT"];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [time, setTime] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [displayed, setDisplayed] = useState("");

  const text = "KUNAL";
  const colorCycles = [
    "bg-gradient-to-b from-white via-gray-300 via-gray-600 to-black text-transparent bg-clip-text",
    "text-white",
    "text-cyan-400",
  ];
  const [colorMode, setColorMode] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 5500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showWelcome || mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [showWelcome, mobileMenu]);

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    function type() {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i < text.length) setTimeout(type, 180);
    }
    type();
  }, []);

  const navLinks = [
    { label: "Home",     id: "Home" },
    { label: "About",    id: "about" },
    { label: "Showcase", id: "showcase" },
    { label: "Contact",  id: "contact" },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-black text-white overflow-x-hidden">
            <AnimatePresence>{showWelcome && <WelcomeScreen />}</AnimatePresence>

            {/* NAV */}
            <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 backdrop-blur-xl bg-black/20 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black text-xs font-black">
                  K
                </div>
                <span className="text-[10px] md:text-xs tracking-[0.3em] text-white/70 uppercase font-medium">
                  KUNAL · AI &amp; FULLSTACK
                </span>
              </div>

              <ul className="hidden md:flex items-center gap-10 text-xs tracking-widest text-white/70 uppercase">
                {navLinks.map(({ label, id }) => (
                  <li
                    key={id}
                    onClick={() => scrollTo(id)}
                    className="relative hover:text-white transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {label}
                  </li>
                ))}
              </ul>

              <div className="hidden md:block text-[10px] tracking-[0.3em] text-white/50 uppercase font-mono">
                {time}
              </div>

              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className="md:hidden text-white z-50"
              >
                {mobileMenu ? <X size={24} /> : <Menu size={24} />}
              </button>
            </nav>

            {/* MOBILE MENU */}
            {mobileMenu && (
              <div className="fixed inset-0 z-40 bg-black/97 backdrop-blur-xl flex flex-col items-center justify-center gap-10 text-white uppercase tracking-[0.3em] text-sm md:hidden">
                <div className="absolute top-28 text-center">
                  <p className="text-[10px] text-white/30 tracking-[0.3em] mb-2">TIME</p>
                  <h2 className="text-2xl tracking-widest font-semibold font-mono">{time}</h2>
                </div>
                {navLinks.map(({ label, id }) => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className="relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            {/* HERO */}
            <section id="Home" className="relative w-full h-screen min-h-[640px] overflow-hidden bg-black">
              {/* Ambient orbs */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-500/5 blur-[200px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/5 blur-[160px] rounded-full" />
              </div>

              {/* Dot grid */}
              <div
                className="absolute inset-0 opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
                  backgroundSize: "40px 40px",
                }}
              />

              <div className="relative z-10 w-full h-full flex flex-col justify-between px-6 md:px-12 pt-24 pb-10">
                <h1
                  onClick={() => setColorMode((p) => (p + 1) % colorCycles.length)}
                  className={`font-display uppercase leading-[0.85] tracking-[-0.03em] text-[22vw] md:text-[14vw] lg:text-[13rem] cursor-pointer transition-all duration-500 ${colorCycles[colorMode]}`}
                >
                  {displayed || "\u00A0"}
                </h1>

                <p className="md:absolute md:top-28 md:right-12 mt-4 md:mt-0 text-right text-2xl md:text-4xl lg:text-5xl leading-[1.05] max-w-md font-[Poppins] font-bold tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-white via-white/60 to-white animate-[shine_4s_linear_infinite]">
                  Building
                  <br />
                  Things
                  <br />
                  That Feel
                  <br />
                  <span className="text-cyan-400">Alive.</span>
                </p>

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-auto">
                  <p className="text-sm sm:text-base lg:text-xl leading-relaxed max-w-md font-[Poppins] font-medium tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-white via-white/60 to-white animate-[shine_4s_linear_infinite]">
                    Full-Stack Developer & AI Builder.{" "}
                    <br />
                    <em className="not-italic text-white">Python · React · Flask · Arduino.</em>
                  </p>

                  <a href="https://github.com/kunal" target="_blank" rel="noopener noreferrer">
                    <button className="inline-flex items-center gap-3 border border-white/20 text-white px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-white hover:text-black transition-all duration-300 rounded-full">
                      GITHUB
                      <ArrowUpRight size={16} />
                    </button>
                  </a>
                </div>
              </div>
            </section>

            {/* MARQUEE */}
            <div className="bg-black border-t border-white/10 py-5 overflow-hidden">
              <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
                {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
                  <span key={i} className="text-white/30 text-xs tracking-[0.35em] uppercase font-mono">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <section id="about">
              <DeveloperSection />
            </section>
            <section id="showcase">
              <Showcase />
            </section>
            <section id="contact">
              <ContactSection />
            </section>
          </div>
        }
      />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}
