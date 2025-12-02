import "./Awal.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function GameBagi() {
  const navigate = useNavigate();

  const handleClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (y > 400 && y < 650) {
      if (x > 100 && x < 500) {
        animateTo("/game/bagi/mudah");
      } else if (x > 520 && x < 900) {
        animateTo("/game/bagi/sedang");
      } else if (x > 920 && x < 1280) {
        animateTo("/game/bagi/sulit");
      }
    }
  };

  const animateTo = (path) => {
    const page = document.querySelector(".page-fade");
    if (page) {
      page.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 300, easing: "ease-in-out", fill: "forwards" }
      );
      setTimeout(() => navigate(path), 280);
    } else {
      navigate(path);
    }
  };

  const handleBack = (e) => {
    // animasi tombol aja, tanpa fade halaman
    e.currentTarget.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.9)" },
        { transform: "scale(1)" },
      ],
      { duration: 200, easing: "ease-out" }
    );

    // pindah halaman tanpa efek fade agar tidak ada flash
    setTimeout(() => {
      navigate("/awal");
    }, 180);
  };

  return (
    <motion.div
      className="awal-container page-fade"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <img src="/ne.png" alt="Background" className="awal-bg" />
      <img src="/19.png" alt="Judul Game" className="awal-a" />
      <img
        src="/20.png"
        alt="Pilih Level"
        className="awal-level"
        onClick={handleClick}
      />

      <img
        src="/back.png"
        alt="Kembali"
        onClick={handleBack}
        style={{
          position: "absolute",
          top: "30px",
          left: "40px",
          width: "370px",
          height: "auto",
          cursor: "pointer",
          zIndex: 30,
          transition: "transform 0.2s ease",
        }}
      />
    </motion.div>
  );
}

export default GameBagi;
