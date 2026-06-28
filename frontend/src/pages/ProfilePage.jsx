import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import axiosClient from "../utils/axiosClient"

// ── Icons ─────────────────────────────────────────────────────────────
const IconCheck = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const IconArrow = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)
const IconCalendar = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
)
const IconMail = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
)

// ── Config ────────────────────────────────────────────────────────────
const DIFF = {
  easy:   { color: "#10B981", bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.25)", label: "Easy"   },
  medium: { color: "#FFB400", bg: "rgba(255,180,0,0.1)",   border: "rgba(255,180,0,0.25)",  label: "Medium" },
  hard:   { color: "#EF4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.25)",  label: "Hard"   },
}
const STATUS = {
  Accepted: { color: "#10B981", bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.25)", label: "Accepted"      },
  wrong:    { color: "#EF4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.25)",  label: "Wrong Answer"  },
  error:    { color: "#FFB400", bg: "rgba(255,180,0,0.1)",   border: "rgba(255,180,0,0.25)",  label: "Runtime Error" },
  pending:  { color: "#9CA3AF", bg: "rgba(156,163,175,0.08)",border: "rgba(156,163,175,0.2)", label: "Pending"       },
}

// ── Submission heatmap ────────────────────────────────────────────────
function Heatmap({ submissions }) {
  // build a map of date → count for last 26 weeks
  const today = new Date()
  const weeks = 26
  const days  = weeks * 7

  // count per day
  const countMap = {}
  submissions.forEach(s => {
    const d = new Date(s.createdAt).toDateString()
    countMap[d] = (countMap[d] || 0) + 1
  })

  // build grid: [week][day]
  // start from `days` ago, aligned to Sunday
  const startDate = new Date(today)
  startDate.setDate(today.getDate() - days + 1)
  // rewind to previous Sunday
  startDate.setDate(startDate.getDate() - startDate.getDay())

  const grid = []
  const cur = new Date(startDate)
  while (cur <= today) {
    const week = []
    for (let d = 0; d < 7; d++) {
      const key   = cur.toDateString()
      const count = countMap[key] || 0
      const isFuture = cur > today
      week.push({ date: new Date(cur), count, isFuture })
      cur.setDate(cur.getDate() + 1)
    }
    grid.push(week)
  }

  const totalActive = Object.keys(countMap).length
  const totalSubs   = submissions.length

  const cellColor = (count, isFuture) => {
    if (isFuture || count === 0) return "rgba(255,255,255,0.05)"
    if (count === 1) return "rgba(16,185,129,0.3)"
    if (count === 2) return "rgba(16,185,129,0.5)"
    if (count <= 4)  return "rgba(16,185,129,0.75)"
    return "#10B981"
  }

  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
  const DAYS   = ["S","M","T","W","T","F","S"]

  // month labels — find first week of each month
  const monthLabels = []
  grid.forEach((week, wi) => {
    const firstDay = week.find(d => !d.isFuture)
    if (!firstDay) return
    if (firstDay.date.getDate() <= 7) {
      monthLabels.push({ wi, label: MONTHS[firstDay.date.getMonth()] })
    }
  })

  return (
    <div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 12, display: "flex", justifyContent: "space-between" }}>
        <span>{totalSubs} submissions in the last 6 months</span>
        <span>{totalActive} active days</span>
      </div>

      {/* month row */}
      <div style={{ display: "flex", gap: 3, marginBottom: 4, paddingLeft: 18 }}>
        {grid.map((_, wi) => {
          const ml = monthLabels.find(m => m.wi === wi)
          return (
            <div key={wi} style={{ width: 11, fontSize: 9, color: "rgba(255,255,255,0.3)", flexShrink: 0 }}>
              {ml ? ml.label : ""}
            </div>
          )
        })}
      </div>

      {/* grid */}
      <div style={{ display: "flex", gap: 0 }}>
        {/* day labels */}
        <div style={{ display: "flex", flexDirection: "column", gap: 3, marginRight: 4 }}>
          {DAYS.map((d, i) => (
            <div key={i} style={{ height: 11, fontSize: 9, color: "rgba(255,255,255,0.25)", lineHeight: "11px" }}>
              {i % 2 === 1 ? d : ""}
            </div>
          ))}
        </div>

        {/* weeks */}
        <div style={{ display: "flex", gap: 3, flexWrap: "nowrap" }}>
          {grid.map((week, wi) => (
            <div key={wi} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {week.map((cell, di) => (
                <div
                  key={di}
                  title={cell.isFuture ? "" : `${cell.date.toDateString()}: ${cell.count} submission${cell.count !== 1 ? "s" : ""}`}
                  style={{
                    width: 11, height: 11, borderRadius: 2,
                    background: cellColor(cell.count, cell.isFuture),
                    cursor: cell.count > 0 ? "pointer" : "default",
                    transition: "transform 0.1s",
                  }}
                  onMouseEnter={e => { if (cell.count > 0) e.target.style.transform = "scale(1.3)" }}
                  onMouseLeave={e => { e.target.style.transform = "scale(1)" }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* legend */}
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 10, justifyContent: "flex-end" }}>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.25)" }}>Less</span>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{
            width: 10, height: 10, borderRadius: 2,
            background: ["rgba(255,255,255,0.05)","rgba(16,185,129,0.25)","rgba(16,185,129,0.45)","rgba(16,185,129,0.7)","#10B981"][i],
          }} />
        ))}
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.25)" }}>More</span>
      </div>
    </div>
  )
}

