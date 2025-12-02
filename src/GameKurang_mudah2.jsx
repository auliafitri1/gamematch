import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GameKurang_mudah2() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);

  const handleClick = (e) => {
    const img = e.target;
    const rect = img.getBoundingClientRect();

    const realX = (e.clientX - rect.left) * (img.naturalWidth / rect.width);
    const realY = (e.clientY - rect.top) * (img.naturalHeight / rect.height);

    console.log("Klik:", realX, realY);

    const benar = { x1: 560, x2: 720, y1: 400, y2: 490 };

    const salah = [
      { x1: 300, x2: 460, y1: 400, y2: 490 },
      { x1: 300, x2: 460, y1: 520, y2: 610 },
      { x1: 560, x2: 720, y1: 520, y2: 610 },
    ];

    if (
      realX > benar.x1 &&
      realX < benar.x2 &&
      realY > benar.y1 &&
      realY < benar.y2
    ) {
      setStatus("benar");
    } else if (
      salah.some((a) => realX > a.x1 && realX < a.x2 && realY > a.y1 && realY < a.y2)
    ) {
      setStatus("salah");
      setTimeout(() => setStatus(null), 1500);
    }
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      <img
        src="/29.png"
        alt="bg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <img src="/-m2.png" alt="soal" onClick={handleClick} className="a" />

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
              pointerEvents: "none",
            }}
          />

          {status === "benar" && (
            <div
              onClick={() => navigate("/kmudah3")}
              style={{
                position: "absolute",
                top: "67%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "180px",
                height: "60px",
                cursor: "pointer",
              }}
            />
          )}

          {status === "salah" && (
            <div
              onClick={() => setStatus(null)}
              style={{
                position: "absolute",
                top: "24%",
                right: "33%",
                width: "40px",
                height: "40px",
                cursor: "pointer",
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

export default GameKurang_mudah2;
