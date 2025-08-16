import { motion } from "framer-motion";
import { ExternalLink, Mail, Building } from "lucide-react";
import { academicData } from "@/data/academic-data";

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="font-serif text-2xl font-semibold text-white mb-4">
            {academicData.personalInfo.name}
          </div>
          <p className="text-slate-400 dark:text-slate-500 mb-6">
            {academicData.personalInfo.title} | Research Fellow | Academic Researcher
          </p>
          <motion.div 
            className="flex justify-center space-x-6 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.a 
              href={academicData.personalInfo.googleScholar} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 dark:text-slate-500 hover:text-white transition-colors"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.2 }}
            >
              <ExternalLink className="w-6 h-6" />
            </motion.a>
            <motion.a 
              href={`mailto:${academicData.personalInfo.email}`}
              className="text-slate-400 dark:text-slate-500 hover:text-white transition-colors"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.2 }}
            >
              <Mail className="w-6 h-6" />
            </motion.a>
            <motion.div
              className="text-slate-400 dark:text-slate-500 hover:text-white transition-colors cursor-pointer"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.2 }}
            >
              <Building className="w-6 h-6" />
            </motion.div>
          </motion.div>
          <motion.div 
            className="border-t border-slate-800 pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-500 dark:text-slate-600 text-sm">
              © 2024 {academicData.personalInfo.name}. All rights reserved. | COMSATS University, Abbottabad
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
