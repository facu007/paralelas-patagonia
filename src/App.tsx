import { useState } from 'react';
import { PRODUCTS } from './data/site';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProductCatalog } from './components/ProductCatalog';
import { InstagramGallery } from './components/InstagramGallery';
import { DifferentiatorsSection } from './components/DifferentiatorsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<string>(PRODUCTS[0].name);

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0908] text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ProductCatalog onSelectProduct={setSelectedProduct} />
        <InstagramGallery />
        <DifferentiatorsSection />
        <ContactSection
          selectedProduct={selectedProduct}
          onChangeProduct={setSelectedProduct}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
