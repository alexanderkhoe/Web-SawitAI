import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Activity,
  Droplets,
  Thermometer,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Layers,
  Leaf,
  CheckCircle2,
  Sliders,
  Sun,
  CloudRain,
  Zap,
} from "lucide-react";

interface HeroSectionProps {
  onExploreDashboard: () => void;
  onConsultAI: () => void;
  onOpenCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreDashboard,
  onConsultAI,
  onOpenCalculator,
}) => {
  // Interactive mini telemetry simulator in hero
  const [simulationMode, setSimulationMode] = useState<"normal" | "rain" | "drought" | "harvest">("normal");

  const simulationData = {
    normal: {
      label: "Kondisi Normal (Optimal)",
      soilMoisture: "58%",
      soilTemp: "28.2°C",
      ndvi: "0.83 (Sangat Hijau)",
      maturityRate: "86%",
      harvestAdvice: "Potong buah 2 hari lagi untuk rendemen minyak (OER) maksimal >23.5%.",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    },
    rain: {
      label: "Simulasi Curah Hujan Tinggi",
      soilMoisture: "82%",
      soilTemp: "25.4°C",
      ndvi: "0.78 (Sehat Terhidrasi)",
      maturityRate: "79%",
      harvestAdvice: "Tunda pemupukan 24 jam untuk hindari pencucian hara (leaching). Pastikan parit drainase lancar.",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    },
    drought: {
      label: "Simulasi Kemarau / Kurang Air",
      soilMoisture: "38%",
      soilTemp: "32.6°C",
      ndvi: "0.68 (Waspada Stres Air)",
      maturityRate: "91%",
      harvestAdvice: "Percepat rotasi panen agar buah tidak gugur/busuk di pokok. Pertahankan tutupan mulsa pelepah.",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    },
    harvest: {
      label: "Simulasi Puncak Panen Raya",
      soilMoisture: "55%",
      soilTemp: "28.0°C",
      ndvi: "0.85 (Kanopi Prima)",
      maturityRate: "94%",
      harvestAdvice: "Siagakan 8 ritase truk angkut ke PKS dalam waktu <24 jam untuk mencegah lonjakan asam lemak bebas (FFA).",
      badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    },
  };

  const currentSim = simulationData[simulationMode];

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-36 md:pb-28 overflow-hidden text-white"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#22c55e] blur-[150px] opacity-20 rounded-full" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#15803d] blur-[130px] opacity-25 rounded-full" />
        <div className="absolute top-20 right-10 w-80 h-80 bg-[#fbbf24] blur-[110px] opacity-10 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-green-300 text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span>Teknologi Masa Depan Sawit</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Optimalkan{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
                Hasil Panen Sawit
              </span>{" "}
              Dengan AI & IoT Real-Time.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl font-normal">
              Sistem pemantauan lahan real-time dan analitik presisi untuk meningkatkan efisiensi operasional kebun Anda hingga 35%. Pantau kelembapan tanah, kesehatan kanopi (NDVI), dan kematangan TBS secara presisi 24/7.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-cta-dashboard"
                onClick={onExploreDashboard}
                className="flex items-center gap-2 px-6 py-3.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full shadow-lg shadow-green-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
              >
                <Activity className="w-4 h-4 text-black" />
                <span>Buka Dasbor Interaktif</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>

              <button
                id="hero-cta-consult"
                onClick={onConsultAI}
                className="flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-full border border-white/20 backdrop-blur-xl transition-all text-sm shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Tanya Agronomist AI</span>
              </button>

              <button
                id="hero-cta-roi"
                onClick={onOpenCalculator}
                className="flex items-center gap-1.5 px-4 py-3.5 text-xs text-gray-400 hover:text-white transition-colors"
              >
                <span>Hitung Potensi ROI Kebun →</span>
              </button>
            </div>

            {/* Value Highlights Grid with Frosted Glass Dividers */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-white">35%</span>
                <span className="text-xs text-gray-400 uppercase tracking-tighter">Hemat Biaya Pupuk</span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-green-400">98.4%</span>
                <span className="text-xs text-gray-400 uppercase tracking-tighter">Akurasi Data TBS</span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-amber-400">+22%</span>
                <span className="text-xs text-gray-400 uppercase tracking-tighter">Rendemen Minyak</span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-white">24/7</span>
                <span className="text-xs text-gray-400 uppercase tracking-tighter">Monitoring IoT</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live Telemetry & AI Preview Card */}
          <div className="lg:col-span-5 relative">
            <div className="w-full bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 shadow-2xl relative overflow-hidden space-y-5">
              {/* Card Header with simulation toggles */}
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-500/20 rounded-xl border border-green-500/30 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">Telemetri Sensor Lahan Real-Time</h3>
                    <p className="text-xs text-gray-400">Node IoT-04 • Blok A-12 Riau</p>
                  </div>
                </div>

                <div className="px-3 py-1 bg-green-500/20 text-green-400 text-[10px] font-bold rounded-full border border-green-500/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                  LIVE UPDATE
                </div>
              </div>

              {/* Scenario Simulator Controls */}
              <div className="bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-gray-300 flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-green-400" />
                    Uji Skenario Lapangan:
                  </span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full border backdrop-blur-md ${currentSim.badgeColor}`}>
                    {currentSim.label}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    id="sim-btn-normal"
                    onClick={() => setSimulationMode("normal")}
                    className={`py-1.5 px-2 text-[11px] font-semibold rounded-xl transition-all flex flex-col items-center gap-1 ${
                      simulationMode === "normal"
                        ? "bg-green-500 text-black shadow-lg shadow-green-500/30 font-bold"
                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Optimal</span>
                  </button>
                  <button
                    id="sim-btn-rain"
                    onClick={() => setSimulationMode("rain")}
                    className={`py-1.5 px-2 text-[11px] font-semibold rounded-xl transition-all flex flex-col items-center gap-1 ${
                      simulationMode === "rain"
                        ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30 font-bold"
                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <CloudRain className="w-3.5 h-3.5" />
                    <span>Hujan</span>
                  </button>
                  <button
                    id="sim-btn-drought"
                    onClick={() => setSimulationMode("drought")}
                    className={`py-1.5 px-2 text-[11px] font-semibold rounded-xl transition-all flex flex-col items-center gap-1 ${
                      simulationMode === "drought"
                        ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30 font-bold"
                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Kering</span>
                  </button>
                  <button
                    id="sim-btn-harvest"
                    onClick={() => setSimulationMode("harvest")}
                    className={`py-1.5 px-2 text-[11px] font-semibold rounded-xl transition-all flex flex-col items-center gap-1 ${
                      simulationMode === "harvest"
                        ? "bg-purple-500 text-white shadow-lg shadow-purple-500/30 font-bold"
                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Leaf className="w-3.5 h-3.5" />
                    <span>Panen</span>
                  </button>
                </div>
              </div>

              {/* Telemetry Sensor Metrics Grid with Frosted Glass Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-blue-400" /> Kelembaban
                    </span>
                  </div>
                  <div className="text-xl font-bold text-white flex items-baseline gap-1">
                    {currentSim.soilMoisture}
                    <span className="text-[10px] text-gray-400 font-normal">30cm</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]"
                      style={{ width: currentSim.soilMoisture }}
                    />
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Thermometer className="w-3.5 h-3.5 text-amber-400" /> Suhu Tanah
                    </span>
                  </div>
                  <div className="text-xl font-bold text-white flex items-baseline gap-1">
                    {currentSim.soilTemp}
                    <span className="text-[10px] text-green-400 font-normal">Aman</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                    <div className="h-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)] w-[65%]" />
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-green-400" /> Indeks NDVI
                    </span>
                  </div>
                  <div className="text-lg font-bold text-green-300">
                    {currentSim.ndvi}
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                    <div className="h-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)] w-[85%]" />
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-purple-400" /> Kematangan TBS
                    </span>
                  </div>
                  <div className="text-lg font-bold text-purple-300">
                    {currentSim.maturityRate}
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                    <div className="h-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.5)] w-[90%]" />
                  </div>
                </div>
              </div>

              {/* AI Automated Recommendation Box */}
              <div className="p-3.5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/15 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-green-300">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Rekomendasi Cerdas SawitAI:</span>
                </div>
                <p className="text-gray-300 text-[12px] leading-relaxed">
                  {currentSim.harvestAdvice}
                </p>
              </div>

              {/* Quick Interactive Button */}
              <button
                id="hero-live-demo-btn"
                onClick={onExploreDashboard}
                className="w-full py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-full border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Activity className="w-3.5 h-3.5 text-green-400" />
                Lihat Detail 4 Blok Kebun di Dasbor →
              </button>
            </div>

            {/* Floating Glassmorphism Alert Badge */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 w-52 p-3.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl items-center gap-3 animate-bounce duration-1000">
              <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center shrink-0">
                <span className="text-yellow-400 text-xs font-bold">⚠️</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-white">Deteksi Sensor Tanah</p>
                <p className="text-[10px] text-gray-300">Kondisi Blok A-12 Prima</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
