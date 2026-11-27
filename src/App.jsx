import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { MachineryAndQuality } from './components/MachineryAndQuality';
import { Footer } from './components/Footer';
import { DemoInquiryModal } from './components/DemoInquiryModal';
import { UnlockedToolsModal } from './components/UnlockedToolsModal';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [requestedFeature, setRequestedFeature] = useState('');
  const [toolModalOpen, setToolModalOpen] = useState(false);
  const [activeTool, setActiveTool] = useState('calculator');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('access') === 'full') {
      setIsUnlocked(true);
    }
  }, []);

  const handleRequestDemo = (featureName) => {
    setRequestedFeature(featureName);
    setInquiryModalOpen(true);
  };

  const handleOpenTool = (tool, product = null) => {
    setActiveTool(tool);
    setSelectedProduct(product);
    setToolModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-steel-950 text-slate-100 flex flex-col">
      <Navbar isUnlocked={isUnlocked} onRequestDemo={handleRequestDemo} />

      <main className="flex-grow">
        <Hero
          isUnlocked={isUnlocked}
          onOpenTool={handleOpenTool}
          onRequestDemo={handleRequestDemo}
        />
        <CatalogSection
          isUnlocked={isUnlocked}
          onOpenTool={handleOpenTool}
          onRequestDemo={handleRequestDemo}
        />
        <MachineryAndQuality
          isUnlocked={isUnlocked}
          onOpenTool={handleOpenTool}
          onRequestDemo={handleRequestDemo}
        />
      </main>

      <Footer onRequestDemo={handleRequestDemo} />

      <DemoInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        requestedFeature={requestedFeature}
        onUnlockSuccess={() => setIsUnlocked(true)}
      />

      <UnlockedToolsModal
        isOpen={toolModalOpen}
        onClose={() => setToolModalOpen(false)}
        activeTool={activeTool}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}

export default App;
