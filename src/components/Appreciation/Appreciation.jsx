import "./Appreciation.css";
import { motion } from "framer-motion";

function Appreciation() {
  return (
    <section className="appreciation">

      <motion.div
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:1}}
      className="appreciation-content">

        <h2>A Special Appreciation</h2>

        <p>
          Today we celebrate not only your birthday
          but also the countless lives you have touched.
        </p>

        <p>
          Your kindness has comforted many.
        </p>

        <p>
          Your prayers have strengthened many.
        </p>

        <p>
          Your faith has inspired many.
        </p>

        <p>
          Your love has transformed many.
        </p>

        <p>
          Thank you for being such a blessing.
        </p>

      </motion.div>

    </section>
  );
}

export default Appreciation;