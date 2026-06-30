import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, Presentation, GraduationCap } from 'lucide-react';

// --- REUSABLE CARD COMPONENT ---
// This ensures every certificate looks exactly the same size and style
const CertificateCard = ({ cert, index }) => (
  <motion.a
    href={cert.link}
    target={cert.link !== "#" ? "_blank" : "_self"}
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group flex flex-col h-full bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-all duration-500"
  >
    {/* Image Section */}
    <div className="relative h-48 overflow-hidden bg-slate-800 shrink-0">
      <img 
        src={cert.image} 
        alt={cert.title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        onError={(e) => { e.target.src = "https://via.placeholder.com/400x250?text=Certificate"; }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent opacity-90" />
      
      {/* Floating Link Icon */}
      {cert.link !== "#" && (
        <div className="absolute top-4 right-4 p-2 bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-full text-slate-300 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <ExternalLink size={16} />
        </div>
      )}
    </div>
    
    {/* Content Section */}
    <div className="p-6 md:p-8 flex flex-col grow">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-slate-800/50 border border-slate-700/50 rounded-xl">
          {cert.icon}
        </div>
        <span className="text-slate-500 font-mono text-[10px] uppercase tracking-wider line-clamp-1">
          {cert.category}
        </span>
      </div>
      
      <h4 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors mb-4 line-clamp-2">
        {cert.title}
      </h4>
      
      {/* Pushes the footer to the bottom */}
      <div className="mt-auto pt-4 border-t border-slate-800/50 flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span className="truncate pr-4">{cert.issuer}</span>
        <span className="shrink-0">{cert.date}</span>
      </div>
    </div>
  </motion.a>
);


const Certificates = () => {
  // --- DATA DEFINITIONS ---
  const professional = [
    {
      title: "Unleashing Innovation: The Generative AI Revolution",
      issuer: "AWS | SheKnowsAI",
      date: "Dec 2024",
      image: "participant1.png",
      link: "#",
      category: "Professional",
      icon: <Award className="text-emerald-400" size={20} />
    },
    {
      title: "SIDDHA-HACKATHON 2023",
      issuer: "Shri Siddheshwar Women's Polytechnic",
      date: "Sep 2023",
      image: "participant2.png",
      link: "#",
      category: "Professional",
      icon: <ShieldCheck className="text-emerald-400" size={20} />
    },
    {
      title: "TECHATHON 1.0",
      issuer: "N B Navale Sinhgad College",
      date: "Oct 2025",
      image: "participant3.png",
      link: "#",
      category: "Professional",
      icon: <ShieldCheck className="text-emerald-400" size={20} />
    }
  ];

  const workshops = [
    {
      title: "Solution Architecture Workshop",
      issuer: "Shamgar Software Solutions",
      date: "Nov 2025",
      image: "workshop1.png",
      link: "#",
      category: "Workshop",
      icon: <Presentation className="text-cyan-400" size={20} />
    },
    {
      title: "Workshop on AI Tools & Best Practices",
      issuer: "Shamgar Software Solutions",
      date: "Nov 2025",
      image: "workshop2.png",
      link: "#",
      category: "Workshop",
      icon: <Presentation className="text-cyan-400" size={20} />
    }
  ];

  const coursework = [
    {
      title: "Cyber Job Simulation",
      issuer: "Deloitte | Forage",
      date: "Mar 2026",
      image: "compeletion4.jpeg", 
      link: "#",
      category: "Coursework",
      icon: <GraduationCap className="text-amber-400" size={20} />
    },
    {
      title: "Introduction to Prompt Engineering with GitHub Copilot",
      issuer: "Microsoft | Simplilearn",
      date: "Dec 2025",
      image: "compeletion1.png",
      link: "https://certificates.simplicdn.net/share/9629167_9778914_1766577401168.pdf",
      category: "Coursework",
      icon: <GraduationCap className="text-amber-400" size={20} />
    },
    {
      title: "Introduction to Generative AI Studio",
      issuer: "Google Cloud | Simplilearn",
      date: "Dec 2025",
      image: "compeletion2.png",
      link: "https://certificates.simplicdn.net/share/9609558_97789141766156889655.pdf",
      category: "Coursework",
      icon: <GraduationCap className="text-amber-400" size={20} />
    },
    {
      title: "Get Started with Databricks for Generative AI",
      issuer: "Databricks | Simplilearn",
      date: "Dec 2025",
      image: "compeletion3.png",
      link: "https://certificates.simplicdn.net/share/9511991_97789141764861421798.pdf",
      category: "Coursework",
      icon: <GraduationCap className="text-amber-400" size={20} />
    }
  ];

  return (
    <section id="certificates" className="py-24 bg-[#05080a]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* --- MAIN PAGE HEADER --- */}
        <div className="mb-20 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            My <span className="text-emerald-400">Certificates</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 mt-4 max-w-2xl"
          >
            A collection of my professional certifications, workshop participations, and continuous learning coursework.
          </motion.p>
        </div>

        {/* --- 01. PROFESSIONAL SECTION --- */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-px w-8 bg-emerald-500"></div>
            <h3 className="text-emerald-400 font-mono text-sm uppercase tracking-widest">
              01. Professional Participations
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {professional.map((cert, index) => (
              <CertificateCard key={`prof-${index}`} cert={cert} index={index} />
            ))}
          </div>
        </div>

        {/* --- 02. WORKSHOPS SECTION --- */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-px w-8 bg-cyan-500"></div>
            <h3 className="text-cyan-400 font-mono text-sm uppercase tracking-widest">
              02. Workshops & Bootcamps
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workshops.map((cert, index) => (
              <CertificateCard key={`work-${index}`} cert={cert} index={index} />
            ))}
          </div>
        </div>

        {/* --- 03. COURSEWORK SECTION --- */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-px w-8 bg-amber-500"></div>
            <h3 className="text-amber-400 font-mono text-sm uppercase tracking-widest">
              03. Coursework Completions
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coursework.map((cert, index) => (
              <CertificateCard key={`course-${index}`} cert={cert} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certificates;