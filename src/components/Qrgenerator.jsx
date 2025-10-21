import React, { useEffect, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export default function QRGenerator() {
  const STORAGE_KEY = 'qr:lastValue';
  const [text, setText] = useState('');
  const [size, setSize] = useState(220);
  const [errorCorrection, setErrorCorrection] = useState('M');
  const [generated, setGenerated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setText(saved);
      setGenerated(true);
    }
  }, []);

  const handleGenerate = () => {
    if (!text) return;
    localStorage.setItem(STORAGE_KEY, text);
    setGenerated(true);
  };

  const handleClear = () => {
    localStorage.removeItem(STORAGE_KEY);
    setText('');
    setGenerated(false);
  };

  const downloadPNG = () => {
    const canvas = document.getElementById('qr-canvas');
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qrcode.png';
    a.click();
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md sm:max-w-2xl bg-white rounded-2xl shadow-xl p-6 sm:p-10 flex flex-col gap-6 items-center text-center">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Allsport.uz QR Kod Generator</h1>
          <p className="text-gray-500 text-sm sm:text-base">Matn yoki URL kiriting va chiroyli QR kod yarating!</p>
        </div>

        <div className="w-full bg-gray-50 p-5 rounded-xl shadow-inner flex flex-col gap-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Matn yoki URL kiritish..."
            className="w-full px-5 py-4 border border-gray-300 rounded-xl text-gray-800 text-base outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
          />

          <button
            onClick={handleGenerate}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold text-base hover:bg-indigo-700 transition"
          >
            Yaratish
          </button>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-3">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700">Hajmi:</label>
              <input
                type="range"
                min={120}
                max={520}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-32"
              />
              <span className="text-sm text-gray-600">{size}px</span>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700">Xatolikni to`g`rilash:</label>
              <select
                value={errorCorrection}
                onChange={(e) => setErrorCorrection(e.target.value)}
                className="border border-gray-300 rounded-lg px-2 py-1 text-sm text-gray-700"
              >
                <option value="L">L (kam)</option>
                <option value="M">M (o`rta)</option>
                <option value="Q">Q (yuqori)</option>
                <option value="H">H (eng yuqori)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            {generated ? (
              <QRCodeCanvas
                id="qr-canvas"
                value={text}
                size={size}
                level={errorCorrection}
                includeMargin={true}
                bgColor="#ffffff"
                fgColor="#000000"
              />
            ) : (
              <div className="w-56 h-56 flex items-center justify-center text-gray-400 text-sm">QR kod shu yerda paydo bo`ladi</div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={downloadPNG}
              className="px-5 py-3 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition"
              disabled={!generated}
            >
              PNG sifatida yuklab olish
            </button>
            <button
              onClick={() => window.print()}
              className="px-5 py-3 bg-gray-700 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition"
              disabled={!generated}
            >
              Chop etish (Print)
            </button>
            <button
              onClick={handleClear}
              className="px-5 py-3 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition"
            >
              Tozalash
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-gray-500 mt-4 max-w-md">Eslatma: QR ichida to`liq matn yoki URL kodlangan — shuning uchun bu QR skaner qilinsa brauzer yoki telefon darhol ma'lumotni o`qiydi. QR kod ilova o`chib ketsa ham ishlaydi.</p>
      </div>
    </div>
  );
}
