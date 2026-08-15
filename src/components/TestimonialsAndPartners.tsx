import React from "react";
import { Star, Quote, Award, CheckCircle2, ShieldCheck } from "lucide-react";

export const TestimonialsAndPartners: React.FC = () => {
  const testimonials = [
    {
      name: "H. Sukirno",
      role: "Ketua KUD Sawit Makmur (640 Ha)",
      location: "Rokan Hulu, Riau",
      avatar: "👨‍🌾",
      text: "Dulu sering kena potongan fraksi mentah di PKS hingga 12%. Sejak anggota KUD memakai sistem computer vision SawitAI untuk cek brondolan, potongan fraksi mentah turun jadi 0.4% dan rendemen CPO kami naik rata-rata 24.1%.",
      metric: "Penalti PKS Turun 95%",
    },
    {
      name: "Ir. Dian Pratama",
      role: "Senior Estate Manager",
      location: "Kotawaringin Barat, Kalteng",
      avatar: "👨‍💼",
      text: "Sensor kelembapan tanah dan NDVI SawitAI sangat membantu efisiensi tebar pupuk NPK. Kami menghemat lebih dari Rp 420 juta biaya pupuk tahun ini karena tidak ada lagi pupuk yang hanyut tersapu limpasan hujan.",
      metric: "Hemat Rp 420 Juta Pupuk",
    },
    {
      name: "Bapak Zainuddin",
      role: "Petani Sawit Swadaya (14 Ha)",
      location: "Labuhanbatu, Sumut",
      avatar: "👳‍♂️",
      text: "Saya gaptek, tapi pakai WhatsApp Bot SawitAI gampang sekali. Tinggal foto daun yang bercak kuning, langsung dikasih tahu dosis pupuknya. Panen saya naik dari 18 ton jadi 23 ton per hektar.",
      metric: "+28% Hasil Panen/Ha",
    },
  ];

  const partners = [
    "Asosiasi Petani Kelapa Sawit (APKASINDO)",
    "Pusat Penelitian Kelapa Sawit (PPKS Standard)",
    "Koperasi Unit Desa (KUD) Mandiri",
    "Gabungan Pengusaha Kelapa Sawit Indonesia (GAPKI)",
    "Standar Sertifikasi RSPO & ISPO",
  ];

  return (
    <section className="py-20 md:py-28 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-green-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Award className="w-3.5 h-3.5 text-green-400" />
            TESTIMONI & DAMPAK NYATA
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Dipercaya Petani Swadaya hingga{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
              Pengelola Perkebunan
            </span>
          </h2>
          <p className="text-base text-gray-300">
            Membuktikan bahwa teknologi analitik berbasis data dan IoT dapat diakses dengan mudah untuk kemakmuran petani sawit Indonesia.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-7 border border-white/10 flex flex-col justify-between space-y-5 hover:bg-white/10 hover:border-white/20 transition-all shadow-2xl group"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex text-yellow-400 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-green-300 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                    {t.metric}
                  </span>
                </div>
                <p className="text-xs text-gray-200 leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-2xl border border-white/20 shadow-md">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-xs text-white">{t.name}</div>
                  <div className="text-[11px] text-green-400 font-medium">{t.role}</div>
                  <div className="text-[10px] text-gray-400">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ecosystem & Partner Badges */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/10 text-center space-y-5 shadow-2xl">
          <div className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
            Mendukung Prinsip Keberlanjutan & Standarisasi Sawit Indonesia
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs text-gray-200">
            {partners.map((partner, pIdx) => (
              <div
                key={pIdx}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/15 shadow-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                <span>{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
