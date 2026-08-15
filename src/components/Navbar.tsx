import React, { useState, useEffect } from "react";
import {
  Sprout,
  Activity,
  BarChart3,
  Sparkles,
  Calculator,
  Smartphone,
  PhoneCall,
  Menu,
  X,
  TrendingUp,
  CloudSun,
} from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
  onNavigateTo: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
  onNavigateTo,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cpoPrice, setCpoPrice] = useState("Rp 13.850");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Beranda", id: "hero" },
    { label: "Fitur AI & IoT", id: "features" },
    { label: "Dasbor Interaktif", id: "dashboard" },
    { label: "Agronomist AI", id: "agronomist" },
    { label: "Kalkulator ROI", id: "calculator" },
    { label: "Akses Petani", id: "accessibility" },
  ];

  const handleNavClick = (id: string) => {
    onNavigateTo(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/5 backdrop-blur-xl shadow-2xl border-b border-white/10 py-3"
          : "bg-white/[0.02] backdrop-blur-md border-b border-white/5 py-4"
      }`}
    >
      {/* Top micro banner for live market & telemetry */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 hidden md:flex items-center justify-between text-xs text-green-300/90 border-b border-white/10 pb-1.5">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium text-green-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Sistem Pemantauan Sawit Real-Time Aktif
          </span>
          <span className="text-white/20">|</span>
          <span className="flex items-center gap-1 text-gray-300">
            <CloudSun className="w-3.5 h-3.5 text-amber-400" />
            Cuaca Perkebunan: Cerah Berawan 31°C (Kelembapan 74%)
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-amber-300 bg-white/5 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/10">
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
            Harga Acuan CPO KPBN: <strong className="text-white">{cpoPrice}</strong>/kg (+1.4%)
          </span>
          <span className="text-white/20">|</span>
          <span className="text-green-400 font-medium">Kanal Petani 24/7 Siaga</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div
            id="brand-logo-btn"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold tracking-tight text-white">
                  Sawit<span className="text-green-400">AI</span>
                </span>
                <span className="bg-white/10 text-green-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-white/20 backdrop-blur-md">
                  AgriTech v2.4
                </span>
              </div>
              <p className="text-[11px] text-gray-400 tracking-wide">
                Solusi Cerdas & Presisi Perkebunan
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10 shadow-inner">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className="px-4 py-1.5 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="cta-open-dashboard"
              onClick={() => handleNavClick("dashboard")}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/15 backdrop-blur-md transition-all shadow-sm"
            >
              <Activity className="w-3.5 h-3.5 text-green-400" />
              Dasbor Lahan
            </button>
            <button
              id="cta-consultation-btn"
              onClick={onOpenConsultation}
              className="flex items-center gap-2 px-5 py-2 text-xs font-bold text-black bg-green-500 hover:bg-green-400 rounded-full shadow-lg shadow-green-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5 text-black" />
              Uji Coba Demo AI
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/10 text-white border border-white/20 backdrop-blur-md focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden bg-[#061e14]/95 backdrop-blur-2xl border-b border-white/15 px-4 pt-3 pb-5 mt-3 space-y-2 shadow-2xl animate-in slide-in-from-top-2"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left px-4 py-2.5 text-sm font-medium text-gray-200 hover:bg-white/10 hover:text-green-300 rounded-xl transition-colors flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="text-xs text-gray-500">→</span>
            </button>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick("dashboard")}
              className="w-full py-2.5 text-center text-xs font-semibold text-white bg-white/10 rounded-full border border-white/20 backdrop-blur-md"
            >
              Buka Dasbor Monitoring Lahan
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 text-center text-xs font-bold text-black bg-green-500 hover:bg-green-400 rounded-full shadow-lg shadow-green-500/25"
            >
              Mulai Konsultasi & Uji Coba Gratis
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
