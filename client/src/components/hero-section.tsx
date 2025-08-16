import { motion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { GraduationCap } from "lucide-react";
import { academicData } from "@/data/academic-data";

export default function HeroSection() {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector("#about") as HTMLElement;
    if (aboutSection) {
      const offsetTop = aboutSection.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-sky-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Professional headshot placeholder */}
          <motion.div 
            className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary-100 to-sky-100 flex items-center justify-center border-4 border-white shadow-xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GraduationCap className="w-24 h-24 text-primary-600" />
          </motion.div>
          
          <motion.h1 
            className="font-serif text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="gradient-text dark:text-white">{academicData.personalInfo.name}</span>
          </motion.h1>
          
          <motion.div 
            className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-4 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {academicData.personalInfo.title}
          </motion.div>
          
          <motion.div 
            className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {academicData.personalInfo.affiliations.join(" | ")}
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className="px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
              Wireless Communications
            </span>
            <span className="px-4 py-2 bg-sky-100 text-sky-800 rounded-full text-sm font-medium">
              Big Data Analytics
            </span>
            <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
              Network Research
            </span>
            <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
              Mobile Computing
            </span>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <button 
              onClick={scrollToAbout}
              className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Learn More
            </button>
            <a 
              href={academicData.personalInfo.googleScholar} 
              target="_blank" 
              rel="noopener noreferrer"
              className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-600 hover:text-white transition-colors inline-flex items-center justify-center"
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              Google Scholar
            </a>
          </motion.div>
          
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto cursor-pointer" onClick={scrollToAbout} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
