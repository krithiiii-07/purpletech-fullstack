import { useState, useEffect } from "react";

const C = {
  violet:    "#6d28d9",
  violetMid: "#7c3aed",
  navGrad:   "linear-gradient(135deg, #4c1d95 0%, #7c3aed 60%, #8b5cf6 100%)",
  btnGrad:   "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
};

/* ── Mock data shown when backend isn't connected ─────────────────────────── */
const MOCK = [
  { _id:"1", fullName:"Arjun Mehta",    email:"arjun@techventures.in",  description:"Need a full e-commerce platform with payment gateway for our grocery startup. Budget ~₹8L.",      createdAt:"2025-05-01T08:22:00Z" },
  { _id:"2", fullName:"Sarah O'Brien",  email:"sarah@bloom.io",         description:"Looking for a React Native app for our fitness brand — iOS + Android, ~4 months timeline.",       createdAt:"2025-05-03T11:05:00Z" },
  { _id:"3", fullName:"Ravi Shankar",   email:"ravi.s@infratech.com",   description:"Enterprise dashboard migration from AngularJS to Next.js. Team of 3 devs on our side.",          createdAt:"2025-05-05T14:42:00Z" },
  { _id:"4", fullName:"Fatima Al-Sayed",email:"fatima@gulf-retail.ae",  description:"POS system integration + inventory management web app. Needs Arabic RTL support.",               createdAt:"2025-05-07T09:10:00Z" },
  { _id:"5", fullName:"Tom Eriksson",   email:"tom@nordic-saas.se",     description:"We're a SaaS startup needing a DevOps setup on AWS — CI/CD, staging env, monitoring stack.",    createdAt:"2025-05-09T16:33:00Z" },
];

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });
}

function fmtTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-IN", { hour:"2-digit", minute:"2-digit" });
}

function StatusBadge({ status }) {
  const map = {
    new:        { bg:"#ede9fe", color:"#6d28d9", label:"New"         },
    replied:    { bg:"#dcfce7", color:"#15803d", label:"Replied"     },
    inprogress: { bg:"#fef9c3", color:"#92400e", label:"In Progress" },
  };
  const s = map[status] || map.new;
  return (
    <span style={{ fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20, background:s.bg, color:s.color, whiteSpace:"nowrap" }}>
      {s.label}
    </span>
  );
}

