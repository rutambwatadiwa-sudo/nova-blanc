import { motion } from "framer-motion";
import {
  FaLeaf,
  FaBolt,
  FaChartBar,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

const features = [
  {
    icon: FaLeaf,
    title: "Carbon Tracker",
    text:
      "Monitor your environmental footprint through intuitive tracking tools that transform everyday activities into meaningful sustainability insights.",
    color: "from-green-100 to-green-50",
  },
  {
    icon: FaChartBar,
    title: "Climate Insights",
    text:
      "Understand complex environmental information through beautiful visualisations, interactive dashboards and easy-to-read climate data.",
    color: "from-emerald-100 to-green-50",
  },
  {
    icon: FaBolt,
    title: "Action Hub",
    text:
      "Receive personalised eco-actions and practical recommendations that empower you to make a positive impact every day.",
    color: "from-lime-100 to-green-50",
  },
  {
    icon: FaUsers,
    title: "Community",
    text:
      "Join a growing movement of environmentally conscious individuals who are learning, sharing and taking action together.",
    color: "from-teal-100 to-green-50",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="
        relative
        py-32
        bg-white
        overflow-hidden
      "
    >
      {/* Decorative Background */}
      <div className="
        absolute
        top-0
        left-0
        w-80
        h-80
        bg-green-100
        rounded-full
        blur-[120px]
        opacity-60
      " />

      <div className="
        absolute
        bottom-0
        right-0
        w-96
        h-96
        bg-emerald-100
        rounded-full
        blur-[150px]
        opacity-50
      " />

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
          className="text-center"
        >
          <p className="
            text-green-700
            font-semibold
            tracking-widest
            uppercase
          ">
            Why Choose Eco Blanc
          </p>

          <h2 className="
            heading-font
            text-5xl
            lg:text-6xl
            text-gray-900
            mt-5
          ">
            Everything You Need
            <span className="
              block
              text-green-700
            ">
              To Live Sustainably
            </span>
          </h2>

          <p className="
            text-gray-600
            text-lg
            max-w-3xl
            mx-auto
            mt-8
            leading-relaxed
          ">
            Eco Blanc combines technology,
            education and sustainability into
            one intelligent platform that helps
            people understand climate change,
            reduce their environmental impact
            and make informed eco-conscious
            decisions.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-4
          gap-8
          mt-24
        ">
          {features.map((feature, i) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                }}
                whileHover={{
                  y: -20,
                  scale: 1.04,
                }}
                className="
                  group
                  relative
                  rounded-4xl
                  p-8
                  bg-white/80
                  backdrop-blur-xl
                  border
                  border-white
                  shadow-lg
                  hover:shadow-2xl
                  duration-500
                  overflow-hidden
                "
              >
                {/* Gradient Glow */}
                <div
                  className={`
                    absolute
                    inset-0
                    bg-linear-to-br
                    ${feature.color}
                    opacity-0
                    group-hover:opacity-100
                    duration-500
                  `}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="
                    w-20
                    h-20
                    rounded-3xl
                    bg-green-50
                    flex
                    items-center
                    justify-center
                    mb-8
                    group-hover:bg-white
                    duration-500
                  ">
                    <Icon
                      className="
                        text-green-600
                        text-4xl
                        group-hover:scale-125
                        group-hover:rotate-12
                        duration-500
                      "
                    />
                  </div>

                  {/* Title */}
                  <h3 className="
                    text-2xl
                    font-semibold
                    text-gray-900
                  ">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="
                    text-gray-600
                    mt-5
                    leading-relaxed
                  ">
                    {feature.text}
                  </p>

                  {/* Link */}
                  <div className="
                    flex
                    items-center
                    gap-3
                    mt-8
                    text-green-700
                    font-medium
                    opacity-0
                    translate-y-3
                    group-hover:opacity-100
                    group-hover:translate-y-0
                    duration-500
                  ">
                    Learn More
                    <FaArrowRight />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Curved Divider */}
      <div className="
        absolute
        bottom-0
        left-0
        w-full
        overflow-hidden
        leading-none
      ">
        <svg
          viewBox="0 0 500 150"
          preserveAspectRatio="none"
          className="w-full h-24"
        >
          <path
            d="M0,50 C150,150 350,0 500,80 L500,150 L0,150 Z"
            fill="#f9fafb"
          />
        </svg>
      </div>
    </section>
  );
}