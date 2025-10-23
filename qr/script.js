const html5QrCode = new Html5Qrcode('reader');
const reader = document.getElementById('reader');
const startBtn = document.getElementById('start-scan');
const stopBtn = document.getElementById('stop-scan');
const scanFrame = document.getElementById('scan-frame');

const alertBox = document.getElementById('alertBox');
const alertOk = document.getElementById('alertOk');
const copyBtn = document.getElementById('copyLink');
const portalLink = document.getElementById('portalLink');

// Show alert function
function showAlert() {
  alertBox.style.display = 'block';
}

// Tombol Oke
alertOk.addEventListener('click', () => {
  alertBox.style.display = 'none';
});

// Tombol Salin Link
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(portalLink.textContent);
    copyBtn.textContent = '✅ Disalin!';
    setTimeout(() => (copyBtn.textContent = '📋 Salin Link'), 2000);
  } catch {
    copyBtn.textContent = '❌ Gagal!';
    setTimeout(() => (copyBtn.textContent = '📋 Salin Link'), 2000);
  }
});

// Tombol Mulai Scan
startBtn.addEventListener('click', async () => {
  try {
    const cameras = await Html5Qrcode.getCameras();
    if (cameras && cameras.length) {
      reader.style.display = 'block';
      scanFrame.style.display = 'none';

      const backCam = cameras.find((cam) =>
        cam.label.toLowerCase().includes('back')
      );
      const cameraId = backCam ? backCam.id : cameras[0].id;

      await html5QrCode.start(
        cameraId,
        { fps: 10, qrbox: 250 },
        (decodedText) => {
          window.location.href = decodedText;
          html5QrCode.stop();
        },
        (error) => console.log(error)
      );

      startBtn.style.display = 'none';
      stopBtn.style.display = 'inline-block';
    }
  } catch (err) {
    if (
      err.name === 'NotAllowedError' ||
      err.message.includes('Permission denied')
    ) {
      showAlert();
    } else {
      console.error('Error memulai kamera:', err);
    }
  }
});

// Tombol Berhenti Scan
stopBtn.addEventListener('click', () => {
  html5QrCode.stop().then(() => {
    reader.style.display = 'none';
    scanFrame.style.display = 'block';
    startBtn.style.display = 'inline-block';
    stopBtn.style.display = 'none';
  });
});