// ── Skeleton ──────────────────────────────────────────────────────────
function Sk({ w = "100%", h = 13, r = 5 }) {
  return <div style={{ width: w, height: h, borderRadius: r, background: "rgba(255,255,255,0.05)", animation: "profSk 1.4s ease infinite" }} />
}

// ── Main ──────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const { user: authUser } = useSelector(s => s.auth)

  const [profile,     setProfile]     = useState(null)
  const [solved,      setSolved]      = useState([])
  const [submissions, setSubmissions] = useState([])
  const [loading,     setLoading]     = useState(true)

  useEffect(() => {
    const go = async () => {
      try {
        const [pRes, sRes, subRes] = await Promise.all([
          axiosClient.get("/user/profile"),
          axiosClient.get("/problems/solved"),
          axiosClient.get("/user/submissions"),
        ])
        setProfile(pRes.data?.user)
        setSolved(sRes.data?.data || [])
        setSubmissions(subRes.data?.data || [])
      } catch (e) { console.error(e) }
      finally { setLoading(false) }
    }
    go()
  }, [])

  const easySolved  = solved.filter(p => p.difficulty === "easy").length
  const medSolved   = solved.filter(p => p.difficulty === "medium").length
  const hardSolved  = solved.filter(p => p.difficulty === "hard").length
  const totalSolved = solved.length
  const acceptance  = submissions.length > 0
    ? Math.round((submissions.filter(s => s.status === "Accepted").length / submissions.length) * 100)
    : 0

  const initials = profile?.firstName
    ? (profile.firstName[0] + (profile.lastName?.[0] || profile.firstName[1] || "")).toUpperCase()
    : authUser?.firstName?.slice(0, 2).toUpperCase() || "CO"

  const joinDate = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : null

  // total problems per difficulty (hardcoded for now, update when you have a count API)
  const TOTALS = { easy: 20, medium: 20, hard: 20 }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0c0e11; color: #F1F3F5; font-family: 'Outfit', sans-serif; }

        .pp-root { min-height: 100vh; background: #0c0e11; }

        /* ── BODY GRID ── */
        .pp-grid {
          max-width: 1080px; margin: 0 auto;
          padding: 2rem 1.5rem 6rem;
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 1.25rem;
          align-items: start;
        }
        @media (max-width: 768px) { .pp-grid { grid-template-columns: 1fr; } }

        /* ── CARD ── */
        .card {
          background: #1E1F22;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 12px; overflow: hidden;
          margin-bottom: 1rem;
        }
        .card:last-child { margin-bottom: 0; }
        .card-head {
          padding: 12px 16px;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
          font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: rgba(255,255,255,0.3);
        }
        .card-body { padding: 16px; }

        /* ── LEFT COLUMN ── */
        .pp-left { display: flex; flex-direction: column; }

        /* avatar card */
        .av-card {
          background: #1E1F22;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 12px; padding: 20px 16px;
          margin-bottom: 1rem; text-align: center;
        }
        .av-circle {
          width: 72px; height: 72px; border-radius: 50%;
          background: linear-gradient(135deg, #FFB400, #f59e0b);
          display: flex; align-items: center; justify-content: center;
          font-size: 26px; font-weight: 800; color: #0c0e11;
          margin: 0 auto 12px;
          box-shadow: 0 0 28px rgba(255,180,0,0.2);
        }
        .av-name {
          font-size: 18px; font-weight: 800; color: #F1F3F5;
          letter-spacing: -0.3px; margin-bottom: 8px;
        }
        .av-meta { display: flex; flex-direction: column; gap: 6px; align-items: center; }
        .av-meta-row {
          display: flex; align-items: center; gap: 5px;
          font-size: 12px; color: rgba(255,255,255,0.35);
        }
        .av-badge {
          margin-top: 10px;
          display: inline-flex; align-items: center;
          padding: 3px 10px; border-radius: 100px;
          font-size: 11px; font-weight: 700; letter-spacing: 0.06em;
          background: rgba(96,165,250,0.1); border: 0.5px solid rgba(96,165,250,0.25);
          color: #60A5FA; text-transform: uppercase;
        }

        /* stats card */
        .stats-total-row {
          display: flex; align-items: center; gap: 16px;
          padding: 16px; border-bottom: 0.5px solid rgba(255,255,255,0.05);
        }
        .stats-big-num {
          font-size: 48px; font-weight: 900; color: #F1F3F5;
          letter-spacing: -3px; line-height: 1; flex-shrink: 0;
        }
        .stats-big-label { font-size: 12px; color: rgba(255,255,255,0.3); margin-top: 4px; }

        /* diff bars */
        .diff-section { padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; }
        .diff-row { display: flex; align-items: center; gap: 8px; }
        .diff-label { font-size: 12px; font-weight: 600; min-width: 48px; }
        .diff-track {
          flex: 1; height: 5px; border-radius: 99px;
          background: rgba(255,255,255,0.06); overflow: hidden;
        }
        .diff-fill { height: 100%; border-radius: 99px; transition: width 0.8s cubic-bezier(.4,0,.2,1); }
        .diff-count { font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.45); min-width: 24px; text-align: right; }

        /* ── RIGHT COLUMN ── */
        .pp-right { display: flex; flex-direction: column; }

        /* quick stats strip */
        .stat-strip {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1rem; margin-bottom: 1rem;
        }
        .stat-strip-item {
          background: #1E1F22;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 12px; padding: 14px 16px;
        }
        .stat-strip-val { font-size: 26px; font-weight: 800; letter-spacing: -1px; line-height: 1; }
        .stat-strip-lbl { font-size: 11px; color: rgba(255,255,255,0.3); margin-top: 5px; }

        /* heatmap card */
        .heatmap-card {
          background: #1E1F22;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 12px; padding: 16px;
          margin-bottom: 1rem; overflow-x: auto;
        }
        .heatmap-title {
          font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: rgba(255,255,255,0.3);
          margin-bottom: 14px;
        }

        /* submissions table */
        .sub-table { width: 100%; border-collapse: collapse; }
        .sub-th {
          padding: 9px 14px; text-align: left;
          font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.25);
          letter-spacing: 0.07em; text-transform: uppercase;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
        }
        .sub-tr {
          border-bottom: 0.5px solid rgba(255,255,255,0.04);
          transition: background 0.1s;
        }
        .sub-tr:last-child { border-bottom: none; }
        .sub-tr:hover { background: rgba(255,255,255,0.02); }
        .sub-td { padding: 10px 14px; font-size: 13px; color: rgba(255,255,255,0.5); }

        .status-pill {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 2px 9px; border-radius: 5px;
          font-size: 11px; font-weight: 700; border: 0.5px solid;
          white-space: nowrap;
        }

        /* solved list */
        .solved-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 16px;
          border-bottom: 0.5px solid rgba(255,255,255,0.04);
          text-decoration: none; color: inherit;
          transition: background 0.1s; position: relative;
        }
        .solved-item:last-child { border-bottom: none; }
        .solved-item:hover { background: rgba(255,255,255,0.025); }
        .solved-item::before {
          content: ''; position: absolute; left: 0; top: 0; bottom: 0;
          width: 2px; background: #60A5FA; opacity: 0; transition: opacity 0.12s;
          border-radius: 0 2px 2px 0;
        }
        .solved-item:hover::before { opacity: 1; }
        .solved-item:hover .solved-name { color: #60A5FA; }

        .solved-icon {
          width: 18px; height: 18px; border-radius: 50%; flex-shrink: 0;
          background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.3);
          display: flex; align-items: center; justify-content: center; color: #10B981;
        }
        .solved-name {
          flex: 1; font-size: 13px; font-weight: 500; color: #F1F3F5;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
          transition: color 0.12s;
        }
        .solved-badge {
          padding: 2px 8px; border-radius: 5px;
          font-size: 11px; font-weight: 700; border: 0.5px solid; flex-shrink: 0;
        }
        .solved-arr { color: rgba(255,255,255,0.2); display: flex; flex-shrink: 0; }

        /* empty */
        .empty { padding: 2.5rem; text-align: center; font-size: 13px; color: rgba(255,255,255,0.2); }

        @keyframes profSk { 0%,100%{opacity:0.4;} 50%{opacity:0.8;} }
        @keyframes ppFade { from{opacity:0;transform:translateY(10px);} to{opacity:1;transform:translateY(0);} }
        .fade { animation: ppFade 0.4s ease both; }
        .fade2 { animation: ppFade 0.4s ease 0.1s both; }
      `}</style>

      <div className="pp-root">
        <Navbar />

        <div className="pp-grid">

          {/* ════ LEFT ════ */}
          <div className="pp-left fade">

            {/* Avatar card */}
            <div className="av-card">
              <div className="av-circle">{initials}</div>
              <div className="av-name">
                {loading ? <Sk w="120px" h={20} r={6} /> : `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim()}
              </div>
              <div className="av-meta">
                {loading ? (
                  <><Sk w="160px" h={12} /><Sk w="120px" h={12} /></>
                ) : (
                  <>
                    <div className="av-meta-row"><IconMail />{profile?.emailId}</div>
                    {joinDate && <div className="av-meta-row"><IconCalendar />Joined {joinDate}</div>}
                  </>
                )}
              </div>
              {profile?.role === "admin" && <div className="av-badge">Admin</div>}
            </div>

            {/* Solved stats card */}
            <div className="card">
              <div className="card-head">Solved</div>

              {/* big number */}
              <div className="stats-total-row">
                {loading
                  ? <Sk w="60px" h={48} r={8} />
                  : <div>
                      <div className="stats-big-num">{totalSolved}</div>
                      <div className="stats-big-label">Problems solved</div>
                    </div>
                }
              </div>

              {/* bars */}
              <div className="diff-section">
                {loading
                  ? [1,2,3].map(i => <Sk key={i} h={8} />)
                  : [
                      { key: "easy",   val: easySolved,  color: "#10B981", label: "Easy"   },
                      { key: "medium", val: medSolved,   color: "#FFB400", label: "Medium" },
                      { key: "hard",   val: hardSolved,  color: "#EF4444", label: "Hard"   },
                    ].map(d => (
                      <div key={d.key} className="diff-row">
                        <span className="diff-label" style={{ color: d.color }}>{d.label}</span>
                        <div className="diff-track">
                          <div className="diff-fill" style={{
                            width: `${Math.min(100, (d.val / TOTALS[d.key]) * 100)}%`,
                            background: d.color,
                          }} />
                        </div>
                        <span className="diff-count">{d.val}</span>
                      </div>
                    ))
                }
              </div>
            </div>

            {/* Solved problems list */}
            <div className="card">
              <div className="card-head">Solved Problems</div>
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} style={{ padding: "10px 16px", display: "flex", gap: 10 }}>
                      <Sk w={18} h={18} r="50%" /><Sk h={13} />
                    </div>
                  ))
                : solved.length === 0
                ? <div className="empty">No problems solved yet.<br />Start solving! 🚀</div>
                : solved.map(p => {
                    const d = DIFF[p.difficulty] || DIFF.easy
                    return (
                      <Link key={p._id} to={`/problems/${p._id}`} className="solved-item">
                        <div className="solved-icon"><IconCheck /></div>
                        <span className="solved-name">{p.title}</span>
                        <span className="solved-badge" style={{ color: d.color, background: d.bg, borderColor: d.border }}>
                          {d.label}
                        </span>
                        <span className="solved-arr"><IconArrow /></span>
                      </Link>
                    )
                  })
              }
            </div>
          </div>

          {/* ════ RIGHT ════ */}
          <div className="pp-right fade2">

            {/* Quick stats strip */}
            <div className="stat-strip">
              {[
                { label: "Submissions",    val: submissions.length,                                               color: "#60A5FA" },
                { label: "Accepted",       val: submissions.filter(s => s.status === "Accepted").length,          color: "#10B981" },
                { label: "Acceptance Rate",val: submissions.length > 0 ? `${acceptance}%` : "—",                 color: "#FFB400" },
              ].map((s, i) => (
                <div key={i} className="stat-strip-item">
                  {loading
                    ? <><Sk w="60px" h={28} r={6} /><Sk w="80px" h={11} r={4} style={{ marginTop: 6 }} /></>
                    : <>
                        <div className="stat-strip-val" style={{ color: s.color }}>{s.val}</div>
                        <div className="stat-strip-lbl">{s.label}</div>
                      </>
                  }
                </div>
              ))}
            </div>

            {/* Activity heatmap */}
            <div className="heatmap-card">
              <div className="heatmap-title">Submission Activity</div>
              {loading
                ? <Sk h={90} r={8} />
                : <Heatmap submissions={submissions} />
              }
            </div>

            {/* Recent submissions */}
            <div className="card">
              <div className="card-head">Recent Submissions</div>
              {loading
                ? <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: 10 }}>
                    {Array.from({ length: 5 }).map((_, i) => <Sk key={i} h={13} />)}
                  </div>
                : submissions.length === 0
                ? <div className="empty">No submissions yet.</div>
                : <table className="sub-table">
                    <thead>
                      <tr>
                        <th className="sub-th">Status</th>
                        <th className="sub-th">Problem</th>
                        <th className="sub-th">Language</th>
                        <th className="sub-th">Runtime</th>
                        <th className="sub-th">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((s, i) => {
                        const sc   = STATUS[s.status] || STATUS.pending
                        const prob = s.problemId
                        const date = new Date(s.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                        return (
                          <tr key={s._id || i} className="sub-tr">
                            <td className="sub-td">
                              <span className="status-pill" style={{ color: sc.color, background: sc.bg, borderColor: sc.border }}>
                                {s.status === "Accepted" && <IconCheck />}
                                {sc.label}
                              </span>
                            </td>
                            <td className="sub-td">
                              {prob
                                ? <Link to={`/problems/${prob._id}`} style={{ color: "#60A5FA", textDecoration: "none", fontWeight: 500 }}
                                    onMouseEnter={e => e.target.style.textDecoration = "underline"}
                                    onMouseLeave={e => e.target.style.textDecoration = "none"}>
                                    {prob.title}
                                  </Link>
                                : <span style={{ color: "rgba(255,255,255,0.2)" }}>—</span>
                              }
                            </td>
                            <td className="sub-td" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                              {s.language}
                            </td>
                            <td className="sub-td" style={{ fontSize: 12 }}>
                              {s.runtime ? `${(+s.runtime).toFixed(2)}s` : "—"}
                            </td>
                            <td className="sub-td" style={{ color: "rgba(255,255,255,0.35)" }}>{date}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
              }
            </div>

          </div>
        </div>
      </div>
    </>
  )
}