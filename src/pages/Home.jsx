import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Mail, ExternalLink, Terminal, Shield, Zap, Code2, Smartphone, Globe, Database, ChevronDown, ArrowRight, Copy, Check } from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const SKILLS = [
  {
    icon: <Smartphone size={20} />,
    label: "Mobile",
    tags: ["Flutter", "Dart", "Android", "iOS", "AR / Augmented Reality", "Encryption / E2E", "Game Development"],
    hot: ["Flutter", "Dart"],
  },
  {
    icon: <Zap size={20} />,
    label: "Backend",
    tags: ["Go / Golang", "Python", "REST API", "WebSocket", "GraphQL", "JWT Authentication", "Concurrent Programming"],
    hot: ["Go / Golang", "Python"],
  },
  {
    icon: <Code2 size={20} />,
    label: "Frontend",
    tags: ["React", "TypeScript", "JavaScript", "TailwindCSS", "Vite", "Redux Toolkit", "Framer Motion", "D3.js / Recharts"],
    hot: ["React", "TypeScript"],
  },
  {
    icon: <Globe size={20} />,
    label: "WordPress",
    tags: ["WordPress", "PHP", "Custom Themes", "Plugins", "WP REST API"],
    hot: ["WordPress", "PHP"],
  },
  {
    icon: <Database size={20} />,
    label: "Databases",
    tags: ["Supabase", "PostgreSQL", "MySQL", "MongoDB", "Firebase", "SQLite"],
    hot: ["Supabase"],
  },
  {
    icon: <Shield size={20} />,
    label: "Security",
    tags: ["Rust", "Web Pentesting", "OSINT", "Digital Forensics", "C++", "Binary Exploitation", "Malware Analysis", "Network Security"],
    hot: ["Rust"],
  },
];

const PROJECTS = [
  {
    emoji: "🀄",
    cat: "Mobile App",
    title: "HSK Mock Exam App",
    desc: "Full Chinese language exam practice app for HSK levels 1–4. Audio playback, timed exams, scoring, and a custom PDF parser for official question banks.",
    tech: ["Flutter", "Go", "Python", "Supabase"],
    link: "https://github.com/D4wn-Light/HSK-Mock-Exam-App",
    featured: true,
    color: "#00d4ff",
  },
  {
    emoji: "🏠",
    cat: "WordPress",
    title: "N2M Habitat Africa",
    desc: "Custom WordPress theme for a real estate company in Dakar. Dynamic listings, custom post types, AJAX search, multi-user dashboard for ~10 editors.",
    tech: ["WordPress", "PHP", "JavaScript", "AJAX"],
    link: "https://n2m-habitat.com",
    featured: false,
    color: "#a3ff4f",
  },
  {
    emoji: "💬",
    cat: "Full Stack",
    title: "Real-Time Forum",
    desc: "Multi-room forum with WebSocket live chat, authentication, posts, comments, and typing indicators. Built from scratch with a custom Go backend.",
    tech: ["Go", "WebSocket", "JavaScript", "PostgreSQL"],
    link: "https://github.com/D4wn-Light/real-time-forum-typing-in-progress",
    featured: false,
    color: "#00d4ff",
  },
  {
    emoji: "🔗",
    cat: "Full Stack",
    title: "Social Network",
    desc: "Full social platform with authentication, posts, followers, real-time notifications. TypeScript frontend with a secure backend.",
    tech: ["TypeScript", "Go", "PostgreSQL", "WebSocket"],
    link: "https://github.com/D4wn-Light/social-network",
    featured: false,
    color: "#a3ff4f",
  },
  {
    emoji: "🔐",
    cat: "Mobile / Flutter",
    title: "Secure Messenger",
    desc: "End-to-end encrypted messaging app built with Flutter. Real-time chat, secure key exchange, and user authentication. Built during Zone01 mobile track.",
    tech: ["Flutter", "Dart", "Encryption", "E2E"],
    link: "https://learn.zone01dakar.sn/git/belhadjs/secure-messenger",
    featured: false,
    color: "#a3ff4f",
  },
  {
    emoji: "💣",
    cat: "Game / JavaScript",
    title: "Bomberman DOM",
    desc: "Multiplayer Bomberman game built with pure vanilla JavaScript and DOM manipulation — no game engine, no framework. Demonstrates deep JS and game loop mastery.",
    tech: ["JavaScript", "DOM", "Game Dev", "CSS"],
    link: "https://learn.zone01dakar.sn/git/belhadjs/bomberman-dom",
    featured: false,
    color: "#ff6b35",
  },
  {
    emoji: "🦀",
    cat: "Systems / Rust",
    title: "Localhost — HTTP Server",
    desc: "HTTP/1.1 server built from scratch in Rust. Handles routing, headers, static files, and concurrent connections — zero external frameworks.",
    tech: ["Rust", "HTTP", "Systems", "Concurrency"],
    link: "https://learn.zone01dakar.sn/git/belhadjs/localhost",
    featured: false,
    color: "#ff6b35",
  },
  {
    emoji: "🐱",
    cat: "Startup / React",
    title: "Lynxa Platform",
    desc: "Full platform built for the Lynxa tech startup. React frontend with modern stack, dynamic UI, and full backend integration. Also built lynxatech.com.",
    tech: ["React", "JavaScript", "TailwindCSS", "Vite"],
    link: "https://lynxatech.com",
    featured: false,
    color: "#ff6b35",
  },
  {
    emoji: "🐚",
    cat: "Systems / Go",
    title: "0-Shell",
    desc: "Unix shell built from scratch in Go. Implements piping, redirections, environment variables, and built-in commands. Deep systems knowledge.",
    tech: ["Go", "Systems", "Unix"],
    link: "https://github.com/D4wn-Light/0-shell",
    featured: false,
    color: "#00d4ff",
  },
];

