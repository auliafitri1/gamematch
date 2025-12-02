import "./Awal.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Awal() {
  const navigate = useNavigate();

  const handleClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    console.log("Koordinat klik:", x, y);

    if (x > 330 && x < 530 && y > 380 && y < 480) {
      navigate("/game/tambah");
    } else if (x > 660 && x < 860 && y > 380 && y < 480) {
      navigate("/game/kurang");
    } else if (x > 330 && x < 530 && y > 580 && y < 680) {
      navigate("/game/kali");
    } else if (x > 660 && x < 860 && y > 580 && y < 680) {
      navigate("/game/bagi");
    }
  };

  return (
    <div className="awal-container">
      <img src="/ne.png" alt="Background" className="awal-bg" />

      <motion.img
        src="/+.png"
        alt="Menu Operasi"
        className="awal-image"
        onClick={handleClick}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1], // smooth easing curve
        }}
      />
    </div>
  );
}

export default Awal;
