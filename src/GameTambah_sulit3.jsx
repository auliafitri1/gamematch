import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GameTambah_sulit3() {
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

    // AREA BENAR & SALAH (sesuai gambar sulit)
    const areaBenar = { x1: 560, x2: 720, y1: 520, y2: 610 };

    const areaSalah = [
      { x1: 300, x2: 460, y1: 400, y2: 490 },
      { x1: 300, x2: 460, y1: 520, y2: 610 },
      { x1: 560, x2: 720, y1: 400, y2: 490 },
    ];

    // CEK BENAR
    if (
      realX > areaBenar.x1 &&
      realX < areaBenar.x2 &&
      realY > areaBenar.y1 &&
      realY < areaBenar.y2
    ) {
      setStatus("benar");
    }
    // CEK SALAH
    else if (
      areaSalah.some(
        (a) =>
          realX > a.x1 &&
          realX < a.x2 &&
          realY > a.y1 &&
          realY < a.y2
      )
    ) {
      setStatus("salah");
      setTimeout(() => setStatus(null), 1500);
    }
  };

  const handleNext = () => navigate("/awal");
  const handleRetry = () => setStatus(null);

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>

      {/* Background */}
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

      {/* Soal (sama format seperti sedang3, hanya beda gambar) */}
      {status !== "benar" && (
        <img
          src="/yr.png"
          alt="Soal Tambah Sulit 3"
          onClick={handleClick}
          className="a"
        />
      )}

      {/* POPUP */}
      {status && (
        <>
          <img
            src={status === "benar" ? "/men1.png" : "/salah.png"}
            alt="popup"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "768px",
              height: "576px",
              zIndex: 20,
              animation: "popupAnim 0.4s ease-out",
            }}
          />

          {/* NEXT */}
          {status === "benar" && (
            <img
              src="/next.png"
              onClick={handleNext}
              style={{
                position: "absolute",
                top: "42%",
                left: "53%",
                transform: "translateX(-50%)",
                width: "500px",
                height: "500px",
                cursor: "pointer",
                zIndex: 30,
                animation: "fadeZoom 0.5s ease-out",
              }}
            />
          )}

          {/* RESET ketika salah */}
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
                zIndex: 30,
              }}
            />
          )}
        </>
      )}

      {/* ANIMASI */}
      <style>
        {`
          @keyframes popupAnim {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
            60% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            100% { transform: translate(-50%, -50%) scale(1); }
          }

          @keyframes fadeZoom {
            0% { opacity: 0; transform: scale(0.4); }
            100% { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
}

export default GameTambah_sulit3;
