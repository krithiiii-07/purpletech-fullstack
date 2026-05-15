import { useState, useEffect, useRef } from "react";
import { useTheme } from "./ThemeContext";
import toast from "react-hot-toast";

/* ─── Design Tokens ────────────────────────────────────────────────────────── */
const C = {
  violet:      "#6d28d9",
  violetMid:   "#7c3aed",
  violetLight: "#8b5cf6",
  violetSoft:  "#a78bfa",
  violetPale:  "#ede9fe",
  violetPaler: "#f5f3ff",
  navGrad:     "linear-gradient(135deg, #4c1d95 0%, #7c3aed 60%, #8b5cf6 100%)",
  btnGrad:     "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
  btnHover:    "linear-gradient(135deg, #6d28d9 0%, #5b21b6 100%)",
};

/* ─── Email validation ─────────────────────────────────────────────────────── */
function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).toLowerCase());
}

/* ─── Intersection reveal ──────────────────────────────────────────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setShow(true); }, { threshold });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, show];
}

function Reveal({ children, delay = 0, direction = "up" }) {
  const [ref, show] = useReveal();
  const from = direction === "left" ? "translateX(-32px)" : direction === "right" ? "translateX(32px)" : "translateY(28px)";
  return (
    <div ref={ref} style={{
      opacity: show ? 1 : 0,
      transform: show ? "none" : from,
      transition: `opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

/* ─── Count-up ─────────────────────────────────────────────────────────────── */
function useCount(end, active) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let s = null;
    const step = t => {
      if (!s) s = t;
      const p = Math.min((t - s) / 1800, 1);
      setV(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, end]);
  return v;
}

/* ─── Data ─────────────────────────────────────────────────────────────────── */
const SERVICES = [
  { icon: "🌐", title: "Web Development",        desc: "Responsive, fast and modern websites built with best practices.",           tag: "Full Stack"   },
  { icon: "📱", title: "Mobile App Development",  desc: "Cross-platform mobile applications for iOS and Android.",                   tag: "iOS & Android"},
  { icon: "🖥️", title: "Desktop Applications",   desc: "High-performance desktop solutions for your business needs.",               tag: "Cross-platform"},
  { icon: "☁️", title: "Cloud & DevOps",          desc: "Scalable cloud architecture and CI/CD pipelines on AWS and GCP.",          tag: "AWS · GCP"    },
  { icon: "🤖", title: "AI & Automation",         desc: "LLM-powered chatbots, recommendation engines and workflow automation.",    tag: "ML · LLMs"    },
  { icon: "🔐", title: "Cybersecurity",           desc: "Security audits, pen-testing and compliance advisory for your platform.",  tag: "SOC 2 · GDPR" },
];

const TECH = [
  { id: "fe",     label: "Frontend",  items: ["React",    "Angular",     "Vue",         "Next.js",       "Tailwind CSS",   "HTML5 / CSS3"  ] },
  { id: "be",     label: "Backend",   items: ["Node.js",  "Express",     "Python/Django","Spring Boot",   "Go / Fiber"                      ] },
  { id: "db",     label: "Database",  items: ["MongoDB",  "PostgreSQL",  "MySQL",       "Redis",         "Firebase"                        ] },
  { id: "devops", label: "DevOps",    items: ["Docker",   "AWS",         "Vercel",      "Heroku",        "GitHub Actions"                  ] },
];

const WHY = [
  { icon: "⬡", label: "Modern Solutions" },
  { icon: "⚡", label: "Agile Approach"   },
  { icon: "🎧", label: "24/7 Support"     },
];

