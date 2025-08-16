import { motion } from "framer-motion";
import { Wifi, Network, Smartphone, Database, Video, Car, ExternalLink } from "lucide-react";
import { academicData } from "@/data/academic-data";

export default function AboutSection() {
  const researchIcons = {
    "Wireless Communications and Networking": Wifi,
    "WSN, WBAN, Ad-hoc Networks, VANETs": Network,
    "Future Mobile Communication Networks": Smartphone,
    "Big Data Analytics": Database,
    "Multimedia Communication": Video
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6">About Dr. Jadoon</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="prose prose-lg text-slate-600 dark:text-slate-300">
                <p className="text-xl leading-relaxed">
                  {academicData.biography.current}
                </p>
                
                <p className="leading-relaxed">
                  {academicData.biography.background}
                </p>
                
                <p className="leading-relaxed">
                  {academicData.biography.currentResearch}
                </p>
              </div>
              
              <motion.div 
                className="bg-slate-50 dark:bg-slate-700 p-6 rounded-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Research Interests</h3>
                <div className="grid grid-cols-1 gap-3">
                  {academicData.researchInterests.map((interest, index) => {
                    const IconComponent = researchIcons[interest as keyof typeof researchIcons] || Network;
                    return (
                      <motion.div 
                        key={interest}
                        className="flex items-center"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <IconComponent className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300">{interest}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-primary-50 to-sky-50 dark:from-slate-700 dark:to-slate-600 p-8 rounded-2xl">
                <h3 className="text-2xl font-serif font-semibold text-slate-900 dark:text-white mb-6">Education</h3>
                
                <div className="space-y-6">
                  {academicData.education.map((edu, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-start"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-3 h-3 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{edu.degree}</h4>
                        <p className="text-primary-600 dark:text-primary-400 font-medium">{edu.institution}</p>
                        <p className="text-slate-600 dark:text-slate-300 text-sm">{edu.location}, {edu.year}</p>
                        {edu.distinction && (
                          <p className="text-slate-500 dark:text-slate-400 text-sm italic">{edu.distinction}</p>
                        )}
                        {edu.note && (
                          <p className="text-slate-500 dark:text-slate-400 text-sm italic">{edu.note}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <a 
                  href={academicData.personalInfo.googleScholar} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  View Publications
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
