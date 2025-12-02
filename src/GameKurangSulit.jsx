import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GameKurangSulit() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);

  const handleClick = (e) => {
    const img = e.target;
    const rect = img.getBoundingClientRect();

    // posisi klik relatif ke gambar yang di-render
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // skala (rasio render vs ukuran asli 1018x774)
    const scaleX = img.naturalWidth / rect.width;
    const scaleY = img.naturalHeight / rect.height;

    // sesuaikan koordinat klik ke ukuran asli
    const realX = x * scaleX;
    const realY = y * scaleY;

    console.log("Koordinat real klik:", realX, realY);

    const areaBenar = { x1: 300, x2: 460, y1: 400, y2: 490 };

    const areaSalah = [
  { x1: 300, x2: 460, y1: 400, y2: 490 },
{ x1: 560, x2: 720, y1: 400, y2: 490 },// B // ✅ area huruf A
  { x1: 300, x2: 460, y1: 520, y2: 610 }, // C
  { x1: 560, x2: 720, y1: 520, y2: 610 }, // D
];


    if (realX > areaBenar.x1 && realX < areaBenar.x2 && realY > areaBenar.y1 && realY < areaBenar.y2) {
      setStatus("benar");
    } else if (
      areaSalah.some((a) => realX > a.x1 && realX < a.x2 && realY > a.y1 && realY < a.y2)
    ) {
      setStatus("salah");
      setTimeout(() => setStatus(null), 1500);
    }
  };

  const handleNext = () => {
    navigate("/-sulit2"); // pindah halaman berikut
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
      {/* 🌄 Background */}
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

      {/* 🧮 Soal */}
      <img
        src="/52.png"
        alt="Soal Tambah"
        onClick={handleClick}
        className="a"
      />

      {/* ✅ WIN / ❌ SALAH overlay */}
      {status && (
        <>
          <img
            src={status === "benar" ? "/15.png" : "/salah.png"}
            alt={status}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "768px",
              height: "576px",
              zIndex: 10,
              pointerEvents: "none", // biar overlay ga nutup klik
            }}
          />

          {/* 🟢 Area tombol NEXT di WIN */}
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
                zIndex: 11,
                cursor: "pointer",
                backgroundColor: "rgba(255, 0, 0, 0)",
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

export default GameKurangSulit;
