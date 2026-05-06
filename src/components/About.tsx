import { motion } from "framer-motion";
import profile from "../assets/profile.png"; 

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-6 md:px-16 bg-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Image */}
        <motion.img
          src={profile}
          alt="Bittu Singh"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl shadow-lg w-full"
        />

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>

          <p className="text-gray-300 leading-relaxed">
            Hello! I'm <span className="text-blue-500 font-semibold">Bittu Singh</span>, 
            a passionate web developer specializing in modern and high-performance websites. 
            I focus on building fast, responsive, and user-friendly applications using React.
          </p>

          <p className="text-gray-400 mt-4">
            I help businesses grow online by creating websites that not only look great 
            but also convert visitors into customers. My goal is to deliver real value 
            through clean code and modern design.
          </p>

          {/* Skills */}
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3">Skills</h3>
            <div className="flex flex-wrap gap-3">
              {["HTML", "CSS","Tailwind", "JavaScript", "React", "Angular", "DevOps","Python","Figma","Full-Stack","DBA","Cloud"].map(
                (skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gray-800 rounded-lg text-sm"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="mt-6 px-6 py-3 bg-blue-600 rounded-lg"
          >
            Download CV
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;