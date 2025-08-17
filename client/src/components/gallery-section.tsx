import { motion } from "framer-motion";
import { Eye, ArrowRight } from "lucide-react";
import { academicData } from "@/data/academic-data";
import { Link } from "wouter";

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6">Personal Gallery</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              A collection of moments that inspire, landscapes that captivate, and memories that 
              tell the story of life's beautiful journey.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {academicData.gallery.featured.map((item, index) => (
              <motion.div 
                key={item.id}
                className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer"
                initial={{ opacity: 0, scale: 0.8, rotateY: 25 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.03,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title}
                    className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-125 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="font-bold text-lg mb-2 text-shadow-lg">{item.title}</h3>
                      <p className="text-white/90 text-sm leading-relaxed text-shadow">{item.description}</p>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Eye className="w-6 h-6 text-white drop-shadow-lg" />
                      </motion.div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 ring-2 ring-transparent group-hover:ring-white/30 rounded-2xl transition-all duration-300"></div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link href="/gallery">
              <motion.button
                className="inline-flex items-center px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-6 h-6 mr-3" />
                View All Images
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}