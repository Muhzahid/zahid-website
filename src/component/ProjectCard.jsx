import { motion } from 'framer-motion';

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      className="border rounded-lg p-6 shadow hover:shadow-lg"
    >
      <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
      <p className="mb-4">{project.description}</p>
      <a href={project.link} className="text-indigo-500 underline">
        Dekhain
      </a>
    </motion.div>
  );
}