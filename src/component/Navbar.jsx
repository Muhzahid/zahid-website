import { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
// import logo from '../assets/logo.png'; // Uncomment and use if logo available

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed w-full bg-white shadow z-50 px-6 py-5"
    >
      <div className="flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          {/* <img src={logo} alt="Logo" className="h-10 w-auto" /> */}
          <span className="text-xl font-bold text-indigo-700">My Portfolio</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {['home', 'about', 'Career', 'project' ].map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="text-lg font-medium text-blue-900 hover:text-blue-500 transition duration-300"
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-indigo-700 focus:outline-none"
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden mt-4 flex flex-col items-center space-y-4 overflow-hidden"
          >
            {['home', 'about', 'project', 'contact', ].map((link) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={() => setIsOpen(false)}
                className="block text-lg font-medium text-gray-700 hover:text-indigo-600 transition duration-300"
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
