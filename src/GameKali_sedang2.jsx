import { useState } from "react";
import { useNavigate } from "react-router-dom";

function  GameKali_sedang2() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);

  const handleClick = (e) => {
    const img = e.target;
    const rect = img.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const scaleX = img.naturalWidth / rect.width;
    const scaleY = img.naturalHeight / rect.height;
    const realX = x * scaleX;
    const realY = y * scaleY;

    console.log("Klik:", realX, realY);

    // 🔢 Area benar & salah contoh (ubah sesuai kebutuhanmu)
   const areaBenar = { x1: 300, x2: 460, y1: 520, y2: 610  }; // D x1: 300, x2: 460, y1: 520, y2: 610 
    const areaSalah = [
  { x1: 300, x2: 460, y1: 400, y2: 490 },
{ x1: 560, x2: 720, y1: 400, y2: 490 }, // B // ✅ area huruf A
  {  x1: 560, x2: 720, y1: 520, y2: 610 }, // C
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
    navigate("/xsedang3"); // misal balik ke menu awal
  };

  const handleRetry = () => {
    setStatus(null); // reset ke soal
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}>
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
      <img src="xs2.png" alt="Soal Tambah 2" onClick={handleClick} className="a" />

      {/* Overlay WIN / SALAH */}
      {status && (
        <>
          <img
            src={status === "benar" ? "/16.png" : "/salah.png"}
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

          {/* Area klik NEXT (kalau benar) */}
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

          {/* Area klik X (kalau salah) */}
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

export default GameKali_sedang2;
