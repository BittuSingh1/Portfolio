import { motion } from "framer-motion";

import p from "../assets/project.jpg";
import p1 from "../assets/project1.jpg";
import p2 from "../assets/project3.jpg";

const project = () => {
  const projects = [
    {
      title: "Business Website",
      desc: "A modern and responsive business website designed to increase customer engagement and generate leads.",
      tech: ["React", "Tailwind", "SEO"],
      live: "#",
      code: "#",
      image: p,
    },
    {
      title: "E-commerce Store",
      desc: "A fully functional online store with product listing, cart system, and secure checkout experience.",
      tech: ["React", "Redux", "Stripe"],
      live: "#",
      code: "#",
      image: p1,
    },
    {
      title: "Portfolio Website",
      desc: "A clean and animated developer portfolio showcasing projects, skills, and contact details.",
      tech: ["React", "Framer Motion"],
      live: "#",
      code: "#",
      image: p2,
    },
    {
      title: "Landing Page",
      desc: "High-converting landing page designed for marketing campaigns and lead generation.",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "#",
      code: "#",
      image: p,
    },
    {
      title: "Blog Website",
      desc: "Dynamic blog platform with responsive UI and SEO optimization for better reach.",
      tech: ["React", "API", "Tailwind"],
      live: "#",
      code: "#",
      image: p1,
    },
    {
      title: "Admin Dashboard",
      desc: "Interactive dashboard with charts, analytics, and user management system.",
      tech: ["React", "Chart.js", "Firebase"],
      live: "#",
      code: "#",
      image: p2,
    },
  ];

  return (
    <section id="project" className="py-20 px-6 md:px-16 bg-gray-900 text-white">
      <h2 className="text-4xl text-center font-bold">My Projects</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg"
          >
            {/* Image */}
            <div className="h-40 overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="text-gray-400 mt-2 text-sm">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mt-3">
                {p.tech.map((t, idx) => (
                  <span key={idx} className="text-xs bg-gray-700 px-3 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-4">
                <a href={p.live} className="px-4 py-2 bg-blue-600 rounded text-sm">
                  Live
                </a>
                <a href={p.code} className="px-4 py-2 bg-gray-700 rounded text-sm">
                  Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default project;