import { motion } from "framer-motion";
import { Globe, Satellite, Cpu, GraduationCap, Network, Cog, MapPin } from "lucide-react";
import { academicData } from "@/data/academic-data";

export default function ConferencesSection() {
  const typeIcons = {
    "International": Globe,
    "IEEE": Cpu,
    "Workshop": GraduationCap,
    "default": Network
  };

  const typeColors = {
    "International": "bg-primary-100 text-primary-600",
    "IEEE": "bg-indigo-100 text-indigo-600",
    "Workshop": "bg-purple-100 text-purple-600",
    "default": "bg-slate-100 text-slate-600"
  };

  const badgeColors = {
    "International": "bg-primary-100 text-primary-800",
    "IEEE": "bg-indigo-100 text-indigo-800",
    "Workshop": "bg-purple-100 text-purple-800",
    "default": "bg-slate-100 text-slate-800"
  };

  return (
    <section id="conferences" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6">Conference Participation</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Active participation in national and international conferences, workshops, and academic events 
              to share research findings and collaborate with global research community.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {academicData.conferences.map((conf, index) => {
              const IconComponent = typeIcons[conf.type as keyof typeof typeIcons] || typeIcons.default;
              const iconColor = typeColors[conf.type as keyof typeof typeColors] || typeColors.default;
              const badgeColor = badgeColors[conf.type as keyof typeof badgeColors] || badgeColors.default;
              
              return (
                <motion.div 
                  key={index}
                  className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg card-hover"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${iconColor}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-tight">{conf.name}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {conf.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-3">{conf.date}</p>
                  <span className={`inline-block px-3 py-1 text-xs rounded-full ${badgeColor}`}>
                    {conf.type}
                  </span>
                </motion.div>
              );
            })}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Participated in <strong>15+ international conferences</strong> and workshops across multiple countries
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Pakistan", "China", "Germany", "Poland", "Indonesia", "UAE"].map((country, index) => (
                <motion.span 
                  key={country}
                  className="px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <MapPin className="w-4 h-4 mr-2 inline" />
                  {country}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
