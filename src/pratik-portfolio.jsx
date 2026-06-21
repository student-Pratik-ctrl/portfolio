import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Mail, Github, Linkedin, Download, Terminal as TerminalIcon, Cloud, Server,
  Database, Shield, GitBranch, Box, Cpu, Network, Code2, Award, ChevronRight,
  Sun, Moon, MapPin, ExternalLink, Menu, X, ArrowRight, Layers, Activity,
  CheckCircle2, GraduationCap, Briefcase, Globe, Lock, RefreshCw
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/* DESIGN TOKENS                                                          */
/* ---------------------------------------------------------------------- */
const THEMES = {
  dark: {
    bg: "#0A0F1A",
    bgPanel: "#101826",
    bgPanel2: "#0D1420",
    bgRaised: "#141E30",
    border: "rgba(255,153,0,0.16)",
    borderSoft: "rgba(255,255,255,0.06)",
    text: "#E8EDF5",
    textMuted: "#8B9AB0",
    textFaint: "#5A6B82",
    accent: "#FF9900",
    accentSoft: "rgba(255,153,0,0.12)",
    accent2: "#19E3A8",
    accent2Soft: "rgba(25,227,168,0.12)",
    shadow: "0 20px 60px -20px rgba(0,0,0,0.6)",
  },
  light: {
    bg: "#F5F7FA",
    bgPanel: "#FFFFFF",
    bgPanel2: "#EEF1F6",
    bgRaised: "#FFFFFF",
    border: "rgba(224,123,0,0.22)",
    borderSoft: "rgba(15,23,42,0.08)",
    text: "#0F1722",
    textMuted: "#4B5868",
    textFaint: "#8693A3",
    accent: "#D97400",
    accentSoft: "rgba(217,116,0,0.10)",
    accent2: "#0E9F77",
    accent2Soft: "rgba(14,159,119,0.10)",
    shadow: "0 20px 60px -24px rgba(15,23,42,0.18)",
  },
};

/* ---------------------------------------------------------------------- */
/* DATA                                                                    */
/* ---------------------------------------------------------------------- */
const PROFILE = {
  name: "Pratik Dere",
  roles: [
    "Cloud & DevOps Enthusiast",
    "AWS Solutions Builder",
    "Infrastructure as Code Practitioner",
    "CI/CD Pipeline Engineer",
  ],
  location: "Pune, Maharashtra, India",
  email: "prateekdere259@gmail.com",
  linkedin: "linkedin.com/in/pratik-dere-674371322",
  github: "github.com/student-Pratik-ctrl",
  education: {
    degree: "B.E. Information Technology",
    school: "Jayawantrao Sawant College of Engineering",
    year: "2026",
    cgpa: "9.7",
  },
};

const SKILLS = [
  {
    category: "Cloud",
    icon: Cloud,
    items: [{ name: "AWS (EC2, ALB, ASG, EBS, IAM)", level: 75 }],
  },
  {
    category: "DevOps",
    icon: Server,
    items: [
      { name: "Linux", level: 85 },
      { name: "Docker", level: 80 },
      { name: "Kubernetes", level: 60 },
      { name: "Jenkins", level: 70 },
      { name: "Terraform", level: 68 },
      { name: "Git & GitHub", level: 90 },
      { name: "CI/CD Pipelines", level: 75 },
    ],
  },
  {
    category: "Networking",
    icon: Network,
    items: [
      { name: "TCP/IP", level: 78 },
      { name: "DNS", level: 75 },
      { name: "HTTP/HTTPS", level: 80 },
      { name: "Load Balancing", level: 75 },
      { name: "OSI Model", level: 82 },
    ],
  },
  {
    category: "Programming",
    icon: Code2,
    items: [
      { name: "Python", level: 80 },
      { name: "Java", level: 68 },
      { name: "Bash Scripting", level: 76 },
    ],
  },
];

