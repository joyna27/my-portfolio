import { useState } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [active, setActive] = useState("home");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 text-gray-800 p-6">
      <nav className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold">Joyna Rout</h1>
        <div className="space-x-4">
          {["home", "projects", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`capitalize px-3 py-1 rounded-lg ${active === item ? "bg-purple-500 text-white" : "bg-white"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {active === "home" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-3xl font-semibold mb-4">Hi, I'm Joyna 👋</h2>
          <p className="max-w-xl">
            I'm an engineering student passionate about web development and design.
            I love creating clean and interactive user experiences.
          </p>
        </motion.div>
      )}

      {active === "projects" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-semibold mb-4">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl shadow">
              <h3 className="font-bold">Flipkart Clone</h3>
              <p className="text-sm">E-commerce frontend using HTML, CSS, JS</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow">
              <h3 className="font-bold">Bookstore App</h3>
              <p className="text-sm">Full-stack project (in progress)</p>
            </div>
          </div>
        </motion.div>
      )}

      {active === "contact" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p>Email: joynarout27@gmail.com</p>
          <p>LinkedIn: https://www.linkedin.com/in/joyna-rout-b14423349/</p>
        </motion.div>
      )}
    </div>
  );
}
