import React from "react";
import { Sprout, Phone, Mail, MapPin, MessageCircle, Heart, ShieldCheck } from "lucide-react";

interface FooterProps {
  onNavigateTo: (sectionId: string) => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateTo,
  onOpenConsultation,
}) => {
  return (
    <footer className="relative text-gray-300 border-t border-white/10 pt-16 pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top CTA Banner */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-10 mb-16 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-2 text-left">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
              Siap Meningkatkan Hasil Panen Sawit Anda?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Bergabunglah dengan ratusan petani dan koperasi kelapa sawit yang telah beralih ke analitik data cerdas dan pemantauan lahan real-time.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="px-7 py-3.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full shadow-lg shadow-green-500/25 transition-all text-xs"
            >
              Mulai Uji Coba Gratis Sekarang →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-green-500 flex items-center justify-center text-black font-bold shadow-md shadow-green-500/20">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-wide">
                Sawit<span className="text-green-400">AI</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed text-xs">
              Platform kecerdasan buatan dan IoT terdepan untuk efisiensi perkebunan kelapa sawit, kesehatan tanah, dan optimasi logistik panen di Indonesia.
            </p>
            <div className="flex items-center gap-2 text-green-400 text-[11px] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Standar Keberlanjutan & Presisi</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigateTo("hero")}
                  className="hover:text-green-400 transition-colors text-gray-400 hover:text-white"
                >
                  Beranda & Telemetri
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTo("features")}
                  className="hover:text-green-400 transition-colors text-gray-400 hover:text-white"
                >
                  Fitur AI & IoT Lahan
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTo("dashboard")}
                  className="hover:text-green-400 transition-colors text-gray-400 hover:text-white"
                >
                  Dasbor Manajemen Panen
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTo("agronomist")}
                  className="hover:text-green-400 transition-colors text-gray-400 hover:text-white"
                >
                  Konsultasi Agronomist AI
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTo("calculator")}
                  className="hover:text-green-400 transition-colors text-gray-400 hover:text-white"
                >
                  Kalkulator ROI Perkebunan
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Layanan Petani */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Layanan & Kompatibilitas
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>• Sensor Telemetri NPK & Kelembapan LoRaWAN</li>
              <li>• Computer Vision Kematangan TBS (Fraksi 0-5)</li>
              <li>• Integrasi Bot WhatsApp & Notifikasi SMS</li>
              <li>• Manajemen Armada Truk & Pengurangan Restan</li>
              <li>• Sertifikasi ISPO & RSPO Data Compliance</li>
            </ul>
          </div>

          {/* Col 4: Kontak & Kantor */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Kontak & Bantuan Petani
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <span>Pusat Layanan AgriTech Sawit, Pekanbaru, Riau & Pontianak, Kalbar</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-400 shrink-0" />
                <span>Hotline Petani: +62 811-7890-SAWIT</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <span>WhatsApp Bot: +62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-400 shrink-0" />
                <span>kontak@sawitai.id</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-gray-400 text-[11px] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            © {new Date().getFullYear()} SawitAI Indonesia. Hak Cipta Dilindungi. Solusi AI & IoT Perkebunan Sawit Modern.
          </div>
          <div className="flex items-center gap-1">
            <span>Didedikasikan untuk kemajuan petani kelapa sawit Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