const TIMELINE = [
  {
    type: "education",
    title: "B.E. Information Technology",
    org: "Jayawantrao Sawant College of Engineering",
    date: "2022 — 2026",
    detail: "CGPA 9.7 · Coursework in distributed systems, networking and cloud computing alongside hands-on AWS lab work.",
  },
  {
    type: "work",
    title: "Cloud Intern",
    org: "Cravita Technologies",
    date: "Jan 2026 — Aug 2026",
    detail: "Worked on cloud infrastructure and automation, assisted with CI/CD pipeline implementation, operated Docker containers and orchestration tooling, and supported monitoring, deployment and troubleshooting on live systems.",
  },
];

const PROJECTS = [
  {
    title: "AWS Microservices Architecture",
    tag: "Highly Available Infrastructure",
    github: "github.com/student-Pratik-ctrl/AWS-Microservices",
    description:
      "A production-style microservices layout built on AWS, designed to stay available as traffic scales rather than fall over at the first spike.",
    points: [
      "Application Load Balancer distributing traffic across target groups",
      "Auto Scaling Group reacting to demand instead of fixed capacity",
      "EC2 fleet bootstrapped with User Data for zero-touch provisioning",
      "Repeatable deployment workflow from commit to running instance",
    ],
    services: ["EC2", "ALB", "Auto Scaling", "Target Groups", "VPC"],
    icon: Layers,
  },
  {
    title: "Python App Deployment on EC2",
    tag: "Apache + Gunicorn Stack",
    github: "github.com/student-Pratik-ctrl/AWS-Projects/tree/PYTHON-APP",
    description:
      "End-to-end deployment of a Python web application on a single EC2 instance, fronted by Apache and served through Gunicorn for a real production-style request path.",
    points: [
      "Apache configured as reverse proxy in front of the app",
      "Gunicorn running the Python application as a WSGI server",
      "Manual provisioning, dependency setup and service configuration on EC2",
      "Process management so the app survives reboots and crashes",
    ],
    services: ["EC2", "Apache", "Gunicorn", "Security Groups"],
    icon: Server,
  },
  {
    title: "EBS Snapshot Management",
    tag: "Backup & Disaster Recovery",
    github: "github.com/student-Pratik-ctrl/AWS-Projects/tree/EBS-SNAPSHOTS",
    description:
      "A backup strategy for EBS volumes covering snapshot creation, retention and cross-region copy so data survives a regional failure, not just a single host failure.",
    points: [
      "Scheduled snapshot creation for EBS volumes",
      "Retention policy to balance recovery points against storage cost",
      "Cross-region snapshot copy for disaster recovery",
      "Documented restore workflow for rebuilding a volume from snapshot",
    ],
    services: ["EBS", "Snapshots", "IAM", "Cross-Region Copy"],
    icon: Database,
  },
];

const CERTS = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", icon: Cloud },
  { name: "TNS Java Certification", issuer: "TNS", icon: Code2 },
  { name: "Python Certification", issuer: "Certification Body", icon: Code2 },
  { name: "Linux Certification", issuer: "Certification Body", icon: TerminalIcon },
];

/* ---------------------------------------------------------------------- */
/* HOOKS                                                                   */
/* ---------------------------------------------------------------------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function useTyping(words, speed = 60, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    let timeout;
    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIdx((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        );
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx, words, speed, pause]);

  return text;
}

/* ---------------------------------------------------------------------- */
/* SMALL UI PRIMITIVES                                                     */
/* ---------------------------------------------------------------------- */
function SectionLabel({ children, theme }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: theme.accent,
        marginBottom: 14,
      }}
    >
      <span style={{ width: 18, height: 1.5, background: theme.accent, display: "inline-block" }} />
      {children}
    </div>
  );
}

