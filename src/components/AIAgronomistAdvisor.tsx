import React, { useState } from "react";
import {
  Sparkles,
  Bot,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sprout,
  ShieldCheck,
  TrendingUp,
  Leaf,
  Layers,
  HelpCircle,
  Camera,
} from "lucide-react";
import { AIDiagnosisResponse, PlantationBlock } from "../types";
import { PRESET_DIAGNOSIS_CASES } from "../data/mockPlantationData";

interface AIAgronomistAdvisorProps {
  initialBlock?: PlantationBlock | null;
}

export const AIAgronomistAdvisor: React.FC<AIAgronomistAdvisorProps> = ({
  initialBlock,
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>("deficiency-mg");
  const [promptQuery, setPromptQuery] = useState<string>("");
  const [blockName, setBlockName] = useState<string>(initialBlock?.name || "Blok A1 Riau");
  const [treeAge, setTreeAge] = useState<number>(initialBlock?.plantedYear ? 2026 - initialBlock.plantedYear : 8);
  const [soilType, setSoilType] = useState<string>(initialBlock?.soilType || "Mineral Lempung Berpasir");
  const [soilMoisture, setSoilMoisture] = useState<string>(initialBlock?.sensor?.soilMoisture30cm ? `${initialBlock.sensor.soilMoisture30cm}%` : "58%");
  const [symptoms, setSymptoms] = useState<string>("Daun pelepah tua mulai menguning jingga, tulang daun masih hijau.");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [diagnosisResult, setDiagnosisResult] = useState<AIDiagnosisResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSelectPresetCase = (presetId: string) => {
    setSelectedCaseId(presetId);
    const preset = PRESET_DIAGNOSIS_CASES.find((c) => c.id === presetId);
    if (preset) {
      setSymptoms(preset.symptom);
      setTreeAge(preset.treeAge);
      setSoilType(preset.soilType);
      setPromptQuery(`Bagaimana rekomendasi penanganan dan pemupukan untuk: ${preset.title}?`);
    }
  };

  const handleRunDiagnosis = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/sawit-ai/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptQuery || "Rekomendasi pemupukan dan optimalisasi panen",
          symptoms,
          blockName,
          treeAge,
          soilType,
          soilMoisture,
        }),
      });

      const data = await res.json();
      if (data.success && data.diagnosis) {
        setDiagnosisResult(data.diagnosis);
      } else {
        setErrorMsg(data.error || "Gagal mendapatkan respon AI.");
      }
    } catch (err: any) {
      setErrorMsg("Koneksi gagal. Memuat diagnosa standar agronomi...");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="agronomist"
      className="py-20 md:py-28 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-yellow-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            KONSULTASI AGRONOMIST AI SAWIT
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Asisten Cerdas Agronomi &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
              Diagnosa Lahan
            </span>
          </h2>
          <p className="text-base text-gray-300">
            Dapatkan saran pemupukan presisi, identifikasi defisiensi hara daun, dan strategi peningkatan rendemen minyak berstandar agronomist profesional kelapa sawit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form & Case Presets */}
          <div className="lg:col-span-6 bg-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6 shadow-2xl">
            {/* Presets Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
                Pilih Contoh Kasus Perkebunan:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PRESET_DIAGNOSIS_CASES.map((preset) => {
                  const isSelected = selectedCaseId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      id={`preset-btn-${preset.id}`}
                      onClick={() => handleSelectPresetCase(preset.id)}
                      className={`p-3.5 rounded-2xl text-left border text-xs transition-all backdrop-blur-md ${
                        isSelected
                          ? "bg-white/20 border-green-400/60 text-white ring-1 ring-green-400/50 shadow-lg"
                          : "bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      <div className="font-bold text-white mb-1 line-clamp-1">
                        {preset.title}
                      </div>
                      <div className="text-[11px] text-gray-400 line-clamp-2">
                        {preset.suspect}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="space-y-4 pt-2 border-t border-white/10 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1.5">
                    Nama / Lokasi Blok:
                  </label>
                  <input
                    type="text"
                    value={blockName}
                    onChange={(e) => setBlockName(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                    placeholder="Contoh: Blok A2 Riau"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1.5">
                    Usia Tanaman Sawit:
                  </label>
                  <select
                    value={treeAge}
                    onChange={(e) => setTreeAge(Number(e.target.value))}
                    className="w-full bg-[#08281b] border border-white/15 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                  >
                    <option value={3}>3-4 Tahun (TBM / Tanaman Belum Menghasilkan)</option>
                    <option value={7}>5-8 Tahun (TM Muda / Prima)</option>
                    <option value={12}>9-15 Tahun (TM Dewasa / Puncak Produksi)</option>
                    <option value={20}>&gt;16 Tahun (TM Tua)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1.5">
                    Jenis Tanah / Topografi:
                  </label>
                  <select
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full bg-[#08281b] border border-white/15 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                  >
                    <option value="Mineral Lempung Liat">Tanah Mineral / Ultisol</option>
                    <option value="Tanah Berpasir / Podsolik">Tanah Berpasir / Spodosol</option>
                    <option value="Gambut Dangkal (<1.5m)">Lahan Gambut Dangkal</option>
                    <option value="Gambut Dalam (>2m)">Lahan Gambut Dalam</option>
                    <option value="Lahan Berbukit / Terasering">Lahan Berbukit (Terasering)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1.5">
                    Status Kelembapan Tanah (Sensor):
                  </label>
                  <input
                    type="text"
                    value={soilMoisture}
                    onChange={(e) => setSoilMoisture(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                    placeholder="Misal: 58% (Normal)"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1.5">
                  Gejala Daun / Masalah / Kondisi Buah:
                </label>
                <textarea
                  rows={2}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                  placeholder="Jelaskan warna daun, kondisi pelepah, atau masalah buah..."
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1.5">
                  Pertanyaan Tambahan untuk AI Agronomist (Opsional):
                </label>
                <input
                  type="text"
                  value={promptQuery}
                  onChange={(e) => setPromptQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                  placeholder="Misal: Berapa dosis pupuk NPK dan Kieserite per pokok?"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="submit-diagnosis-btn"
              type="button"
              disabled={isLoading}
              onClick={handleRunDiagnosis}
              className="w-full py-3.5 bg-green-500 hover:bg-green-400 disabled:opacity-50 text-black font-bold rounded-full shadow-lg shadow-green-500/25 transition-all flex items-center justify-center gap-2 text-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>Menganalisis Parameter Agronomi dengan AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Dapatkan Diagnosa & Dosis Pupuk AI</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: AI Output Card */}
          <div className="lg:col-span-6 space-y-4">
            {errorMsg && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-200 text-xs flex items-start gap-2.5 backdrop-blur-md">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {!diagnosisResult && !isLoading && (
              <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 border border-white/10 text-center space-y-4 shadow-2xl">
                <div className="w-14 h-14 bg-white/10 rounded-2xl border border-white/20 mx-auto flex items-center justify-center backdrop-blur-md shadow-lg">
                  <Bot className="w-7 h-7 text-green-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">
                    Siap Memberikan Rekomendasi Agronomi
                  </h4>
                  <p className="text-xs text-gray-300 max-w-sm mx-auto">
                    Pilih salah satu contoh kasus atau masukkan kondisi kebun Anda di sebelah kiri untuk menghasilkan rencana aksi presisi.
                  </p>
                </div>
                <button
                  onClick={handleRunDiagnosis}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/15 text-xs font-semibold text-green-300 rounded-full border border-white/20 backdrop-blur-md transition-all shadow-sm"
                >
                  Jalankan Contoh Analisis Sekarang →
                </button>
              </div>
            )}

            {isLoading && (
              <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-10 border border-green-400/30 text-center space-y-4 animate-pulse shadow-2xl">
                <Loader2 className="w-8 h-8 text-green-400 animate-spin mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white">
                    Mengkalkulasi Kebutuhan Hara & Rotasi Panen...
                  </h4>
                  <p className="text-xs text-gray-300">
                    Memadukan data sensor IoT, jenis tanah, dan pedoman pemupukan PPKS.
                  </p>
                </div>
              </div>
            )}

            {diagnosisResult && !isLoading && (
              <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5 shadow-2xl animate-in fade-in">
                {/* Title & Summary */}
                <div className="border-b border-white/10 pb-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-green-400 font-bold">
                      Hasil Analisis SawitAI Agronomist
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {diagnosisResult.title}
                  </h3>
                  <p className="text-xs text-gray-200 leading-relaxed">
                    {diagnosisResult.summary}
                  </p>
                </div>

                {/* Efficiency Projection Badges */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10">
                    <div className="text-gray-400 text-[10px]">Potensi Kenaikan Hasil</div>
                    <div className="font-bold text-green-400 text-sm mt-0.5">
                      {diagnosisResult.efficiencyMetrics.potentialYieldGain}
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10">
                    <div className="text-gray-400 text-[10px]">Efisiensi Pupuk</div>
                    <div className="font-bold text-teal-300 text-sm mt-0.5">
                      {diagnosisResult.efficiencyMetrics.fertilizerSavings}
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10">
                    <div className="text-gray-400 text-[10px]">Skor Mutu CPO</div>
                    <div className="font-bold text-yellow-400 text-sm mt-0.5">
                      {diagnosisResult.efficiencyMetrics.cpoQualityScore}
                    </div>
                  </div>
                </div>

                {/* Detected Issues & Prescriptions */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                    Temuan & Rekomendasi Tindakan:
                  </h4>
                  {diagnosisResult.issuesDetected.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{item.issue}</span>
                        <span
                          className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold backdrop-blur-md ${
                            item.severity === "Tinggi"
                              ? "bg-red-500/20 text-red-300 border border-red-500/30"
                              : item.severity === "Sedang"
                              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                              : "bg-green-500/20 text-green-300 border border-green-500/30"
                          }`}
                        >
                          Tingkat: {item.severity}
                        </span>
                      </div>
                      <div className="text-gray-400 text-[11px]">
                        <strong className="text-gray-200">Penyebab:</strong> {item.cause}
                      </div>
                      <div className="text-green-300 bg-green-500/10 p-2.5 rounded-xl border border-green-500/20 text-[11px] leading-relaxed">
                        <strong className="text-green-400">Solusi:</strong> {item.action}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Step-by-step Action Plan */}
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                    Rencana Aksi Mandor Lapangan:
                  </h4>
                  <div className="space-y-2">
                    {diagnosisResult.actionPlan.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2.5 text-xs text-gray-200">
                        <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
