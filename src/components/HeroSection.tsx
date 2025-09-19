import { Button } from '@/components/ui/button';
import StarField from './StarField';
import starryBg from '@/assets/starry-background.jpg';

interface HeroSectionProps {
  onEnterUniverse: () => void;
}

const HeroSection = ({ onEnterUniverse }: HeroSectionProps) => {
  return (
    <section 
      className="min-h-screen relative flex items-center justify-center gradient-starry overflow-hidden"
      style={{
        backgroundImage: `url(${starryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <StarField starCount={150} />
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-background/20" />
      
      <div className="relative z-10 text-center space-y-8 px-4 animate-fade-in-up">
        <div className="space-y-4">
          <h1 className="font-romantic text-6xl md:text-8xl lg:text-9xl font-bold text-starlight glow-romantic">
            Advit ✧ Trisha 💖
          </h1>
          <div className="w-32 h-px bg-romantic mx-auto animate-pulse-glow" />
          <p className="font-romantic text-xl md:text-2xl text-romantic-glow animate-fade-in-up delay-300">
            👉🏻👈🏻
          </p>
        </div>
        
        <div className="space-y-6 animate-fade-in-up delay-500">
          <p className="font-dreamy text-2xl md:text-3xl text-accent animate-float">
            Cringe But Interrative Way To Cherish Our Moments 🤭
          </p>
          
          <Button
            onClick={onEnterUniverse}
            className="font-romantic text-lg px-8 py-4 bg-romantic hover:bg-romantic-glow text-background transition-romantic animate-pulse-glow hover:scale-105"
          >
            ✨ Enter The Universe ✨
          </Button>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute bottom-10 left-10 animate-float delay-700">
        <div className="w-4 h-4 bg-magic rounded-full glow-star" />
      </div>
      <div className="absolute top-20 right-20 animate-float delay-500">
        <div className="w-3 h-3 bg-romantic rounded-full glow-star" />
      </div>
      <div className="absolute bottom-20 right-32 animate-float delay-300">
        <div className="w-5 h-5 bg-accent rounded-full glow-star" />
      </div>
    </section>
  );
};

export default HeroSection;