function Reveal({ children, theme, delay = 0, y = 24 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        opacity: visible ? 1 : 0,
        transition: `opacity 0.7s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform 0.7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* TERMINAL                                                                */
/* ---------------------------------------------------------------------- */
function TerminalSection({ theme }) {
  const [lines, setLines] = useState([
    { type: "system", text: "pratik-dere-terminal v1.0 — type 'help' to get started" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const COMMANDS = {
    help: () => [
      "Available commands:",
      "  help          show this list",
      "  whoami        who is Pratik?",
      "  skills        list technical skills",
      "  projects      list featured projects",
      "  certifications list certifications",
      "  contact       show contact info",
      "  resume        download resume",
      "  clear         clear the terminal",
    ],
    whoami: () => [
      `${PROFILE.name} — Cloud & DevOps Enthusiast based in ${PROFILE.location}.`,
      `Final-year ${PROFILE.education.degree} student, CGPA ${PROFILE.education.cgpa}.`,
    ],
    skills: () =>
      SKILLS.flatMap((cat) => [
        `${cat.category}:`,
        ...cat.items.map((i) => `  - ${i.name}`),
      ]),
    projects: () => PROJECTS.map((p, i) => `${i + 1}. ${p.title} — ${p.github}`),
    certifications: () => CERTS.map((c) => `- ${c.name} (${c.issuer})`),
    contact: () => [
      `email     ${PROFILE.email}`,
      `linkedin  ${PROFILE.linkedin}`,
      `github    ${PROFILE.github}`,
    ],
    resume: () => {
      window.open(`mailto:${PROFILE.email}?subject=Resume Request`, "_blank");
      return ["Opening email client to request resume...", "(Connect /resume.pdf to make this a direct download.)"];
    },
  };

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (cmd === "") return;
    if (cmd === "clear") {
      setLines([{ type: "system", text: "Terminal cleared." }]);
      return;
    }
    const output = COMMANDS[cmd]
      ? COMMANDS[cmd]()
      : [`command not found: ${cmd} — type 'help' for available commands`];
    setLines((prev) => [
      ...prev,
      { type: "input", text: raw },
      ...output.map((t) => ({ type: "output", text: t })),
    ]);
  };

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  return (
    <div
      onClick={() => inputRef.current && inputRef.current.focus()}
      style={{
        background: "#070B12",
        border: `1px solid ${theme.border}`,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: theme.shadow,
        cursor: "text",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 14px",
          borderBottom: `1px solid ${theme.borderSoft}`,
          background: "rgba(255,255,255,0.02)",
        }}
      >
        <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#FF5F56" }} />
        <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#FFBD2E" }} />
        <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#27C93F" }} />
        <span
          style={{
            marginLeft: 8,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: "#7A8699",
          }}
        >
          pratik@cloud-engineer: ~
        </span>
      </div>
      <div
        ref={scrollRef}
        style={{
          height: 320,
          overflowY: "auto",
          padding: "16px 18px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13.5,
          lineHeight: 1.7,
        }}
      >
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              color:
                l.type === "input" ? theme.accent : l.type === "system" ? theme.accent2 : "#C7D1E0",
              whiteSpace: "pre-wrap",
            }}
          >
            {l.type === "input" ? `$ ${l.text}` : l.text}
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center", color: theme.accent }}>
          <span style={{ marginRight: 8 }}>$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                run(input);
                setInput("");
              }
            }}
            autoFocus
            spellCheck={false}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#E8EDF5",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13.5,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* ARCHITECTURE DIAGRAM                                                    */
/* ---------------------------------------------------------------------- */
function ArchitectureDiagram({ theme }) {
  const nodes = [
    { icon: Globe, label: "Client / DNS" },
    { icon: Shield, label: "Load Balancer" },
    { icon: RefreshCw, label: "Auto Scaling" },
    { icon: Server, label: "EC2 Fleet" },
    { icon: Database, label: "EBS / Storage" },
  ];
  return (
    <div
      style={{
        border: `1px solid ${theme.border}`,
        borderRadius: 16,
        background: `linear-gradient(180deg, ${theme.bgPanel}, ${theme.bgPanel2})`,
        padding: "36px 20px",
        boxShadow: theme.shadow,
        overflowX: "auto",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", minWidth: 640, justifyContent: "center" }}>
        {nodes.map((n, i) => (
          <React.Fragment key={n.label}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: 110 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: theme.accentSoft,
                  border: `1px solid ${theme.border}`,
                  color: theme.accent,
                }}
              >
                <n.icon size={24} strokeWidth={1.7} />
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11.5,
                  textAlign: "center",
                  color: theme.textMuted,
                }}
              >
                {n.label}
              </span>
            </div>
            {i < nodes.length - 1 && (
              <svg width="60" height="20" style={{ flexShrink: 0 }}>
                <line
                  x1="0" y1="10" x2="60" y2="10"
                  stroke={theme.accent2}
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  style={{ animation: "dashFlow 1.2s linear infinite" }}
                />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* MAIN APP                                                                */
/* ---------------------------------------------------------------------- */
export default function Portfolio() {
  const [mode, setMode] = useState("dark");
  const [navOpen, setNavOpen] = useState(false);
  const theme = THEMES[mode];
  const typed = useTyping(PROFILE.roles);

  const NAV = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "architecture", label: "Architecture" },
    { id: "terminal", label: "Terminal" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  const scrollTo = (id) => {
    setNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      style={{
        background: theme.bg,
        color: theme.text,
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
        transition: "background 0.4s ease, color 0.4s ease",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${theme.accent}; color: #0A0F1A; }
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: ${theme.bgPanel2}; }
        ::-webkit-scrollbar-thumb { background: ${theme.border}; border-radius: 6px; }
        a { color: inherit; text-decoration: none; }
        button { cursor: pointer; font-family: inherit; }
        input, textarea { font-family: inherit; }
        @keyframes dashFlow { to { stroke-dashoffset: -24; } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
        @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .nav-link { position: relative; }
        .nav-link::after {
          content: ""; position: absolute; left: 0; bottom: -4px; height: 1.5px; width: 0;
          background: ${theme.accent}; transition: width 0.25s ease;
        }
        .nav-link:hover::after { width: 100%; }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease; }
        .card-hover:hover { transform: translateY(-4px); border-color: ${theme.accent} !important; }
        .progress-fill { transition: width 1.1s cubic-bezier(.2,.7,.2,1); }
        @media (max-width: 860px) { .desktop-nav { display: none !important; } .mobile-toggle { display: flex !important; } }
        @media (min-width: 861px) { .mobile-toggle { display: none !important; } }
      `}</style>

      {/* ---------------- NAVBAR ---------------- */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backdropFilter: "blur(14px)",
          background: mode === "dark" ? "rgba(10,15,26,0.75)" : "rgba(245,247,250,0.8)",
          borderBottom: `1px solid ${theme.borderSoft}`,
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            onClick={() => scrollTo("hero")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 18,
              cursor: "pointer",
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: theme.accent,
                color: "#0A0F1A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
              }}
            >
              PD
            </span>
            Pratik Dere
          </div>

          <nav className="desktop-nav" style={{ display: "flex", gap: 28 }}>
            {NAV.map((n) => (
              <button
                key={n.id}
                className="nav-link"
                onClick={() => scrollTo(n.id)}
                style={{
                  background: "none",
                  border: "none",
                  color: theme.textMuted,
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={() => setMode(mode === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                border: `1px solid ${theme.border}`,
                background: theme.bgPanel,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: theme.accent,
              }}
            >
              {mode === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              className="mobile-toggle"
              onClick={() => setNavOpen(!navOpen)}
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                border: `1px solid ${theme.border}`,
                background: theme.bgPanel,
                alignItems: "center",
                justifyContent: "center",
                color: theme.text,
              }}
            >
              {navOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
        {navOpen && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "8px 24px 18px",
              gap: 4,
              borderTop: `1px solid ${theme.borderSoft}`,
            }}
          >
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                style={{
                  background: "none",
                  border: "none",
                  textAlign: "left",
                  padding: "10px 0",
                  color: theme.textMuted,
                  fontSize: 15,
                }}
              >
                {n.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ---------------- HERO ---------------- */}
      <section
        id="hero"
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "100px 24px 80px",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 12px",
              borderRadius: 999,
              border: `1px solid ${theme.border}`,
              background: theme.accentSoft,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12.5,
              color: theme.accent,
              marginBottom: 22,
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: theme.accent2, animation: "pulse 2s infinite" }} />
            Open to Cloud / DevOps Engineer roles
          </div>

          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(36px, 5vw, 58px)",
              lineHeight: 1.08,
              margin: "0 0 18px",
              letterSpacing: "-0.01em",
            }}
          >
            {PROFILE.name}
          </h1>

          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(16px, 2vw, 20px)",
              color: theme.accent,
              minHeight: 30,
              marginBottom: 20,
            }}
          >
            {typed}
            <span style={{ opacity: 0.7 }}>|</span>
          </div>

          <p style={{ color: theme.textMuted, fontSize: 16.5, lineHeight: 1.7, maxWidth: 540, marginBottom: 28 }}>
            Final-year IT engineering student who builds and breaks things on AWS until they hold
            up under real traffic. Focused on infrastructure that stays up, deploys that don't need
            babysitting, and pipelines that catch problems before users do.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 36 }}>
            <a
              href="/resume.pdf"
              download
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "13px 22px",
                borderRadius: 10,
                background: theme.accent,
                color: "#0A0F1A",
                fontWeight: 600,
                fontSize: 14.5,
              }}
            >
              <Download size={17} /> Download Resume
            </a>
            <button
              onClick={() => scrollTo("contact")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "13px 22px",
                borderRadius: 10,
                background: "transparent",
                border: `1px solid ${theme.border}`,
                color: theme.text,
                fontWeight: 600,
                fontSize: 14.5,
              }}
            >
              Contact Me <ArrowRight size={16} />
            </button>
          </div>

          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {[
              ["9.7", "CGPA"],
              ["3", "AWS Projects Shipped"],
              ["10+", "AWS Services Used"],
            ].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, fontWeight: 700, color: theme.accent }}>
                  {num}
                </div>
                <div style={{ fontSize: 12.5, color: theme.textFaint }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              width: "100%",
              maxWidth: 340,
              borderRadius: 18,
              border: `1px solid ${theme.border}`,
              background: `linear-gradient(160deg, ${theme.bgPanel}, ${theme.bgPanel2})`,
              padding: 22,
              boxShadow: theme.shadow,
              animation: "floatY 5s ease-in-out infinite",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12.5,
            }}
          >
            <div style={{ color: theme.textFaint, marginBottom: 10 }}>~/infra/main.tf</div>
            <div style={{ color: theme.accent2 }}>resource <span style={{ color: theme.text }}>"aws_instance"</span> "app" {"{"}</div>
            <div style={{ paddingLeft: 14, color: theme.textMuted }}>ami           = "ami-0abcd1234"</div>
            <div style={{ paddingLeft: 14, color: theme.textMuted }}>instance_type = "t3.micro"</div>
            <div style={{ paddingLeft: 14, color: theme.textMuted }}>desired_count = <span style={{ color: theme.accent }}>auto_scale()</span></div>
            <div style={{ color: theme.accent2 }}>{"}"}</div>
            <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${theme.borderSoft}`, color: theme.textFaint }}>
              $ terraform apply
            </div>
            <div style={{ color: theme.accent2 }}>✓ Apply complete. Resources: 3 added.</div>
          </div>
        </div>
      </section>

      {/* ---------------- ABOUT ---------------- */}
      <section id="about" style={{ maxWidth: 1180, margin: "0 auto", padding: "60px 24px" }}>
        <Reveal theme={theme}>
          <SectionLabel theme={theme}>About</SectionLabel>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 22 }}>
            Why infrastructure, and not just applications
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40 }}>
            <div style={{ color: theme.textMuted, fontSize: 16, lineHeight: 1.85 }}>
              <p style={{ marginBottom: 16 }}>
                I got curious about a question most users never ask: what actually happens
                behind a website that stays up when a million people hit it at once? That
                question pulled me out of just writing application code and into Linux, networking
                and the AWS console — figuring out how requests get load balanced, how instances
                scale up before anyone notices a slowdown, and how a bad deploy gets rolled back
                before it becomes an incident.
              </p>
              <p style={{ marginBottom: 16 }}>
                Most of my hands-on learning has happened by building real things on AWS — standing
                up EC2 fleets behind a load balancer, scripting backup and disaster recovery with EBS
                snapshots, and wiring deployments together so they don't depend on me clicking buttons
                at 2am. Along the way Infrastructure as Code and CI/CD stopped being buzzwords and
                became the difference between an environment I can rebuild in minutes and one I'm
                afraid to touch.
              </p>
              <p>
                I'm finishing my B.E. in Information Technology in 2026, and what I'm working toward
                is straightforward: a Cloud or DevOps Engineer role where I get to keep highly
                available systems actually available — and keep learning what breaks them.
              </p>
            </div>
            <div
              style={{
                border: `1px solid ${theme.border}`,
                borderRadius: 14,
                padding: 24,
                background: theme.bgPanel,
                height: "fit-content",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <GraduationCap size={20} color={theme.accent} />
                <span style={{ fontWeight: 600, fontSize: 15 }}>Education</span>
              </div>
              <div style={{ fontSize: 14.5, color: theme.text, marginBottom: 4 }}>{PROFILE.education.degree}</div>
              <div style={{ fontSize: 13.5, color: theme.textMuted, marginBottom: 4 }}>{PROFILE.education.school}</div>
              <div style={{ fontSize: 13.5, color: theme.textFaint, marginBottom: 18 }}>Graduating {PROFILE.education.year}</div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "5px 10px",
                  borderRadius: 8,
                  background: theme.accentSoft,
                  color: theme.accent,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                CGPA {PROFILE.education.cgpa}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 18, color: theme.textMuted, fontSize: 13.5 }}>
                <MapPin size={15} /> {PROFILE.location}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------------- SKILLS ---------------- */}
      <section id="skills" style={{ background: theme.bgPanel2, padding: "70px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal theme={theme}>
            <SectionLabel theme={theme}>Skills</SectionLabel>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 36 }}>
              The stack I build with
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22 }}>
            {SKILLS.map((cat, idx) => (
              <Reveal key={cat.category} theme={theme} delay={idx * 80}>
                <div
                  className="card-hover"
                  style={{
                    border: `1px solid ${theme.border}`,
                    borderRadius: 14,
                    padding: 24,
                    background: theme.bgPanel,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                    <div
                      style={{
                        width: 36, height: 36, borderRadius: 9,
                        background: theme.accentSoft, color: theme.accent,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      <cat.icon size={18} />
                    </div>
                    <span style={{ fontWeight: 600, fontSize: 15.5 }}>{cat.category}</span>
                  </div>
                  {cat.items.map((skill) => (
                    <SkillBar key={skill.name} skill={skill} theme={theme} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- EXPERIENCE ---------------- */}
      <section id="experience" style={{ maxWidth: 1180, margin: "0 auto", padding: "70px 24px" }}>
        <Reveal theme={theme}>
          <SectionLabel theme={theme}>Experience</SectionLabel>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 40 }}>
            Timeline
          </h2>
        </Reveal>
        <div style={{ position: "relative", paddingLeft: 28 }}>
          <div style={{ position: "absolute", left: 7, top: 6, bottom: 6, width: 2, background: theme.border }} />
          {TIMELINE.map((item, i) => (
            <Reveal key={item.title} theme={theme} delay={i * 100}>
              <div style={{ position: "relative", paddingBottom: 36 }}>
                <div
                  style={{
                    position: "absolute", left: -28, top: 4, width: 16, height: 16, borderRadius: "50%",
                    background: theme.bg, border: `2px solid ${theme.accent}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: theme.accent }} />
                </div>
                <div
                  style={{
                    border: `1px solid ${theme.border}`, borderRadius: 14, padding: 22,
                    background: theme.bgPanel,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: theme.accent, fontSize: 12.5, fontFamily: "'JetBrains Mono', monospace" }}>
                    {item.type === "education" ? <GraduationCap size={14} /> : <Briefcase size={14} />}
                    {item.date}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4 }}>{item.title}</div>
                  <div style={{ color: theme.textMuted, fontSize: 14, marginBottom: 10 }}>{item.org}</div>
                  <div style={{ color: theme.textMuted, fontSize: 14.5, lineHeight: 1.7 }}>{item.detail}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- PROJECTS ---------------- */}
      <section id="projects" style={{ background: theme.bgPanel2, padding: "70px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal theme={theme}>
            <SectionLabel theme={theme}>Projects</SectionLabel>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 36 }}>
              Built, deployed, documented
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 22 }}>
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} theme={theme} delay={i * 100}>
                <div
                  className="card-hover"
                  style={{
                    border: `1px solid ${theme.border}`, borderRadius: 16, padding: 26,
                    background: theme.bgPanel, height: "100%", display: "flex", flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      width: 42, height: 42, borderRadius: 10, background: theme.accentSoft,
                      color: theme.accent, display: "flex", alignItems: "center", justifyContent: "center",
                      marginBottom: 18,
                    }}
                  >
                    <p.icon size={20} />
                  </div>
                  <div style={{ fontSize: 11.5, fontFamily: "'JetBrains Mono', monospace", color: theme.accent2, marginBottom: 6 }}>
                    {p.tag}
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ color: theme.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 16, flexGrow: 0 }}>
                    {p.description}
                  </p>
                  <ul style={{ margin: "0 0 18px", padding: 0, listStyle: "none" }}>
                    {p.points.map((pt) => (
                      <li key={pt} style={{ display: "flex", gap: 8, fontSize: 13.5, color: theme.textMuted, marginBottom: 8, lineHeight: 1.5 }}>
                        <CheckCircle2 size={15} color={theme.accent2} style={{ flexShrink: 0, marginTop: 2 }} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                    {p.services.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: 11.5, padding: "4px 9px", borderRadius: 6,
                          border: `1px solid ${theme.border}`, color: theme.textMuted,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href={`https://${p.github}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 6,
                      fontSize: 13.5, fontWeight: 600, color: theme.accent,
                    }}
                  >
                    <Github size={15} /> View on GitHub <ExternalLink size={12} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ARCHITECTURE ---------------- */}
      <section id="architecture" style={{ maxWidth: 1180, margin: "0 auto", padding: "70px 24px" }}>
        <Reveal theme={theme}>
          <SectionLabel theme={theme}>AWS Architecture</SectionLabel>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 10 }}>
            How a request actually flows
          </h2>
          <p style={{ color: theme.textMuted, fontSize: 15, marginBottom: 30, maxWidth: 600 }}>
            The pattern behind the microservices project: traffic resolves through DNS, gets
            distributed by the load balancer, and lands on an Auto Scaling fleet backed by durable storage.
          </p>
        </Reveal>
        <Reveal theme={theme} delay={100}>
          <ArchitectureDiagram theme={theme} />
        </Reveal>
      </section>

      {/* ---------------- TERMINAL ---------------- */}
      <section id="terminal" style={{ background: theme.bgPanel2, padding: "70px 0" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
          <Reveal theme={theme}>
            <SectionLabel theme={theme}>Try it</SectionLabel>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 10 }}>
              A terminal, because that's where I actually work
            </h2>
            <p style={{ color: theme.textMuted, fontSize: 15, marginBottom: 28 }}>
              Type <code style={{ color: theme.accent }}>help</code> to see what it can do.
            </p>
          </Reveal>
          <Reveal theme={theme} delay={100}>
            <TerminalSection theme={theme} />
          </Reveal>
        </div>
      </section>

      {/* ---------------- CERTIFICATIONS ---------------- */}
      <section id="certifications" style={{ maxWidth: 1180, margin: "0 auto", padding: "70px 24px" }}>
        <Reveal theme={theme}>
          <SectionLabel theme={theme}>Certifications</SectionLabel>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 36 }}>
            Verified knowledge
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {CERTS.map((c, i) => (
            <Reveal key={c.name} theme={theme} delay={i * 80}>
              <div
                className="card-hover"
                style={{
                  border: `1px solid ${theme.border}`, borderRadius: 14, padding: 22,
                  background: theme.bgPanel, display: "flex", alignItems: "center", gap: 14,
                }}
              >
                <div
                  style={{
                    width: 44, height: 44, borderRadius: 10, background: theme.accentSoft,
                    color: theme.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}
                >
                  <c.icon size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 3 }}>{c.name}</div>
                  <div style={{ fontSize: 12.5, color: theme.textFaint }}>{c.issuer}</div>
                </div>
                <Award size={16} color={theme.accent2} style={{ marginLeft: "auto", flexShrink: 0 }} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section id="contact" style={{ background: theme.bgPanel2, padding: "70px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal theme={theme}>
            <SectionLabel theme={theme}>Contact</SectionLabel>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, marginBottom: 36 }}>
              Let's talk infrastructure
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
            <Reveal theme={theme}>
              <ContactForm theme={theme} />
            </Reveal>
            <Reveal theme={theme} delay={100}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
                  { icon: Linkedin, label: "LinkedIn", value: PROFILE.linkedin, href: `https://${PROFILE.linkedin}` },
                  { icon: Github, label: "GitHub", value: PROFILE.github, href: `https://${PROFILE.github}` },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="card-hover"
                    style={{
                      display: "flex", alignItems: "center", gap: 14, padding: 18,
                      border: `1px solid ${theme.border}`, borderRadius: 14, background: theme.bgPanel,
                    }}
                  >
                    <div
                      style={{
                        width: 42, height: 42, borderRadius: 10, background: theme.accentSoft,
                        color: theme.accent, display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      <c.icon size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: theme.textFaint }}>{c.label}</div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{c.value}</div>
                    </div>
                    <ExternalLink size={14} style={{ marginLeft: "auto", color: theme.textFaint }} />
                  </a>
                ))}
                <div
                  style={{
                    border: `1px solid ${theme.border}`, borderRadius: 14, padding: 18,
                    background: theme.bgPanel, display: "flex", alignItems: "center", gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 42, height: 42, borderRadius: 10, background: theme.accent2Soft,
                      color: theme.accent2, display: "flex", alignItems: "center", justifyContent: "center",
                    }}
                  >
                    <MapPin size={19} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: theme.textFaint }}>Based in</div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{PROFILE.location}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer style={{ borderTop: `1px solid ${theme.borderSoft}`, padding: "32px 24px" }}>
        <div
          style={{
            maxWidth: 1180, margin: "0 auto", display: "flex", flexWrap: "wrap",
            justifyContent: "space-between", alignItems: "center", gap: 16,
          }}
        >
          <div style={{ fontSize: 13, color: theme.textFaint }}>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React.
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <a href={`mailto:${PROFILE.email}`} style={{ color: theme.textMuted }}><Mail size={17} /></a>
            <a href={`https://${PROFILE.linkedin}`} target="_blank" rel="noreferrer" style={{ color: theme.textMuted }}><Linkedin size={17} /></a>
            <a href={`https://${PROFILE.github}`} target="_blank" rel="noreferrer" style={{ color: theme.textMuted }}><Github size={17} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* SUB-COMPONENTS                                                          */
