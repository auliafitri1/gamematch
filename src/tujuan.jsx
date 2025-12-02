import "./Awal.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Tujuan() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/awal"); // ganti sesuai route tujuanmu
  };

  return (
    <div className="awal-container">
      <img src="/ne.png" alt="Background" className="awal-bg" />

      <motion.img
        src={process.env.PUBLIC_URL + "/capain.png"}
        alt="Menu Operasi"
        className="awal-image"
        onClick={handleClick}   // <<< Klik di sini
        style={{ cursor: "pointer" }} // biar kelihatan bisa diklik
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      />
    </div>
  );
}

export default Tujuan;
