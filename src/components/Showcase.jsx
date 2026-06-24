import { motion } from "framer-motion";

const screenshots = [
  {
    title: "Carbon Dashboard",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Climate News",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Action Hub",
    image:
      "https://images.unsplash.com/photo-1497436072909-f5e4be3c8e5b?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Showcase() {
  return (
    <section id="app" className="py-32 bg-green-50">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-serif text-center">
          Experience Eco Blanc
        </h2>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mt-8">
          Eco Blanc transforms climate education into an interactive digital
          experience through visual insights, meaningful actions and
          sustainability tools that make environmental responsibility simple.
        </p>

        <div className="grid lg:grid-cols-3 gap-10 mt-20">

          {screenshots.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="
                bg-white
                rounded-4xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                transition
              "
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full
                    h-75
                    object-cover
                    hover:scale-110
                    duration-700
                  "
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-4">
                  Replace this image with screenshots from your
                  Eco Blanc application once your final UI is complete.
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}