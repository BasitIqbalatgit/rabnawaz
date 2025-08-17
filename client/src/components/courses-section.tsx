import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {academicData.courses.map((course, index) => {
              const IconComponent = courseIcons[course.id as keyof typeof courseIcons] || GraduationCap;
              
              return (
                <motion.div 
                  key={course.id}
                  className="h-full"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-0 bg-white dark:bg-slate-700">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20">
                          <IconComponent className="w-6 h-6 text-primary-600" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {course.code}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                        {course.title}
                      </CardTitle>
                      {course.program && (
                        <Badge variant="outline" className="w-fit mt-2 text-xs">
                          {course.program}
                        </Badge>
                      )}
                    </CardHeader>
                    
                    <CardContent className="pt-0 flex flex-col flex-grow">
                      <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed line-clamp-3 flex-grow">
                        {course.description}
                      </p>
                      
                      {course.materials && (
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-1">
                            {course.materials.lectures && (
                              <Badge variant="outline" className="text-xs">
                                {course.materials.lectures.length} Lectures
                              </Badge>
                            )}
                            {course.materials.videos && (
                              <Badge variant="outline" className="text-xs">
                                {course.materials.videos.length} Videos
                              </Badge>
                            )}
                            {course.materials.labs && (
                              <Badge variant="outline" className="text-xs">
                                {course.materials.labs.length} Labs
                              </Badge>
                            )}
                            {course.materials.handbooks && (
                              <Badge variant="outline" className="text-xs">
                                {course.materials.handbooks.length} Handbooks
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {course.batches && course.batches.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Recent Batches:</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {course.batches.slice(-2).join(" • ")}
                            {course.batches.length > 2 && ` • +${course.batches.length - 2} more`}
                          </p>
                        </div>
                      )}
                      
                      <div className="mt-auto pt-2">
                        <Link href={`/course/${course.id}`}>
                          <Button className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm">
                            <BookOpen className="w-4 h-4 mr-2" />
                            View Course Details
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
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