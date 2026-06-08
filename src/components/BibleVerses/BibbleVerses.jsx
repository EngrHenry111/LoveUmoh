import "./BibleVerses.css";
import { motion } from "framer-motion";

function BibleVerses() {

  const verses = [
    {
      verse: "Proverbs 31:25",
      text: "She is clothed with strength and dignity; she can laugh at the days to come."
    },

    {
      verse: "Numbers 6:24-26",
      text: "The Lord bless you and keep you; the Lord make His face shine upon you."
    },

    {
      verse: "Psalm 20:4",
      text: "May He give you the desire of your heart and make all your plans succeed."
    },

    {
      verse: "Jeremiah 29:11",
      text: "For I know the plans I have for you, declares the Lord."
    }
  ];

  return (
    <section className="verses">

      <h2>Birthday Blessings Mom...</h2>

      <div className="verse-grid">

        {verses.map((item, index) => (

          <motion.div
            key={index}
            className="verse-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >

            <h3>{item.verse}</h3>
            <p>{item.text}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default BibleVerses;