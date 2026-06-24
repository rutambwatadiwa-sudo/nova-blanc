import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Tariro M.",
    text:
      "Eco Blanc helped me understand how my everyday choices affect the environment.",
  },
  {
    name: "Ryan D.",
    text:
      "The app makes sustainability engaging and surprisingly easy to follow.",
  },
  {
    name: "Ashley K.",
    text:
      "Beautiful design and meaningful climate education in one place.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-center text-5xl font-serif">
          What People Say
        </h2>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {testimonials.map((person, i) => (
            <motion.div
              key={i}
              whileHover={{
                y: -10,
              }}
              className="
                p-10
                rounded-4xl
                shadow-lg
                bg-white
                border
              "
            >
              <div className="text-yellow-400 text-2xl">
                ★★★★★
              </div>

              <p className="text-gray-600 mt-6">
                "{person.text}"
              </p>

              <h3 className="font-semibold mt-8">
                {person.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}