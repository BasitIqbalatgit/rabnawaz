import { motion } from "framer-motion";
import { Building, FlaskConical, Phone, CheckCircle, Quote } from "lucide-react";
import { academicData } from "@/data/academic-data";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-sky-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Get In Touch</h2>
            <div className="w-24 h-1 bg-white mx-auto mb-4"></div>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Feel free to reach out for research collaborations, academic discussions, 
              or any inquiries related to computer science and networking.
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-primary-700 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Primary Affiliation</h3>
                  <p className="text-primary-100">
                    {academicData.personalInfo.address.department}<br />
                    {academicData.personalInfo.address.institution}<br />
                    {academicData.personalInfo.address.location}
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-primary-700 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <FlaskConical className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Research Affiliation</h3>
                  <p className="text-primary-100">
                    Adjunct Research Fellow<br />
                    Key Laboratory of Wireless Optical Communication<br />
                    USTC, Hefei, China
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-primary-700 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Phone</h3>
                  <p className="text-primary-100">{academicData.personalInfo.phone}</p>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-serif font-semibold mb-6">Research Interests</h3>
              <div className="space-y-4">
                {academicData.researchInterests.map((interest, index) => (
                  <motion.div 
                    key={interest}
                    className="flex items-center"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="w-5 h-5 text-primary-300 mr-3 flex-shrink-0" />
                    <span>{interest}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                className="mt-8 pt-8 border-t border-white/20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <p className="text-primary-100 text-sm text-center italic">
                  <Quote className="w-4 h-4 inline mr-2" />
                  "Hope for the Best, Plan for the Worst"
                  <Quote className="w-4 h-4 inline ml-2 rotate-180" />
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
