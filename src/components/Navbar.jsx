import { useState } from "react";
import {
  FaLeaf,
  FaBars,
  FaTimes,
  FaDownload,
} from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Features", href: "#features" },
    { name: "App", href: "#app" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        className="
          fixed
          top-0
          left-0
          w-full
          z-50
          bg-white/20
          backdrop-blur-xl
          border-b
          border-white/30
          shadow-sm
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-6
            lg:px-8
            py-5
            flex
            items-center
            justify-between
          "
        >
          {/* Logo */}
          <a
            href="#"
            className="
              flex
              items-center
              gap-3
              group
            "
          >
            <div
              className="
                w-11
                h-11
                rounded-2xl
                bg-green-50
                flex
                items-center
                justify-center
                shadow-md
                group-hover:rotate-12
                duration-300
              "
            >
              <FaLeaf className="text-green-600 text-xl" />
            </div>

            <h1
              className="
                text-3xl
                font-bold
                tracking-tight
                text-gray-900
              "
            >
              Nova Blanc
            </h1>
          </a>

          {/* Desktop Links */}
          <div
            className="
              hidden
              md:flex
              items-center
              gap-12
              text-lg
              font-medium
            "
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  relative
                  text-gray-700
                  hover:text-green-700
                  duration-300

                  after:absolute
                  after:left-0
                  after:-bottom-2
                  after:h-0.5
                  after:w-0
                  after:bg-green-700
                  after:duration-300

                  hover:after:w-full
                "
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Download Button */}
          <button
            className="
              hidden
              md:flex
              items-center
              gap-3
              bg-green-700
              text-white
              px-7
              py-3.5
              rounded-full
              shadow-lg
              hover:bg-green-800
              hover:scale-105
              duration-300
            "
          >
            <FaDownload />
            Download App
          </button>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              md:hidden
              text-gray-800
              text-2xl
            "
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`
          fixed
          top-23
          left-0
          w-full
          z-40
          bg-white/90
          backdrop-blur-xl
          shadow-xl
          overflow-hidden
          transition-all
          duration-500
          ${
            menuOpen
              ? "max-h-125 py-8"
              : "max-h-0 py-0"
          }
        `}
      >
        <div
          className="
            flex
            flex-col
            items-center
            gap-8
            text-lg
            font-medium
          "
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="
                text-gray-700
                hover:text-green-700
                duration-300
              "
            >
              {link.name}
            </a>
          ))}

          <button
            className="
              flex
              items-center
              gap-3
              bg-green-700
              text-white
              px-7
              py-3.5
              rounded-full
              shadow-lg
            "
          >
            <FaDownload />
            Download App
          </button>
        </div>
      </div>
    </>
  );
}