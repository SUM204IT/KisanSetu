import React, { useState, useMemo } from "react";
import {
  Warehouse,
  Bell,
  Users,
  Clock,
  CheckCircle2,
  PhoneCall,
  Plus,
  QrCode,
  Wheat,
  Package,
} from "lucide-react";

/**
 * OperatorHome.jsx — Operator Dashboard
 * Token-based queue system for a procurement centre: call farmers in order,
 * check them in by booking ID / QR, manage slot capacity, and see today's
 * crop procurement totals.
 *
 * Replace the mock state below with real data from your API. The three
 * action points to wire up are: callNext(), checkIn(), and completeCurrent().
 */

const INITIAL_STATS = { total: 120, checkedIn: 84, waiting: 18, completed: 63 };

const INITIAL_QUEUE = [
  { token: "A023", name: "Ramesh Patel", slot: "10:00 - 11:00" },
  { token: "A024", name: "Mohan Singh", slot: "10:00 - 11:00" },
  { token: "A025", name: "Rajesh Yadav", slot: "11:00 - 12:00" },
  { token: "A026", name: "Deepak Verma", slot: "11:00 - 12:00" },
];

const INITIAL_PROCESSING = { token: "A022", name: "Suresh Kumar" };

const INITIAL_SLOTS = [
  { time: "09:00 - 10:00", booked: 16, capacity: 20 },
  { time: "10:00 - 11:00", booked: 20, capacity: 20 },
  { time: "11:00 - 12:00", booked: 6, capacity: 20 },
];

// bookings that exist in the system but haven't been checked in yet —
// used to validate the "Farmer Check-in" box
const NOT_ARRIVED_POOL = [
  { token: "A027", name: "Kailash Chandra", slot: "12:00 - 1:00" },
  { token: "A028", name: "Om Prakash", slot: "12:00 - 1:00" },
];

const NOTIFICATIONS = [
  "Slot 10:00 - 11:00 is now full",
  "5 new bookings added for tomorrow",
  "Payment batch for last week has cleared",
];

