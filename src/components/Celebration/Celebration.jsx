import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import "./Celebration.css";

function Celebration() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);

    const timer = setTimeout(() => {
      setShow(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="celebration">
      {show && <Confetti numberOfPieces={300} />}

      <h2>🎉 A Life Worth Celebrating 🎉</h2>

      <p>
        Today we honor a woman of grace, strength, and deep spiritual impact.
      </p>

      <p>
        Your life continues to be a testimony of love, faith, and dedication.
      </p>

      <p>
        May God bless you abundantly with joy, peace, and long life.
      </p>
    </section>
  );
}

export default Celebration;