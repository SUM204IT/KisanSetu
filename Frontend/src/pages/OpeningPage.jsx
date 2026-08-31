import React, { useState, useEffect, useRef, useCallback } from "react";
import { Sprout, ShieldCheck, Warehouse, ArrowRight, Check, Languages } from "lucide-react";
 
/**
 * Kisan Procurement System — Opening Page (interactive)
 * Save as openingPage.js (or .jsx). Route to it from your app's entry point.
 *
 * Props:
 *  - onSelectFarmer(): called after the tap animation completes
 *  - onSelectAdmin(): called after the tap animation completes
 *  - onSelectOperator(): called after the tap animation completes
 */
 
const COPY = {
  en: {
    brand: "Kisan Procurement System",
    title: "See exactly where your harvest stands.",
    sub:
      "No more waiting without answers. Check procurement schedules, follow your crop's status, and know when payment is on its way.",
    ticker: [
      "Wheat procurement · Sehore mandi opens 7:00 AM tomorrow",
      "142 farmers booked a slot today",
      "Paddy payments for last week: cleared",
      "3 new procurement centres added this season",
    ],
    farmerTitle: "Farmer",
    farmerDesc:
      "Check today's procurement schedule, book your slot, and track your submission and payment.",
    farmerCta: "Continue as Farmer",
    adminTitle: "Admin",
    adminDesc: "Manage procurement centres, verify submissions, and update schedules.",
    adminCta: "Admin sign in",
    operatorTitle: "Operator",
    operatorDesc:
      "Run day-to-day procurement at your centre — check in farmers, record weighment, and update slot status.",
    operatorCta: "Operator sign in",
    footer: "Smart India Hackathon · built for the field to the mandi",
    loading: "One moment",
  },
  hi: {
    brand: "किसान खरीद प्रणाली",
    title: "अपनी फसल की स्थिति साफ़-साफ़ देखें।",
    sub:
      "अब इंतज़ार में जवाब का बोझ नहीं। खरीद का समय देखें, अपनी फसल की स्थिति जानें, और भुगतान कब आएगा — सब यहीं।",
    ticker: [
      "गेहूं खरीद · सीहोर मंडी कल सुबह 7:00 बजे खुलेगी",
      "आज 142 किसानों ने स्लॉट बुक किया",
      "पिछले हफ्ते का धान भुगतान: पूरा हुआ",
      "इस सीज़न 3 नए खरीद केंद्र जोड़े गए",
    ],
    farmerTitle: "किसान",
    farmerDesc: "आज की खरीद अनुसूची देखें, अपना स्लॉट बुक करें, और भुगतान की स्थिति जानें।",
    farmerCta: "किसान के रूप में जारी रखें",
    adminTitle: "एडमिन",
    adminDesc: "खरीद केंद्र प्रबंधित करें, जमा प्रविष्टियाँ जाँचें, और समय-सारणी अपडेट करें।",
    adminCta: "एडमिन साइन इन",
    operatorTitle: "ऑपरेटर",
    operatorDesc:
      "अपने केंद्र पर रोज़ाना खरीद संभालें — किसानों की चेक-इन करें, तौल दर्ज करें, और स्लॉट स्थिति अपडेट करें।",
    operatorCta: "ऑपरेटर साइन इन",
    footer: "स्मार्ट इंडिया हैकाथॉन · खेत से मंडी तक",
    loading: "एक क्षण",
  },
};
 
