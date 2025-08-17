import { motion } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, Code, Network, Smartphone, HardDrive, Calculator, Building2, BarChart3, Shield, GraduationCap, ExternalLink } from "lucide-react";
import { academicData } from "@/data/academic-data";

const courseIcons = {
  "programming-fundamentals": Code,
  "object-oriented-programming": Code,
  "telecom-network-design": Network,
  "telecom-network-management": Network,
  "mobile-communication": Smartphone,
  "operating-system-concepts": HardDrive,
  "digital-logic-design": Calculator,
  "management-information-systems": Building2,
  "statistical-analysis": BarChart3,
  "professional-practices-it": Shield
};

const courseColors = {
  "programming-fundamentals": "border-primary-600 bg-primary-50 dark:bg-primary-900/20",
  "object-oriented-programming": "border-sky-600 bg-sky-50 dark:bg-sky-900/20",
  "telecom-network-design": "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20",
  "telecom-network-management": "border-purple-600 bg-purple-50 dark:bg-purple-900/20",
  "mobile-communication": "border-green-600 bg-green-50 dark:bg-green-900/20",
  "operating-system-concepts": "border-orange-600 bg-orange-50 dark:bg-orange-900/20",
  "digital-logic-design": "border-red-600 bg-red-50 dark:bg-red-900/20",
  "management-information-systems": "border-cyan-600 bg-cyan-50 dark:bg-cyan-900/20",
  "statistical-analysis": "border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20",
  "professional-practices-it": "border-pink-600 bg-pink-50 dark:bg-pink-900/20"
};

export function CoursesSection() {
  return (
    <section id="courses" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6">Courses Taught</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Comprehensive academic courses covering fundamental to advanced topics in computer science, 
              telecommunications, and information technology.
            </p>
          </motion.div>
          
          <div className="grid gap-8">
            {academicData.courses.map((course, index) => {
              const IconComponent = courseIcons[course.id as keyof typeof courseIcons] || GraduationCap;
              const colorClass = courseColors[course.id as keyof typeof courseColors] || "border-slate-600 bg-slate-50 dark:bg-slate-900/20";
              
              return (
                <motion.div 
                  key={course.id}
                  className={`p-8 rounded-xl card-hover border-l-4 bg-white dark:bg-slate-700 ${colorClass}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        <div className="p-3 rounded-lg bg-white dark:bg-slate-600 mr-4">
                          <IconComponent className="w-6 h-6 text-primary-600" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                            {course.title}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Course Code: {course.code}
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                        {course.description}
                      </p>
                      
                      {course.program && (
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                          <strong>Program:</strong> {course.program}
                        </p>
                      )}
                      
                      {course.materials && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {course.materials.lectures && (
                            <span className="px-3 py-1 bg-primary-100 dark:bg-primary-800 text-primary-800 dark:text-primary-200 rounded-full text-sm">
                              {course.materials.lectures.length} Lectures
                            </span>
                          )}
                          {course.materials.videos && (
                            <span className="px-3 py-1 bg-sky-100 dark:bg-sky-800 text-sky-800 dark:text-sky-200 rounded-full text-sm">
                              {course.materials.videos.length} Videos
                            </span>
                          )}
                          {course.materials.labs && (
                            <span className="px-3 py-1 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 rounded-full text-sm">
                              {course.materials.labs.length} Labs
                            </span>
                          )}
                          {course.materials.handbooks && (
                            <span className="px-3 py-1 bg-orange-100 dark:bg-orange-800 text-orange-800 dark:text-orange-200 rounded-full text-sm">
                              {course.materials.handbooks.length} Handbooks
                            </span>
                          )}
                        </div>
                      )}
                      
                      {course.batches && course.batches.length > 0 && (
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Recent Batches:</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {course.batches.slice(-3).join(" • ")}
                            {course.batches.length > 3 && ` • +${course.batches.length - 3} more`}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Link href={`/course/${course.id}`}>
                      <motion.button
                        className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <BookOpen className="w-4 h-4 mr-2" />
                        View Course Details
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="bg-white dark:bg-slate-700 p-8 rounded-xl">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Course Resources</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                All course materials include comprehensive lecture notes, practical assignments, 
                and downloadable resources for students.
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Comprehensive Materials
                </span>
                <span className="flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Practical Implementation
                </span>
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Student-Centered Learning
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}