import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GameBagi_sulit3() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);

  const handleClick = (e) => {
    const img = e.target;
    const rect = img.getBoundingClientRect();

    // posisi klik relatif
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // skala dari ukuran asli gambar
    const scaleX = img.naturalWidth / rect.width;
    const scaleY = img.naturalHeight / rect.height;

    // koordinat real (ukuran asli)
    const realX = x * scaleX;
    const realY = y * scaleY;

    console.log("Klik Real:", realX, realY);

    // 🎯 AREA JAWABAN (ukuran asli)
    const areaBenar = { x1: 560, x2: 720, y1: 520, y2: 610 }; // 180 → BENAR
    const areaSalah = [
      { x1: 300, x2: 460, y1: 400, y2: 490 }, // 200
      { x1: 560, x2: 720, y1: 400, y2: 490 }, // 210
      { x1: 300, x2: 460, y1: 520, y2: 610 }, // 170
    ];

    if (
      realX > areaBenar.x1 &&
      realX < areaBenar.x2 &&
      realY > areaBenar.y1 &&
      realY < areaBenar.y2
    ) {
      setStatus("benar");
    } else if (
      areaSalah.some(
        (a) =>
          realX > a.x1 &&
          realX < a.x2 &&
          realY > a.y1 &&
          realY < a.y2
      )
    ) {
      setStatus("salah");
      setTimeout(() => setStatus(null), 1500); // hilang otomatis
    }
  };

  const handleNext = () => {
    navigate("/over");
  };

  const handleRetry = () => {
    setStatus(null);
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* 🌄 Background Tema Alam */}
      <img
        src="/29.png"
        alt="Background"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 1,
        }}
      />

      {/* 📘 Gambar Soal */}
      <img
        src="/sss3.png"
        alt="Soal Bagi Sulit 3"
        onClick={handleClick}
        className="a"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 5,
          width: "750px",
        }}
      />

      {/* 🟢 Overlay Menang / Salah */}
      {status && (
        <>
          <img
            src={status === "benar" ? "/win.png" : "/salah.png"}
            alt={status}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "768px",
              height: "576px",
              zIndex: 10,
              pointerEvents: "none",
            }}
          />

          {/* ➡ NEXT jika benar */}
          {status === "benar" && (
            <div
              onClick={handleNext}
              style={{
                position: "absolute",
                top: "67%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "180px",
                height: "60px",
                cursor: "pointer",
                zIndex: 11,
              }}
            />
          )}

          {/* ❌ Retry jika salah */}
          {status === "salah" && (
            <div
              onClick={handleRetry}
              style={{
                position: "absolute",
                top: "24%",
                right: "33%",
                width: "40px",
                height: "40px",
                cursor: "pointer",
                zIndex: 11,
              }}
            />
          )}
          
        </>
      )}
    </div>
  );
}

export default GameBagi_sulit3;
 