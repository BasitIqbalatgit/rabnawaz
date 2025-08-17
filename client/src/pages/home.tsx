import { useEffect } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ExperienceSection from "@/components/experience-section";
import PublicationsSection from "@/components/publications-section";
import { CoursesSection } from "@/components/courses-section";
import GallerySection from "@/components/gallery-section";
import ConferencesSection from "@/components/conferences-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.section-fade');
    elements.forEach(el => observer.observe(el));

    // Cleanup
    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <PublicationsSection />
      <CoursesSection />
      <GallerySection />
      <ConferencesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
