import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import ConstellationSection from '@/components/ConstellationSection';
import SecretGardenSection from '@/components/SecretGardenSection';
import DaysSinceSection from '@/components/DaysSinceSection';
import FinalSection from '@/components/FinalSection';

const Index = () => {
  const [currentSection, setCurrentSection] = useState(0);

  const handleEnterUniverse = () => {
    // Smooth scroll to next section
    const nextSection = document.getElementById('constellation');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
    setCurrentSection(1);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection onEnterUniverse={handleEnterUniverse} />
      
      {/* Constellation Section */}
      <div id="constellation">
        <ConstellationSection />
      </div>
      
      {/* Secret Garden Section */}
      <div id="garden">
        <SecretGardenSection />
      </div>
      
      {/* Days Since We Met Section */}
      <div id="days-since">
        <DaysSinceSection />
      </div>
      
      {/* Final Section */}
      <div id="final">
        <FinalSection />
      </div>
      
      {/* Floating navigation dots */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 space-y-4">
        {['Home', 'Stars', 'Garden', 'Days', 'Forever'].map((label, index) => (
          <button
            key={label}
            className={`block w-3 h-3 rounded-full transition-romantic ${
              currentSection === index 
                ? 'bg-romantic animate-pulse-glow' 
                : 'bg-muted hover:bg-romantic/50'
            }`}
            onClick={() => {
              const sections = ['', 'constellation', 'garden', 'days-since', 'final'];
              const element = sections[index] 
                ? document.getElementById(sections[index])
                : document.documentElement;
              element?.scrollIntoView({ behavior: 'smooth' });
              setCurrentSection(index);
            }}
            title={label}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;