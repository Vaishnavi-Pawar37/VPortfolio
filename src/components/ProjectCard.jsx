import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      /* Converted to flex column with h-full so cards in a grid stretch equally */
      className="group relative flex flex-col h-full bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-emerald-500/40 transition-all duration-500"
    >
      {/* Image Section - Only renders if an image is provided */}
      {project.image && (
        <div className="relative h-48 sm:h-52 w-full overflow-hidden shrink-0">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Overlay Gradient - Fixed Tailwind v4 syntax */}
          <div className="absolute inset-0 bg-linear-to-t from-[#05080a] via-[#05080a]/40 to-transparent opacity-90" />
          
          {/* Floating Github Link on Image */}
          {project.github && (
            <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
              <a 
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-900/80 backdrop-blur-sm border border-slate-700 text-slate-300 rounded-full hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all block shadow-lg"
              >
                <Github size={18} />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Content Section */}
      <div className="p-6 md:p-8 flex flex-col grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
            {project.title}
          </h3>
        </div>

        {/* 'grow' allows the description to take up available space, pushing tags down */}
        <p className="text-slate-400 text-sm leading-relaxed mb-6 grow">
          {project.description}
        </p>

        {/* Tech Tags - Removed mb-6 to eliminate dead space at the bottom */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono uppercase tracking-widest rounded-lg border border-emerald-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;