import { motion } from "framer-motion";

const Navbar = () => {
  const menuItems = ["home", "about", "project", "contact"];

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="flex justify-between p-6 bg-black sticky top-0 z-50">
      {/* <h1 className="text-xl font-bold">Bittu Singh</h1> */}
<h1 className="text-xl font-bold tracking-wide">
  BK Singh <span className="text-blue-500">| Web Developer</span>
</h1>
      <ul className="flex gap-6">
        {menuItems.map((item) => (
          <motion.li
            key={item}
            whileHover={{ scale: 1.2 }}
            className="cursor-pointer capitalize"
            onClick={() => handleScroll(item)}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;