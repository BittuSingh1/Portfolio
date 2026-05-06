import { motion } from "framer-motion";
import { FaWhatsapp, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

const Contact = () => {
  return (
    <>
      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-20 px-6 md:px-16 bg-gray-900 text-white"
      >
        <h2 className="text-4xl font-bold text-center">Get In Touch</h2>
        <p className="text-center text-gray-400 mt-2">
          Have a project in mind? Let’s build something amazing together 🚀
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12 max-w-6xl mx-auto">
          
          {/* LEFT SIDE - INFO */}
          <div>
            <h3 className="text-2xl font-semibold">Contact Information</h3>
            <p className="text-gray-400 mt-3">
              I’m available for freelance work and startup collaborations. 
              Feel free to reach out anytime.
            </p>

            <div className="mt-6 space-y-3 text-gray-300">
              <p>📧 Email: singhbk755@email.com</p>
              <p>📱 Phone: +91 9708771874</p>
              <p>📍 Location: Delhi , India</p>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600">
                <FaWhatsapp />
              </a>
              <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600">
                <FaLinkedin />
              </a>
              <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600">
                <FaGithub />
              </a>
              <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-gray-800 p-6 rounded-xl shadow-lg"
          >
            <form className="flex flex-col gap-4">
              <input
                className="p-3 rounded bg-gray-900 outline-none"
                placeholder="Your Name"
              />
              <input
                className="p-3 rounded bg-gray-900 outline-none"
                placeholder="Your Email"
              />
              <textarea
                className="p-3 rounded bg-gray-900 outline-none"
                placeholder="Your Message"
                rows={4}
              />
              <button className="bg-blue-600 p-3 rounded font-semibold hover:bg-blue-700">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 text-center py-6">
        <p>
          © {new Date().getFullYear()} BK Singh. All rights reserved.
        </p>
      </footer>
    </>
  );
};

export default Contact;