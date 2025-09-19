import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const DaysSinceSection = () => {
  const [daysSince, setDaysSince] = useState(0);
  const [isLoveNoteOpen, setIsLoveNoteOpen] = useState(false);

  // Calculate days since November 13, 2024
  useEffect(() => {
    const startDate = new Date('2024-11-13');
    const today = new Date();
    const timeDiff = today.getTime() - startDate.getTime();
    const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
    setDaysSince(daysDiff);

    // Update daily at midnight
    const interval = setInterval(() => {
      const newToday = new Date();
      const newTimeDiff = newToday.getTime() - startDate.getTime();
      const newDaysDiff = Math.floor(newTimeDiff / (1000 * 3600 * 24));
      setDaysSince(newDaysDiff);
    }, 1000 * 60 * 60 * 24); // Check every 24 hours

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="min-h-screen relative flex items-center justify-center py-20 px-4 overflow-hidden">
        {/* Background with falling sparkles */}
        <div className="absolute inset-0 bg-gradient-to-br from-romantic/20 via-magic/10 to-dreamy/20">
          {/* Animated sparkles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-starlight rounded-full animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Main time tracker card */}
        <div className="relative z-10 text-center space-y-8 max-w-md mx-auto">
          <div 
            className="relative group cursor-pointer transform transition-romantic hover:scale-105"
            onClick={() => setIsLoveNoteOpen(true)}
          >
            {/* Glowing background card */}
            <div className="absolute inset-0 bg-gradient-to-br from-romantic/30 via-magic/20 to-dreamy/30 rounded-3xl blur-xl animate-pulse-glow" />
            
            <div className="relative bg-card/80 backdrop-blur-lg border border-romantic/40 rounded-3xl p-8 shadow-romantic transition-romantic group-hover:shadow-magic">
              {/* Title */}
              <h2 className="font-romantic text-2xl md:text-3xl text-romantic mb-6 flex items-center justify-center gap-2">
                Days Since We Met 
                <Heart className="w-6 h-6 text-magic animate-pulse" />
              </h2>

              {/* Days counter */}
              <div className="space-y-4">
                <div className="relative">
                  <span className="font-romantic text-6xl md:text-8xl font-bold text-transparent bg-gradient-to-br from-romantic via-magic to-dreamy bg-clip-text animate-heartbeat group-hover:animate-heartbeat-fast">
                    {daysSince}
                  </span>
                  <div className="absolute inset-0 font-romantic text-6xl md:text-8xl font-bold text-romantic/20 blur-sm -z-10">
                    {daysSince}
                  </div>
                </div>
                
                <p className="font-dreamy text-xl text-romantic-glow">
                  Days
                </p>
              </div>

              {/* Subtitle */}
              <p className="font-dreamy text-lg text-muted-foreground mt-6 opacity-80">
                Started on 13 November 2024
              </p>

              {/* Hover hint */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-romantic">
                <p className="font-dreamy text-sm text-romantic-glow">
                  ✨ Click for a special memory ✨
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Love note dialog */}
      <Dialog open={isLoveNoteOpen} onOpenChange={setIsLoveNoteOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-md border border-romantic/30 max-w-md">
          <div className="text-center space-y-6 p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-romantic to-magic rounded-full mx-auto flex items-center justify-center animate-pulse-glow">
              <Heart className="w-6 h-6 text-card" />
            </div>
            
            <div className="space-y-4">
              <h3 className="font-romantic text-2xl text-romantic">
                Our Beginning
              </h3>
              <p className="font-dreamy text-lg text-foreground leading-relaxed">
                You know what’s crazy? Ever since 13/11/24, life hasn’t been the same… and I mean that in the best way possible. You’re literally the plot twist I didn’t see coming but now I can’t imagine the story without you. ✨

From your random rants that somehow make sense, to the way you roast me like it’s your full-time job, to the soft little things you do that you probably don’t even realize — all of it just hits different. The way you laugh, the way you look at me like I’m both annoying and your favorite person at the same time,( Cognitive polarity 🤭 ( sorryyy ) my bads my good and carrying me all through - the way you bring chaos and comfort in the same package… it’s unfair but I’ll allow it.

Basically, you’re my favorite headache, my partner-in-crime, my soft spot, and my biggest flex. Funky, sweet, and somehow the calm and the storm all at once. You turned my “same old routine” into something I actually look forward to every single day. 
              </p>
              <p className="font-dreamy text-md text-romantic-glow italic">
                "At Last.... I just wanna say .... Thankyouuu Trisha for literally Everythingg " ✨
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DaysSinceSection;