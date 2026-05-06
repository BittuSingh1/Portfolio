import { motion } from "framer-motion";
import { useState, useEffect } from "react";

import bg1 from "../assets/img.jpg";
import bg2 from "../assets/dg.jpg";
import bg3 from "../assets/v1.jpg";
import bg4 from "../assets/img2.png";
import bg5 from "../assets/img3.jpg";


const images = [bg1, bg2, bg3, bg4, bg5];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute w-full h-full bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${images[index]})` }}
      />

      {/* Overlay */}
      <div className="absolute w-full h-full bg-black/60" />

      {/* Content */}
      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-white"
        >
          Hi, I'm Bittu Singh
        </motion.h1>

        <p className="mt-4 text-lg text-gray-300">
          I build modern and high-converting websites
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-6 px-6 py-3 bg-blue-600 rounded-lg"
        >
          Hire Me
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;