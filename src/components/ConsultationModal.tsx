import React, { useState } from "react";
import { X, CheckCircle2, Sparkles, Send, Phone, MapPin, Building, Sprout } from "lucide-react";
import confetti from "canvas-confetti";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [landArea, setLandArea] = useState("20");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 },
    });
    setSubmitted(true);
  };

  return (
    <div
      id="consultation-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in"
    >
      <div className="bg-[#051c13]/90 backdrop-blur-2xl border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl space-y-6 text-white">
        {/* Close Button */}
        <button
          id="close-consultation-modal"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-green-300 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                Uji Coba Demo & Pemasangan Sensor IoT
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Konsultasi & Uji Coba Gratis SawitAI
              </h3>
              <p className="text-xs text-gray-300">
                Tim agronomist & teknisi IoT kami siap membantu memetakan kebutuhan kebun Anda tanpa komitmen awal.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1.5">
                  Nama Lengkap / Nama KUD:
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi Santoso / KUD Sawit Makmur"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1.5">
                    No. WhatsApp Aktif:
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1.5">
                    Luas Lahan (Hektar):
                  </label>
                  <input
                    required
                    type="number"
                    value={landArea}
                    onChange={(e) => setLandArea(e.target.value)}
                    placeholder="Misal: 25"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1.5">
                  Lokasi Perkebunan (Kabupaten / Provinsi):
                </label>
                <input
                  required
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Contoh: Rokan Hulu, Riau atau Kotawaringin, Kalteng"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                />
              </div>

              <button
                type="submit"
                id="submit-consultation-btn"
                className="w-full py-3.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full shadow-lg shadow-green-500/25 transition-all text-xs flex items-center justify-center gap-2 mt-3"
              >
                <Send className="w-4 h-4 text-black" />
                <span>Kirim Permintaan Konsultasi & Jadwalkan Demo</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 bg-white/10 text-green-400 rounded-full flex items-center justify-center mx-auto border border-white/20 shadow-lg">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold text-white">
                Permintaan Berhasil Dikirim!
              </h3>
              <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
                Terima kasih Pak/Ibu <strong>{name}</strong>. Tim agronomist SawitAI akan menghubungi nomor WhatsApp <strong>{phone}</strong> dalam waktu maksimal 1x24 jam kerja.
              </p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 bg-white/10 hover:bg-white/15 text-xs font-semibold text-white rounded-full border border-white/20 backdrop-blur-md transition-all"
            >
              Tutup Jendela
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
