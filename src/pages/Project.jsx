import { motion } from 'framer-motion';
import pizza from '../assets/images/pizzdashboard.png';
import loans from '../assets/images/loanappdashboard.png';
import resbooking from '../assets/images/resturent-booking.png';
import add from '../assets/images/addpanel.png';
import hashpanel from '../assets/images/hashpanel.png';
import hrpage from '../assets/images/hrpage.png';


const projects = [
  {
    id: 1,
    title: "Pizza Order app",
    description: "Responsive ReactJS pizza ordering app with Redux, customizable pizzas, cart, and checkout. Used lazy loading, Suspense, and code splitting for fast, smooth performance across devices.",
    image: pizza,
    link: "https://first-pizzza.vercel.app/",
  },
  {
    id: 2,
    title: "Omorous Loan app",
    description: "ReactJS front-end for Omerous loans using Redux, Tailwind, and theme switching. Includes caching, lazy loading, Suspense, analytics, and responsive design.",
    image: loans,
    link: "https://omorous.vercel.app/",
  },
  {
    id: 3,
    title: "Restaurant Booking",
    description: "Responsive ReactJS restaurant booking app with Redux, table reservations, and service selection. Added lazy loading, Suspense, and code splitting for a fast, intuitive experience across all devices.",
    image: resbooking,
    link: "https://omorous.vercel.app/",
  },
  {
    id: 4,
    title: "Admin Pannel",
    description: "Built a responsive company admin panel in ReactJS with Tailwind CSS for managing users, data, and analytics. Integrated lazy loading, Suspense, and optimized components for fast, smooth performance across devices.",
    image: add,
  },
  {
    id: 5,
    title: "codelounge Pannel",
    description: "Created a mobile-friendly company admin panel with HTML and Bootstrap, enabling efficient user, data, and analytics control. Designed with a modern interface and optimized for seamless use on all devices.",
    image: hashpanel,
  },
  {
    id: 6,
    title: "Hr Mangement System",
    description: "Responsive HR Management System in Next.js with Tailwind CSS and Redux, managing attendance, payroll, and leave tracking. Used lazy loading, Suspense, and code splitting for a fast, seamless experience across all devices..",
    image: hrpage,
  },
];

export default function Project() {
  return (
    <section className=" bg-white px-4 min-h-screen flex flex-col justify-center">
      <div className="flex flex-col items-center pb-10">
        <h2 className="text-3xl font-bold mb-2 text-cent pt-10 text-blue-900">
          My Projects
        </h2>
        <div className="w-[100px] h-[4px] bg-gradient-to-r from-blue-700 to-blue-500 rounded"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-20">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className='rounded-md'>
              <img
                src={project.image}
                alt={project.title}
                className="w-full object-cover rounded-md"
              />
            </div>
            <div className="p-4 ">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-gray-600 mt-2">{project.description}</p>
         
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
