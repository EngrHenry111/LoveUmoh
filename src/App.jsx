
import Background from "./components/Background/Background";
import Hero from "./components/Hero/Hero";
import PhotoSlider from "./components/PhotoSlider/PhotoSlider";
import BibleVerses from "./components/BibleVerses/BibbleVerses";
import Appreciation from "./components/Appreciation/Appreciation";
import Celebration from "./components/Celebration/Celebration";
import Footer from "./components/Footer/Footer";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";
import ScrollBar from "./components/ScrollBar/ScrollBar";
import Fireworks from "./components/Fireworks/Fireworks";
// import VoiceMessage from "./components/VoiceMessage/VoiceMessage";
import FloatingLetters from "./components/FloatingLetters/FloatingLetters";

function App() {
  return (
    <>
    <LoadingScreen />
    <ScrollBar />
     <Background />
     <MusicPlayer />
      <Hero />
      <PhotoSlider />
      <BibleVerses />
      <Appreciation />
      <Celebration />
      <FloatingLetters/>
      <Fireworks />
      {/* <VoiceMessage /> */}
      <Footer />
    </>
  );
}

export default App;