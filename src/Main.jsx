import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import App from "./App";
import Awal from "./awal";
import Tujuan from "./tujuan";

// TAMBAH
import GameTambah from "./GameTambah";
import GameTambahMudah from "./GameTambahMudah";
import GameTambah_mudah2 from "./GameTambah_mudah2";
import GameTambah_mudah3 from "./GameTambah_mudah3";
import GameTambahSedang from "./GameTambahSedang";
import GameTambah_sedang2 from "./GameTambah_sedang2";
import GameTambah_sedang3 from "./GameTambah_sedang3";
import GameTambahSulit from "./GameTambahSulit";
import GameTambah_sulit2 from "./GameTambah_sulit2";
import GameTambah_sulit3 from "./GameTambah_sulit3";

// KURANG
import GameKurang from "./GameKurang";
import GameKurangMudah from "./GameKurangMudah";
import GameKurang_mudah2 from "./GameKurang_mudah2";
import GameKurang_mudah3 from "./GameKurang_mudah3";
import GameKurangSedang from "./GameKurangSedang";
import GameKurang_sedang2 from "./GameKurang_sedang2";
import GameKurang_sedang3 from "./GameKurang_sedang3";
import GameKurangSulit from "./GameKurangSulit";
import GameKurang_sulit2 from "./GameKurang_sulit2";
import GameKurang_sulit3 from "./GameKurang_sulit3";

// KALI
import GameKali from "./GameKali";
import GameKaliMudah from "./GameKaliMudah";
import GameKali_mudah2 from "./GameKali_mudah2";
import GameKali_mudah3 from "./GameKali_mudah3";
import GameKaliSedang from "./GameKaliSedang";
import GameKali_sedang2 from "./GameKali_sedang2";
import GameKali_sedang3 from "./GameKali_sedang3";
import GameKaliSulit from "./GameKaliSulit";
import GameKali_sulit2 from "./GameKali_sulit2";
import GameKali_sulit3 from "./GameKali_sulit3";

// BAGI
import GameBagi from "./GameBagi";
import GameBagiMudah from "./GameBagiMudah";
import GameBagi_mudah2 from "./GameBagi_mudah2";
import GameBagi_mudah3 from "./GameBagi_mudah3";
import GameBagiSedang from "./GameBagiSedang";
import GameBagi_sedang2 from "./GameBagi_sedang2";
import GameBagi_sedang3 from "./GameBagi_sedang3";
import GameBagiSulit from "./GameBagiSulit";
import GameBagi_sulit2 from "./GameBagi_sulit2";
import GameBagi_sulit3 from "./GameBagi_sulit3";

// ⭐ ROUTE GAME OVER (UCAPAN TERIMA KASIH)
import GameOver from "./GameOver";
import Pro from "./Pro"; 
function Main() {
  return (
    <Router>
      <Routes>

        {/* Home → Play → Tujuan */}
        <Route path="/" element={<App />} />
        <Route path="/awal" element={<Awal />} />
        <Route path="/tujuan" element={<Tujuan />} />

        {/* TAMBAH */}
        <Route path="/game/tambah" element={<GameTambah />} />
        <Route path="/game/tambah/mudah" element={<GameTambahMudah />} />
        <Route path="/mudah2" element={<GameTambah_mudah2 />} />
        <Route path="/mudah3" element={<GameTambah_mudah3 />} />
        <Route path="/game/tambah/sedang" element={<GameTambahSedang />} />
        <Route path="/sedang2" element={<GameTambah_sedang2 />} />
        <Route path="/sedang3" element={<GameTambah_sedang3 />} />
        <Route path="/game/tambah/sulit" element={<GameTambahSulit />} />
        <Route path="/sulit2" element={<GameTambah_sulit2 />} />
        <Route path="/sulit3" element={<GameTambah_sulit3 />} />

        {/* KURANG */}
        <Route path="/game/kurang" element={<GameKurang />} />
        <Route path="/game/kurang/mudah" element={<GameKurangMudah />} />
        <Route path="/kmudah2" element={<GameKurang_mudah2 />} />
        <Route path="/kmudah3" element={<GameKurang_mudah3 />} />
        <Route path="/game/kurang/sedang" element={<GameKurangSedang />} />
        <Route path="/ksedang2" element={<GameKurang_sedang2 />} />
        <Route path="/ksedang3" element={<GameKurang_sedang3 />} />
        <Route path="/game/kurang/sulit" element={<GameKurangSulit />} />
        <Route path="/ksulit2" element={<GameKurang_sulit2 />} />
        <Route path="/ksulit3" element={<GameKurang_sulit3 />} />

        {/* KALI */}
        <Route path="/game/kali" element={<GameKali />} />
        <Route path="/game/kali/mudah" element={<GameKaliMudah />} />
        <Route path="/xmudah2" element={<GameKali_mudah2 />} />
        <Route path="/xmudah3" element={<GameKali_mudah3 />} />
        <Route path="/game/kali/sedang" element={<GameKaliSedang />} />
        <Route path="/xsedang2" element={<GameKali_sedang2 />} />
        <Route path="/xsedang3" element={<GameKali_sedang3 />} />
        <Route path="/game/kali/sulit" element={<GameKaliSulit />} />
        <Route path="/xsulit2" element={<GameKali_sulit2 />} />
        <Route path="/xsulit3" element={<GameKali_sulit3 />} />

        {/* BAGI */}
        <Route path="/game/bagi" element={<GameBagi />} />
        <Route path="/game/bagi/mudah" element={<GameBagiMudah />} />
        <Route path="/mmudah2" element={<GameBagi_mudah2 />} />
        <Route path="/mmudah3" element={<GameBagi_mudah3 />} />
        <Route path="/game/bagi/sedang" element={<GameBagiSedang />} />
        <Route path="/ssedang2" element={<GameBagi_sedang2 />} />
        <Route path="/ssedang3" element={<GameBagi_sedang3 />} />
        <Route path="/game/bagi/sulit" element={<GameBagiSulit />} />
        <Route path="/ssulit2" element={<GameBagi_sulit2 />} />
        <Route path="/ssulit3" element={<GameBagi_sulit3 />} />

        {/* ⭐ GAME OVER */}
        <Route path="/over" element={<GameOver />} />
        <Route path="/pro" element={<Pro />} />

      </Routes>
    </Router>
  );
}

export default Main;
