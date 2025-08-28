import { motion } from 'framer-motion';
import aa from '../assets/images/a.png';


export default function Home() {
  return (
    <main className="min-h-screen flex bg-gradient-to-r
  from-white
  via-blue-200
  to-white flex-col justify-center items-center pt-24 text-center px-4">
      <span className="w-[250px] h-[250px] rounded-full border-[5px] border-indigo-600 overflow-hidden mb-6">
        <img
          src={aa}
          alt="Profile"
          className="w-full h-full object-cover bg-white"
        />
      </span>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl sm:text-5xl font-extrabold mb-4"
      >
        <span className="text-blue-900">Muhammad Zahid</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg max-w-xl"
      >
        This is my official portfolio website to showcase all my work related to <span className="text-indigo-600 font-[600]">React.js</span> and <span className="text-indigo-600 font-[600]">Next.js</span>
      </motion.p>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8"
      >

      </motion.div>


    </main>
  );
}
