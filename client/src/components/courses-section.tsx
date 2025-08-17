import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Code, Network, Smartphone, HardDrive, Calculator, Building2, BarChart3, Shield, GraduationCap } from "lucide-react";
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
  const [hoveredCourse, setHoveredCourse] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="courses" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Courses Taught
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive academic courses covering fundamental to advanced topics in computer science, 
            telecommunications, and information technology.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {academicData.courses.map((course) => {
            const IconComponent = courseIcons[course.id as keyof typeof courseIcons] || GraduationCap;
            
            return (
              <motion.div
                key={course.id}
                variants={itemVariants}
                onHoverStart={() => setHoveredCourse(course.id)}
                onHoverEnd={() => setHoveredCourse(null)}
                className="h-full"
              >
                <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg transition-colors duration-300 ${
                        hoveredCourse === course.id 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                      }`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {course.code}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
                      {course.title}
                    </CardTitle>
                    {course.program && (
                      <Badge variant="outline" className="w-fit mt-2">
                        {course.program}
                      </Badge>
                    )}
                  </CardHeader>
                  <CardContent className="pt-0 flex flex-col h-full">
                    <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 flex-grow">
                      {course.description}
                    </p>
                    
                    <div className="space-y-4">
                      {course.materials && (
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex flex-wrap gap-2">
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
                      
                      <Link href={`/course/${course.id}`}>
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            All course materials include comprehensive lecture notes, practical assignments, 
            and downloadable resources for students.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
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
        </motion.div>
      </div>
    </section>
  );
}