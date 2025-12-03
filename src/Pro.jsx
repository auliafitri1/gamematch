import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Pro() {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate("/awal"); // GANTI ke halaman tujuan kamu
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <img
        src="/ne.png"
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

      {/* Judul / Gambar Halaman */}
      <motion.img
        src="/pro.png"
        alt="Pro Page"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          zIndex: 5,
        }}
      />

      {/* Tombol Next */}
      <motion.img
        src="/next.png"
        alt="Next"
        onClick={handleNext}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{
          position: "absolute",
          bottom: "12%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "260px",
          cursor: "pointer",
          zIndex: 10,
        }}
      />
    </div>
  );
}

export default Pro;
