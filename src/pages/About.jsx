import { motion } from 'framer-motion';
import z from '../assets/images/z.jpeg';
import { FiPhone } from "react-icons/fi";
import { LuMail } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";




export default function About() {
  return (
    <section className="bg-white px-4 min-h-screen flex flex-col justify-center relative">

      {/* Row 1: CV Download Button */}
      <div className="flex justify-center mb-8 mt-14">
        <a
          href="/muhammadzahid.pdf"
          download
          className="bg-white text-blue-900 font-semibold px-6 py-3 border-2 border-blue-800 rounded-2xl shadow hover:bg-blue-900 hover:border-0 hover:text-white transition"
        >
          Download CV
        </a>
      </div>

      {/* Row 2: Two Columns */}
      <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto w-full mb-6">

        {/* Right Column (Image) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="md:w-1/2  p-1 sm:p-6"
        >
          <img
            src={z}
            alt="Profile"
            className="w-full h-full object-cover rounded-lg"
          />
        </motion.div>

        {/* Left Column (Text) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 sm:p-4"
        >
          <h2 className="text-4xl font-bold mb-4 text-blue-900">Who Am I?</h2>
          <p className="text-[20px] sm:text-[22px] md:text-[26px] font-[700]">
            I am <span className="text-blue-900">Muhammad Zahid</span>, a React.js and Next.js Developer
          </p>

          <p className="mt-2 mb-4 text-[16px] font-[400]">
            I am seeking a challenging and rewarding position where I can apply my skills, creativity, and dedication to contribute to organizational success. I thrive in collaborative environments that encourage innovation and problem-solving, and I am eager to work alongside a talented team to achieve shared goals. My ambition is to play a key role in a forward-thinking organization that values integrity, performance, and growth, while making a measurable impact through my contributions. I aspire not only to advance my own career but also to bring measurable value to the company by delivering high-quality work, fostering positive relationships, and embracing challenges as opportunities for growth.
          </p>

          <div className='space-y-1'>
            <div className="flex gap-8 items-center">
              <FiPhone className="text-blue-900 sm:text-xl" />
              <p className='text-[14px] sm:text-[16px]'>+92 3041536470</p>
            </div>
            <div className="flex gap-4 sm:gap-8 items-center flex-wrap">
              <LuMail className="text-blue-900 text-[14px] sm:text-xl" />
              <p className='text-[14px] sm:text-[16px]'>muhammadzahid470786@gmail.com</p>
            </div>
            <div className="flex gap-8 items-center">
              <IoLocationOutline className="text-blue-900 text-xl" />
              <p className='text-[14px] sm:text-[16px]'>Lahore Punjab Pakistan</p>
            </div>
          </div>


        </motion.div>
      </div>

      {/* Row 3: News Ticker */}
    </section>
  );
}
