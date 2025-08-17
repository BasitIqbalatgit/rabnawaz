import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Download, BookOpen, Video, FlaskConical, FileText, Users, Calendar } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { academicData } from "@/data/academic-data";
import { useState } from "react";

export function CourseDetail() {
  const [, params] = useRoute("/course/:id");
  const courseId = params?.id;
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const course = academicData.courses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Course Not Found</h1>
          <Link href="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleDownload = (materialTitle: string, author?: string) => {
    // Create a mock PDF blob for demonstration
    const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 5 0 R
>>
>>
>>
endobj

4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
72 720 Td
(${materialTitle}) Tj
${author ? `0 -20 Td (by ${author}) Tj` : ''}
ET
endstream
endobj

5 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj

xref
0 6
0000000000 65535 f 
0000000010 00000 n 
0000000053 00000 n 
0000000098 00000 n 
0000000261 00000 n 
0000000356 00000 n 
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
426
%%EOF`;

    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${materialTitle.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPDF = (pdfPath: string, title: string) => {
    // Create a link element to download the actual PDF
    const a = document.createElement('a');
    a.href = pdfPath;
    a.download = `${title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const MaterialSection = ({ 
    title, 
    items, 
    icon: Icon, 
    type 
  }: { 
    title: string; 
    items: string[] | { title: string; author?: string }[] | { title: string; pdf: string }[] | { title: string; author?: string; pdf?: string }[]; 
    icon: any;
    type: string;
  }) => {
    const isExpanded = expandedSection === type;
    const displayItems = isExpanded ? items : items.slice(0, 5);

    return (
      <Card className="border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Icon className="w-5 h-5 text-blue-600" />
            {title}
            <Badge variant="secondary" className="ml-auto">
              {items.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {displayItems.map((item, index) => {
              const isObject = typeof item === 'object';
              const title = isObject ? item.title : item;
              const author = isObject && 'author' in item ? item.author : "Rab Nawaz Jadoon";
              const pdf = isObject && 'pdf' in item ? item.pdf : null;
              const hasPdf = pdf && typeof pdf === 'string';

              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {title}
                    </h4>
                    {author && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        by {author}
                      </p>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => hasPdf ? handleDownloadPDF(pdf, title) : handleDownload(title, author)}
                    className="ml-4"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {hasPdf ? 'Download PDF' : 'Download'}
                  </Button>
                </div>
              );
            })}
          </div>
          
          {items.length > 5 && (
            <Button
              variant="ghost"
              className="w-full mt-4"
              onClick={() => setExpandedSection(isExpanded ? null : type)}
            >
              {isExpanded ? 'Show Less' : `Show ${items.length - 5} More`}
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link href="/">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary" className="text-sm">
                    {course.code}
                  </Badge>
                  {course.program && (
                    <Badge variant="outline">
                      {course.program}
                    </Badge>
                  )}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  {course.title}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  {course.description}
                </p>
              </div>
            </div>

            {course.batches && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Batches Taught
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.batches.map((batch, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                    >
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {batch}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Course Materials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Course Materials & Resources
          </h2>

          <div className="grid gap-8">
            {course.materials?.handbooks && (
              <MaterialSection
                title="Course Handbooks & Manuals"
                items={course.materials.handbooks}
                icon={BookOpen}
                type="handbooks"
              />
            )}

            {course.materials?.lectures && (
              <MaterialSection
                title="Lecture Notes"
                items={course.materials.lectures}
                icon={FileText}
                type="lectures"
              />
            )}

            {course.materials?.videos && (
              <MaterialSection
                title="Video Lectures"
                items={course.materials.videos}
                icon={Video}
                type="videos"
              />
            )}

            {course.materials?.labs && (
              <MaterialSection
                title="Laboratory Work"
                items={course.materials.labs}
                icon={FlaskConical}
                type="labs"
              />
            )}

            {course.materials?.books && (
              <MaterialSection
                title="Reference Books"
                items={course.materials.books}
                icon={BookOpen}
                type="books"
              />
            )}

            {course.materials?.reading && (
              <MaterialSection
                title="Reading Material"
                items={course.materials.reading}
                icon={FileText}
                type="reading"
              />
            )}

            {course.materials?.advanced && (
              <MaterialSection
                title="Advanced Topics"
                items={course.materials.advanced}
                icon={FileText}
                type="advanced"
              />
            )}

            {course.materials?.topics && (
              <MaterialSection
                title="Course Topics"
                items={course.materials.topics}
                icon={FileText}
                type="topics"
              />
            )}
          </div>

          <div className="text-center mt-12">
            <Card className="border-0 bg-blue-50 dark:bg-blue-900/20 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                  Download Information
                </h3>
                <p className="text-blue-700 dark:text-blue-200 text-sm">
                  Click the download button next to any material to get the PDF version. 
                  All materials are authored by Dr. Rab Nawaz Jadoon and are available for educational purposes.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}