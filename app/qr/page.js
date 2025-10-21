'use client';
import { useEffect, useState } from 'react';
import { Sora } from 'next/font/google';

const sora = Sora({ subsets: ['latin'], weight: ['400', '600', '700'] });

export default function QRPage() {
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    let html5QrCode;

    const loadQr = async () => {
      if (typeof window === 'undefined') return;
      const { Html5Qrcode } = await import('html5-qrcode');

      html5QrCode = new Html5Qrcode('reader');

      const startBtn = document.getElementById('start-scan');
      const stopBtn = document.getElementById('stop-scan');
      const reader = document.getElementById('reader');
      const scanFrame = document.getElementById('scan-frame');

      startBtn.onclick = async () => {
        const cameras = await Html5Qrcode.getCameras();
        if (cameras && cameras.length) {
          reader.style.display = 'block';
          scanFrame.style.display = 'none';

          const backCam = cameras.find((cam) =>
            cam.label.toLowerCase().includes('back')
          );
          const cameraId = backCam ? backCam.id : cameras[0].id;

          html5QrCode.start(
            cameraId,
            { fps: 10, qrbox: 250 },
            (decodedText) => {
              window.location.href = decodedText;
              html5QrCode.stop();
            },
            (err) => console.log(err)
          );
          setIsScanning(true);
        }
      };

      stopBtn.onclick = () => {
        html5QrCode.stop().then(() => {
          reader.style.display = 'none';
          scanFrame.style.display = 'block';
          setIsScanning(false);
        });
      };
    };

    loadQr();
    return () => {
      try {
        html5QrCode?.stop();
      } catch (e) {}
    };
  }, []);

  return (
    <>
      <main
        className={`${sora.className} min-h-screen bg-[#f4f4f4] text-black flex justify-center items-center`}
      >
        <div className="bg-[#d2f8d2] border-4 border-black shadow-[10px_10px_0_#000] p-8 w-[350px] text-center animate-[fadeIn_0.4s_ease-out]">
          <h2 className="text-2xl font-semibold mb-2 bg-black text-white p-2">
            QR Voucher Scanner
          </h2>

          {/* <div
            id="reader"
            className="hidden w-full border-4 border-black shadow-[6px_6px_0_#000] mb-4"
          ></div> */}

          <div
            id="reader"
            className="hidden w-full relative border-4 border-black shadow-[6px_6px_0_#000] mb-4"
          >
            {/* Overlay gelap di atas video */}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 pointer-events-none">
              <div className="w-64 h-64 border-4 border-[#00c853] bg-transparent"></div>
            </div>
          </div>

          <div
            id="scan-frame"
            className="relative w-[175px] h-[175px] border-4 border-dashed border-black mx-auto my-6 flex items-center justify-center bg-gray-100 shadow-[6px_6px_0_#000]"
          >
            <div className="absolute inset-0 flex items-center justify-center px-3">
              <p className="text-xs font-bold text-center">
                Izinkan kamera untuk memindai kode QR dari voucher bukomar.net
              </p>
            </div>
            <div className="absolute top-0 left-0 w-[25px] h-[25px] border-4 border-[#00c853] border-b-0 border-r-0"></div>
            <div className="absolute top-0 right-0 w-[25px] h-[25px] border-4 border-[#00c853] border-b-0 border-l-0"></div>
            <div className="absolute bottom-0 left-0 w-[25px] h-[25px] border-4 border-[#00c853] border-t-0 border-r-0"></div>
            <div className="absolute bottom-0 right-0 w-[25px] h-[25px] border-4 border-[#00c853] border-t-0 border-l-0"></div>
          </div>

          <button
            id="start-scan"
            className={`w-full py-3 text-white font-bold border-4 border-black shadow-[6px_6px_0_#000] text-sm transition ${
              isScanning ? 'hidden' : 'bg-[#00c853] hover:scale-105'
            }`}
          >
            📷 Mulai Scan dengan kamera
          </button>

          <button
            id="stop-scan"
            className={`w-full py-3 font-bold border-4 border-black shadow-[6px_6px_0_#000] text-sm bg-[#ff3d00] text-white transition ${
              isScanning ? 'block' : 'hidden'
            }`}
          >
            ⛔ Berhenti Scan
          </button>

          <p className="text-xs mt-4 text-gray-700 font-semibold">
            © 2025{' '}
            <a href="#" className="text-[#00c853] font-bold">
              Warung Bu Komar
            </a>{' '}
            ⚡
          </p>
        </div>
      </main>
    </>
  );
}