export default function OpeningPage({ onSelectFarmer, onSelectAdmin, onSelectOperator }) {
  const [loaded, setLoaded] = useState(false);
  const [lang, setLang] = useState("en");
  const [tickerIndex, setTickerIndex] = useState(0);
  const [tickerVisible, setTickerVisible] = useState(true);
  const [navState, setNavState] = useState({ farmer: "idle", admin: "idle", operator: "idle" }); // idle | loading | done
  const heroRef = useRef(null);
  const t = COPY[lang];
 
  useEffect(() => {
    const id = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(id);
  }, []);
 
  // rotate the live status ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerVisible(false);
      setTimeout(() => {
        setTickerIndex((i) => (i + 1) % t.ticker.length);
        setTickerVisible(true);
      }, 260);
    }, 3400);
    return () => clearInterval(interval);
  }, [t.ticker.length]);
 
  // reset ticker index safely when language changes mid-cycle
  useEffect(() => {
    setTickerIndex(0);
    setTickerVisible(true);
  }, [lang]);
 
  // cursor-reactive glow behind the hero
  const handleMouseMove = useCallback((e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
  }, []);
 
  const roleHandlers = {
    farmer: onSelectFarmer || (() => console.log("Continue as Farmer")),
    admin: onSelectAdmin || (() => console.log("Admin sign in")),
    operator: onSelectOperator || (() => console.log("Operator sign in")),
  };
 
  const handleSelect = (role) => {
    if (navState[role] !== "idle") return;
    setNavState((s) => ({ ...s, [role]: "loading" }));
    setTimeout(() => {
      setNavState((s) => ({ ...s, [role]: "done" }));
      setTimeout(() => {
        roleHandlers[role]();
        setNavState((s) => ({ ...s, [role]: "idle" }));
      }, 420);
    }, 520);
  };
 
  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap');
 
        * { box-sizing: border-box; }
        body { margin: 0; }
 
        .kps-root { font-family: 'Inter', sans-serif; }
 
        .kps-rise {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .kps-rise.on { opacity: 1; transform: translateY(0); }
 
        .kps-hero-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(
            420px circle at var(--mx, 50%) var(--my, 20%),
            rgba(227, 168, 87, 0.14),
            transparent 70%
          );
          transition: background 0.05s linear;
        }
 
        .kps-panel {
          transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .kps-panel:hover { transform: translateY(-3px); }
        .kps-panel:active { transform: translateY(-1px) scale(0.995); }
 
        .kps-farmer:hover { border-color: #E3A857; background: #23402C; box-shadow: 0 10px 30px rgba(0,0,0,0.25); }
        .kps-admin:hover { border-color: #8FA48C; background: #1B2E22; }
        .kps-operator:hover { border-color: #8FA48C; background: #1B2E22; }
 
        .kps-icon-wrap { transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .kps-panel:hover .kps-icon-wrap { transform: scale(1.1) rotate(-4deg); }
 
        .kps-arrow { transition: transform 0.25s ease; }
        .kps-panel:hover .kps-arrow { transform: translateX(4px); }
 
        .kps-btn:focus-visible,
        .kps-panel:focus-visible,
        .kps-lang:focus-visible {
          outline: 2px solid #E3A857;
          outline-offset: 3px;
        }
 
        .kps-sprout-idle {
          animation: kps-sway 3.4s ease-in-out infinite;
          transform-origin: bottom center;
        }
        @keyframes kps-sway {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
 
        .kps-ticker-text {
          transition: opacity 0.26s ease, transform 0.26s ease;
        }
        .kps-ticker-text.hidden { opacity: 0; transform: translateY(4px); }
        .kps-ticker-text.visible { opacity: 1; transform: translateY(0); }
 
        .kps-lang {
          transition: background 0.2s ease, color 0.2s ease;
          cursor: pointer;
        }
 
        .kps-loading-sweep {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(227,168,87,0.18), transparent);
          transform: translateX(-100%);
          animation: kps-sweep 0.9s ease-in-out infinite;
        }
        @keyframes kps-sweep {
          to { transform: translateX(100%); }
        }
 
        .kps-check-pop {
          animation: kps-pop 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes kps-pop {
          0% { transform: scale(0.4); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
 
        @media (max-width: 760px) {
          .kps-panels { flex-direction: column !important; }
          .kps-divider { display: none !important; }
          .kps-hero-title { font-size: 2.1rem !important; }
        }
 
        @media (prefers-reduced-motion: reduce) {
          .kps-rise, .kps-panel, .kps-icon-wrap, .kps-sprout-idle, .kps-loading-sweep {
            transition: none !important; animation: none !important; transform: none !important; opacity: 1 !important;
          }
        }
      `}</style>
 
      <div className="kps-root" style={styles.root} onMouseMove={handleMouseMove} ref={heroRef}>
        <div className="kps-hero-glow" />
 
        <svg style={styles.fieldSvg} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,180 C160,140 320,200 480,170 C640,140 800,190 960,160 C1120,130 1280,180 1440,150 L1440,220 L0,220 Z"
            fill="#1B2E22"
          />
          <path
            d="M0,200 C180,175 340,210 520,190 C700,170 860,205 1040,185 C1220,165 1340,195 1440,180 L1440,220 L0,220 Z"
            fill="#16281C"
          />
        </svg>
 
        <header style={styles.header}>
          <div style={styles.brand}>
            <span className="kps-sprout-idle" style={styles.brandMark}>
              <Sprout size={18} color="#16281C" strokeWidth={2.4} />
            </span>
            <span style={styles.brandText}>{t.brand}</span>
          </div>
 
          <button
            className="kps-lang"
            style={styles.langToggle}
            onClick={() => setLang((l) => (l === "en" ? "hi" : "en"))}
            aria-label="Switch language"
          >
            <Languages size={14} style={{ marginRight: 6 }} />
            {lang === "en" ? "हिं" : "EN"}
          </button>
        </header>
 
        <main style={styles.main}>
          <section style={styles.hero}>
            <h1 className={`kps-rise ${loaded ? "on" : ""} kps-hero-title`} style={styles.heroTitle}>
              {t.title}
            </h1>
            <p className={`kps-rise ${loaded ? "on" : ""}`} style={{ ...styles.heroSub, transitionDelay: "0.1s" }}>
              {t.sub}
            </p>
 
            <div className={`kps-rise ${loaded ? "on" : ""}`} style={{ ...styles.tickerRow, transitionDelay: "0.16s" }}>
              <span style={styles.tickerDot} />
              <span className={`kps-ticker-text ${tickerVisible ? "visible" : "hidden"}`} style={styles.tickerText}>
                {t.ticker[tickerIndex]}
              </span>
            </div>
          </section>
 
          <section className={`kps-panels kps-rise ${loaded ? "on" : ""}`} style={{ ...styles.panels, transitionDelay: "0.22s" }}>
            <button
              className="kps-panel kps-farmer"
              style={styles.farmerPanel}
              onClick={() => handleSelect("farmer")}
            >
              {navState.farmer === "loading" && <span className="kps-loading-sweep" />}
 
              <span className="kps-icon-wrap" style={styles.panelIconWrap}>
                {navState.farmer === "done" ? (
                  <Check className="kps-check-pop" size={26} color="#E3A857" strokeWidth={2.4} />
                ) : (
                  <Sprout size={26} color="#E3A857" strokeWidth={1.8} />
                )}
              </span>
              <span style={styles.panelTitle}>{t.farmerTitle}</span>
              <span style={styles.panelDesc}>{t.farmerDesc}</span>
              <span style={styles.panelCta}>
                {navState.farmer === "idle" ? t.farmerCta : t.loading}
                {navState.farmer === "idle" && (
                  <ArrowRight className="kps-arrow" size={16} style={{ marginLeft: 8 }} />
                )}
              </span>
            </button>
 
            <div className="kps-divider" style={styles.divider} aria-hidden="true">
              <span style={styles.dividerDot} />
              <span style={styles.dividerDot} />
              <span style={styles.dividerDot} />
            </div>
 
            <button
              className="kps-panel kps-admin"
              style={styles.adminPanel}
              onClick={() => handleSelect("admin")}
            >
              {navState.admin === "loading" && <span className="kps-loading-sweep" />}
 
              <span className="kps-icon-wrap" style={styles.panelIconWrapMuted}>
                {navState.admin === "done" ? (
                  <Check className="kps-check-pop" size={22} color="#B9C2AE" strokeWidth={2.4} />
                ) : (
                  <ShieldCheck size={24} color="#B9C2AE" strokeWidth={1.8} />
                )}
              </span>
              <span style={styles.panelTitleMuted}>{t.adminTitle}</span>
              <span style={styles.panelDescMuted}>{t.adminDesc}</span>
              <span style={styles.panelCtaMuted}>
                {navState.admin === "idle" ? t.adminCta : t.loading}
                {navState.admin === "idle" && (
                  <ArrowRight className="kps-arrow" size={15} style={{ marginLeft: 8 }} />
                )}
              </span>
            </button>
 
            <div className="kps-divider" style={styles.divider} aria-hidden="true">
              <span style={styles.dividerDot} />
              <span style={styles.dividerDot} />
              <span style={styles.dividerDot} />
            </div>
 
            <button
              className="kps-panel kps-operator"
              style={styles.operatorPanel}
              onClick={() => handleSelect("operator")}
            >
              {navState.operator === "loading" && <span className="kps-loading-sweep" />}
 
              <span className="kps-icon-wrap" style={styles.panelIconWrapMuted}>
                {navState.operator === "done" ? (
                  <Check className="kps-check-pop" size={22} color="#B9C2AE" strokeWidth={2.4} />
                ) : (
                  <Warehouse size={24} color="#B9C2AE" strokeWidth={1.8} />
                )}
              </span>
              <span style={styles.panelTitleMuted}>{t.operatorTitle}</span>
              <span style={styles.panelDescMuted}>{t.operatorDesc}</span>
              <span style={styles.panelCtaMuted}>
                {navState.operator === "idle" ? t.operatorCta : t.loading}
                {navState.operator === "idle" && (
                  <ArrowRight className="kps-arrow" size={15} style={{ marginLeft: 8 }} />
                )}
              </span>
            </button>
          </section>
        </main>
 
        <footer style={styles.footer}>
          <span>{t.footer}</span>
        </footer>
      </div>
    </div>
  );
}
 
const styles = {
  page: { minHeight: "100vh", background: "#16281C" },
  root: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    color: "#F5F1E6",
  },
  fieldSvg: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "220px",
    zIndex: 0,
  },
  header: {
    position: "relative",
    zIndex: 1,
    padding: "28px 40px 0",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: { display: "flex", alignItems: "center", gap: "10px" },
  brandMark: {
    width: 30,
    height: 30,
    borderRadius: "8px",
    background: "#E3A857",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  brandText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.95rem",
    fontWeight: 600,
    letterSpacing: "0.01em",
    color: "#F5F1E6",
  },
  langToggle: {
    display: "flex",
    alignItems: "center",
    background: "transparent",
    border: "1px solid #3A4E3F",
    color: "#B9C2AE",
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "0.8rem",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
  },
  main: {
    position: "relative",
    zIndex: 1,
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "50px 24px 100px",
  },
  hero: { maxWidth: "620px", textAlign: "center", marginBottom: "48px" },
  heroTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: "2.75rem",
    fontWeight: 500,
    lineHeight: 1.15,
    margin: "0 0 18px",
    color: "#F7F3E9",
  },
  heroSub: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "1.05rem",
    lineHeight: 1.6,
    color: "#B9C2AE",
    margin: "0 auto",
    maxWidth: "500px",
  },
  tickerRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "9px",
    marginTop: "26px",
    padding: "9px 16px",
    borderRadius: "20px",
    background: "rgba(30, 53, 36, 0.7)",
    border: "1px solid #2C4633",
  },
  tickerDot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#E3A857",
    flexShrink: 0,
  },
  tickerText: {
    fontSize: "0.82rem",
    color: "#D8DDD1",
    display: "inline-block",
  },
  panels: {
    display: "flex",
    alignItems: "stretch",
    gap: "0",
    width: "100%",
    maxWidth: "1040px",
  },
  divider: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    padding: "0 20px",
  },
  dividerDot: { width: 5, height: 5, borderRadius: "50%", background: "#3A4E3F" },
  farmerPanel: {
    flex: "1.15",
    background: "#1E3524",
    border: "1px solid #2C4633",
    borderRadius: "16px",
    padding: "34px 30px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    textAlign: "left",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
  },
  panelIconWrap: {
    width: 46,
    height: 46,
    borderRadius: "12px",
    background: "#16281C",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "18px",
  },
  panelTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: "1.5rem",
    fontWeight: 500,
    color: "#F7F3E9",
    marginBottom: "10px",
  },
  panelDesc: { fontSize: "0.92rem", lineHeight: 1.55, color: "#B9C2AE", marginBottom: "22px" },
  panelCta: {
    display: "flex",
    alignItems: "center",
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "#E3A857",
    marginTop: "auto",
  },
  adminPanel: {
    flex: "0.85",
    background: "#1A2C20",
    border: "1px solid #263D2C",
    borderRadius: "16px",
    padding: "30px 26px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    textAlign: "left",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
  },
  panelIconWrapMuted: {
    width: 40,
    height: 40,
    borderRadius: "10px",
    background: "#16281C",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
  },
  panelTitleMuted: {
    fontFamily: "'Fraunces', serif",
    fontSize: "1.25rem",
    fontWeight: 500,
    color: "#D8DDD1",
    marginBottom: "8px",
  },
  panelDescMuted: { fontSize: "0.88rem", lineHeight: 1.55, color: "#8FA48C", marginBottom: "20px" },
  panelCtaMuted: {
    display: "flex",
    alignItems: "center",
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#B9C2AE",
    marginTop: "auto",
  },
  operatorPanel: {
    flex: "0.85",
    background: "#1A2C20",
    border: "1px solid #263D2C",
    borderRadius: "16px",
    padding: "30px 26px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    textAlign: "left",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
  },
  footer: {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    padding: "0 0 26px",
    fontSize: "0.78rem",
    color: "#5C6E60",
    fontFamily: "'Inter', sans-serif",
  },
};
 
