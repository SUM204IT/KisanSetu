import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Sprout,
  ShieldCheck,
  Warehouse,
  ArrowRight,
  Check,
  Languages,
  CalendarDays,
  IndianRupee,
  Clock3,
} from "lucide-react";
import { useNavigate } from "react-router";

const COPY = {
  en: {
    brand: "KisanSetu",
    badge: "SMART PROCUREMENT PLATFORM",
    title: "A smarter way from farm to procurement.",
    sub:
      "Book your procurement slot, avoid unnecessary waiting, and track your crop journey — all from one simple platform.",
    farmerTitle: "Farmer",
    farmerDesc:
      "Book a procurement slot, check schedules, and track your submission and payment.",
    farmerCta: "Continue as Farmer",

    adminTitle: "Admin",
    adminDesc:
      "Manage procurement centres, operators, schedules and overall procurement activity.",
    adminCta: "Admin Sign In",

    operatorTitle: "Operator",
    operatorDesc:
      "Manage daily procurement, check-in farmers, weigh produce and update status.",
    operatorCta: "Operator Sign In",

    stats: [
      ["24/7", "Access"],
      ["Easy", "Slot Booking"],
      ["Live", "Status Tracking"],
    ],

    footer:
      "Smart India Hackathon 2026 · Digital procurement for Indian farmers",

    loading: "Opening...",
  },

  hi: {
    brand: "किसानसेतु",
    badge: "स्मार्ट खरीद प्लेटफॉर्म",
    title: "खेत से खरीद तक, अब सफर आसान।",
    sub:
      "अपना खरीद स्लॉट बुक करें, अनावश्यक इंतज़ार से बचें और अपनी फसल की पूरी स्थिति एक ही प्लेटफॉर्म पर देखें।",

    farmerTitle: "किसान",
    farmerDesc:
      "खरीद स्लॉट बुक करें, समय-सारणी देखें और अपनी फसल व भुगतान की स्थिति जानें।",
    farmerCta: "किसान के रूप में जारी रखें",

    adminTitle: "एडमिन",
    adminDesc:
      "खरीद केंद्र, ऑपरेटर, समय-सारणी और पूरी खरीद प्रक्रिया को प्रबंधित करें।",
    adminCta: "एडमिन साइन इन",

    operatorTitle: "ऑपरेटर",
    operatorDesc:
      "किसानों की चेक-इन करें, तौल दर्ज करें और रोज़ाना खरीद प्रक्रिया संभालें।",
    operatorCta: "ऑपरेटर साइन इन",

    stats: [
      ["24/7", "पहुँच"],
      ["आसान", "स्लॉट बुकिंग"],
      ["लाइव", "स्थिति ट्रैकिंग"],
    ],

    footer:
      "स्मार्ट इंडिया हैकाथॉन 2026 · भारतीय किसानों के लिए डिजिटल खरीद",

    loading: "खोल रहे हैं...",
  },
};

