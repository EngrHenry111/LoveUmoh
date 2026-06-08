import "./Hero.css";
import { motion } from "framer-motion";
import mom6 from "../../assets/images/mom6.jpg"

function Hero() {
  return (
    <section className="hero">

      <motion.div
      initial={{opacity:0,y:50}}
      animate={{opacity:1,y:0}}
      transition={{duration:1}}
      className="hero-content">

        <h3>✨ Celebrating A Virtuous Woman ✨</h3>

        <h1>
          Happy Birthday
          <br />
         MOMMY
        </h1>

        <p>
          A Woman of Grace,
          Wisdom,
          Faith and Love.
        </p>

        <a href="#gallery">
          View Memories
        </a>

      </motion.div>

      <motion.div
      initial={{opacity:0,scale:.5}}
      animate={{opacity:1,scale:1}}
      transition={{duration:1.5}}
      className="hero-image">

        <img
        src={mom6}
        alt="birthday celebrant"
        />

      </motion.div>

    </section>
  );
}

export default Hero;