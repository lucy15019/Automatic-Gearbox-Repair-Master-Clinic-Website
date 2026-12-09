import { TactilePressLayer } from './components/TactileEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {
  AboutSection,
  ProblemsSection,
  EducationalSection,
} from './components/AboutAndProblems';
import {
  ServicesSection,
  ProcessSection,
  WhyChooseAndMakesSection,
} from './components/ServicesAndProcess';
import { GallerySection, ReviewsPlaceholderSection } from './components/GalleryAndReviews';
import { EnquirySection, FaqSection } from './components/EnquiryAndFaq';
import {
  ContactAndMapSection,
  EmergencyCtaSection,
  Footer,
  FloatingContactControls,
} from './components/ContactAndFooter';

export function App() {
  return (
    <div className="min-h-screen bg-obsidian text-silver-bright">
      <TactilePressLayer />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ProblemsSection />
        <EducationalSection />
        <ServicesSection />
        <ProcessSection />
        <WhyChooseAndMakesSection />
        <GallerySection />
        <ReviewsPlaceholderSection />
        <EnquirySection />
        <FaqSection />
        <ContactAndMapSection />
        <EmergencyCtaSection />
      </main>
      <Footer />
      <FloatingContactControls />
    </div>
  );
}

export default App;
