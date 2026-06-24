import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="hero-bg min-h-screen relative overflow-hidden">

      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full blur-[120px] opacity-40"></div>

      <div className="absolute bottom-20 right-20 w-80 h-80 bg-emerald-100 rounded-full blur-[150px] opacity-50"></div>

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="
              inline-flex
              items-center
              gap-2
              px-5
              py-3
              rounded-full
              glass
              shadow-lg
              mb-8
            "
          >
            🌿 Climate Innovation Platform
          </motion.div>

          {/* Heading */}
          <h1 className="
            heading-font
            text-5xl
            md:text-6xl
            lg:text-7xl
            font-semibold
            text-gray-900
            leading-tight
          ">
            <TypeAnimation
              sequence={[
                "A Greener Future",
                1500,
                "A Smarter Future",
                1500,
                "A Sustainable Future",
                1500,
              ]}
              speed={40}
              repeat={Infinity}
            />

            <span className="
              block
              text-green-700
              mt-2
            ">
              Starts With You.
            </span>
          </h1>

          {/* Description */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="
              text-gray-600
              text-lg
              md:text-xl
              leading-relaxed
              mt-8
              max-w-2xl
            "
          >
            Eco Blanc is an intelligent climate companion designed
            to make sustainability simple, engaging and actionable.
            Through carbon tracking, environmental education and
            personalised eco-actions, we empower people to build a
            greener future through technology.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-5 mt-10"
          >
            <button
              className="
                bg-green-700
                text-white
                px-8
                py-4
                rounded-full
                shadow-lg
                hover:scale-105
                hover:bg-green-800
                duration-300
              "
            >
              Explore Features
            </button>

            <button
              className="
                bg-white
                px-8
                py-4
                rounded-full
                shadow-lg
                hover:scale-105
                duration-300
              "
            >
              Watch Demo
            </button>
          </motion.div>

          {/* Floating Widgets */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="
              flex
              flex-wrap
              gap-5
              mt-12
            "
          >
            <div className="glass p-5 rounded-3xl shadow-xl">
              🌱 Carbon Tracking
            </div>

            <div className="glass p-5 rounded-3xl shadow-xl">
              🌍 Climate Education
            </div>

            <div className="glass p-5 rounded-3xl shadow-xl">
              ⚡ Eco Actions
            </div>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="
              flex
              flex-wrap
              gap-10
              mt-14
            "
          >
            <div>
              <h2 className="text-3xl font-bold text-green-700">
                10K+
              </h2>
              <p className="text-gray-500">
                Future Users
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-700">
                3+
              </h2>
              <p className="text-gray-500">
                Core Features
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-700">
                100%
              </h2>
              <p className="text-gray-500">
                Sustainability Focused
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.5,
          }}
          className="
            flex
            justify-center
            relative
          "
        >
          {/* Floating Shadow */}
          <div className="
            absolute
            w-87.5
            h-87.5
            bg-green-200
            rounded-full
            blur-[100px]
            opacity-40
          "></div>

          {/* Main Image */}
          <motion.img
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80"
            alt="Eco Blanc App"
            className="
              relative
              w-105
              rounded-[3rem]
              shadow-2xl
              border-8
              border-white
              hover:scale-105
              duration-500
            "
          />

          {/* Floating Card */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="
              absolute
              bottom-10
              -left-10
              glass
              p-5
              rounded-3xl
              shadow-xl
            "
          >
            🌎 Helping people understand their environmental impact.
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}