/* ══════════════════════════════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════════════════════════════ */
export default function PurpleTech() {
  const { dark, toggle } = useTheme();
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [scrolled,  setScrolled]  = useState(false);
  const [activeTab, setActiveTab] = useState("fe");
  const [form,      setForm]      = useState({ fullName: "", email: "", description: "" });
  const [errs,      setErrs]      = useState({});
  const [sending,   setSending]   = useState(false);

  const [statsRef, statsIn] = useReveal(0.3);
  const c1 = useCount(150, statsIn), c2 = useCount(98, statsIn),
        c3 = useCount(12,  statsIn), c4 = useCount(40, statsIn);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = id => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  /* validation */
  const validate = () => {
    const e = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      e.fullName = "Enter your full name (at least 2 characters).";
    if (!form.email.trim())
      e.email = "Email is required.";
    else if (!isValidEmail(form.email))
      e.email = "Enter a valid email — e.g. name@company.com";
    if (!form.description.trim() || form.description.trim().length < 20)
      e.description = "Please describe your project (min 20 characters).";
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async ev => {
    ev.preventDefault();
    if (!validate()) { toast.error("Please fix the errors below."); return; }
    setSending(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Server error");
      toast.success("Message sent! We'll reply within 24 hours. 🎉");
      setForm({ fullName: "", email: "", description: "" });
      setErrs({});
    } catch {
      toast.error("Something went wrong — please try again.");
    } finally {
      setSending(false);
    }
  };

  /* ── theme palette ── */
  const bg        = dark ? "#0d0820" : "#f8f5ff";
  const surface   = dark ? "#150f2e" : "#ffffff";
  const card      = dark ? "#1c1540" : "#ffffff";
  const border    = dark ? "#2e2460" : "#e5deff";
  const txt       = dark ? "#ede9fe" : "#1e0a4e";
  const muted     = dark ? "#7c6db5" : "#6b5a9e";
  const inputBg   = dark ? "#110c26" : "#f5f3ff";

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", background: bg, color: txt, minHeight: "100vh", overflowX: "hidden", transition: "background .3s, color .3s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #c4b5fd55; color: #6d28d9; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: ${dark ? "#0d0820" : "#f5f3ff"}; }
        ::-webkit-scrollbar-thumb { background: #8b5cf6; border-radius: 3px; }

        @keyframes fadeUp   { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:none; } }
        @keyframes fadeLeft { from { opacity:0; transform:translateX(-30px);} to { opacity:1; transform:none; } }
        @keyframes fadeRight{ from { opacity:0; transform:translateX(30px); } to { opacity:1; transform:none; } }
        @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
        @keyframes spin     { to   { transform:rotate(360deg); } }
        @keyframes floatY   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes pulse    { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.15)} }
        @keyframes orb      { 0%,100%{transform:translate(0,0)} 50%{transform:translate(30px,-20px)} }
        @keyframes shimmer  {
          0%   { background-position: -400px 0; }
          100% { background-position:  400px 0; }
        }

        .h1a { animation: fadeLeft .75s cubic-bezier(.22,1,.36,1) .1s both; }
        .h1b { animation: fadeLeft .75s cubic-bezier(.22,1,.36,1) .25s both; }
        .h1c { animation: fadeLeft .75s cubic-bezier(.22,1,.36,1) .4s both; }
        .h1d { animation: fadeLeft .75s cubic-bezier(.22,1,.36,1) .55s both; }
        .h1e { animation: fadeLeft .75s cubic-bezier(.22,1,.36,1) .7s both; }
        .hero-img { animation: fadeRight .9s cubic-bezier(.22,1,.36,1) .2s both, floatY 5s ease-in-out 1.2s infinite; }

        .nav-link {
          font-size: 14px; font-weight: 500; color: rgba(255,255,255,.85);
          cursor: pointer; padding: 6px 4px; position: relative; transition: color .2s;
        }
        .nav-link:hover { color: #fff; }
        .nav-link::after {
          content:''; position:absolute; bottom:0; left:0; width:0; height:2px;
          background:#c4b5fd; border-radius:2px; transition: width .25s;
        }
        .nav-link:hover::after, .nav-link.active::after { width:100%; }

        .svc-card {
          background: ${card}; border: 1px solid ${border};
          border-radius: 18px; padding: 32px 26px;
          transition: transform .3s ease, box-shadow .3s ease, border-color .3s;
        }
        .svc-card:hover {
          transform: translateY(-7px);
          border-color: #a78bfa;
          box-shadow: 0 20px 52px -10px ${dark ? "#7c3aed35" : "#a78bfa30"};
        }
        .svc-icon-wrap {
          width: 56px; height: 56px; border-radius: 14px;
          background: ${dark ? "#2e2460" : "#ede9fe"};
          display: flex; align-items: center; justify-content: center;
          font-size: 26px; margin-bottom: 18px;
          transition: background .3s, transform .3s;
        }
        .svc-card:hover .svc-icon-wrap { background: ${dark ? "#4c1d95" : "#ddd6fe"}; transform: scale(1.08); }

        .tab-btn {
          padding: 9px 22px; border-radius: 8px; font-size: 13px; font-weight: 600;
          border: 1.5px solid ${border}; background: transparent;
          color: ${muted}; cursor: pointer; font-family:'Poppins',sans-serif;
          transition: all .2s;
        }
        .tab-btn:hover { border-color:#a78bfa; color:${C.violetMid}; }
        .tab-btn.on {
          background: ${C.btnGrad}; border-color:transparent; color:#fff;
          box-shadow: 0 4px 18px -4px #7c3aed55;
        }

        .tech-chip {
          display:inline-flex; align-items:center; gap:8px;
          padding:10px 18px; border-radius:10px; font-size:13px; font-weight:500;
          border:1.5px solid ${border}; background:${surface}; color:${muted};
          transition: all .22s; animation: fadeIn .4s ease both;
        }
        .tech-chip:hover { border-color:#a78bfa; color:${C.violetMid}; background:${dark?"#2e2460":"#ede9fe"}; }

        .cta-btn {
          display:inline-flex; align-items:center; gap:8px;
          padding:14px 32px; border-radius:12px; font-size:15px; font-weight:700;
          font-family:'Poppins',sans-serif; background:${C.btnGrad}; color:#fff;
          border:none; cursor:pointer;
          box-shadow: 0 6px 24px -4px #7c3aed55;
          transition: transform .2s, filter .2s, box-shadow .2s;
        }
        .cta-btn:hover { transform:translateY(-2px); filter:brightness(1.1); box-shadow:0 10px 32px -4px #7c3aed66; }
        .cta-btn:active { transform:none; }
        .cta-btn:disabled { opacity:.65; cursor:not-allowed; }

        .ghost-btn {
          display:inline-flex; align-items:center; gap:10px;
          padding:13px 28px; border-radius:12px; font-size:15px; font-weight:600;
          font-family:'Poppins',sans-serif; background:transparent;
          color:${txt}; border:1.5px solid ${border}; cursor:pointer;
          transition: all .2s;
        }
        .ghost-btn:hover { border-color:#a78bfa; color:${C.violetMid}; }

        .form-field {
          width:100%; padding:13px 16px; border-radius:10px;
          background:${inputBg}; border:1.5px solid ${border};
          color:${txt}; font-size:14px; font-family:'Poppins',sans-serif;
          outline:none; transition: border-color .2s, box-shadow .2s;
        }
        .form-field:focus { border-color:${C.violetMid}; box-shadow:0 0 0 3px #7c3aed1a; }
        .form-field::placeholder { color:${dark?"#3d3270":"#b3a6d4"}; }
        .form-field.err { border-color:#ef4444; }
        .err-msg { font-size:12px; color:#ef4444; margin-top:5px; font-weight:500; }

        .stat-card {
          background:${card}; border:1px solid ${border};
          border-radius:16px; padding:26px 20px; text-align:center;
          transition: transform .3s, box-shadow .3s;
        }
        .stat-card:hover { transform:translateY(-4px); box-shadow:0 12px 36px -8px ${dark?"#7c3aed30":"#a78bfa25"}; }

        .why-chip {
          display:inline-flex; align-items:center; gap:8px;
          font-size:14px; font-weight:500; color:${muted};
        }
        .why-icon {
          width:34px; height:34px; border-radius:8px;
          border:1.5px solid ${border};
          display:flex; align-items:center; justify-content:center; font-size:15px;
        }

        .section-label {
          display:inline-flex; align-items:center; gap:6px;
          font-size:11px; font-weight:700; letter-spacing:.16em; text-transform:uppercase;
          color:${C.violetMid}; background:${dark?"#2e2460":"#ede9fe"};
          padding:5px 14px; border-radius:20px; margin-bottom:16px;
        }

        .divider { height:1px; background:linear-gradient(90deg,transparent,#a78bfa55,#7c3aed55,transparent); margin:0 24px; }

        .orb {
          position:absolute; border-radius:50%; pointer-events:none;
          filter:blur(100px); animation:orb 10s ease-in-out infinite;
        }

        /* ── 3D Hero Visual ── */
        .hero-visual {
          position:relative; width:100%; max-width:560px;
          display:flex; align-items:center; justify-content:center;
        }
        .platform-ring {
          position:absolute; bottom:10px; left:50%; transform:translateX(-50%);
          width:440px; height:80px; border-radius:50%;
          background: radial-gradient(ellipse at center, ${dark?"#7c3aed35":"#c4b5fd55"} 0%, transparent 70%);
          border: 1.5px solid ${dark?"#7c3aed40":"#c4b5fd66"};
        }
        .floating-badge {
          position:absolute; padding:8px 12px; border-radius:12px;
          background:${dark?"rgba(30,20,64,.9)":"rgba(255,255,255,.92)"}; 
          backdrop-filter:blur(12px);
          border:1px solid ${border};
          box-shadow:0 8px 24px -4px ${dark?"#0008":"#a78bfa22"};
          font-size:13px; font-weight:700; color:${C.violetMid};
          display:flex; align-items:center; gap:7px;
          animation: floatY 4s ease-in-out infinite;
        }

        @media(max-width:900px) {
          .hero-right { display:none !important; }
          .hero-row   { flex-direction:column !important; text-align:center; }
          .why-row    { justify-content:center !important; }
          .h1a,.h1b,.h1c,.h1d,.h1e { animation-name: fadeUp; }
        }
        @media(max-width:640px) {
          .hide-sm { display:none !important; }
        }
      `}</style>

      {/* ══ NAVBAR ═════════════════════════════════════════════════════════ */}
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000 }}>
        <nav style={{
          background: scrolled
            ? (dark ? "rgba(13,8,32,.95)" : C.navGrad)
            : C.navGrad,
          backdropFilter:"blur(16px)",
          boxShadow: scrolled ? "0 4px 32px #0005" : "none",
          transition:"box-shadow .3s",
          padding:"0 32px",
          display:"flex", alignItems:"center", justifyContent:"space-between",
          height:64,
        }}>
          {/* Logo */}
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:9, background:"rgba(255,255,255,.15)", border:"1.5px solid rgba(255,255,255,.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>⬡</div>
            <span style={{ fontWeight:800, fontSize:18, color:"#fff", letterSpacing:"-.01em" }}>PurpleTech</span>
          </div>

          {/* Desktop links */}
          <div className="hide-sm" style={{ display:"flex", gap:32 }}>
            {["Home","Services","Tech Stack","About Us","Contact"].map(l => (
              <span key={l} className="nav-link" onClick={() => go(l.toLowerCase().replace(/ /g,"-"))}>{l}</span>
            ))}
          </div>

          {/* Right */}
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <button onClick={toggle} style={{ width:38, height:38, borderRadius:9, background:"rgba(255,255,255,.12)", border:"1.5px solid rgba(255,255,255,.2)", cursor:"pointer", fontSize:17, display:"flex", alignItems:"center", justifyContent:"center", transition:"background .2s" }}
              title="Toggle theme">
              {dark ? "☀️" : "🌙"}
            </button>
            <a href="/admin" style={{ padding:"8px 18px", borderRadius:9, background:"rgba(255,255,255,.15)", border:"1.5px solid rgba(255,255,255,.25)", color:"#fff", fontSize:13, fontWeight:600, textDecoration:"none", transition:"background .2s" }}
              onMouseEnter={e=>e.target.style.background="rgba(255,255,255,.25)"}
              onMouseLeave={e=>e.target.style.background="rgba(255,255,255,.15)"}>
              Admin
            </a>
            {/* Burger */}
            <button onClick={()=>setMenuOpen(o=>!o)} style={{ display:"none", background:"none", border:"1.5px solid rgba(255,255,255,.3)", borderRadius:8, padding:"7px 9px", color:"#fff", cursor:"pointer", fontSize:16 }} className="burger">
              {menuOpen?"✕":"☰"}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div style={{ background:dark?"rgba(13,8,32,.98)":"rgba(109,40,217,.97)", padding:"12px 24px 20px", animation:"fadeIn .15s ease" }}>
            {["Home","Services","Tech Stack","About Us","Contact"].map(l => (
              <div key={l} onClick={()=>go(l.toLowerCase().replace(/ /g,"-"))}
                style={{ padding:"12px 0", borderBottom:"1px solid rgba(255,255,255,.1)", color:"rgba(255,255,255,.85)", fontSize:15, fontWeight:500, cursor:"pointer" }}>
                {l}
              </div>
            ))}
          </div>
        )}
      </header>

      {/* ══ HERO ═══════════════════════════════════════════════════════════ */}
      <section id="home" style={{ padding:"110px 48px 80px", maxWidth:1200, margin:"0 auto", position:"relative", overflow:"hidden" }}>
        {/* bg orbs */}
        <div className="orb" style={{ width:500, height:500, background:dark?"#7c3aed18":"#c4b5fd25", top:"-10%", right:"-5%", animationDelay:"0s" }} />
        <div className="orb" style={{ width:300, height:300, background:dark?"#a78bfa12":"#ddd6fe30", bottom:"0%",  left:"5%",  animationDelay:"-5s" }} />

        {/* subtle dot grid */}
        <div style={{ position:"absolute", inset:0, backgroundImage:`radial-gradient(${dark?"#4c1d9522":"#c4b5fd33"} 1px, transparent 1px)`, backgroundSize:"28px 28px", pointerEvents:"none", zIndex:0 }} />

        <div className="hero-row" style={{ position:"relative", zIndex:1, display:"flex", alignItems:"center", justifyContent:"space-between", gap:40 }}>
          {/* LEFT */}
          <div style={{ flex:"0 0 50%", maxWidth:540 }}>
            <div className="h1a" style={{ display:"inline-flex", alignItems:"center", gap:7, padding:"6px 14px", borderRadius:20, background:dark?"#2e2460":"#ede9fe", border:`1px solid ${dark?"#4c3d8a":"#c4b5fd"}`, marginBottom:24 }}>
              <span style={{ fontSize:14 }}>🚀</span>
              <span style={{ fontSize:12, fontWeight:700, letterSpacing:".1em", color:C.violetMid, textTransform:"uppercase" }}>Innovate. Build. Elevate.</span>
            </div>

            <h1 className="h1b" style={{ fontSize:"clamp(36px,4.5vw,58px)", fontWeight:900, lineHeight:1.1, letterSpacing:"-.025em", marginBottom:22 }}>
              Transforming Ideas<br />
              into{" "}
              <span style={{ background:C.btnGrad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                Digital Reality
              </span>
            </h1>

            <p className="h1c" style={{ fontSize:16, color:muted, lineHeight:1.75, marginBottom:36, fontWeight:400, maxWidth:480 }}>
              We build modern, scalable and intelligent solutions that empower businesses and accelerate growth.
            </p>

            <div className="h1d" style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:44 }}>
              <button className="cta-btn" onClick={()=>go("contact")}>Get in Touch →</button>
              <button className="ghost-btn">
                <span style={{ width:30, height:30, borderRadius:"50%", background:dark?"#2e2460":"#ede9fe", border:`1.5px solid ${dark?"#6d28d9":"#c4b5fd"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12 }}>▶</span>
                Watch Demo
              </button>
            </div>

            <div className="h1e why-row" style={{ display:"flex", gap:28, flexWrap:"wrap" }}>
              {WHY.map(w => (
                <div key={w.label} className="why-chip">
                  <div className="why-icon">{w.icon}</div>
                  <span>{w.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — 3D visual mockup */}
          <div className="hero-right hero-img" style={{ flex:"0 0 46%", display:"flex", justifyContent:"center" }}>
            <div className="hero-visual" style={{ height:440 }}>
              {/* Platform ring glow */}
              <div className="platform-ring" />

              {/* Laptop body */}
              <div style={{ position:"relative", zIndex:3 }}>
                {/* Screen */}
                <div style={{ width:340, background:dark?"#0f0c22":"#1e1540", borderRadius:"12px 12px 0 0", border:`2px solid ${dark?"#4c3d8a":"#c4b5fd"}`, overflow:"hidden", boxShadow:`0 0 60px 10px ${dark?"#7c3aed30":"#a78bfa25"}` }}>
                  {/* Browser bar */}
                  <div style={{ background:dark?"#1a1438":"#2a1f55", padding:"8px 12px", display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ width:10, height:10, borderRadius:"50%", background:"#ff5f57", display:"inline-block" }} />
                    <span style={{ width:10, height:10, borderRadius:"50%", background:"#febc2e", display:"inline-block" }} />
                    <span style={{ width:10, height:10, borderRadius:"50%", background:"#28c840", display:"inline-block" }} />
                    <div style={{ flex:1, background:dark?"#0f0c22":"#150f35", borderRadius:4, height:18, marginLeft:8 }} />
                  </div>
                  {/* Code area */}
                  <div style={{ padding:"16px 14px", minHeight:200, fontFamily:"'Courier New',monospace", fontSize:11 }}>
                    {[
                      { col:"#a78bfa", t:"const " },{ col:"#60a5fa", t:"buildApp" },{ col:"#e2e8f0", t:" = async () => {" },
                    ].map((s,i)=>(<span key={i} style={{ color:s.col }}>{s.t}</span>))}
                    <br/>
                    {[
                      { col:"#94a3b8", t:"  // " },{ col:"#4ade80", t:"✓ " },{ col:"#94a3b8", t:"Design system ready" }
                    ].map((s,i)=>(<span key={i} style={{ color:s.col }}>{s.t}</span>))}
                    <br/>
                    {[
                      { col:"#94a3b8", t:"  // " },{ col:"#4ade80", t:"✓ " },{ col:"#94a3b8", t:"APIs connected" }
                    ].map((s,i)=>(<span key={i} style={{ color:s.col }}>{s.t}</span>))}
                    <br/>
                    {[
                      { col:"#94a3b8", t:"  // " },{ col:"#facc15", t:"⟳ " },{ col:"#94a3b8", t:"Deploying to AWS..." }
                    ].map((s,i)=>(<span key={i} style={{ color:s.col }}>{s.t}</span>))}
                    <br/><br/>
                    {[
                      { col:"#a78bfa", t:"  return " },{ col:"#60a5fa", t:"<App " },{ col:"#34d399", t:"powered" },{ col:"#e2e8f0", t:"={" },{ col:"#fbbf24", t:"true" },{ col:"#e2e8f0", t:"} />" }
                    ].map((s,i)=>(<span key={i} style={{ color:s.col }}>{s.t}</span>))}
                    <br/>
                    <span style={{ color:"#e2e8f0" }}>{"}"}</span>
                    {/* blinking cursor */}
                    <span style={{ display:"inline-block", width:8, height:14, background:C.violetSoft, marginLeft:2, animation:"pulse 1s steps(1) infinite", verticalAlign:"middle" }} />
                  </div>
                </div>
                {/* Keyboard base */}
                <div style={{ width:360, height:22, background:dark?"#1a1438":"#e0d9f7", borderRadius:"0 0 8px 8px", margin:"0 auto", border:`1px solid ${dark?"#3d2f6a":"#c4b5fd"}` }} />
                <div style={{ width:120, height:12, background:dark?"#150f2e":"#d4c8f5", borderRadius:"0 0 8px 8px", margin:"0 auto" }} />
              </div>

              {/* Floating badges */}
              <div className="floating-badge" style={{ top:20, right:-20, animationDelay:"0s", fontSize:20 }}>
                <span>{"</>"}</span>
                <span style={{ fontSize:11, fontWeight:600 }}>React</span>
              </div>
              <div className="floating-badge" style={{ top:100, left:-30, animationDelay:"-1.5s", fontSize:20 }}>
                <span>{"{...}"}</span>
                <span style={{ fontSize:11, fontWeight:600 }}>API</span>
              </div>
              <div className="floating-badge" style={{ bottom:100, right:-10, animationDelay:"-3s" }}>
                <span>📊</span>
                <span style={{ fontSize:11, fontWeight:600 }}>UI/UX</span>
              </div>
              <div className="floating-badge" style={{ bottom:60, left:-20, animationDelay:"-4.5s" }}>
                <span>⚡</span>
                <span style={{ fontSize:11, fontWeight:600 }}>99ms</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS ══════════════════════════════════════════════════════════ */}
      <section ref={statsRef} style={{ padding:"0 48px 70px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))", gap:16 }}>
          {[
            {v:c1, s:"+", l:"Projects Delivered"},
            {v:c2, s:"%", l:"Client Satisfaction"},
            {v:c3, s:"+", l:"Years in Business"},
            {v:c4, s:"+", l:"Engineers on Team"},
          ].map(({v,s,l})=>(
            <div key={l} className="stat-card">
              <div style={{ fontSize:42, fontWeight:900, background:C.btnGrad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", letterSpacing:"-.02em" }}>{v}{s}</div>
              <div style={{ fontSize:13, color:muted, marginTop:5, fontWeight:400 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ══ SERVICES ═══════════════════════════════════════════════════════ */}
      <section id="services" style={{ padding:"90px 48px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", flexWrap:"wrap", gap:24, marginBottom:56 }}>
          <Reveal>
            <div>
              <span className="section-label">• What We Do</span>
              <h2 style={{ fontSize:"clamp(28px,4vw,44px)", fontWeight:800, lineHeight:1.15, letterSpacing:"-.02em" }}>
                Our Services
              </h2>
              <p style={{ color:muted, marginTop:12, maxWidth:400, lineHeight:1.7, fontSize:15, fontWeight:400 }}>
                End-to-end digital solutions tailored to your business needs.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <button className="cta-btn" onClick={()=>go("contact")} style={{ padding:"11px 24px", fontSize:14 }}>Get Started →</button>
          </Reveal>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20 }}>
          {SERVICES.map((s,i)=>(
            <Reveal key={s.title} delay={i*65}>
              <div className="svc-card">
                <div className="svc-icon-wrap">{s.icon}</div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                  <h3 style={{ fontSize:16, fontWeight:700 }}>{s.title}</h3>
                  <span style={{ fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:20, background:dark?"#2e2460":"#ede9fe", color:C.violetMid, border:`1px solid ${dark?"#4c3d8a":"#c4b5fd"}`, whiteSpace:"nowrap" }}>{s.tag}</span>
                </div>
                <p style={{ fontSize:14, color:muted, lineHeight:1.72, fontWeight:400 }}>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ══ TECH STACK ═════════════════════════════════════════════════════ */}
      <section id="tech-stack" style={{ padding:"90px 48px", maxWidth:960, margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <span className="section-label">⚙ Technology</span>
            <h2 style={{ fontSize:"clamp(26px,4vw,44px)", fontWeight:800, letterSpacing:"-.02em" }}>
              Our <span style={{ background:C.btnGrad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Tech Stack</span>
            </h2>
            <p style={{ color:muted, marginTop:12, fontSize:15, fontWeight:400 }}>
              Battle-tested tools we use in every production deployment.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap", marginBottom:36 }}>
            {TECH.map(t=>(
              <button key={t.id} className={`tab-btn${activeTab===t.id?" on":""}`} onClick={()=>setActiveTab(t.id)}>{t.label}</button>
            ))}
          </div>
        </Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))", gap:12 }}>
          {TECH.find(t=>t.id===activeTab)?.items.map((item,i)=>(
            <div key={item} className="tech-chip" style={{ animationDelay:`${i*55}ms` }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:C.violetSoft, flexShrink:0 }} />
              {item}
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ══ ABOUT ══════════════════════════════════════════════════════════ */}
      <section id="about-us" style={{ padding:"90px 48px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", gap:60, flexWrap:"wrap" }}>
          <Reveal direction="left" delay={0}>
            <div style={{ flex:"1 1 340px" }}>
              <span className="section-label">👥 About Us</span>
              <h2 style={{ fontSize:"clamp(26px,4vw,42px)", fontWeight:800, letterSpacing:"-.02em", marginBottom:20 }}>
                A team that ships,<br />
                <span style={{ background:C.btnGrad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>not just plans</span>
              </h2>
              <p style={{ color:muted, lineHeight:1.8, fontSize:15, fontWeight:400, marginBottom:16 }}>
                Founded in 2012, PurpleTech started as a three-person consultancy and has grown into a 40-strong engineering team spread across India, Europe, and the US. We've shipped products used by over two million end-users.
              </p>
              <p style={{ color:muted, lineHeight:1.8, fontSize:15, fontWeight:400 }}>
                We believe great software is the result of genuine collaboration — no hand-offs, no silos. Your dedicated team owns the outcome from kickoff to launch and beyond.
              </p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <div style={{ flex:"1 1 360px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[
                { icon:"🎯", h:"Outcome-Driven",   b:"We measure success by business impact, not story points."           },
                { icon:"🔍", h:"Transparent",       b:"Weekly demos, open Jira boards, and honest status updates."         },
                { icon:"🚀", h:"Fast Iterations",   b:"Two-week sprints, continuous deployment, zero big-bang releases."   },
                { icon:"🤝", h:"Long Partnerships", b:"60% of our revenue comes from clients we've worked with 3+ years."  },
              ].map(({icon,h,b})=>(
                <div key={h} style={{ background:card, border:`1px solid ${border}`, borderRadius:14, padding:"20px 18px" }}>
                  <div style={{ fontSize:24, marginBottom:10 }}>{icon}</div>
                  <div style={{ fontSize:14, fontWeight:700, marginBottom:6 }}>{h}</div>
                  <div style={{ fontSize:13, color:muted, lineHeight:1.65, fontWeight:400 }}>{b}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="divider" />

      {/* ══ CONTACT ════════════════════════════════════════════════════════ */}
      <section id="contact" style={{ padding:"90px 48px", maxWidth:680, margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:44 }}>
            <span className="section-label">✉ Let's Talk</span>
            <h2 style={{ fontSize:"clamp(26px,4vw,44px)", fontWeight:800, letterSpacing:"-.02em" }}>
              Tell Us About Your <span style={{ background:C.btnGrad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Project</span>
            </h2>
            <p style={{ color:muted, marginTop:12, lineHeight:1.7, fontSize:15, fontWeight:400 }}>
              Fill in the form — we read every message and respond within one business day.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div style={{ background:card, border:`1px solid ${border}`, borderRadius:20, padding:"38px 34px", boxShadow:`0 16px 48px -12px ${dark?"#7c3aed25":"#a78bfa20"}` }}>
            <form onSubmit={handleSubmit} noValidate style={{ display:"flex", flexDirection:"column", gap:22 }}>
              <div>
                <label style={{ display:"block", fontSize:12, fontWeight:700, letterSpacing:".08em", color:muted, textTransform:"uppercase", marginBottom:7 }}>Full Name</label>
                <input className={`form-field${errs.fullName?" err":""}`} placeholder="e.g. Priya Sharma"
                  value={form.fullName}
                  onChange={e=>{ setForm(f=>({...f,fullName:e.target.value})); setErrs(r=>({...r,fullName:""})); }} />
                {errs.fullName && <p className="err-msg">⚠ {errs.fullName}</p>}
              </div>

              <div>
                <label style={{ display:"block", fontSize:12, fontWeight:700, letterSpacing:".08em", color:muted, textTransform:"uppercase", marginBottom:7 }}>Email Address</label>
                <input className={`form-field${errs.email?" err":""}`} type="email" placeholder="you@company.com"
                  value={form.email}
                  onChange={e=>{ setForm(f=>({...f,email:e.target.value})); setErrs(r=>({...r,email:""})); }} />
                {errs.email && <p className="err-msg">⚠ {errs.email}</p>}
              </div>

              <div>
                <label style={{ display:"block", fontSize:12, fontWeight:700, letterSpacing:".08em", color:muted, textTransform:"uppercase", marginBottom:7 }}>Project Description</label>
                <textarea className={`form-field${errs.description?" err":""}`} rows={5}
                  placeholder="Tell us what you're building — tech stack preferences, timeline, budget range..."
                  value={form.description}
                  onChange={e=>{ setForm(f=>({...f,description:e.target.value})); setErrs(r=>({...r,description:""})); }}
                  style={{ resize:"vertical" }} />
                {errs.description && <p className="err-msg">⚠ {errs.description}</p>}
              </div>

              <button className="cta-btn" type="submit" disabled={sending} style={{ justifyContent:"center", marginTop:4, padding:"15px" }}>
                {sending
                  ? <><div style={{ width:15,height:15,border:"2px solid #fff5",borderTop:"2px solid #fff",borderRadius:"50%",animation:"spin .7s linear infinite" }} /> Sending...</>
                  : "Send Message →"}
              </button>
            </form>
          </div>
        </Reveal>
      </section>

      {/* ══ FOOTER ═════════════════════════════════════════════════════════ */}
      <footer style={{ borderTop:`1px solid ${border}`, background:dark?"#0a0618":surface, padding:"50px 48px 28px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:36, marginBottom:40 }}>
            <div style={{ maxWidth:260 }}>
              <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:14 }}>
                <div style={{ width:34,height:34,borderRadius:9,background:C.btnGrad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,color:"#fff" }}>⬡</div>
                <span style={{ fontWeight:800, fontSize:18 }}>Purple<span style={{ background:C.btnGrad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Tech</span></span>
              </div>
              <p style={{ color:muted, fontSize:13, lineHeight:1.7, fontWeight:400 }}>
                Building scalable digital products for founders and enterprises since 2012.
              </p>
            </div>

            <div style={{ display:"flex", gap:52, flexWrap:"wrap" }}>
              {[
                { h:"Company",  l:["About","Careers","Blog","Press"] },
                { h:"Services", l:["Web Dev","Mobile","Cloud","AI & ML"] },
                { h:"Legal",    l:["Privacy","Terms","Security"] },
              ].map(g=>(
                <div key={g.h}>
                  <div style={{ fontSize:11, fontWeight:700, letterSpacing:".14em", textTransform:"uppercase", color:muted, marginBottom:16 }}>{g.h}</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                    {g.l.map(l=>(
                      <span key={l} style={{ fontSize:13, color:dark?"#3d2f6a":"#9585c8", cursor:"pointer", fontWeight:400, transition:"color .2s" }}
                        onMouseEnter={e=>e.target.style.color=C.violetMid}
                        onMouseLeave={e=>e.target.style.color=dark?"#3d2f6a":"#9585c8"}>{l}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="divider" style={{ margin:"0 0 22px" }} />

          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:14 }}>
            <span style={{ fontSize:13, color:dark?"#3d2f6a":"#b3a6d4", fontWeight:400 }}>
              © {new Date().getFullYear()} PurpleTech Technologies Pvt. Ltd. All rights reserved.
            </span>
            <div style={{ display:"flex", gap:9 }}>
              {[["in","LinkedIn"],["𝕏","Twitter"],["gh","GitHub"]].map(([s,label])=>(
                <button key={s} title={label}
                  style={{ width:36,height:36,borderRadius:9,border:`1px solid ${border}`,background:"transparent",color:muted,cursor:"pointer",fontSize:13,fontWeight:700,transition:"all .2s" }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.violetMid; e.currentTarget.style.color=C.violetMid; }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor=border; e.currentTarget.style.color=muted; }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
