import "./FloatingLetters.css";

function FloatingLetters() {
  const letters = [
    "You are loved ❤️",
    "You are blessed 🙏",
    "You are chosen ✨",
    "You are a gift 🎁",
    "God is with you always 💛"
  ];

  return (
    <div className="letters-container">
      {letters.map((text, i) => (
        <div key={i} className="letter">
          {text}
        </div>
      ))}
    </div>
  );
}

export default FloatingLetters;