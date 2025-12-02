import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GameBagiSedang() {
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

    // area klik versi ukuran asli (1018 × 774)const area180 = { x1: 300, x2: 460, y1: 400, y2: 490 };
    const area170 = { x1: 560, x2: 720, y1: 400, y2: 490 }; // ✅ benar
    const area200 = { x1: 300, x2: 460, y1: 400, y2: 490 }; // ❌
    const area180 = { x1: 300, x2: 460, y1: 520, y2: 610 }; // ❌
    const area210 = { x1: 560, x2: 720, y1: 520, y2: 610 }; // ❌

    if (realX > area180.x1 && realX < area180.x2 && realY > area180.y1 && realY < area180.y2) {
      setStatus("benar");
    } else if (
      (realX > area200.x1 && realX < area200.x2 && realY > area200.y1 && realY < area200.y2) ||
      (realX > area170.x1 && realX < area170.x2 && realY > area170.y1 && realY < area170.y2) ||
      (realX > area210.x1 && realX < area210.x2 && realY > area210.y1 && realY < area210.y2)
    ) {
      setStatus("salah");

      // ❌ Tampilkan gambar salah cuma 1.5 detik
      setTimeout(() => setStatus(null), 1500);
    } else {
      setStatus(null);
    }
  };

  const handleNext = () => {
    navigate("/ssedang2"); // pindah halaman berikut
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
        src="/ss1.png"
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
export default GameBagiSedang;
