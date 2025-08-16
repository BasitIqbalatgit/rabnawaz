import { motion } from "framer-motion";
import { ExternalLink, Wifi, Network, Globe, Car, Video, Database } from "lucide-react";
import { academicData } from "@/data/academic-data";

export default function PublicationsSection() {
  const categoryIcons = {
    "WSN": Wifi,
    "Ontology": Network,
    "Semantic Web": Globe,
    "VANETs": Car,
    "Multimedia": Video,
    "default": Database
  };

  const categoryColors = {
    "WSN": "border-primary-600 bg-primary-50",
    "Ontology": "border-sky-600 bg-sky-50",
    "Semantic Web": "border-indigo-600 bg-indigo-50",
    "VANETs": "border-purple-600 bg-purple-50",
    "Multimedia": "border-green-600 bg-green-50",
    "default": "border-slate-600 bg-slate-50"
  };

  const badgeColors = {
    "WSN": "bg-primary-100 text-primary-800",
    "Ontology": "bg-sky-100 text-sky-800",
    "Semantic Web": "bg-indigo-100 text-indigo-800",
    "VANETs": "bg-purple-100 text-purple-800",
    "Multimedia": "bg-green-100 text-green-800",
    "default": "bg-slate-100 text-slate-800"
  };

  return (
    <section id="research" className="py-20 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6">Research Publications</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Contributing to the advancement of wireless communications, networking, and computer science through 
              peer-reviewed research and international collaborations.
            </p>
          </motion.div>
          
          <div className="grid gap-8">
            {academicData.publications.slice(0, 6).map((pub, index) => {
              const IconComponent = categoryIcons[pub.category as keyof typeof categoryIcons] || categoryIcons.default;
              const borderColor = categoryColors[pub.category as keyof typeof categoryColors] || categoryColors.default;
              const badgeColor = badgeColors[pub.category as keyof typeof badgeColors] || badgeColors.default;
              
              return (
                <motion.div 
                  key={index}
                  className={`p-8 rounded-xl card-hover border-l-4 bg-white dark:bg-slate-700 ${borderColor}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                        {pub.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 mb-3">
                        <strong>Authors:</strong> {pub.authors}
                      </p>
                      <p className="text-slate-600 dark:text-slate-300">
                        <strong>Venue:</strong> {pub.venue}
                        {pub.pages && `, ${pub.pages}`}
                        {pub.volume && `, ${pub.volume}`}
                        {` (${pub.year})`}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0 md:ml-6">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${badgeColor}`}>
                        <IconComponent className="w-4 h-4 mr-2" />
                        {pub.category}
                      </span>
                    </div>
                  </div>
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
            <motion.a 
              href={academicData.personalInfo.googleScholar} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <ExternalLink className="w-6 h-6 mr-3" />
              View Complete Publication List
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
