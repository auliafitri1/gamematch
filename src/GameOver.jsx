import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function GameOver() {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate("/awal");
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
<motion.img
  src="/fin.png"
  alt="Fin"
  initial={{ scale: 0.9 }}   // tidak opacity 0, jadi langsung muncul
  animate={{
    scale: [1, 1.05, 1],
    filter: [
      "drop-shadow(0 0 5px white)",
      "drop-shadow(0 0 20px white)",
      "drop-shadow(0 0 5px white)"
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: "mirror",
    },
  }}
  style={{
    position: "absolute",
    top: "15%",
    left: "28%",
    transform: "translateX(-50%)",
    zIndex: 5,
    width: "850px",
  }}
/>


      {/* PANAH - berada di atas dan tidak ketimpa */}
      <motion.img
        src="/next.png"
        alt="Next"
        onClick={handleNext}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        style={{
          position: "absolute",
          top: "46%",              // ⭐ dipindahkan ke bawah FIN biar gak ketimpa
          left: "33%",
          transform: "translateX(-50%)",
          width: "700px",
          cursor: "pointer",
          zIndex: 20,              // ⭐ lebih tinggi dari FIN
        }}
      />
    </div>
  );
}

export default GameOver;
