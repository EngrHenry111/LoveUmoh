import { useRef, useState } from "react";
import music from "../../assets/images/Koinonia-Global-HOSANNA-OFFICIAL-MUSIC-VIDEO-BY-APOSTLE-JOSHUA-SELMAN-WITH-KOINONIA-WORSHIP-TEAM-(CeeNaija.com).mp3";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (!playing) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
    setPlaying(!playing);
  };

  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 9999 }}>
      
      <audio ref={audioRef} src={music} loop />

      <button
        onClick={toggleMusic}
        style={{
          padding: "10px 20px",
          borderRadius: "20px",
          border: "none",
          background: "#d4af37",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        {playing ? "Pause Music 🎵" : "Play Music 🎵"}
      </button>
    </div>
  );
}

export default MusicPlayer;