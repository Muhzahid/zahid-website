import { motion } from "framer-motion";
import { FaReact, FaLaptopCode, FaRegLightbulb, FaJsSquare } from "react-icons/fa";
import { IoLanguageSharp } from "react-icons/io5";
import { MdOutlineDashboard } from "react-icons/md";
import { RiGithubFill } from "react-icons/ri";
import { BsBoxes } from "react-icons/bs";
import { SiAlmalinux } from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { SiRedux } from "react-icons/si";
import NewsTicker from "../component/AutoSlider";



export default function Career() {
  const educationList = [

    { bach: "BACHELOR", institute: "Government Collage University Lahore", year: "2018 - 2022", degree: "Bachelors in Computer Science" },
    { bach: "COURSE", degree: "Front-End Programming", year: "2023 - 2024", institute: "EVS" },
  ];

  const experienceList = [
    { role: "Frontend Developer", year: "2024 - Present", company: "Codelounge", description: "In the Front-End Development, developing responsive interfaces using HTML5, CSS, SCSS, Bootstrap,Tailwind, Maerial UI,GraphQL,SSR JavaScript(ES6), TypeScript,  React,Next, API customization and working with REST APIs and GraphQl API." },
    { role: "ITechnical Support Engineer", year: "2023 - 2024", company: "Storm Fiber", description: 'Offered remote technical support for Storm Fiber internet users, diagnosing and resolving connectivity issues in real-time.' },
  ];

  const skills = [
    { icon: <FaLaptopCode size={50} />, text: "Responsive Web Development" },
    { icon: <FaReact size={50} />, text: "Component-based architecture with React.js" },
    { icon: <FaRegLightbulb size={50} />, text: "Dark/Light mode switching" },
    { icon: <IoLanguageSharp size={50} />, text: "Language switching" },
    { icon: <MdOutlineDashboard size={50} />, text: "Dashboard Panel Design and Construction" },
    { icon: <FaJsSquare size={50} />, text: "Interactivity with JavaScript" },
    { icon: <FaLaptopCode size={50} />, text: "Code testing and debugging" },
    { icon: <RiGithubFill size={50} />, text: "Version control with Git" },
    { icon: <BsBoxes size={50} />, text: "Creating a Reusable Component" },
    { icon: <SiAlmalinux size={50} />, text: "UI/UX Design Integration" },
    { icon: <TbApi size={50} />, text: "REST API Integration" },
    { icon: <SiRedux size={50} />, text: "Gallobally State Mengement" },
  ];

  return (
    <section className="px-4 min-h-screen bg-gradient-to-r
  from-white
  via-blue-200
  to-white flex flex-col justify-center relative overflow-hidden">

      {/* Center Gradient Circle */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[300px] h-[300px] bg-gradient-to-br from-blue-300 to-blue-200 rounded-full blur-3xl opacity-50"></div>
      </div>
      <div className="grid gap-6 md:grid-cols-2  w-full">

        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-10 sm:p-8"
        >
          <div className="flex flex-col items-center">
            <h2 className="text-3xl font-bold mb-2 text-center text-blue-900">
              Education
            </h2>
            <div className="w-[80px] h-[4px] bg-gradient-to-r from-blue-700 to-blue-500 rounded"></div>
          </div>

          <ul className="space-y-4 mt-4">
            {educationList.map((edu, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative border space-y-1 border-gray-300 rounded-lg p-4 shadow-lg hover:shadow-md transition overflow-hidden"
              >
                <p className="text-lg font-semibold text-blue-500">{edu.bach}</p>
                <p className="text-lg font-semibold">{edu.institute}</p>
                <p className="text-[14px] font-[400]">{edu.degree}</p>
                <p className="text-xs text-gray-500">{edu.year}</p>

                {/* Animated bottom border */}
                <motion.span
                  className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-blue-800 to-blue-500"
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Experience Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-10 pb-4 sm:p-8 sm:pb-0 pb-8"
        >
          <div className="flex flex-col items-center">
            <h2 className="text-3xl font-bold mb-2 text-center text-blue-900">
              Experience
            </h2>
            <div className="w-[80px] h-[4px] bg-gradient-to-r from-blue-700 to-blue-500 rounded"></div>
          </div>

          <ul className="space-y-4 mt-4">
            {experienceList.map((exp, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative border border-gray-300 space-y-2 rounded-lg p-4 shadow-lg  hover:shadow-2xl hover:border transition overflow-hidden"
              >
                <p className="text-lg font-semibold text-blue-500">{exp.role}</p>
                <p className="text-[18px] font-[600] text-black">{exp.company}</p>
                <p className="text-[16px] font-[400] text-gray-600">{exp.description}</p>
                <p className="text-[14px] font-[400] text-gray-500">{exp.year}</p>

                {/* Animated bottom border */}
                <motion.span
                  className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-blue-800 to-blue-500"
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.li>
            ))}
          </ul>
        </motion.div>

      </div>

      <div className="flex flex-col items-center sm:pt-20 pt-0 pb-10">
        <h2 className="text-3xl font-bold mb-2 text-center text-blue-900">
          My Specialization
        </h2>
        <div className="w-[80px] h-[4px] bg-gradient-to-r from-blue-700 to-blue-500 rounded"></div>
      </div>

      <div className=" w-full px-0 sm:px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.2)" }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-gray-300 rounded-2xl p-4 shadow-lg flex flex-col items-center text-center group"
            >
              <motion.div
                className="mb-4 transition-colors duration-300 group-hover:text-blue-800 text-gray-700"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {skill.icon}
              </motion.div>
              <p className="text-gray-700 text-[16px] font-[600]">{skill.text}</p>
            </motion.div>
          ))}
        </div>


      </div>

      <div className=" w-full sm:px-4 px-0 mb-8">

        <div className="flex flex-col items-center pt-20 pb-10">
          <h2 className="text-3xl font-bold mb-2 text-center text-blue-900">
            Skills
          </h2>
          <div className="w-[40px] h-[4px] bg-gradient-to-r from-blue-700 to-blue-500 rounded"></div>
        </div>

        <NewsTicker />

      </div>
    </section>
  );
}
