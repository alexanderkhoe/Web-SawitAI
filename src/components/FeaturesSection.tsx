import React, { useState } from "react";
import {
  BrainCircuit,
  Radio,
  BarChart4,
  Smartphone,
  CheckCircle2,
  ScanEye,
  Droplets,
  CalendarCheck,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Zap,
  ArrowRight,
} from "lucide-react";

interface FeaturesSectionProps {
  onOpenDashboard: () => void;
  onOpenAgronomist: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onOpenDashboard,
  onOpenAgronomist,
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const pillars = [
    {
      id: "ai-analytics",
      icon: BrainCircuit,
      color: "emerald",
      badge: "Pilar 1: AI & Computer Vision",
      title: "Analitik Data & Deteksi Kematangan TBS Berbasis AI",
      tagline: "Memaksimalkan Oil Extraction Rate (OER) dengan klasifikasi tandan buah otomatis.",
      description:
        "Algoritma machine learning SawitAI menganalisis citra drone, foto ponsel petani, dan riwayat kanopi untuk mengukur indeks kematangan buah secara akurat hingga 98.4%. Petani tidak lagi memanen buah mentah atau membiarkan buah restan membusuk di piringan.",
      benefits: [
        "Klasifikasi 4 tingkat kematangan: Mentah, Mengkal, Matang Sempurna, dan Lewat Matang.",
        "Estimasi rendemen minyak sawit (OER) sebelum proses panen dimulai.",
        "Deteksi dini gejala defisiensi nutrisi makro (N, P, K, Mg, B) dari foto daun.",
        "Pencegahan lonjakan asam lemak bebas (FFA) dengan rekomendasi potong buah presisi.",
      ],
      interactiveAction: "Coba Analisis AI",
      actionHandler: onOpenAgronomist,
    },
    {
      id: "iot-monitoring",
      icon: Radio,
      color: "blue",
      badge: "Pilar 2: Pemantauan IoT Lahan",
      title: "Telemetri Kondisi Lahan 24/7 Real-Time",
      tagline: "Sensor tanah nirkabel dan pantauan satelit multispektral dalam satu genggaman.",
      description:
        "Node sensor IoT SawitAI ditanam di berbagai titik kedalaman tanah (30cm & 60cm) untuk mengukur kelembapan mikro, konduktivitas hara, suhu, serta pH tanah. Data terintegrasi dengan citra satelit NDVI untuk mendeteksi anomali kanopi dan kekeringan secara seketika.",
      benefits: [
        "Monitoring kelembapan zona perakaran untuk pencegahan kekeringan dan genangan.",
        "Sensor pH presisi tinggi untuk memandu pengapuran Dolomit pada lahan gambut/masam.",
        "Stasiun cuaca mikro dengan peringatan dini hujan lokal & risiko kilat/kebakaran.",
        "Baterai berdaya tahan 3+ tahun dengan panel surya mandiri dan jaringan LoRaWAN hemat energi.",
      ],
      interactiveAction: "Lihat Telemetri Lahan",
      actionHandler: onOpenDashboard,
    },
    {
      id: "harvest-dashboard",
      icon: BarChart4,
      color: "amber",
      badge: "Pilar 3: Manajemen Panen",
      title: "Dasbor Intuitif Manajemen Panen & Logistik",
      tagline: "Optimasi alokasi tenaga pemanen, rotasi blok, dan jadwal truk angkut ke PKS.",
      description:
        "Kelola seluruh rantai operasional kebun dari satu layar yang ramah pengguna. Dasbor menyajikan peta blok interaktif, kalkulasi estimasi tonase per afdeling, dan penugasan mandor secara terstruktur tanpa lembar kertas yang mudah hilang.",
      benefits: [
        "Peta interaktif kondisi blok (Heatmap NDVI, kesiapan panen, dan riwayat pemupukan).",
        "Jadwal rotasi potong buah otomatis berinterval 7-10 hari sesuai kapasitas kebun.",
        "Kalkulasi armada angkut untuk memastikan TBS tiba di PKS < 24 jam.",
        "Laporan ekspor otomatis untuk pembukuan koperasi tani maupun manajemen perkebunan.",
      ],
      interactiveAction: "Buka Dasbor Panen",
      actionHandler: onOpenDashboard,
    },
    {
      id: "farmer-access",
      icon: Smartphone,
      color: "teal",
      badge: "Pilar 4: Aksesibilitas Petani",
      title: "Mudah Diakses Petani: Dari WhatsApp hingga Aplikasi Ringan",
      tagline: "Dirancang khusus untuk kondisi lapangan dengan sinyal terbatas dan bahasa sederhana.",
      description:
        "Kami memahami tantangan konektivitas di pedalaman kebun. SawitAI menyediakan integrasi bot WhatsApp sederhana, notifikasi SMS untuk peringatan cuaca, serta aplikasi offline-first yang tetap bekerja meski tanpa sinyal internet aktif.",
      benefits: [
        "Cukup kirim foto kondisi sawit via WhatsApp, bot AI langsung membalas solusinya.",
        "Aplikasi ringan (< 15MB) tanpa memberatkan smartphone petani.",
        "Tersedia panduan audio / suara dalam Bahasa Indonesia yang mudah dipahami.",
        "Sinkronisasi data otomatis saat ponsel kembali mendapatkan jangkauan sinyal.",
      ],
      interactiveAction: "Pelajari Akses Petani",
      actionHandler: () => {
        const el = document.getElementById("accessibility");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  const currentPillar = pillars[activeTab];

  return (
    <section id="features" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-green-300 text-xs font-bold tracking-wider uppercase backdrop-blur-md">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            FITUR UTAMA SAWITAI
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Fondasi Teknologi Cerdas untuk{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
              Efisiensi & Produktivitas
            </span> Kebun
          </h2>
          <p className="text-base text-gray-300">
            Kombinasi sensor IoT telemetri nirkabel, model computer vision AI, dan manajemen logistik terpadu untuk hasil panen optimal serta biaya operasional minimal.
          </p>
        </div>

        {/* 4 Pillars Navigation Bar with Frosted Glass Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const isActive = activeTab === index;
            return (
              <button
                key={pillar.id}
                id={`feature-tab-${pillar.id}`}
                onClick={() => setActiveTab(index)}
                className={`p-4 rounded-2xl text-left transition-all border flex flex-col gap-3 relative backdrop-blur-xl ${
                  isActive
                    ? "bg-white/15 border-green-400/60 shadow-xl shadow-green-500/10 ring-1 ring-green-400/40 text-white"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform ${
                      isActive
                        ? "bg-green-500 text-black font-bold shadow-lg shadow-green-500/30 scale-105"
                        : "bg-white/5 text-gray-300 border border-white/10"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full backdrop-blur-md ${
                      isActive
                        ? "bg-white/20 text-green-300 border border-white/20"
                        : "bg-white/5 text-gray-400 border border-white/5"
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>
                <div>
                  <h3
                    className={`text-sm font-bold leading-snug line-clamp-1 ${
                      isActive ? "text-white" : "text-gray-200"
                    }`}
                  >
                    {pillar.title.split("&")[0]}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                    {pillar.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Feature Deep Dive Showcase Card */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Description & Value points */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-green-300 bg-white/10 px-3.5 py-1 rounded-full border border-white/20 backdrop-blur-md">
                  {currentPillar.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {currentPillar.title}
                </h3>
                <p className="text-sm font-medium text-green-400">
                  {currentPillar.tagline}
                </p>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                {currentPillar.description}
              </p>

              {/* Benefit Checklist */}
              <div className="space-y-2.5 pt-2">
                {currentPillar.benefits.map((benefit, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  id="feature-action-btn"
                  onClick={currentPillar.actionHandler}
                  className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full text-xs shadow-lg shadow-green-500/20 transition-all"
                >
                  <span>{currentPillar.interactiveAction}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-black" />
                </button>
              </div>
            </div>

            {/* Right Visual / Graphic Representation */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                <span className="font-semibold text-gray-200 flex items-center gap-1.5">
                  <ScanEye className="w-4 h-4 text-green-400" />
                  Live Preview Sistem
                </span>
                <span className="text-green-400 font-mono text-[11px] font-bold">STATUS: AKTIF</span>
              </div>

              {activeTab === 0 && (
                <div className="space-y-3">
                  <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">Hasil Scan Kamera TBS (Tandan Buah Segar):</div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm">Fraksi 2 (Matang Optimal)</span>
                      <span className="text-xs text-green-300 bg-green-500/20 px-2.5 py-0.5 rounded-full border border-green-500/30 font-bold">
                        Skor: 98.2%
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 mt-1">Brondolan lepas 8 butir di piringan. Siap potong tanpa penalti pabrik.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10">
                      <div className="text-gray-400 text-[11px]">Estimasi Rendemen CPO</div>
                      <div className="text-base font-bold text-green-400">23.8% (Tinggi)</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10">
                      <div className="text-gray-400 text-[11px]">Asam Lemak (FFA)</div>
                      <div className="text-base font-bold text-yellow-400">1.6% (Prima)</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="space-y-3">
                  <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-xl border border-white/10 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-300">Kelembapan Tanah 30cm:</span>
                      <span className="font-bold text-green-400">58% (Ideal)</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)] h-full w-[58%]" />
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-xl border border-white/10 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-300">pH Tanah (Kedalaman 50cm):</span>
                      <span className="font-bold text-teal-300">5.6 (Kondusif)</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.5)] h-full w-[56%]" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 2 && (
                <div className="space-y-3 text-xs">
                  <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-xl border border-white/10 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-white">Rotasi Panen 8 Hari</div>
                      <div className="text-gray-400 text-[11px]">Afdeling Riau Utara (3330 Pokok)</div>
                    </div>
                    <span className="text-green-400 font-bold text-sm">42.8 Ton</span>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-xl border border-white/10 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-white">Alokasi Truk Dump</div>
                      <div className="text-gray-400 text-[11px]">5 Armada Tersedia ke PKS</div>
                    </div>
                    <span className="text-amber-400 font-bold text-sm">100% Siap</span>
                  </div>
                </div>
              )}

              {activeTab === 3 && (
                <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-xl border border-white/10 space-y-2.5 text-xs font-mono">
                  <div className="text-green-400 font-bold flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-green-400" /> WhatsApp Bot SawitAI:
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-lg text-gray-200 text-[11px] leading-relaxed border border-white/5">
                    💬 Petani: "Pak Mandor, daun di Blok 3 ujung agak menguning, pupuk apa ya?"
                  </div>
                  <div className="bg-green-500/10 p-2.5 rounded-lg text-green-300 text-[11px] leading-relaxed border border-green-500/20">
                    🤖 SawitAI: "Berdasarkan sensor hara Blok 3, ini defisiensi Magnesium. Taburkan Kieserite 1.5 kg/pokok saat tanah lembap besok lusa."
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
