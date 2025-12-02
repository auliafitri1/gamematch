import "./Awal.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function GameKurang() {
  const navigate = useNavigate();

  const handleClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // area klik (1319 x 1000)
    if (y > 400 && y < 650) {
      if (x > 100 && x < 500) {
        animateTo("/game/kurang/mudah");
      } else if (x > 520 && x < 900) {
        animateTo("/game/kurang/sedang");
      } else if (x > 920 && x < 1280) {
        animateTo("/game/kurang/sulit");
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

  const handleBack = () => {
    animateTo("/awal"); // nanti ubah ke halaman lain sesuai kebutuhan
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
        onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
        onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      />
    </motion.div>
  );
}


export default GameKurang;
