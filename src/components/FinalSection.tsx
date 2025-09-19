import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import StarField from './StarField';

const romanticPoem = [
  "Two stars once met on an ordinary night,",
  "yet nothing since has ever felt quite right.",
  "The world kept spinning in its endless flight,",
  "but we found our orbit, our own gentle light.",
  "",
  "We’ve been the sunrise, we’ve been the storm,",
  "the silly banter, the quiet and warm.",
  "The firsts that made our racing hearts perform,",
  "the lows that taught us to tightly transform.",
  "",
  "You’re the lavender easing my chaos inside,",
  "the song in my head where the echoes reside.",
  "The warmth in the winter where coldness would hide,",
  "the shade in the sun when the flames open wide.",
  "",
  "We’ve built a book with no final page,",
  "with cheeky jokes written line by stage.",
  "With whispered dreams in a tender cage,",
  "and glances that whisper, “this is my stage.”",
  "",
  "And love isn’t perfect or neatly designed,",
  "but messy and true as our lives entwined.",
  "Loud, soft, steady, yet sweetly aligned,",
  "a poem we write with no end defined.",
  "",
  "So here’s to us: two imperfect souls,",
  "painting our story through endless holes.",
  "One page, one laugh, be it full or half,",
  "mending the cracks with our love and our laugh."
];

const FinalSection = () => {
  const [revealedLines, setRevealedLines] = useState(0);
  const [showFutureLetter, setShowFutureLetter] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRevealedLines(prev => {
        if (prev < romanticPoem.length) {
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, 800);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen relative gradient-starry flex flex-col items-center justify-center py-20">
      <StarField starCount={200} />
      
      {/* Floating lavender petals */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          >
            <div className="w-3 h-3 bg-romantic/40 rounded-full" />
          </div>
        ))}
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
        <h2 className="font-romantic text-5xl md:text-7xl font-bold text-starlight glow-romantic mb-12 animate-fade-in-up">
          Forever Room
        </h2>
        
        {/* Poem */}
        <div className="space-y-4 mb-12">
          {romanticPoem.map((line, index) => (
            <p 
              key={index}
              className={`font-dreamy text-lg md:text-xl text-romantic-glow transition-romantic ${
                index < revealedLines ? 'opacity-100 animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {line || '\u00A0'}
            </p>
          ))}
        </div>
        
        {/* Future Letter Button */}
        {revealedLines >= romanticPoem.length && (
          <div className="animate-fade-in-up delay-500">
            {!showFutureLetter ? (
              <Button
                onClick={() => setShowFutureLetter(true)}
                className="font-romantic text-lg px-8 py-4 bg-romantic hover:bg-romantic-glow text-background transition-romantic animate-pulse-glow"
              >
                💌 Open Future Letter 💌
              </Button>
            ) : (
              <div className="bg-card/90 backdrop-blur-md border border-romantic/30 rounded-xl p-8 mt-8 animate-fade-in-up">
                <h3 className="font-romantic text-2xl text-romantic mb-4">A Letter to Our Future Selves</h3>
                <p className="font-dreamy text-lg text-foreground leading-relaxed">
                  "A Letter to Our Wild, Wonderful Future Selves

“Yo Advit & Trisha of the future,
Can you even believe the chaos we survived to get here? From late-night talks and random shit yapping to those epic day-outs that felt like our own mini-movies—look at us now, still totally obsessed with each other. Our love’s got its own vibe, like Ariana's mixtape hehe .

Remember those times when the stupid arguments over nothing, and still somehow ended up glued to each other like super magnets.? Yeah… keep doing that. Keep irritating me, sharing Spotify playlists, making secret jokes no one else gets, telling me the gossips and loving harder than anyone thought possible.

And hey, I hope we’re still the kind of weird that makes each other blush, roll eyes, and laugh till our stomachs hurt. The universe may throw us curveballs, but we’ve got our own crazy orbit, and it’s perfect. 💫

P.S. – Never stop flirting. Never stop holding hands. Never stop being our unstoppable, ridiculous, never stop doing cringe aff shit, random opinion clash , rehndo , kuch ni , hatt , heehehe , hahahaha , 👉🏻👈🏻 this thing ,  Never stop holding hands , never stop kissing or we can say suckingg 🤭 , never stop eweeee , cheee ,gunnieiei , byebyeesss , hieieieie , hellowww , babygurlll , arjhahahajjidjf , fuck you , mwuaahss , and literally everything 😔 perfectly-matched selves. ❤️🔥”
                  <br /><br />
                  P.S. – Never stop flirting. Never stop holding hands. Never stop being our unstoppable, ridiculous, never stop doing cringe aff shit, random opinion clash , rehndo , kuch ni , hatt , heehehe , hahahaha , 👉🏻👈🏻 this thing ,  Never stop holding hands , never stop kissing or we can say suckingg 🤭 , never stop eweeee , cheee ,gunnieiei , byebyeesss , hieieieie , hellowww , babygurlll , arjhahahajjidjf , fuck you , mwuaahss , and literally everything 😔 perfectly-matched selves. ❤️🔥”
"
                </p>
              </div>
            )}
          </div>
        )}
        
        {/* Final message */}
        {showFutureLetter && (
          <div className="mt-12 animate-fade-in-up delay-700">
            <p className="font-romantic text-2xl text-starlight glow-romantic">
              Our love story continues... ∞
            </p>
            <div className="mt-6 flex justify-center space-x-4">
              <div className="w-6 h-6 bg-romantic rounded-full animate-pulse-glow" />
              <div className="w-6 h-6 bg-magic rounded-full animate-pulse-glow delay-200" />
              <div className="w-6 h-6 bg-accent rounded-full animate-pulse-glow delay-300" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FinalSection;