const TERMINAL_LINES = [
  { type: "cmd", text: 'whoami' },
  { type: "out", text: 'elhadj-sadou-barry' },
  { type: "cmd", text: 'cat skills.txt' },
  { type: "out", text: 'GO · JavaScript · Flutter · Python · React . PHP · WordPress · Rust' },
  { type: "cmd", text: 'echo $STATUS' },
  { type: "out", text: '✓ Available for hire' },
  { type: "cmd", text: 'curl -s github.com/D4wn-Light | grep repos' },
  { type: "out", text: '52 repositories found' },
];

const PHRASES = [
  "flutter build --release",
  "go run main.go",
  "python parse_pdf.py",
  "wp theme activate n2m",
  "cargo build --release",
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useTypewriter(phrases) {
  const [text, setText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIdx];
    let timeout;
    if (!deleting) {
      if (charIdx < phrase.length) {
        timeout = setTimeout(() => setCharIdx(i => i + 1), 90);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx(i => i - 1), 40);
      } else {
        setDeleting(false);
        setPhraseIdx(i => (i + 1) % phrases.length);
      }
    }
    setText(phrase.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx, phrases]);

  return text;
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function MatrixBg() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    // const chars = "01アイウエオカキクケコ";
    const chars = "01二三四五六七01八九十百01千万";
    const cols = Math.floor(canvas.width / 18);
    const drops = Array(cols).fill(1);
    const interval = setInterval(() => {
      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00d4ff";
      ctx.font = "13px monospace";
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 18, y * 18);
        if (y * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    }, 60);
    return () => { clearInterval(interval); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 opacity-[0.3] pointer-events-none z-0" />;
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-xl border-b border-cyan-500/10" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="font-mono text-sm font-bold text-cyan-400 tracking-widest hover:text-cyan-300 transition-colors">
          D4WN<span className="text-lime-400">_</span>LIGHT
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["Skills", "Projects", "About", "Contact"].map(s => (
            <a key={s} href={`#${s.toLowerCase()}`} className="font-mono text-xs text-gray-500 hover:text-cyan-400 transition-colors tracking-widest uppercase">
              {s}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
          <span className="font-mono text-xs text-lime-400 tracking-widest">OPEN TO WORK</span>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const typed = useTypewriter(PHRASES);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-6xl mx-auto">
      {/* Tag */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="flex items-center gap-3 mb-8"
      >
        <div className="w-8 h-px bg-lime-400" />
        <span className="font-mono text-xs text-lime-400 tracking-[3px] uppercase">Full Stack Developer · Dakar, Sénégal</span>
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="font-sans font-black leading-none mb-6"
        style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}
      >
        <span className="text-white">Elhadj<br />Sadou </span>
        <span className="bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent">Barry</span>
      </motion.h1>

      {/* Typewriter */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="font-mono text-lg text-gray-400 mb-6"
      >
        <span className="text-cyan-400 mr-2">~/dev $</span>
        <span className="text-white">{typed}</span>
        <span className="inline-block w-0.5 h-5 bg-cyan-400 ml-0.5 align-middle animate-[cursor-blink_0.7s_infinite]" />
      </motion.div>

      {/* Desc */}
      <motion.p
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10"
      >
        Building fast, secure, and scalable apps — Flutter mobile, Go backends, WordPress themes. Based in Dakar, working globally.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="flex gap-4 flex-wrap mb-16"
      >
        <a href="#projects" className="flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-mono text-sm font-bold rounded tracking-wider hover:shadow-[0_0_24px_rgba(0,212,255,0.5)] hover:-translate-y-0.5 transition-all duration-200">
          View Projects <ArrowRight size={16} />
        </a>
        <a href="#contact" className="flex items-center gap-2 px-7 py-3.5 border border-lime-400 text-lime-400 font-mono text-sm font-bold rounded tracking-wider hover:bg-lime-400/10 hover:shadow-[0_0_24px_rgba(163,255,79,0.3)] hover:-translate-y-0.5 transition-all duration-200">
          Get In Touch <Mail size={16} />
        </a>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        className="flex gap-10 flex-wrap border-t border-white/5 pt-8"
      >
        {[["47+", "Repositories"], ["5+", "Languages"], ["3+", "Client Projects"], ["2y+", "Experience"]].map(([v, l]) => (
          <div key={l}>
            <div className="font-mono text-2xl font-bold text-cyan-400">{v}</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{l}</div>
          </div>
        ))}
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600"
      >
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}

function Section({ id, num, title, accent, children, dark }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id={id} className={`relative z-10 py-24 px-6 ${dark ? "bg-gray-950/60" : ""}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs text-cyan-400 tracking-widest">{num} //</span>
          <div className="w-16 h-px bg-white/10" />
          <h2 className="text-4xl font-black text-white">{title} <span className="text-cyan-400">{accent}</span></h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function SkillCard({ icon, label, tags, hot, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, borderColor: "rgba(0,212,255,0.5)" }}
      className="bg-gray-900/60 border border-white/5 rounded-xl p-6 cursor-default transition-shadow hover:shadow-[0_0_24px_rgba(0,212,255,0.12)]"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-cyan-400/10 text-cyan-400 flex items-center justify-center">{icon}</div>
        <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">{label}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map(t => (
          <span key={t} className={`px-3 py-1 rounded-full font-mono text-xs border transition-colors ${hot.includes(t) ? "bg-lime-400/10 border-lime-400/30 text-lime-400" : "bg-white/5 border-white/10 text-gray-300 hover:border-cyan-400/30"}`}>
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ProjectCard({ proj, delay, idx }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isFeatured = proj.featured;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6 }}
      className={`group bg-gray-900/60 border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-400/30 hover:shadow-[0_0_32px_rgba(0,212,255,0.1)] transition-all duration-300 ${isFeatured ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}
    >
      {/* Visual */}
      <div
        className={`relative flex items-center justify-center overflow-hidden ${isFeatured ? "min-h-[240px]" : "h-44"}`}
        style={{ background: `radial-gradient(ellipse at center, ${proj.color}14 0%, #030712 70%)` }}
      >
        <div className="text-6xl select-none">{proj.emoji}</div>
        {/* scan line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-[scan_3s_ease-in-out_infinite]" />
      </div>

      {/* Body */}
      <div className={`p-6 flex flex-col ${isFeatured ? "justify-center p-8" : ""}`}>
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs text-lime-400 tracking-widest uppercase">{proj.cat}</span>
          <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-400">✓ Built</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{proj.title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4 flex-1">{proj.desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {proj.tech.map(t => (
            <span key={t} className="font-mono text-xs px-2.5 py-1 bg-cyan-400/8 border border-cyan-400/20 rounded text-cyan-300">{t}</span>
          ))}
        </div>
        <a href={proj.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 hover:gap-3 transition-all duration-200 group/link">
          View Project <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
}

function TerminalBox() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [lines, setLines] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    const addLine = (idx) => {
      if (cancelled || idx >= TERMINAL_LINES.length) return;
      const line = TERMINAL_LINES[idx];
      if (!line) return;
      setLines(prev => [...prev, line]);
      setTimeout(() => addLine(idx + 1), 250 + Math.random() * 150);
    };
    setTimeout(() => addLine(0), 400);
    return () => { cancelled = true; };
  }, [inView]);

  const handleCopy = () => {
    navigator.clipboard.writeText("github.com/D4wn-Light");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 32 }} animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="bg-gray-900/80 border border-white/10 rounded-2xl overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 border-b border-white/5">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <span className="font-mono text-xs text-gray-500 ml-2">barry@dakar:~</span>
        <button onClick={handleCopy} className="ml-auto text-gray-600 hover:text-cyan-400 transition-colors">
          {copied ? <Check size={13} className="text-lime-400" /> : <Copy size={13} />}
        </button>
      </div>
      <div className="p-5 font-mono text-sm space-y-1.5 min-h-[260px]">
          {lines.map((l, i) => (
            <motion.div
              key={`line-${i}`}
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-3 ${l.type === "out" ? "pl-4" : ""}`}
            >
              {l.type === "cmd" && <span className="text-lime-400 flex-shrink-0">❯</span>}
              <span className={l.type === "cmd" ? "text-white" : "text-gray-400"}>{l.text}</span>
            </motion.div>
          ))}
        {lines.length === TERMINAL_LINES.length && (
          <div className="flex gap-3">
            <span className="text-lime-400">❯</span>
            <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <Section id="contact" num="04" title="Get In" accent="Touch" dark>
      <div ref={ref} className="max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-gray-400 text-lg leading-relaxed mb-12"
        >
          Open to freelance projects and full-time roles. Flutter app, Go backend, WordPress site, or a full product — let's talk.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center gap-5 flex-wrap mb-10"
        >
          {[
            { icon: <Mail size={22} />, label: "Email", val: "elhadjsadoubarry29@gmail.com", href: "mailto:elhadjsadoubarry29@gmail.com" },
            { icon: <Github size={22} />, label: "GitHub", val: "D4wn-Light", href: "https://github.com/D4wn-Light" },
            { icon: <ExternalLink size={22} />, label: "Upwork", val: "Hire me →", href: "https://www.upwork.com" },
          ].map(c => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center gap-2 p-6 min-w-[140px] bg-gray-900/60 border border-white/5 rounded-2xl hover:border-cyan-400/40 hover:shadow-[0_0_24px_rgba(0,212,255,0.1)] hover:-translate-y-1 transition-all duration-200"
            >
              <div className="text-cyan-400">{c.icon}</div>
              <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">{c.label}</span>
              <span className="text-xs text-gray-400">{c.val}</span>
            </a>
          ))}
        </motion.div>
        <motion.a
          href="mailto:elhadjsadoubarry@gmail.com"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-mono text-sm font-bold rounded tracking-wider hover:shadow-[0_0_32px_rgba(0,212,255,0.5)] hover:-translate-y-0.5 transition-all duration-200"
        >
          <Mail size={16} /> Send a Message
        </motion.a>
      </div>
    </Section>
  );
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="bg-[#030712] text-white min-h-screen overflow-x-hidden">
      <MatrixBg />
      <Nav />

      <HeroSection />

      {/* Skills */}
      <Section id="skills" num="01" title="Technical" accent="Arsenal" dark>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((s, i) => <SkillCard key={s.label} {...s} delay={i * 0.07} />)}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" num="02" title="Featured" accent="Projects">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} proj={p} delay={i * 0.08} idx={i} />)}
        </div>
      </Section>

      {/* About */}
      <Section id="about" num="03" title="About" accent="Me" dark>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div className="space-y-5 text-gray-400 leading-relaxed">
            {[
              <>I'm <strong className="text-white">Elhadj Sadou Barry</strong>, a Full Stack Developer based in <span className="text-cyan-400">Dakar, Sénégal</span>, with a Bachelor's in Software Engineering from IPD.</>,
              <>Building at <strong className="text-white">Zone01 Dakar</strong> since 2023 — Flutter apps, Go backends, WordPress themes, and systems tools in Rust.</>,
              <>Background in <strong className="text-white">cybersecurity</strong> — web pentesting, OSINT, digital forensics. I build with <span className="text-cyan-400">security as a first principle</span>.</>,
              <>Fluent in French (C2) and English (B1). Collaborative, reliable, and focused on clean code that solves real problems.</>,
            ].map((t, i) => (
              <motion.p key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                {t}
              </motion.p>
            ))}
          </motion.div>
          <TerminalBox />
        </div>
      </Section>

      <ContactSection />

      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-gray-600">
          <span>© 2026 Elhadj Sadou Barry — D4wn-Light</span>
          <span className="text-cyan-400/60">Built with React + Vite · Deployed on Vercel</span>
          <a href="https://github.com/D4wn-Light" className="hover:text-cyan-400 transition-colors">github.com/D4wn-Light</a>
        </div>
      </footer>
    </div>
  );
}