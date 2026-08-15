import React, { useState } from "react";
import {
  Smartphone,
  MessageCircle,
  WifiOff,
  BellRing,
  Volume2,
  CheckCheck,
  Send,
  Sparkles,
  Bot,
  User,
  ShieldCheck,
} from "lucide-react";

export const FarmerAccessibility: React.FC = () => {
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "farmer",
      text: "Halo SawitAI, di Blok 2 daun bawah pohon usia 7 tahun banyak yang menguning bercak cokelat. Kira-kira kenapa ya?",
      time: "08:14",
    },
    {
      sender: "bot",
      text: "Halo Pak Tani! Dari gejala tersebut, kemungkinan besar sawit mengalami defisiensi Magnesium (Mg) & Kalium karena pencucian air hujan. Rekomendasi: Berikan pupuk Kieserite 1.25 kg + MOP/KCl 1.5 kg per pokok secara merata di piringan bersih. Jangan memupuk saat tanah sedang tergenang ya pak.",
      time: "08:15",
    },
  ]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg = {
      sender: "farmer",
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setChatInput("");

    setTimeout(() => {
      let botReply = "Terima kasih infonya pak! Berdasarkan sensor tanah dan data cuaca terkini, kondisi kelembapan 62% sangat aman untuk aktivitas panen maupun pemupukan. Selalu pastikan buah dipotong saat brondolan jatuh minimal 5 butir ya pak.";
      if (newMsg.text.toLowerCase().includes("hujan") || newMsg.text.toLowerCase().includes("pupuk")) {
        botReply = "Untuk pemupukan pekan ini, sensor mendeteksi cuaca cerah 3 hari ke depan. Waktu terbaik adalah besok pagi pukul 07:00 - 10:00 WIB agar serapan hara maksimal!";
      } else if (newMsg.text.toLowerCase().includes("harga") || newMsg.text.toLowerCase().includes("tbs")) {
        botReply = "Harga TBS acuan pabrik hari ini tercatat Rp 2.680/kg untuk tanaman usia 10-20 tahun. Kualitas buah matang prima tanpa penalti!";
      }

      setChatMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: botReply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 800);
  };

  return (
    <section
      id="accessibility"
      className="py-20 md:py-28 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-teal-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Smartphone className="w-3.5 h-3.5 text-teal-300" />
            INKLUSI DIGITAL PERKEBUNAN
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Kemudahan Akses untuk{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-300">
              Petani & Pekerja Lapangan
            </span>
          </h2>
          <p className="text-base text-gray-300">
            Dibuat sesederhana mungkin agar dapat digunakan oleh siapa saja, di mana saja — bahkan di daerah terpencil tanpa koneksi internet cepat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 4 Accessibility Pillars */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex items-start gap-4 hover:bg-white/10 transition-all shadow-lg">
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-md">
                <MessageCircle className="w-5 h-5 text-green-400" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">
                  Integrasi Bot WhatsApp Tanpa Perlu Install Aplikasi Baru
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Petani cukup mengirim foto daun, foto tandan buah, atau rekaman suara lewat WhatsApp. Asisten AI langsung membalas dalam hitungan detik.
                </p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex items-start gap-4 hover:bg-white/10 transition-all shadow-lg">
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-md">
                <WifiOff className="w-5 h-5 text-blue-400" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">
                  Mode Offline-First di Pedalaman
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Catat tonase panen, mandor checklist, dan sensor offline di tengah gawangan. Data otomatis tersinkronisasi saat terhubung ke jaringan kantor/rumah.
                </p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex items-start gap-4 hover:bg-white/10 transition-all shadow-lg">
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-md">
                <BellRing className="w-5 h-5 text-yellow-400" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">
                  Notifikasi SMS & Suara untuk Cuaca Ekstrem
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Peringatan dini SMS otomatis bila sensor mendeteksi ancaman banjir atau hujan lebat yang berisiko mencuci pupuk yang baru ditebar.
                </p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex items-start gap-4 hover:bg-white/10 transition-all shadow-lg">
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-md">
                <Volume2 className="w-5 h-5 text-purple-400" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">
                  Panduan Audio Bahasa Indonesia & Daerah
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Fitur pembacaan suara cerdas (Voice Assistant) membantu petani lansia memahami anjuran agronomi tanpa perlu membaca teks panjang.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Live Interactive WhatsApp Demo Interface */}
          <div className="lg:col-span-6">
            <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-5 sm:p-6 border border-white/10 shadow-2xl max-w-md mx-auto space-y-4">
              {/* WhatsApp Header */}
              <div className="bg-white/10 backdrop-blur-md text-white p-3.5 rounded-2xl flex items-center justify-between border border-white/15 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-green-500/20 border border-green-400/40 flex items-center justify-center font-bold text-sm">
                    🤖
                  </div>
                  <div>
                    <div className="font-bold text-xs flex items-center gap-1.5">
                      <span>SawitAI Agronomist Bot</span>
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    </div>
                    <div className="text-[10px] text-green-300">Online • Layanan Petani 24 Jam</div>
                  </div>
                </div>
                <div className="text-[10px] bg-white/10 px-2.5 py-1 rounded-full text-green-300 border border-white/20 font-semibold backdrop-blur-md">
                  Respon Instan
                </div>
              </div>

              {/* Chat Messages Body */}
              <div className="p-3.5 bg-black/25 backdrop-blur-md rounded-2xl space-y-3 min-h-[260px] max-h-[320px] overflow-y-auto text-xs border border-white/5">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      msg.sender === "farmer" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed backdrop-blur-md ${
                        msg.sender === "farmer"
                          ? "bg-green-600/80 text-white rounded-br-none border border-green-400/30 shadow-md"
                          : "bg-white/10 text-gray-200 border border-white/15 rounded-bl-none shadow-md"
                      }`}
                    >
                      <p className="text-[12px]">{msg.text}</p>
                      <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-gray-300">
                        <span>{msg.time}</span>
                        {msg.sender === "farmer" && <CheckCheck className="w-3 h-3 text-green-300" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleSendChat} className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ketik pertanyaan sawit (misal: jadwal pupuk)..."
                  className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-400 backdrop-blur-md transition-all"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-green-500 hover:bg-green-400 text-black rounded-full font-bold transition-all shadow-lg shadow-green-500/25 shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="text-center">
                <span className="text-[10px] text-gray-400">
                  Coba ketik pesan untuk menguji respon bot cerdas SawitAI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
