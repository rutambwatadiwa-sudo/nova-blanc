import { motion } from "framer-motion";
import { FaLeaf } from "react-icons/fa";

export default function FloatingLeaves() {
  const leaves = [1, 2, 3, 4, 5];

  return (
    <>
      {leaves.map((leaf) => (
        <motion.div
          key={leaf}
          className="fixed text-green-300 opacity-30 pointer-events-none"
          style={{
            left: `${leaf * 20}%`,
            top: `${leaf * 10}%`,
          }}
          animate={{
            y: [0, -40, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: 6 + leaf,
            repeat: Infinity,
          }}
        >
          <FaLeaf size={40} />
        </motion.div>
      ))}
    </>
  );
}