export default function OpeningPage() {
  const navigate = useNavigate();

  const [loaded, setLoaded] = useState(false);
  const [lang, setLang] = useState("en");
  const [navState, setNavState] = useState({
    farmer: "idle",
    admin: "idle",
    operator: "idle",
  });

  const heroRef = useRef(null);
  const t = COPY[lang];

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = useCallback((e) => {
    const el = heroRef.current;

    if (!el) return;

    const rect = el.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
  }, []);

  // CLICK PATHS
  const roleHandlers = {
    farmer: () => navigate("/farmer/login"),
    admin: () => navigate("/admin"),
    operator: () => navigate("/operator"),
  };

  const handleSelect = (role) => {
    if (navState[role] !== "idle") return;

    setNavState((prev) => ({
      ...prev,
      [role]: "loading",
    }));

    setTimeout(() => {
      setNavState((prev) => ({
        ...prev,
        [role]: "done",
      }));

      setTimeout(() => {
        roleHandlers[role]();

        setNavState((prev) => ({
          ...prev,
          [role]: "idle",
        }));
      }, 350);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#17263A] overflow-hidden">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
        }

        .kisan-root {
          font-family: 'DM Sans', sans-serif;
        }

        .serif {
          font-family: 'Playfair Display', serif;
        }

        .fade-up {
          opacity: 0;
          transform: translateY(22px);
          transition: all 0.8s ease;
        }

        .fade-up.show {
          opacity: 1;
          transform: translateY(0);
        }

        .glow {
          position: absolute;
          inset: 0;
          pointer-events: none;

          background:
            radial-gradient(
              500px circle at var(--mx, 50%) var(--my, 20%),
              rgba(226, 161, 63, 0.13),
              transparent 70%
            );
        }

        .role-card {
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        .role-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 45px rgba(23, 38, 58, 0.13);
        }

        .farmer-card:hover {
          border-color: #E2A13F;
        }

        .admin-card:hover,
        .operator-card:hover {
          border-color: #8090A0;
        }

        .icon-box {
          transition: transform 0.3s ease;
        }

        .role-card:hover .icon-box {
          transform: scale(1.08);
        }

        .arrow {
          transition: transform 0.25s ease;
        }

        .role-card:hover .arrow {
          transform: translateX(5px);
        }

        .loading-line {
          animation: sweep 0.9s linear infinite;
        }

        @keyframes sweep {
          from {
            transform: translateX(-100%);
          }

          to {
            transform: translateX(100%);
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem !important;
          }

          .role-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="kisan-root relative min-h-screen"
      >

        <div className="glow" />

        {/* TOP NAV */}
        <header className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-7">

          <div className="flex items-center justify-between">

            {/* LOGO */}
            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-[#E2A13F] flex items-center justify-center shadow-sm">
                <Sprout
                  size={22}
                  color="#17263A"
                  strokeWidth={2.4}
                />
              </div>

              <div>
                <h2 className="font-bold text-lg tracking-tight">
                  {t.brand}
                </h2>

                <p className="text-[10px] tracking-[0.18em] text-[#718096] font-semibold">
                  PROCUREMENT SYSTEM
                </p>
              </div>

            </div>

            {/* LANGUAGE */}
            <button
              onClick={() =>
                setLang((current) =>
                  current === "en" ? "hi" : "en"
                )
              }
              className="flex items-center gap-2 border border-[#D9D1C3] bg-white/70 hover:bg-white px-4 py-2 rounded-full text-sm font-semibold transition"
            >
              <Languages size={16} />
              {lang === "en" ? "हिंदी" : "English"}
            </button>

          </div>

        </header>

        {/* MAIN */}
        <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">

          {/* HERO */}
          <section className="text-center max-w-4xl mx-auto pt-20 md:pt-24">

            <div
              className={`fade-up ${loaded ? "show" : ""} inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#17263A] text-white text-[11px] font-bold tracking-[0.14em]`}
            >
              <span className="w-2 h-2 rounded-full bg-[#E2A13F]" />
              {t.badge}
            </div>

            <h1
              className={`fade-up ${
                loaded ? "show" : ""
              } serif hero-title text-[#17263A] font-semibold mt-7`}
              style={{
                fontSize: "clamp(2.8rem, 6vw, 4.8rem)",
                lineHeight: 1.08,
                transitionDelay: "0.1s",
              }}
            >
              {t.title}
            </h1>

            <p
              className={`fade-up ${
                loaded ? "show" : ""
              } max-w-2xl mx-auto mt-6 text-[#667085] text-base md:text-lg leading-7`}
              style={{
                transitionDelay: "0.18s",
              }}
            >
              {t.sub}
            </p>

            {/* STATS */}
            <div
              className={`fade-up ${
                loaded ? "show" : ""
              } flex flex-wrap justify-center gap-3 md:gap-4 mt-8`}
              style={{
                transitionDelay: "0.25s",
              }}
            >
              {t.stats.map(([value, label], index) => (
                <div
                  key={index}
                  className="bg-white border border-[#E4DDD0] rounded-full px-5 py-2.5 flex items-center gap-2 shadow-sm"
                >
                  <span className="font-bold text-[#17263A]">
                    {value}
                  </span>

                  <span className="text-sm text-[#7A8491]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

          </section>

          {/* ROLE CARDS */}
          <section
            className={`fade-up ${
              loaded ? "show" : ""
            } grid grid-cols-3 gap-5 max-w-6xl mx-auto mt-16 pb-16 role-grid`}
            style={{
              transitionDelay: "0.35s",
            }}
          >

            {/* FARMER */}
            <button
              onClick={() => handleSelect("farmer")}
              className="role-card farmer-card relative overflow-hidden text-left bg-white border-2 border-[#E9E1D4] rounded-3xl p-7 md:p-8 cursor-pointer"
            >

              {navState.farmer === "loading" && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="loading-line absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#E2A13F]/15 to-transparent" />
                </div>
              )}

              <div className="flex items-start justify-between">

                <div className="icon-box w-14 h-14 rounded-2xl bg-[#FFF1D9] flex items-center justify-center">
                  {navState.farmer === "done" ? (
                    <Check
                      size={27}
                      color="#D58C24"
                    />
                  ) : (
                    <Sprout
                      size={28}
                      color="#D58C24"
                    />
                  )}
                </div>

                <span className="text-xs font-bold tracking-widest text-[#D58C24]">
                  01
                </span>

              </div>

              <div className="mt-7">

                <p className="text-xs font-bold uppercase tracking-widest text-[#A0A7AF]">
                  {t.farmerTitle}
                </p>

                <h2 className="serif text-2xl md:text-3xl font-semibold mt-2">
                  {lang === "en"
                    ? "Your harvest, your schedule."
                    : "आपकी फसल, आपकी समय-सारणी।"}
                </h2>

                <p className="text-sm leading-6 text-[#707986] mt-4">
                  {t.farmerDesc}
                </p>

              </div>

              <div className="flex items-center justify-between mt-8 pt-5 border-t border-[#EEE7DB]">

                <span className="font-bold text-sm text-[#17263A]">
                  {navState.farmer === "idle"
                    ? t.farmerCta
                    : t.loading}
                </span>

                {navState.farmer === "idle" && (
                  <ArrowRight
                    className="arrow"
                    size={19}
                  />
                )}

              </div>

            </button>

            {/* ADMIN */}
            <button
              onClick={() => handleSelect("admin")}
              className="role-card admin-card relative overflow-hidden text-left bg-[#17263A] text-white border-2 border-[#17263A] rounded-3xl p-7 md:p-8 cursor-pointer"
            >

              {navState.admin === "loading" && (
                <div className="loading-line absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
              )}

              <div className="flex items-start justify-between">

                <div className="icon-box w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  {navState.admin === "done" ? (
                    <Check
                      size={25}
                      color="#E2A13F"
                    />
                  ) : (
                    <ShieldCheck
                      size={27}
                      color="#E2A13F"
                    />
                  )}
                </div>

                <span className="text-xs font-bold tracking-widest text-white/35">
                  02
                </span>

              </div>

              <div className="mt-7">

                <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                  {t.adminTitle}
                </p>

                <h2 className="serif text-2xl md:text-3xl font-semibold mt-2">
                  {lang === "en"
                    ? "Control the procurement network."
                    : "पूरे खरीद नेटवर्क को संभालें।"}
                </h2>

                <p className="text-sm leading-6 text-white/55 mt-4">
                  {t.adminDesc}
                </p>

              </div>

              <div className="flex items-center justify-between mt-8 pt-5 border-t border-white/10">

                <span className="font-bold text-sm text-white">
                  {navState.admin === "idle"
                    ? t.adminCta
                    : t.loading}
                </span>

                {navState.admin === "idle" && (
                  <ArrowRight
                    className="arrow"
                    size={19}
                    color="#E2A13F"
                  />
                )}

              </div>

            </button>

            {/* OPERATOR */}
            <button
              onClick={() => handleSelect("operator")}
              className="role-card operator-card relative overflow-hidden text-left bg-[#E8E3D9] border-2 border-[#DDD5C7] rounded-3xl p-7 md:p-8 cursor-pointer"
            >

              {navState.operator === "loading" && (
                <div className="loading-line absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#17263A]/10 to-transparent pointer-events-none" />
              )}

              <div className="flex items-start justify-between">

                <div className="icon-box w-14 h-14 rounded-2xl bg-[#F7F3EA] flex items-center justify-center">
                  {navState.operator === "done" ? (
                    <Check
                      size={25}
                      color="#17263A"
                    />
                  ) : (
                    <Warehouse
                      size={27}
                      color="#17263A"
                    />
                  )}
                </div>

                <span className="text-xs font-bold tracking-widest text-[#8B928F]">
                  03
                </span>

              </div>

              <div className="mt-7">

                <p className="text-xs font-bold uppercase tracking-widest text-[#8B928F]">
                  {t.operatorTitle}
                </p>

                <h2 className="serif text-2xl md:text-3xl font-semibold mt-2 text-[#17263A]">
                  {lang === "en"
                    ? "Keep the centre moving."
                    : "खरीद केंद्र को सुचारू रखें।"}
                </h2>

                <p className="text-sm leading-6 text-[#69727D] mt-4">
                  {t.operatorDesc}
                </p>

              </div>

              <div className="flex items-center justify-between mt-8 pt-5 border-t border-[#D5CCBD]">

                <span className="font-bold text-sm text-[#17263A]">
                  {navState.operator === "idle"
                    ? t.operatorCta
                    : t.loading}
                </span>

                {navState.operator === "idle" && (
                  <ArrowRight
                    className="arrow"
                    size={19}
                  />
                )}

              </div>

            </button>

          </section>

          {/* QUICK INFO */}
          <section className="max-w-5xl mx-auto pb-12">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div className="bg-white/70 border border-[#E5DED1] rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FFF0D6] flex items-center justify-center">
                  <CalendarDays
                    size={21}
                    className="text-[#D58C24]"
                  />
                </div>

                <div>
                  <p className="font-bold text-sm">
                    Slot Booking
                  </p>
                  <p className="text-xs text-[#7B8490] mt-1">
                    Plan your visit in advance
                  </p>
                </div>
              </div>

              <div className="bg-white/70 border border-[#E5DED1] rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#E9EEF4] flex items-center justify-center">
                  <Clock3
                    size={21}
                    className="text-[#17263A]"
                  />
                </div>

                <div>
                  <p className="font-bold text-sm">
                    Less Waiting
                  </p>
                  <p className="text-xs text-[#7B8490] mt-1">
                    Know your procurement time
                  </p>
                </div>
              </div>

              <div className="bg-white/70 border border-[#E5DED1] rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FFF0D6] flex items-center justify-center">
                  <IndianRupee
                    size={21}
                    className="text-[#D58C24]"
                  />
                </div>

                <div>
                  <p className="font-bold text-sm">
                    Payment Tracking
                  </p>
                  <p className="text-xs text-[#7B8490] mt-1">
                    Follow your payment status
                  </p>
                </div>
              </div>

            </div>

          </section>

        </main>

        {/* FOOTER */}
        <footer className="relative z-10 border-t border-[#DED6C9] py-6 text-center">

          <p className="text-xs text-[#8A918F]">
            {t.footer}
          </p>

        </footer>

      </div>
    </div>
  );
}