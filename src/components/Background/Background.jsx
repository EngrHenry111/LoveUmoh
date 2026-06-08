import "./Background.css";

function Background() {
  return (
    <div className="bg-wrapper">
      {[...Array(30)].map((_, i) => (
        <span key={i} className="particle"></span>
      ))}
    </div>
  );
}

export default Background;