/* ---------------------------------------------------------------------- */
function SkillBar({ skill, theme }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: theme.text }}>{skill.name}</span>
        <span style={{ fontSize: 12, color: theme.textFaint, fontFamily: "'JetBrains Mono', monospace" }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ height: 6, borderRadius: 4, background: theme.borderSoft, overflow: "hidden" }}>
        <div
          className="progress-fill"
          style={{
            height: "100%",
            width: visible ? `${skill.level}%` : "0%",
            borderRadius: 4,
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`,
          }}
        />
      </div>
    </div>
  );
}

function ContactForm({ theme }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.open(`mailto:${PROFILE.email}?subject=Portfolio Contact from ${form.name}&body=${body}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: `1px solid ${theme.border}`,
    background: theme.bgPanel,
    color: theme.text,
    fontSize: 14,
    outline: "none",
    marginBottom: 14,
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: `1px solid ${theme.border}`, borderRadius: 16, padding: 24, background: theme.bgPanel }}>
      <label style={{ fontSize: 12.5, color: theme.textFaint, marginBottom: 6, display: "block" }}>Name</label>
      <input
        style={inputStyle}
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Your name"
      />
      <label style={{ fontSize: 12.5, color: theme.textFaint, marginBottom: 6, display: "block" }}>Email</label>
      <input
        type="email"
        style={inputStyle}
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="you@example.com"
      />
      <label style={{ fontSize: 12.5, color: theme.textFaint, marginBottom: 6, display: "block" }}>Message</label>
      <textarea
        rows={4}
        style={{ ...inputStyle, resize: "vertical" }}
        required
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="Let's talk about..."
      />
      <button
        type="submit"
        style={{
          width: "100%", padding: "13px", borderRadius: 10, border: "none",
          background: theme.accent, color: "#0A0F1A", fontWeight: 600, fontSize: 14.5,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}
      >
        {sent ? <>Opening email client <CheckCircle2 size={16} /></> : <>Send Message <ChevronRight size={16} /></>}
      </button>
    </form>
  );
}
