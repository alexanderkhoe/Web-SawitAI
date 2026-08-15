import React, { useState } from "react";
import { Calculator, TrendingUp, DollarSign, Sprout, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export const HarvestCalculator: React.FC = () => {
  const [landAreaHa, setLandAreaHa] = useState<number>(25);
  const [currentYieldPerHa, setCurrentYieldPerHa] = useState<number>(20); // Ton/Ha/Tahun
  const [tbsPricePerKg, setTbsPricePerKg] = useState<number>(2650); // Rp/kg
  const [fertilizerCostPerHaMonth, setFertilizerCostPerHaMonth] = useState<number>(1850000); // Rp/Ha/bln

  // Calculations
  const currentTotalTonnageYear = landAreaHa * currentYieldPerHa;
  const currentAnnualRevenue = currentTotalTonnageYear * 1000 * tbsPricePerKg;

  // With SawitAI: +22% yield gain, 28% fertilizer savings, 0% restan fruit loss penalty
  const yieldGainPercent = 0.22;
  const additionalTonnageYear = currentTotalTonnageYear * yieldGainPercent;
  const additionalRevenueYear = additionalTonnageYear * 1000 * tbsPricePerKg;

  const currentAnnualFertilizerCost = landAreaHa * fertilizerCostPerHaMonth * 12;
  const annualFertilizerSavings = currentAnnualFertilizerCost * 0.28;

  const totalAnnualBenefit = additionalRevenueYear + annualFertilizerSavings;

  const formatCurrency = (val: number) => {
    if (val >= 1000000000) {
      return `Rp ${(val / 1000000000).toFixed(2)} Miliar`;
    }
    return `Rp ${(val / 1000000).toFixed(1)} Juta`;
  };

  return (
    <section id="calculator" className="py-20 md:py-28 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-green-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Calculator className="w-3.5 h-3.5 text-green-400" />
            KALKULATOR ROI & EFISIENSI KEBUN
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Hitung Estimasi Kenaikan{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
              Keuntungan Perkebunan
            </span> Anda
          </h2>
          <p className="text-base text-gray-300">
            Kombinasi pemupukan presisi berbasis sensor IoT dan jadwal potong buah tepat waktu menaikkan margin laba bersih perkebunan secara signifikan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Sliders Input Column */}
          <div className="lg:col-span-6 bg-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6 shadow-2xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sprout className="w-5 h-5 text-green-400" />
              Parameter Kebun Sawit Saat Ini
            </h3>

            {/* Slider 1: Luas Lahan */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300 font-semibold">Luas Lahan Kebun:</span>
                <span className="font-bold text-green-400 text-sm">{landAreaHa} Hektar</span>
              </div>
              <input
                type="range"
                min={2}
                max={250}
                step={1}
                value={landAreaHa}
                onChange={(e) => setLandAreaHa(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-green-400"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>2 Ha (Petani Mandiri)</span>
                <span>50 Ha</span>
                <span>250 Ha (Estate)</span>
              </div>
            </div>

            {/* Slider 2: Hasil Saat Ini */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300 font-semibold">Produktivitas Saat Ini (Ton TBS/Ha/Tahun):</span>
                <span className="font-bold text-white text-sm">{currentYieldPerHa} Ton/Ha</span>
              </div>
              <input
                type="range"
                min={12}
                max={32}
                step={1}
                value={currentYieldPerHa}
                onChange={(e) => setCurrentYieldPerHa(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-green-400"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>12 Ton (Rendah)</span>
                <span>20 Ton (Rata-rata Nasional)</span>
                <span>32 Ton (Unggul)</span>
              </div>
            </div>

            {/* Slider 3: Harga TBS */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300 font-semibold">Estimasi Harga TBS Pasar:</span>
                <span className="font-bold text-yellow-400 text-sm">Rp {tbsPricePerKg.toLocaleString()}/kg</span>
              </div>
              <input
                type="range"
                min={1800}
                max={3600}
                step={50}
                value={tbsPricePerKg}
                onChange={(e) => setTbsPricePerKg(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-400"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>Rp 1.800/kg</span>
                <span>Rp 2.650/kg</span>
                <span>Rp 3.600/kg</span>
              </div>
            </div>

            {/* Slider 4: Biaya Pupuk */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300 font-semibold">Biaya Pupuk per Hektar / Bulan:</span>
                <span className="font-bold text-teal-300 text-sm">Rp {(fertilizerCostPerHaMonth / 1000).toFixed(0)} rb</span>
              </div>
              <input
                type="range"
                min={1000000}
                max={4000000}
                step={50000}
                value={fertilizerCostPerHaMonth}
                onChange={(e) => setFertilizerCostPerHaMonth(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal-400"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>Rp 1.0 Jt</span>
                <span>Rp 2.0 Jt</span>
                <span>Rp 4.0 Jt</span>
              </div>
            </div>
          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-6 bg-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6 shadow-2xl relative overflow-hidden">
            <div>
              <span className="text-xs font-bold text-green-400 uppercase tracking-wider">
                Proyeksi Tambahan Keuntungan Bersih
              </span>
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-1">
                {formatCurrency(totalAnnualBenefit)}
                <span className="text-xs text-gray-400 font-normal ml-2">/ tahun</span>
              </div>
              <p className="text-xs text-gray-300 mt-2">
                Estimasi ROI tercapai dalam waktu kurang dari <strong className="text-green-400">3.5 bulan</strong> implementasi.
              </p>
            </div>

            {/* Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-white/5 backdrop-blur-xl p-4 rounded-2xl border border-white/10 space-y-1">
                <div className="text-gray-300 flex items-center gap-1.5 font-medium">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  Kenaikan Hasil Tonase Panen
                </div>
                <div className="text-lg font-bold text-green-400">
                  +{additionalTonnageYear.toFixed(1)} Ton TBS
                </div>
                <div className="text-[11px] text-gray-400">
                  Nilai: {formatCurrency(additionalRevenueYear)}
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-4 rounded-2xl border border-white/10 space-y-1">
                <div className="text-gray-300 flex items-center gap-1.5 font-medium">
                  <DollarSign className="w-4 h-4 text-teal-300" />
                  Penghematan Anggaran Pupuk
                </div>
                <div className="text-lg font-bold text-teal-300">
                  Hemat 28%
                </div>
                <div className="text-[11px] text-gray-400">
                  Nilai: {formatCurrency(annualFertilizerSavings)} / thn
                </div>
              </div>
            </div>

            {/* Bullet Highlights */}
            <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs text-gray-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>Tanpa buah mentah yang dipotong dini berkat Computer Vision AI.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>Pengiriman ke PKS terjadwal &lt; 24 jam mencegah penalti kadar asam lemak (FFA).</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>Pupuk hanya ditebar saat ambang kelembapan tanah optimal sehingga serapan 100%.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
