import "./App.css";
import { useNavigate } from "react-router-dom";


function App() {
  const navigate = useNavigate();

  const handlePlayClick = () => {
    navigate("/tujuan"); // pindah ke halaman Awal.jsx
  };

  return (
    <div
      className="home-container"
      style={{ backgroundImage: "url('/ne.png')" }}
    >
      {/* Judul game */}
      <img src="/op.png" alt="Judul Game" className="game-title" />

      {/* Tombol Play */}
      <button className="play-button" onClick={handlePlayClick}>
        <img src="/pl.png" alt="Play" />
      </button>
    </div>
  );
}

export default App;