export default function OperatorHome({
  operatorName = "Amit Sharma",
  centreName = "Sehore Main Procurement Centre",
  centreCode = "PC001",
}) {
  const [stats, setStats] = useState(INITIAL_STATS);
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [processing, setProcessing] = useState(INITIAL_PROCESSING);
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [notArrived, setNotArrived] = useState(NOT_ARRIVED_POOL);
  const [checkInValue, setCheckInValue] = useState("");
  const [checkInError, setCheckInError] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const procurement = { wheatKg: 8500, riceKg: 4200 };
  const totalKg = procurement.wheatKg + procurement.riceKg;

  const callSpecific = (index) => {
    if (processing) return; // must complete current farmer first
    const farmer = queue[index];
    setProcessing(farmer);
    setQueue((q) => q.filter((_, i) => i !== index));
    setStats((s) => ({ ...s, waiting: Math.max(0, s.waiting - 1) }));
  };

  const callNext = () => {
    if (processing || queue.length === 0) return;
    callSpecific(0);
  };

  const completeCurrent = () => {
    if (!processing) return;
    setProcessing(null);
    setStats((s) => ({ ...s, completed: s.completed + 1 }));
  };

  const handleCheckIn = () => {
    const value = checkInValue.trim().toUpperCase();
    if (!value) return;
    const match = notArrived.find((b) => b.token === value);
    if (!match) {
      setCheckInError("Booking ID not found. Check the token number and try again.");
      return;
    }
    setNotArrived((pool) => pool.filter((b) => b.token !== value));
    setQueue((q) => [...q, { token: match.token, name: match.name, slot: match.slot }]);
    setStats((s) => ({ ...s, checkedIn: s.checkedIn + 1, waiting: s.waiting + 1 }));
    setCheckInValue("");
    setCheckInError("");
  };

  const createSlot = () => {
    setSlots((s) => [...s, { time: "New slot", booked: 0, capacity: 20 }]);
  };

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        .oph-root { font-family: 'Inter', sans-serif; }

        .oph-btn { transition: transform 0.15s ease, filter 0.15s ease, opacity 0.15s ease; cursor: pointer; }
        .oph-btn:hover:not(:disabled) { filter: brightness(1.08); }
        .oph-btn:active:not(:disabled) { transform: scale(0.97); }
        .oph-btn:disabled { opacity: 0.45; cursor: not-allowed; }

        .oph-row { transition: background 0.2s ease; }
        .oph-row:hover { background: #1E3524; }

        .oph-input:focus { outline: none; border-color: #C97B4A !important; }

        .oph-bell { position: relative; cursor: pointer; }
        .oph-bell-dot {
          position: absolute; top: -2px; right: -2px;
          width: 8px; height: 8px; border-radius: 50%;
          background: #C97B4A; border: 2px solid #16281C;
        }

        .oph-notif-panel {
          animation: oph-fade 0.2s ease;
        }
        @keyframes oph-fade {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 980px) {
          .oph-grid { grid-template-columns: 1fr !important; }
          .oph-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .oph-table-head { display: none !important; }
          .oph-qrow { flex-direction: column !important; align-items: flex-start !important; gap: 6px !important; }
        }
      `}</style>

      <div className="oph-root" style={styles.root}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.title}>Operator Dashboard</h1>
            <div style={styles.subtitle}>
              {centreName} • {centreCode}
            </div>
          </div>

          <div style={styles.headerRight}>
            <div className="oph-bell" onClick={() => setNotifOpen((o) => !o)} style={styles.bellWrap}>
              <Bell size={19} color="#B9C2AE" />
              <span className="oph-bell-dot" />
              {notifOpen && (
                <div className="oph-notif-panel" style={styles.notifPanel}>
                  <div style={styles.notifHeader}>Notifications</div>
                  {NOTIFICATIONS.map((n, i) => (
                    <div key={i} style={styles.notifItem}>{n}</div>
                  ))}
                </div>
              )}
            </div>

            <div style={styles.profilePill}>
              <span style={styles.avatar}>{operatorName.charAt(0)}</span>
              <div>
                <div style={styles.profileName}>{operatorName}</div>
                <div style={styles.profileRole}>Operator</div>
              </div>
            </div>
          </div>
        </header>

        <main style={styles.main}>
          <section>
            <h2 style={styles.sectionTitle}>Today's Overview</h2>
            <div className="oph-stats" style={styles.statsGrid}>
              <StatCard icon={Users} label="Total Bookings" value={stats.total} accent="#7C93A8" />
              <StatCard icon={Clock} label="Checked In" value={stats.checkedIn} accent="#C97B4A" />
              <StatCard icon={Users} label="Waiting" value={stats.waiting} accent="#E3A857" />
              <StatCard icon={CheckCircle2} label="Completed" value={stats.completed} accent="#6FAE7F" />
            </div>
          </section>

          <div className="oph-grid" style={styles.grid}>
            {/* LEFT COLUMN */}
            <section style={styles.card}>
              <div style={styles.cardHeaderRow}>
                <div>
                  <div style={styles.cardTitle}>Current Queue</div>
                  <div style={styles.cardSub}>Farmers waiting for procurement</div>
                </div>
                <span style={styles.waitingBadge}>{stats.waiting} Waiting</span>
              </div>

              <div style={styles.processingBlock}>
                <div style={styles.processingLabel}>Currently Processing</div>
                {processing ? (
                  <div style={styles.processingRow}>
                    <div>
                      <div style={styles.processingToken}>Token {processing.token}</div>
                      <div style={styles.processingName}>{processing.name}</div>
                    </div>
                    <button className="oph-btn" style={styles.completeBtn} onClick={completeCurrent}>
                      <CheckCircle2 size={15} style={{ marginRight: 6 }} />
                      Complete
                    </button>
                  </div>
                ) : (
                  <div style={styles.processingEmpty}>
                    No farmer currently being processed — call the next one below.
                  </div>
                )}
              </div>

              <div style={styles.tableWrap}>
                <div className="oph-table-head" style={styles.tableHead}>
                  <span style={{ flex: 1 }}>Token</span>
                  <span style={{ flex: 2 }}>Farmer</span>
                  <span style={{ flex: 1.6 }}>Slot</span>
                  <span style={{ flex: 1.2 }}>Status</span>
                  <span style={{ flex: 1, textAlign: "right" }}>Action</span>
                </div>
                {queue.map((f, i) => (
                  <div className="oph-row oph-qrow" key={f.token} style={styles.qrow}>
                    <span style={{ flex: 1, fontWeight: 600, color: "#F5F1E6" }}>{f.token}</span>
                    <span style={{ flex: 2, color: "#F5F1E6" }}>{f.name}</span>
                    <span style={{ flex: 1.6, color: "#B9C2AE", fontSize: "0.86rem" }}>{f.slot}</span>
                    <span style={{ flex: 1.2 }}>
                      <span style={styles.waitingTag}>Waiting</span>
                    </span>
                    <span style={{ flex: 1, textAlign: "right" }}>
                      <button
                        className="oph-btn"
                        style={styles.callBtn}
                        disabled={!!processing}
                        onClick={() => callSpecific(i)}
                      >
                        <PhoneCall size={13} style={{ marginRight: 5 }} />
                        Call
                      </button>
                    </span>
                  </div>
                ))}
                {queue.length === 0 && <div style={styles.emptyRow}>Queue is empty.</div>}
              </div>

              <button
                className="oph-btn"
                style={styles.callNextBtn}
                disabled={!!processing || queue.length === 0}
                onClick={callNext}
              >
                <Bell size={16} style={{ marginRight: 8 }} />
                Call Next Farmer
              </button>
            </section>

            {/* RIGHT COLUMN */}
            <div style={styles.sidebarCol}>
              <section style={styles.card}>
                <div style={styles.cardTitle}>Today's Slots</div>
                <div style={styles.cardSubRow}>
                  <span style={styles.cardSub}>Slot utilization</span>
                  <button className="oph-btn" style={styles.createBtn} onClick={createSlot}>
                    <Plus size={13} style={{ marginRight: 4 }} />
                    Create
                  </button>
                </div>

                {slots.map((s, i) => {
                  const full = s.booked >= s.capacity;
                  const pct = Math.min(100, (s.booked / s.capacity) * 100);
                  return (
                    <div key={i} style={styles.slotRow}>
                      <div style={styles.slotTopRow}>
                        <span style={styles.slotTime}>{s.time}</span>
                        <span style={{ ...styles.slotStatus, color: full ? "#C97B4A" : "#6FAE7F" }}>
                          {full ? "Full" : "Open"}
                        </span>
                      </div>
                      <div style={styles.slotBarTrack}>
                        <div
                          style={{
                            ...styles.slotBarFill,
                            width: `${pct}%`,
                            background: full ? "#C97B4A" : "#E3A857",
                          }}
                        />
                      </div>
                      <div style={styles.slotCount}>
                        {s.booked} / {s.capacity} booked
                      </div>
                    </div>
                  );
                })}
              </section>

              <section style={styles.card}>
                <div style={styles.cardTitle}>Farmer Check-in</div>
                <div style={styles.cardSub}>Enter booking ID or token number</div>

                <input
                  className="oph-input"
                  style={styles.checkInInput}
                  placeholder="e.g. A023"
                  value={checkInValue}
                  onChange={(e) => {
                    setCheckInValue(e.target.value);
                    if (checkInError) setCheckInError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleCheckIn()}
                />
                {checkInError && <div style={styles.checkInError}>{checkInError}</div>}

                <button className="oph-btn" style={styles.checkInBtn} onClick={handleCheckIn}>
                  Check-in
                </button>
                <button
                  className="oph-btn"
                  style={styles.scanBtn}
                  onClick={() => console.log("Open QR scanner")}
                >
                  <QrCode size={15} style={{ marginRight: 8 }} />
                  Scan QR Code
                </button>
              </section>

              <section style={styles.card}>
                <div style={styles.cardTitle}>Today's Procurement</div>
                <div style={styles.cardSub}>Overall centre performance</div>

                <div style={styles.cropRow}>
                  <span style={styles.cropIconWrap}>
                    <Wheat size={17} color="#E3A857" />
                  </span>
                  <span style={styles.cropLabel}>Wheat</span>
                  <span style={styles.cropValue}>{procurement.wheatKg.toLocaleString()} kg</span>
                </div>
                <div style={styles.cropRow}>
                  <span style={styles.cropIconWrap}>
                    <Package size={17} color="#7C93A8" />
                  </span>
                  <span style={styles.cropLabel}>Rice</span>
                  <span style={styles.cropValue}>{procurement.riceKg.toLocaleString()} kg</span>
                </div>
                <div style={styles.cropTotalRow}>
                  <span style={styles.cropTotalLabel}>Total</span>
                  <span style={styles.cropTotalValue}>{totalKg.toLocaleString()} kg</span>
                </div>
              </section>
            </div>
          </div>
        </main>

        <footer style={styles.footer}>
          <Warehouse size={12} style={{ marginRight: 6 }} />
          Kisan Procurement System · Operator Console
        </footer>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div style={styles.statCard}>
      <span style={{ ...styles.statIconWrap, background: `${accent}26` }}>
        <Icon size={18} color={accent} strokeWidth={1.8} />
      </span>
      <div>
        <div style={styles.statValue}>{value}</div>
        <div style={styles.statLabel}>{label}</div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#16281C" },
  root: { minHeight: "100vh", display: "flex", flexDirection: "column", color: "#F5F1E6" },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "24px 36px",
    borderBottom: "1px solid #263D2C",
    flexWrap: "wrap",
    gap: "16px",
  },
  title: { fontFamily: "'Fraunces', serif", fontSize: "1.5rem", fontWeight: 600, margin: 0, color: "#F7F3E9" },
  subtitle: { fontSize: "0.85rem", color: "#8FA48C", marginTop: "3px" },
  headerRight: { display: "flex", alignItems: "center", gap: "20px" },
  bellWrap: { position: "relative", display: "flex" },
  notifPanel: {
    position: "absolute",
    top: "32px",
    right: 0,
    width: "260px",
    background: "#1E3524",
    border: "1px solid #2C4633",
    borderRadius: "12px",
    padding: "6px 0",
    zIndex: 10,
    boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
  },
  notifHeader: {
    fontSize: "0.75rem",
    fontWeight: 700,
    color: "#8FA48C",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    padding: "8px 14px 6px",
  },
  notifItem: {
    fontSize: "0.83rem",
    color: "#D8DDD1",
    padding: "9px 14px",
    borderTop: "1px solid #263D2C",
  },
  profilePill: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#1A2C20",
    border: "1px solid #263D2C",
    borderRadius: "24px",
    padding: "6px 14px 6px 6px",
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "#C97B4A",
    color: "#16281C",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "0.85rem",
  },
  profileName: { fontSize: "0.83rem", fontWeight: 600, color: "#F5F1E6" },
  profileRole: { fontSize: "0.72rem", color: "#8FA48C" },
  main: { flex: 1, padding: "28px 36px 60px", maxWidth: "1240px", width: "100%", margin: "0 auto" },
  sectionTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: "1.05rem",
    fontWeight: 600,
    margin: "0 0 14px",
    color: "#F7F3E9",
  },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" },
  statCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#1A2C20",
    border: "1px solid #263D2C",
    borderRadius: "14px",
    padding: "18px",
  },
  statIconWrap: {
    width: 38,
    height: 38,
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  statValue: { fontFamily: "'Fraunces', serif", fontSize: "1.3rem", fontWeight: 600, color: "#F7F3E9" },
  statLabel: { fontSize: "0.76rem", color: "#8FA48C", marginTop: "2px" },
  grid: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px", alignItems: "start" },
  card: {
    background: "#1A2C20",
    border: "1px solid #263D2C",
    borderRadius: "14px",
    padding: "22px",
    marginBottom: "20px",
  },
  cardHeaderRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "18px" },
  cardTitle: { fontFamily: "'Fraunces', serif", fontSize: "1.05rem", fontWeight: 600, color: "#F7F3E9" },
  cardSub: { fontSize: "0.8rem", color: "#8FA48C", marginTop: "3px" },
  cardSubRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
  waitingBadge: {
    background: "rgba(227,168,87,0.16)",
    color: "#E3A857",
    fontSize: "0.78rem",
    fontWeight: 700,
    padding: "5px 12px",
    borderRadius: "20px",
    whiteSpace: "nowrap",
  },
  processingBlock: {
    background: "#16281C",
    border: "1px solid #2C4633",
    borderRadius: "12px",
    padding: "16px 18px",
    marginBottom: "20px",
  },
  processingLabel: {
    fontSize: "0.72rem",
    fontWeight: 700,
    color: "#8FA48C",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: "10px",
  },
  processingRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  processingToken: { fontSize: "0.8rem", color: "#C97B4A", fontWeight: 700 },
  processingName: { fontSize: "1rem", color: "#F5F1E6", fontWeight: 600, marginTop: "2px" },
  processingEmpty: { fontSize: "0.85rem", color: "#8FA48C" },
  completeBtn: {
    display: "flex",
    alignItems: "center",
    background: "rgba(111,174,127,0.16)",
    color: "#6FAE7F",
    border: "none",
    borderRadius: "8px",
    padding: "9px 16px",
    fontSize: "0.85rem",
    fontWeight: 700,
    fontFamily: "'Inter', sans-serif",
  },
  tableWrap: { marginBottom: "18px" },
  tableHead: {
    display: "flex",
    padding: "0 8px 10px",
    fontSize: "0.72rem",
    fontWeight: 700,
    color: "#8FA48C",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    borderBottom: "1px solid #263D2C",
  },
  qrow: {
    display: "flex",
    alignItems: "center",
    padding: "13px 8px",
    borderBottom: "1px solid #20342A",
    borderRadius: "8px",
  },
  waitingTag: {
    fontSize: "0.76rem",
    color: "#B9C2AE",
    background: "#20342A",
    padding: "3px 10px",
    borderRadius: "20px",
  },
  callBtn: {
    display: "inline-flex",
    alignItems: "center",
    background: "rgba(201,123,74,0.16)",
    color: "#C97B4A",
    border: "none",
    borderRadius: "8px",
    padding: "7px 12px",
    fontSize: "0.8rem",
    fontWeight: 700,
    fontFamily: "'Inter', sans-serif",
  },
  emptyRow: { padding: "20px 8px", color: "#8FA48C", fontSize: "0.85rem", textAlign: "center" },
  callNextBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#C97B4A",
    color: "#16281C",
    border: "none",
    borderRadius: "10px",
    padding: "14px",
    fontSize: "0.95rem",
    fontWeight: 700,
    fontFamily: "'Inter', sans-serif",
  },
  sidebarCol: { display: "flex", flexDirection: "column" },
  createBtn: {
    display: "flex",
    alignItems: "center",
    background: "rgba(124,147,168,0.16)",
    color: "#7C93A8",
    border: "none",
    borderRadius: "8px",
    padding: "6px 12px",
    fontSize: "0.78rem",
    fontWeight: 700,
    fontFamily: "'Inter', sans-serif",
  },
  slotRow: { marginBottom: "16px" },
  slotTopRow: { display: "flex", justifyContent: "space-between", marginBottom: "6px" },
  slotTime: { fontSize: "0.85rem", fontWeight: 600, color: "#F5F1E6" },
  slotStatus: { fontSize: "0.78rem", fontWeight: 700 },
  slotBarTrack: { height: "6px", background: "#20342A", borderRadius: "10px", overflow: "hidden" },
  slotBarFill: { height: "100%", borderRadius: "10px", transition: "width 0.4s ease" },
  slotCount: { fontSize: "0.76rem", color: "#8FA48C", marginTop: "5px" },
  checkInInput: {
    width: "100%",
    background: "#16281C",
    border: "1px solid #3A4E3F",
    color: "#F5F1E6",
    borderRadius: "8px",
    padding: "11px 14px",
    fontSize: "0.88rem",
    fontFamily: "'Inter', sans-serif",
    marginTop: "14px",
  },
  checkInError: { fontSize: "0.78rem", color: "#E3897A", marginTop: "8px" },
  checkInBtn: {
    width: "100%",
    background: "#E3A857",
    color: "#16281C",
    border: "none",
    borderRadius: "8px",
    padding: "11px",
    fontSize: "0.88rem",
    fontWeight: 700,
    fontFamily: "'Inter', sans-serif",
    marginTop: "12px",
  },
  scanBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    border: "1px solid #3A4E3F",
    color: "#B9C2AE",
    borderRadius: "8px",
    padding: "10px",
    fontSize: "0.85rem",
    fontFamily: "'Inter', sans-serif",
    marginTop: "10px",
  },
  cropRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 0",
    borderBottom: "1px solid #20342A",
  },
  cropIconWrap: {
    width: 30,
    height: 30,
    borderRadius: "8px",
    background: "#16281C",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cropLabel: { flex: 1, fontSize: "0.88rem", color: "#D8DDD1" },
  cropValue: { fontSize: "0.88rem", fontWeight: 600, color: "#F5F1E6" },
  cropTotalRow: { display: "flex", justifyContent: "space-between", paddingTop: "12px" },
  cropTotalLabel: { fontSize: "0.9rem", fontWeight: 700, color: "#F7F3E9" },
  cropTotalValue: { fontSize: "0.95rem", fontWeight: 700, color: "#E3A857" },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "18px",
    fontSize: "0.75rem",
    color: "#5C6E60",
    borderTop: "1px solid #263D2C",
  },
};