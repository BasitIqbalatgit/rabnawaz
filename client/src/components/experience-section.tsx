import { motion } from "framer-motion";
import { academicData } from "@/data/academic-data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6">Professional Experience</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          </motion.div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-primary-200"></div>
            
            <div className="space-y-12">
              {academicData.professionalExperience.map((exp, index) => (
                <motion.div 
                  key={index}
                  className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-8 items-center ${
                    index % 2 === 0 ? "" : "md:grid-flow-col-dense"
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`timeline-item relative ${
                    index % 2 === 0 ? "md:text-right md:pr-8" : "md:pl-8 md:col-start-2"
                  }`}>
                    <motion.div 
                      className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg card-hover"
                      whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-sm text-primary-600 font-semibold mb-2">
                        {exp.period}
                        {exp.current && (
                          <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{exp.position}</h3>
                      <p className="text-slate-600 dark:text-slate-300 mb-2">{exp.institution}</p>
                      {exp.department && (
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{exp.department}</p>
                      )}
                      {exp.grade && (
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{exp.grade}</p>
                      )}
                      {exp.location && (
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{exp.location}</p>
                      )}
                    </motion.div>
                  </div>
                  {index % 2 === 0 ? (
                    <div className="hidden md:block"></div>
                  ) : (
                    <div className="hidden md:block md:col-start-1"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
