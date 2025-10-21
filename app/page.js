export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f4f4] text-black font-sans">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#444_1px,transparent_1px)] [background-size:20px_20px]"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 py-12">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold border-4 border-black px-4 py-2 bg-white inline-block shadow-[8px_8px_0_#000]">
            Warung Bu Komar
          </h1>
          <p className="mt-4 text-lg max-w-md font-semibold">
            Toko kelontong sederhana yang juga jual voucher WiFi murah, stabil,
            dan bekerjasama dengan mitra Bukalapak 💪
          </p>
        </div>

        {/* Promo Banner */}
        <div className="bg-yellow-300 border-4 border-black shadow-[6px_6px_0_#000] px-6 py-3 text-center mb-10 animate-pulse">
          <p className="font-extrabold text-xl">
            🎁 Promo Spesial: Belanja minimal Rp10.000 dapet voucher WiFi 2 jam
            GRATIS!
          </p>
        </div>

        {/* Section: Layanan */}
        <div className="grid gap-8 md:grid-cols-3 w-full max-w-5xl">
          {/* Kelontong */}
          <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0_#000] hover:-translate-y-1 transition">
            <h2 className="text-2xl font-bold mb-3 text-green-700">
              🛒 Toko Kelontong
            </h2>
            <p>
              Sedia kebutuhan harian: mie, kopi, sabun, gas, dan sembako. Harga
              rakyat, senyum gratis 😄
            </p>
          </div>

          {/* WiFi Voucher */}
          <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0_#000] hover:-translate-y-1 transition">
            <h2 className="text-2xl font-bold mb-3 text-blue-700">
              📶 Voucher WiFi
            </h2>
            <p>
              Internet cepat dan stabil buat anak kos, gamer, dan nugas. Bisa
              beli langsung di warung atau via WhatsApp!
            </p>
          </div>

          {/* Mitra Bukalapak */}
          <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0_#000] hover:-translate-y-1 transition">
            <h2 className="text-2xl font-bold mb-3 text-red-700">
              🤝 Mitra Bukalapak
            </h2>
            <p>
              Bayar listrik, isi pulsa, dan kirim uang lewat mitra resmi
              Bukalapak langsung di Warung Bu Komar!
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href="https://wa.me/628xxxxxxxxxx"
            target="_blank"
            className="bg-green-500 text-white font-bold px-6 py-3 border-4 border-black shadow-[6px_6px_0_#000] hover:bg-green-600 transition"
          >
            💬 Chat via WhatsApp
          </a>
          <a
            href="https://www.instagram.com/warung_bu_komar/"
            target="_blank"
            className="bg-pink-500 text-white font-bold px-6 py-3 border-4 border-black shadow-[6px_6px_0_#000] hover:bg-pink-600 transition"
          >
            📸 Lihat Instagram
          </a>
          <a
            href="/qr"
            className="bg-blue-500 text-white font-bold px-6 py-3 border-4 border-black shadow-[6px_6px_0_#000] hover:bg-blue-600 transition"
          >
            📷 Scan QR Voucher
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm border-t-4 border-black pt-4 font-semibold">
          <p>
            © {new Date().getFullYear()} Warung Bu Komar — WiFi, Kelontong, dan
            Kebahagiaan 💚
          </p>
        </footer>
      </div>
    </main>
  );
}
