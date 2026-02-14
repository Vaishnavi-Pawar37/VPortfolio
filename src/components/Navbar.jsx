import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleMobileClick = () => {
    setIsOpen(false);
  };

  return (
    /* FIXED: z-[100] -> z-100 */
    <nav className="fixed top-0 left-0 w-full z-100 bg-[#05080a]/80 backdrop-blur-md border-b border-slate-900/50">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black tracking-tighter"
        >
          <a href="#" className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            &lt;VP /&gt;
          </a>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="relative text-slate-400 font-mono text-xs uppercase tracking-widest hover:text-emerald-400 transition-colors"
              whileHover="hover"
            >
              {link.name}
              <motion.div
                className="absolute -bottom-2 left-0 h-px bg-emerald-400"
                initial={{ width: 0 }}
                variants={{ hover: { width: '100%' } }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </motion.a>
          ))}
        </div>

        {/* Desktop Resume Button */}
        <motion.a
          href="Vaishnavi Pawar.pdf"
          target="_blank"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="hidden md:block px-5 py-2 border border-emerald-500/30 text-emerald-400 text-xs font-mono rounded-full hover:bg-emerald-500/10 transition-all cursor-pointer"
        >
          Resume.pdf
        </motion.a>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            /* FIXED: z-[110] -> z-110 */
            className="p-2 text-slate-400 hover:text-emerald-400 transition-colors focus:outline-none relative z-110"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            /* FIXED: z-[105] -> z-105 */
            className="md:hidden fixed top-0 left-0 w-full bg-[#05080a] z-105 overflow-hidden flex flex-col justify-center"
          >
            <div className="flex flex-col gap-8 px-8 py-10 items-center">
              {navLinks.map((link) => (
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={link.name}
                  href={link.href}
                  onClick={handleMobileClick}
                  className="text-slate-300 font-mono text-xl uppercase tracking-[0.2em] hover:text-emerald-400 transition-colors py-2"
                >
                  {link.name}
                </motion.a>
              ))}
              {/* FIXED: max-w-[200px] -> max-w-50 AND h-[1px] -> h-px */}
              <div className="w-full max-w-50 h-px bg-slate-900 my-2" />
              <a
                href="Vaishnavi Pawar.pdf"
                target="_blank"
                className="px-8 py-4 border border-emerald-500/30 text-emerald-400 text-sm font-mono rounded-xl hover:bg-emerald-500/10 active:scale-95 transition-all"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;