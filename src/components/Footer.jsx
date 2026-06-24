import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="
        bg-gray-950
        text-white
        py-24
      "
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="
          grid
          lg:grid-cols-2
          gap-20
        ">

          <div>
            <h2 className="text-4xl font-serif">
              Stay Connected
            </h2>

            <p className="text-gray-400 mt-6">
              Subscribe to receive climate insights,
              product updates and sustainability tips.
            </p>

            <div className="flex gap-4 mt-8">

              <input
                type="email"
                placeholder="Email address"
                className="
                  px-6 py-4
                  rounded-full
                  text-black
                  w-full
                "
              />

              <button className="
                bg-green-600
                px-8
                rounded-full
              ">
                Join
              </button>

            </div>
          </div>

          <div>

            <h3 className="text-3xl">
              Contact
            </h3>

            <div className="space-y-4 mt-8 text-gray-400">

              <p>📧 info@novablanc.com</p>
              <p>📍 Harare, Zimbabwe</p>
              <p>📱 +263 XX XXX XXXX</p>

            </div>

            <div className="flex gap-8 mt-10 text-2xl">
              <FaFacebook />
              <FaInstagram />
              <FaLinkedin />
              <FaEnvelope />
            </div>

          </div>

        </div>

        <div className="
          border-t
          border-gray-700
          mt-20
          pt-8
          text-center
          text-gray-500
        ">
          © 2026 Nova Blanc. Building a greener future.
        </div>

      </div>
    </footer>
  );
}