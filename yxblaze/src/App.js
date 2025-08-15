import { ArtistSection } from "./pages/AboutSection";
import { BookingSection } from "./pages/BookingSection";
import { FaqSection } from "./pages/FaqSection";
import { Footer } from "./pages/Footer";
import { GallerySection } from "./pages/GallerySection";
import { Header } from "./pages/Header";
import { HeroSection } from "./pages/HeroSection";
import { KnoweledgeSection } from "./pages/KnowledgeSection";

function App() {
  return (
    <div className="bg-gray-900 h-screen overflow-y-scroll scroll-smooth text-gray-100 min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ArtistSection />
        <GallerySection />
        <KnoweledgeSection />
        <FaqSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
