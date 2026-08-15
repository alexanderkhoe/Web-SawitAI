import React, { useState } from "react";
import {
  PlantationBlock,
  HarvestLogistics,
} from "../types";
import {
  SAMPLE_BLOCKS,
  MOCK_HARVEST_LOGISTICS,
  YIELD_TREND_DATA,
  FRUIT_RIPENESS_DISTRIBUTION,
} from "../data/mockPlantationData";
import {
  Activity,
  Droplets,
  Thermometer,
  Layers,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Truck,
  Users,
  Sprout,
  RefreshCw,
  Sparkles,
  Download,
  Check,
  ChevronRight,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import confetti from "canvas-confetti";

interface InteractiveDashboardProps {
  onOpenAgronomistForBlock: (block: PlantationBlock) => void;
}

export const InteractiveDashboard: React.FC<InteractiveDashboardProps> = ({
  onOpenAgronomistForBlock,
}) => {
  const [selectedBlockId, setSelectedBlockId] = useState<string>("block-a1");
  const [activeViewTab, setActiveViewTab] = useState<"telemetry" | "yield" | "logistics">("telemetry");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [simulatedSuccess, setSimulatedSuccess] = useState(false);
  const [activeParcelIndex, setActiveParcelIndex] = useState<number | null>(4);

  const selectedBlock =
    SAMPLE_BLOCKS.find((b) => b.id === selectedBlockId) || SAMPLE_BLOCKS[0];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const handleRunLogisticsSimulation = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#10b981", "#f59e0b", "#3b82f6"],
    });
    setSimulatedSuccess(true);
    setTimeout(() => setSimulatedSuccess(false), 4000);
  };

  // Mock mini parcels inside the selected block for the interactive heatmap grid
  const miniParcels = Array.from({ length: 12 }, (_, i) => {
    const isHarvestReady = i % 3 === 0 || i === 4;
    const isMoistureHigh = i % 4 === 1;
    return {
      parcelId: `P-${i + 1}`,
      name: `Gawangan ${i * 4 + 1} - ${i * 4 + 4}`,
      trees: Math.floor(selectedBlock.treeCount / 12),
      ndvi: (0.75 + (i % 5) * 0.03).toFixed(2),
      moisture: Math.floor(selectedBlock.sensor.soilMoisture30cm + (i % 3) * 3 - 4),
      ripeness: Math.min(96, Math.max(55, selectedBlock.ripenessPercentage + (i % 4) * 4 - 6)),
      status: isHarvestReady ? "Siap Panen" : isMoistureHigh ? "Lembap" : "Optimal",
    };
  });

  return (
    <section
      id="dashboard"
      className="py-20 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title & Controls Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-green-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Activity className="w-3.5 h-3.5 text-green-400" />
              DASBOR MONITORING & MANAJEMEN PANEN
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Kontrol Terpadu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
                Kondisi Lahan & Logistik TBS
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
              Pilih blok perkebunan untuk memantau telemetri sensor IoT tanah, kesiapan panen otomatis, dan rekomendasi logistik harian.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="refresh-dashboard-btn"
              onClick={handleRefresh}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-white/5 hover:bg-white/10 text-white rounded-full border border-white/15 backdrop-blur-md transition-all shadow-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-green-400" : "text-gray-300"}`} />
              <span>{isRefreshing ? "Menyinkronkan..." : "Perbarui Data"}</span>
            </button>
            <button
              id="ask-ai-block-btn"
              onClick={() => onOpenAgronomistForBlock(selectedBlock)}
              className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold bg-green-500 hover:bg-green-400 text-black rounded-full shadow-lg shadow-green-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span>Analisis AI Blok Ini</span>
            </button>
          </div>
        </div>

        {/* Block Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {SAMPLE_BLOCKS.map((block) => {
            const isSelected = block.id === selectedBlockId;
            return (
              <button
                key={block.id}
                id={`block-select-btn-${block.code}`}
                onClick={() => setSelectedBlockId(block.id)}
                className={`p-4 rounded-2xl text-left border transition-all relative backdrop-blur-xl ${
                  isSelected
                    ? "bg-white/15 border-green-400/60 ring-1 ring-green-400/50 shadow-xl shadow-green-500/10"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-xs font-bold text-green-400">
                    {block.code}
                  </span>
                  <span
                    className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold backdrop-blur-md ${
                      block.status === "Siap Panen"
                        ? "bg-green-500/20 text-green-300 border border-green-500/30"
                        : block.status === "Perlu Perhatian"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    }`}
                  >
                    {block.status}
                  </span>
                </div>
                <div className="text-xs font-bold text-white truncate">{block.name}</div>
                <div className="flex items-center justify-between text-[11px] text-gray-300 mt-2">
                  <span>{block.areaHa} Hektar</span>
                  <span className="font-medium text-white">{block.treeCount} Pokok</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* View Switcher: Telemetri Sensor / Grafik Hasil Panen / Logistik & Pemanen */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-6 overflow-x-auto">
          <button
            id="tab-view-telemetry"
            onClick={() => setActiveViewTab("telemetry")}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all flex items-center gap-2 ${
              activeViewTab === "telemetry"
                ? "bg-green-500 text-black font-bold shadow-lg shadow-green-500/25"
                : "text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Telemetri & Peta Lahan</span>
          </button>

          <button
            id="tab-view-yield"
            onClick={() => setActiveViewTab("yield")}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all flex items-center gap-2 ${
              activeViewTab === "yield"
                ? "bg-green-500 text-black font-bold shadow-lg shadow-green-500/25"
                : "text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Analitik Hasil & Tren Panen</span>
          </button>

          <button
            id="tab-view-logistics"
            onClick={() => setActiveViewTab("logistics")}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all flex items-center gap-2 ${
              activeViewTab === "logistics"
                ? "bg-green-500 text-black font-bold shadow-lg shadow-green-500/25"
                : "text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md"
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Jadwal Panen & Logistik PKS</span>
          </button>
        </div>

        {/* View 1: Telemetry & Interactive Grid Map */}
        {activeViewTab === "telemetry" && (
          <div className="space-y-6">
            {/* Top Telemetry Gauges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="bg-white/5 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
                  <span className="flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-blue-400" /> Air 30cm
                  </span>
                  <span className="text-[10px] text-green-400 font-semibold">Normal</span>
                </div>
                <div className="text-xl font-bold text-white">
                  {selectedBlock.sensor.soilMoisture30cm}%
                </div>
                <div className="text-[10px] text-gray-400 mt-1">Target: 50-65%</div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]"
                    style={{ width: `${selectedBlock.sensor.soilMoisture30cm}%` }}
                  />
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
                  <span className="flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-cyan-400" /> Air 60cm
                  </span>
                  <span className="text-[10px] text-green-400 font-semibold">Subur</span>
                </div>
                <div className="text-xl font-bold text-white">
                  {selectedBlock.sensor.soilMoisture60cm}%
                </div>
                <div className="text-[10px] text-gray-400 mt-1">Zona Perakaran Utama</div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                    style={{ width: `${selectedBlock.sensor.soilMoisture60cm}%` }}
                  />
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
                  <span className="flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-amber-400" /> Suhu Tanah
                  </span>
                </div>
                <div className="text-xl font-bold text-white">
                  {selectedBlock.sensor.soilTemp}°C
                </div>
                <div className="text-[10px] text-gray-400 mt-1">Udara: {selectedBlock.sensor.ambientTemp}°C</div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)] w-[65%]" />
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-green-400" /> NDVI Satelit
                  </span>
                </div>
                <div className="text-xl font-bold text-green-400">
                  {selectedBlock.sensor.leafCanopyNdvi}
                </div>
                <div className="text-[10px] text-gray-400 mt-1">Kerapatan Kanopi Hijau</div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)] w-[82%]" />
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
                  <span className="flex items-center gap-1">
                    <Sprout className="w-3.5 h-3.5 text-teal-400" /> pH Tanah
                  </span>
                </div>
                <div className="text-xl font-bold text-white">
                  {selectedBlock.sensor.soilPh}
                </div>
                <div className="text-[10px] text-gray-400 mt-1">
                  {selectedBlock.sensor.soilPh < 5.0 ? "Agak Masam" : "Ideal (5.5-6.5)"}
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.5)] w-[58%]" />
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-purple-400" /> Siap Panen
                  </span>
                </div>
                <div className="text-xl font-bold text-purple-400">
                  {selectedBlock.ripenessPercentage}%
                </div>
                <div className="text-[10px] text-gray-400 mt-1">Est: {selectedBlock.estimatedYieldTons} Ton</div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.5)]"
                    style={{ width: `${selectedBlock.ripenessPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive Parcel Grid Map & Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Parcel Heatmap Grid */}
              <div className="lg:col-span-8 bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 space-y-5 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <span>Peta Interaktif Sub-Gawangan {selectedBlock.code}</span>
                      <span className="text-xs text-gray-400 font-normal">(12 Zona Pemantauan)</span>
                    </h3>
                    <p className="text-xs text-gray-300">
                      Klik salah satu zona untuk memeriksa telemetri pohon & tingkat kematangan buah per gawangan.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-gray-300">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-green-400" /> Siap Panen
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-amber-400" /> Lembap
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-gray-500" /> Optimal
                    </span>
                  </div>
                </div>

                {/* 12 Parcels Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {miniParcels.map((parcel, idx) => {
                    const isSelected = activeParcelIndex === idx;
                    return (
                      <button
                        key={parcel.parcelId}
                        onClick={() => setActiveParcelIndex(idx)}
                        className={`p-3.5 rounded-2xl text-left border transition-all relative backdrop-blur-md ${
                          isSelected
                            ? "bg-white/20 border-green-400 ring-2 ring-green-400/50 shadow-xl"
                            : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="font-bold text-white">{parcel.parcelId}</span>
                          <span
                            className={`w-2 h-2 rounded-full ${
                              parcel.status === "Siap Panen"
                                ? "bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]"
                                : parcel.status === "Lembap"
                                ? "bg-amber-400"
                                : "bg-gray-400"
                            }`}
                          />
                        </div>
                        <div className="text-[11px] text-gray-200 font-medium truncate">
                          {parcel.name}
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-gray-400 mt-2">
                          <span>NDVI: {parcel.ndvi}</span>
                          <span className="font-semibold text-green-400">{parcel.ripeness}%</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Alert Warnings in Block */}
                <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-gray-200 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    Catatan Telemetri Lapangan:
                  </div>
                  <div className="space-y-1">
                    {selectedBlock.alerts.map((alert, aIdx) => (
                      <div key={aIdx} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-green-400 text-xs">•</span>
                        <span>{alert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Selected Parcel Telemetry Details */}
              <div className="lg:col-span-4 bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 space-y-4 shadow-2xl">
                <div className="border-b border-white/10 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-green-400">
                    Inspeksi Zona Terpilih
                  </span>
                  <h4 className="text-base font-bold text-white">
                    {activeParcelIndex !== null
                      ? miniParcels[activeParcelIndex].name
                      : "Pilih Zona Gawangan"}
                  </h4>
                  <p className="text-xs text-gray-400">
                    {selectedBlock.name} • Varietas {selectedBlock.treeVariety}
                  </p>
                </div>

                {activeParcelIndex !== null && (
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-300">Estimasi Jumlah Pokok:</span>
                      <span className="font-bold text-white">
                        {miniParcels[activeParcelIndex].trees} Pokok Sawit
                      </span>
                    </div>

                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-300">Indeks Kematangan TBS:</span>
                      <span className="font-bold text-green-400">
                        {miniParcels[activeParcelIndex].ripeness}% (Siap Panen)
                      </span>
                    </div>

                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-300">Kelembapan Tanah:</span>
                      <span className="font-bold text-blue-400">
                        {miniParcels[activeParcelIndex].moisture}%
                      </span>
                    </div>

                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-300">Indeks Kanopi (NDVI):</span>
                      <span className="font-bold text-teal-300">
                        {miniParcels[activeParcelIndex].ndvi}
                      </span>
                    </div>

                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-300">Mandor Pengawas:</span>
                      <span className="font-bold text-white">{selectedBlock.assignedMandor}</span>
                    </div>

                    <div className="pt-3">
                      <button
                        onClick={() => onOpenAgronomistForBlock(selectedBlock)}
                        className="w-full py-2.5 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-full border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-1.5 text-xs shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                        Konsultasikan Dosis Pupuk Zona Ini →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* View 2: Yield Analytics & Visual Charts */}
        {activeViewTab === "yield" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Yield Trend Comparison Chart */}
              <div className="lg:col-span-8 bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-green-400" />
                      Tren Realisasi Panen: SawitAI vs Konvensional (Ton)
                    </h3>
                    <p className="text-xs text-gray-300">
                      Optimasi rotasi panen dan telemetri IoT menghasilkan kenaikan tonase konsisten +22%.
                    </p>
                  </div>
                </div>

                <div className="h-64 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={YIELD_TREND_DATA}>
                      <defs>
                        <linearGradient id="colorAI" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.5} />
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0.0} />
                        </linearGradient>
                        <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(6, 30, 20, 0.9)",
                          backdropFilter: "blur(16px)",
                          borderColor: "rgba(255, 255, 255, 0.15)",
                          borderRadius: "12px",
                          fontSize: "12px",
                          color: "#fff",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="realisasiAI"
                        name="Realisasi SawitAI"
                        stroke="#22c55e"
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#colorAI)"
                      />
                      <Area
                        type="monotone"
                        dataKey="target"
                        name="Target Base"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        fillOpacity={1}
                        fill="url(#colorTarget)"
                      />
                      <Area
                        type="monotone"
                        dataKey="konvensional"
                        name="Tanpa AI (Historis)"
                        stroke="#94a3b8"
                        strokeWidth={1.5}
                        fill="transparent"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Fruit Maturity Distribution Donut Chart */}
              <div className="lg:col-span-4 bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 space-y-4 shadow-2xl">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <PieChartIcon className="w-4 h-4 text-green-400" />
                    Distribusi Kematangan TBS
                  </h3>
                  <p className="text-xs text-gray-300">
                    Proporsi buah panen untuk menekan penalti buah mentah di PKS.
                  </p>
                </div>

                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={FRUIT_RIPENESS_DISTRIBUTION}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {FRUIT_RIPENESS_DISTRIBUTION.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(6, 30, 20, 0.9)",
                          backdropFilter: "blur(16px)",
                          borderColor: "rgba(255, 255, 255, 0.15)",
                          borderRadius: "12px",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2 pt-1 text-xs">
                  {FRUIT_RIPENESS_DISTRIBUTION.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-300">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-bold text-white">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View 3: Harvest Logistics & PKS Transport Planner */}
        {activeViewTab === "logistics" && (
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Truck className="w-5 h-5 text-green-400" />
                    Manajemen Rotasi & Armada Angkut TBS ke Pabrik (PKS)
                  </h3>
                  <p className="text-xs text-gray-300">
                    Pencegahan buah restan & optimasi utilisasi truk untuk menjaga kadar Asam Lemak Bebas (FFA) &lt; 2.0%.
                  </p>
                </div>

                <button
                  id="simulate-logistics-btn"
                  onClick={handleRunLogisticsSimulation}
                  className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full shadow-lg shadow-green-500/25 text-xs transition-all"
                >
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Jalankan Simulasi Rute & Pemanen</span>
                </button>
              </div>

              {simulatedSuccess && (
                <div className="bg-white/10 backdrop-blur-xl border border-green-400/40 p-4 rounded-2xl text-xs text-green-200 flex items-center gap-2.5 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                  <span>
                    Simulasi Berhasil: 5 unit truk 8-ton dan 14 tenaga pemanen dialokasikan ke Blok A1 untuk panen besok pagi pukul 06:30 WIB. Estimasi FFA terjaga di 1.6%.
                  </span>
                </div>
              )}

              {/* Logistics Schedule Table with Frosted Glass styling */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 text-gray-300 border-b border-white/10">
                      <th className="p-3.5">Jadwal Tanggal</th>
                      <th className="p-3.5">Target Blok</th>
                      <th className="p-3.5">Tenaga Pemanen</th>
                      <th className="p-3.5">Armada Truk</th>
                      <th className="p-3.5">Est. Tandan (TBS)</th>
                      <th className="p-3.5">Est. Tonase</th>
                      <th className="p-3.5">Rendemen (OER)</th>
                      <th className="p-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {MOCK_HARVEST_LOGISTICS.map((item, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-semibold text-white flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-green-400" />
                          {item.date}
                        </td>
                        <td className="p-3.5 font-mono text-green-400 font-bold">
                          {item.targetBlockId}
                        </td>
                        <td className="p-3.5 text-gray-300">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-gray-400" />
                            {item.harvestersCount} Orang
                          </span>
                        </td>
                        <td className="p-3.5 text-gray-300">
                          <span className="flex items-center gap-1">
                            <Truck className="w-3.5 h-3.5 text-gray-400" />
                            {item.trucksAssigned} Unit (8T)
                          </span>
                        </td>
                        <td className="p-3.5 font-medium text-gray-200">{item.estimatedBunches.toLocaleString()} TBS</td>
                        <td className="p-3.5 font-bold text-white">{item.estimatedTonnage} Ton</td>
                        <td className="p-3.5 text-green-400 font-bold">{item.expectedOER}%</td>
                        <td className="p-3.5">
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md ${
                              item.status === "Terjadwal"
                                ? "bg-green-500/20 text-green-300 border border-green-500/30"
                                : item.status === "Selesai"
                                ? "bg-white/10 text-gray-300 border border-white/10"
                                : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