export default function AdminDashboard() {
  const [data,    setData]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [search,  setSearch]  = useState("");
  const [statuses,setStatuses]= useState({});
  const [copied,  setCopied]  = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/contact/getContactInfo`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        // Our API returns { success, count, data: [...] }
        setData(Array.isArray(json) ? json : json.data || []);
      } catch {
        /* Backend not yet connected — show mock data with a banner */
        setData(MOCK);
        setError("mock");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = data.filter(r =>
    r.fullName.toLowerCase().includes(search.toLowerCase()) ||
    r.email.toLowerCase().includes(search.toLowerCase()) ||
    r.description.toLowerCase().includes(search.toLowerCase())
  );

  const copyEmail = (email) => {
    navigator.clipboard.writeText(email);
    setCopied(email);
    setTimeout(() => setCopied(null), 1800);
  };

  const stats = {
    total:  data.length,
    thisWeek: data.filter(r => {
      const d = new Date(r.createdAt);
      const now = new Date();
      const diff = (now - d) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    }).length,
  };

  return (
    <div style={{ fontFamily:"'Poppins', sans-serif", background:"#f8f5ff", minHeight:"100vh", color:"#1e0a4e" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:5px; height:5px; }
        ::-webkit-scrollbar-thumb { background:#a78bfa; border-radius:3px; }

        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }
        @keyframes spin   { to{transform:rotate(360deg)} }
        @keyframes pulse  { 0%,100%{opacity:.4} 50%{opacity:1} }

        .row-hover { transition: background .18s; }
        .row-hover:hover { background: #f0ebff !important; }

        .action-btn {
          padding:6px 14px; border-radius:7px; font-size:12px; font-weight:600;
          font-family:'Poppins',sans-serif; cursor:pointer;
          border:1.5px solid #e5deff; background:transparent; color:#7c3aed;
          transition:all .18s;
        }
        .action-btn:hover { background:#ede9fe; border-color:#a78bfa; }

        .search-input {
          padding:10px 16px; border-radius:9px; font-size:14px;
          font-family:'Poppins',sans-serif; border:1.5px solid #e5deff;
          background:#fff; color:#1e0a4e; outline:none;
          transition:border-color .2s, box-shadow .2s;
        }
        .search-input:focus { border-color:#7c3aed; box-shadow:0 0 0 3px #7c3aed15; }
        .search-input::placeholder { color:#b3a6d4; }

        table { border-collapse:collapse; width:100%; }
        thead th {
          background:#f0ebff; color:#6d28d9; font-size:11px; font-weight:700;
          letter-spacing:.1em; text-transform:uppercase;
          padding:14px 18px; text-align:left; border-bottom:2px solid #e5deff;
          white-space:nowrap;
        }
        tbody td { padding:16px 18px; border-bottom:1px solid #f0ebff; font-size:14px; vertical-align:top; }

        .stat-pill {
          background:#fff; border:1.5px solid #e5deff; border-radius:14px;
          padding:20px 24px; display:flex; align-items:center; gap:14px;
          animation: fadeUp .5s ease both;
        }
        .stat-icon {
          width:44px; height:44px; border-radius:12px; background:#ede9fe;
          display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0;
        }

        .empty-state { text-align:center; padding:60px 20px; color:#b3a6d4; }
      `}</style>

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <header style={{ background:C.navGrad, padding:"0 32px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between", boxShadow:"0 4px 20px #0003" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:30,height:30,borderRadius:8,background:"rgba(255,255,255,.15)",border:"1.5px solid rgba(255,255,255,.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>⬡</div>
          <span style={{ fontWeight:800, fontSize:16, color:"#fff" }}>PurpleTech <span style={{ fontWeight:400, opacity:.7 }}>/ Admin</span></span>
        </div>
        <a href="/" style={{ padding:"7px 18px", borderRadius:8, background:"rgba(255,255,255,.15)", border:"1.5px solid rgba(255,255,255,.25)", color:"#fff", fontSize:13, fontWeight:600, textDecoration:"none" }}>
          ← Back to Site
        </a>
      </header>

      {/* ── Mock banner ─────────────────────────────────────────────────── */}
      {error === "mock" && (
        <div style={{ background:"#fef9c3", border:"1px solid #fde68a", borderRadius:0, padding:"10px 32px", display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:16 }}>⚠️</span>
          <span style={{ fontSize:13, color:"#78350f", fontWeight:500 }}>
            Backend not connected — showing <strong>sample data</strong>. Connect your Express <code style={{ background:"#fde68a55", padding:"1px 6px", borderRadius:4 }}>/getContactInfo</code> endpoint to see real submissions.
          </span>
        </div>
      )}

      <main style={{ maxWidth:1200, margin:"0 auto", padding:"36px 28px" }}>
        {/* Page title */}
        <div style={{ marginBottom:32, animation:"fadeUp .5s ease" }}>
          <h1 style={{ fontSize:28, fontWeight:800, letterSpacing:"-.02em" }}>Contact Inquiries</h1>
          <p style={{ color:"#6b5a9e", marginTop:4, fontSize:14, fontWeight:400 }}>All client enquiries submitted through the landing page.</p>
        </div>

        {/* Stats row */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:14, marginBottom:32 }}>
          {[
            { icon:"📥", val:stats.total,    label:"Total Inquiries"  },
            { icon:"🗓",  val:stats.thisWeek, label:"This Week"        },
            { icon:"⏳",  val:data.filter(()=>true).length, label:"Awaiting Reply" },
          ].map(({icon,val,label},i)=>(
            <div key={label} className="stat-pill" style={{ animationDelay:`${i*80}ms` }}>
              <div className="stat-icon">{icon}</div>
              <div>
                <div style={{ fontSize:30, fontWeight:800, background:C.btnGrad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1 }}>{loading?"—":val}</div>
                <div style={{ fontSize:12, color:"#6b5a9e", marginTop:3, fontWeight:500 }}>{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table card */}
        <div style={{ background:"#fff", border:"1.5px solid #e5deff", borderRadius:18, overflow:"hidden", boxShadow:"0 8px 32px -8px #a78bfa22", animation:"fadeUp .6s .15s ease both" }}>
          {/* Toolbar */}
          <div style={{ padding:"18px 22px", borderBottom:"1px solid #f0ebff", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
            <span style={{ fontSize:15, fontWeight:700, color:"#1e0a4e" }}>
              All Submissions <span style={{ fontSize:13, fontWeight:500, color:"#a78bfa" }}>({filtered.length})</span>
            </span>
            <input className="search-input" placeholder="🔍  Search by name, email, description…"
              value={search} onChange={e=>setSearch(e.target.value)} style={{ width:280 }} />
          </div>

          {/* Loading */}
          {loading && (
            <div style={{ padding:"60px", textAlign:"center" }}>
              <div style={{ width:36,height:36,border:"3px solid #ede9fe",borderTop:"3px solid #7c3aed",borderRadius:"50%",animation:"spin .8s linear infinite",margin:"0 auto 14px" }} />
              <div style={{ color:"#a78bfa", fontSize:14 }}>Loading inquiries…</div>
            </div>
          )}

          {/* Table */}
          {!loading && (
            <div style={{ overflowX:"auto" }}>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} className="empty-state">
                      <div style={{ fontSize:36, marginBottom:10 }}>🔍</div>
                      <div style={{ fontSize:15, fontWeight:600 }}>No results found</div>
                      <div style={{ fontSize:13, marginTop:4 }}>Try a different search term.</div>
                    </td></tr>
                  ) : filtered.map((r,i)=>(
                    <tr key={r._id || i} className="row-hover" style={{ background: i%2===0?"#fff":"#faf8ff" }}>
                      <td style={{ color:"#a78bfa", fontWeight:700, fontSize:13 }}>#{i+1}</td>
                      <td>
                        <div style={{ fontWeight:600, fontSize:14 }}>{r.fullName}</div>
                      </td>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                          <a href={`mailto:${r.email}`} style={{ color:C.violetMid, textDecoration:"none", fontWeight:500, fontSize:13 }}>{r.email}</a>
                          <button onClick={()=>copyEmail(r.email)} title="Copy email"
                            style={{ background:"none",border:"none",cursor:"pointer",color:copied===r.email?"#16a34a":"#a78bfa",fontSize:13,padding:"2px 4px" }}>
                            {copied===r.email?"✓":"⎘"}
                          </button>
                        </div>
                      </td>
                      <td style={{ maxWidth:320, color:"#4a3a7a", fontSize:13, lineHeight:1.6 }}>
                        {r.description.length > 120
                          ? r.description.slice(0,117)+"…"
                          : r.description}
                      </td>
                      <td>
                        <StatusBadge status={statuses[r._id || i] || "new"} />
                      </td>
                      <td style={{ whiteSpace:"nowrap" }}>
                        <div style={{ fontSize:13, fontWeight:500 }}>{fmtDate(r.createdAt)}</div>
                        <div style={{ fontSize:11, color:"#a78bfa", marginTop:1 }}>{fmtTime(r.createdAt)}</div>
                      </td>
                      <td>
                        <div style={{ display:"flex", gap:7 }}>
                          <button className="action-btn"
                            onClick={()=>setStatuses(s=>({...s,[r._id||i]:"replied"}))}>
                            ✓ Reply
                          </button>
                          <button className="action-btn" style={{ color:"#0284c7", borderColor:"#bae6fd" }}
                            onClick={()=>window.open(`mailto:${r.email}?subject=Re: Your enquiry&body=Hi ${r.fullName},%0D%0A%0D%0A`)}>
                            ✉ Email
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer */}
          {!loading && filtered.length > 0 && (
            <div style={{ padding:"14px 22px", borderTop:"1px solid #f0ebff", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:13, color:"#a78bfa" }}>Showing {filtered.length} of {data.length} inquiries</span>
              <span style={{ fontSize:12, color:"#c4b5fd" }}>Last refreshed: just now</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
