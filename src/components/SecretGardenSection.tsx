import { useState, useEffect, useRef } from "react";
import secretGardenBg from "@/assets/secret-garden.jpg";

const flowerMessages = [
  "“With you I live both my calm days and my wildest journeys, and I swear I mean it. Sometimes I think I yapp too much 😵 but it’s just ‘cause with you I’m all unfiltered 😔👉🏻👈🏻. You probably talk to a lot of people in your day, but the second I’m home — it’s ONLY you. I ghost everyone else 😘👻 lmao. Nobody knows me like you do, and honestly, I don’t even want to tell anyone else — it’s just you, and it'll always be you (to deal with my yapp 🤭😵). And Gurlll … I’m forever down to hear your yapp too 😔👉🏻👈🏻”",
  "You’ve stood by me through everything — you’ve consoled me, seen me cry, held me when I was breaking. Your hugs and kisses have been my safe space every single time 🤍. I’m so grateful for all the love and effort you’ve put into babysitting this babygurl 😔👉🏻👈🏻. And I promise I’ll always try to give you back every bit of love I have, without ever making you feel like it’s a burden — only the warmth you deserve",
  "I JUST WANNA SAY...... KUCH NHI Mwuaahssss 🤭👉🏻👈🏻",
  "Sometimes I get lost just staring at you… your lips akjhdwuofh shhhhh -dammnn , Your hair? Babygirl, whether it’s tied up, messy, or flowing free — I wanna run my fingers through it🤭. Your waist…, the way my hands fit around you, it feels like they were made to hold you there — tight, close, never letting go. And your body — every curve, every little detail — yourrr hugsss are so warmm it’s addictive. You’re the kind of art that can’t be framed, the kind that leaves me speechless but also makes me wanna admire every single part of you 😏🔥. You don’t even realize how insanely attractive you are to me, but trust me, babygirl, I notice everything. ik this was cringeee af but sorryyy 🤭👉🏻👈🏻 ",
  "The way you actually listen to me — not just my words but my silences too — makes me feel understood in a way no one else ever has. 🎵",
  "I love how you care for everyone around you so deeply 💝",
  "Istgg Gurl the energy you carry is just undefinedd .... theres a reason everyone is attract to you 🤭🌟",
  "Ykww Gurl 🙀🙀 you should've been in marvels timeline🤭 cuz when im with you the time just bends and stopsszz 😘👻 more majestic than Doctor strange's magicc   ",
  "Every secret you’ve ever trusted me with feels like treasure. It’s not just the stories, it’s the fact that you chose me to hold them and i feel so good  ",
  "There are many unsaid things i never told you... and ill be adding a section for that too in this website soon.... i dont -know when will the devlopment oof this one would be completed - but as soon as it is done ill send it to you in excitment im suree.... Advit~ 3/8/25 "
];

const InteractiveFlower = ({ x, y, message, delay = 0 }: { x: number; y: number; message: string; delay?: number }) => {
  const [open, setOpen] = useState(false);
  const popupRef = useRef<HTMLDivElement | null>(null);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div
      className="absolute cursor-pointer"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${delay}s`
      }}
      onClick={(e) => {
        e.stopPropagation();
        setOpen(!open);
      }}
    >
      {/* Flower Dot */}
      <div className="w-4 h-4 bg-pink-400 rounded-full shadow-lg border-2 border-white hover:scale-125 transition-transform" />

      {/* Popup Box */}
      {open && (
        <div
          ref={popupRef}
          className="absolute left-1/2 top-8 -translate-x-1/2 bg-white/90 text-black rounded-xl shadow-lg p-4 z-50 transition-all duration-300"
          style={{
            width: "250px",
            height: "250px",
            overflowY: "auto",
            backdropFilter: "blur(6px)"
          }}
        >
          <p className="text-sm leading-relaxed whitespace-pre-line">{message}</p>
        </div>
      )}
    </div>
  );
};

const SecretGardenSection = () => {
  return (
    <section
      className="min-h-screen relative flex flex-col items-center justify-center py-20 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(45, 25, 85, 0.3), rgba(45, 25, 85, 0.5)), url(${secretGardenBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {/* Floating petals effect */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          >
            <div className="w-2 h-2 bg-romantic/30 rounded-full" />
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center mb-16 px-4">
        <h2 className="font-romantic text-5xl md:text-7xl font-bold text-starlight glow-romantic mb-6 animate-fade-in-up">
          The Secret Garden
        </h2>
        <p className="font-dreamy text-xl md:text-2xl text-romantic-glow animate-fade-in-up delay-300">
          Touch the flowers to bloom Gurlll 👻🌺
        </p>
      </div>

      {/* Interactive Flowers */}
      <div className="relative w-full max-w-6xl h-96 md:h-[500px] mx-auto">
        {flowerMessages.map((message, index) => (
          <InteractiveFlower
            key={index}
            x={10 + (index % 4) * 20 + Math.random() * 10}
            y={20 + Math.floor(index / 4) * 25 + Math.random() * 15}
            message={message}
            delay={index * 0.3}
          />
        ))}

        {/* Special lavender flower */}
        <InteractiveFlower
          x={50}
          y={60}
          message="Like lavender, our love grows stronger and more beautiful with time 💜"
          delay={3}
        />
      </div>

      <div className="relative z-10 text-center mt-16 px-4">
        <p className="font-dreamy text-lg text-accent animate-fade-in-up delay-700">
          In this garden, every flower tells you why you're loved 🌸
        </p>
      </div>
    </section>
  );
};

export default SecretGardenSection;
