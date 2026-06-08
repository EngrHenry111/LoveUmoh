import "./VoiceMessage.css";

function VoiceMessage() {
  return (
    <section className="voice">

      <h2>🎤 A Special Voice Message</h2>

      <audio controls>
        <source src="/audio/voice.mp3" type="audio/mp3" />
      </audio>

      <p>
        A heartfelt message from her loved ones.
      </p>

    </section>
  );
}

export default VoiceMessage;