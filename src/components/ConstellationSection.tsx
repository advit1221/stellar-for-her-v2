import photo1 from "@/assets/starz/photo1.jpg";
import photo2 from "@/assets/starz/photo2.jpg";
import photo3 from "@/assets/starz/photo3.jpg";
import photo4 from "@/assets/starz/photo4.jpg";
import photo5 from "@/assets/starz/photo5.jpg";

import InteractiveStar from "./InteractiveStar";
import StarField from "./StarField";

const starImages = [photo1, photo2, photo3, photo4, photo5];

const ConstellationSection = () => {
  return (
    <section className="min-h-screen relative gradient-starry flex flex-col items-center justify-center py-20">
      <StarField starCount={80} />

      <div className="relative z-10 text-center mb-16 px-4">
        <h2 className="font-romantic text-5xl md:text-7xl font-bold text-starlight glow-romantic mb-6 animate-fade-in-up">
          Our Constellation
        </h2>
        <p className="font-dreamy text-xl md:text-2xl text-romantic-glow animate-fade-in-up delay-300">
          Click the stars to see our memories ✨
        </p>
      </div>

      {/* Interactive Stars */}
      <div className="relative w-full h-96 md:h-[500px]">
        {starImages.map((img, index) => (
          <InteractiveStar
            key={index}
            x={15 + (index % 3) * 25 + Math.random() * 10}
            y={20 + Math.floor(index / 3) * 20 + Math.random() * 10}
            size={16 + Math.random() * 8}
            image={img}
            delay={index * 0.3}
          />
        ))}
      </div>

      <div className="relative z-10 text-center mt-16 px-4">
        <p className="font-dreamy text-lg text-accent animate-fade-in-up delay-700">
          Each star holds a piece of our story 🌙
        </p>
      </div>
    </section>
  );
};

export default ConstellationSection;
