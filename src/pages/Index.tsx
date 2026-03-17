import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroLandscape from "@/assets/hero-landscape.png";
import { ranks } from "@/data/progressionSystem";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with pixel art background */}
      <div className="relative min-h-screen flex flex-col">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pixel-art"
          style={{ backgroundImage: `url(${heroLandscape})` }}
        >
          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎮</span>
            <span className="font-pixel text-primary text-sm md:text-base">CodeQuest</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/auth?mode=login">
              <Button variant="pixel-ghost" size="sm">
                Log In
              </Button>
            </Link>
            <Link to="/auth?mode=signup">
              <Button variant="pixel" size="pixel">
                Sign Up
              </Button>
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center pb-20">
          <p className="font-pixel text-foreground/80 text-xs md:text-sm tracking-widest mb-4 animate-float">
            START YOUR
          </p>
          <h1 className="font-pixel text-primary text-2xl md:text-4xl lg:text-5xl leading-relaxed mb-6 text-shadow-pixel text-glow-gold">
            Coding<br />Adventure
          </h1>
          <p className="font-retro text-foreground/90 text-xl md:text-2xl mb-8 max-w-md">
            Master C, C++, and Python through real-world challenges & earn certificates ✨
          </p>
          <Link to="/auth?mode=signup">
            <Button 
              variant="pixel" 
              size="pixel-lg" 
              className="animate-pulse-glow"
            >
              Get Started Free
            </Button>
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-foreground/50 rounded-full" />
          </div>
        </div>
      </div>

      {/* WHY CodeQuest Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-pixel text-xl md:text-2xl text-primary mb-4">
            Why CodeQuest?
          </h2>
          <p className="font-retro text-muted-foreground text-xl mb-12 max-w-2xl mx-auto">
            Unlike boring tutorials, CodeQuest makes learning feel like a game. Complete challenges, defeat monsters, and build real skills.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="retro-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🎯</span>
                <h3 className="font-pixel text-xs text-accent">Real-World Skills</h3>
              </div>
              <p className="font-retro text-muted-foreground">
                Debug e-commerce checkouts, build game logic, parse API data. Our challenges are based on actual developer tasks, not abstract puzzles.
              </p>
            </div>
            
            <div className="retro-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🏆</span>
                <h3 className="font-pixel text-xs text-retro-orange">Earn Certificates</h3>
              </div>
              <p className="font-retro text-muted-foreground">
                Complete language tracks to earn shareable certificates. Show employers you've mastered the fundamentals through hands-on practice.
              </p>
            </div>
            
            <div className="retro-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">👾</span>
                <h3 className="font-pixel text-xs text-retro-pink">Battle Monsters</h3>
              </div>
              <p className="font-retro text-muted-foreground">
                Every correct answer damages the monster. Every mistake makes it stronger. Feel the stakes and stay motivated to get it right!
              </p>
            </div>
            
            <div className="retro-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🚀</span>
                <h3 className="font-pixel text-xs text-retro-green">Build Projects</h3>
              </div>
              <p className="font-retro text-muted-foreground">
                Unlock capstone projects like calculators, games, and data parsers. Apply what you learn to create actual programs you can showcase.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rank Progression Preview */}
      <section className="bg-secondary/50 starfield py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-pixel text-center text-xl md:text-2xl text-accent mb-4">
            Climb the Ranks
          </h2>
          <p className="font-retro text-center text-muted-foreground text-lg mb-12 max-w-xl mx-auto">
            Start as a Novice, grind your way to Code Master. Each rank unlocks new perks and challenges.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {ranks.map((rank, index) => (
              <div 
                key={rank.id}
                className="retro-card p-4 text-center w-28 transition-transform hover:scale-110"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-4xl block mb-2">{rank.icon}</span>
                <p className={`font-pixel text-[10px] ${rank.color}`}>{rank.name}</p>
                <p className="font-retro text-muted-foreground text-xs">{rank.minXP}+ XP</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-background py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-pixel text-center text-xl md:text-2xl text-primary mb-12">
            Choose Your Path
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* C Language Card */}
            <div className="retro-card p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">⚙️</div>
              <h3 className="font-pixel text-retro-orange text-sm mb-3">C Language</h3>
              <p className="font-retro text-muted-foreground text-lg mb-4">
                Master the foundation of programming. Build embedded systems, IoT devices, and understand how computers really work.
              </p>
              <div className="flex justify-center gap-2">
                <span className="px-2 py-1 bg-secondary rounded text-xs font-retro">3 Lessons</span>
                <span className="px-2 py-1 bg-secondary rounded text-xs font-retro">1 Project</span>
              </div>
            </div>

            {/* C++ Card */}
            <div className="retro-card p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="font-pixel text-retro-pink text-sm mb-3">C++</h3>
              <p className="font-retro text-muted-foreground text-lg mb-4">
                Level up with object-oriented programming. Create games, 3D engines, and high-performance applications.
              </p>
              <div className="flex justify-center gap-2">
                <span className="px-2 py-1 bg-secondary rounded text-xs font-retro">3 Lessons</span>
                <span className="px-2 py-1 bg-secondary rounded text-xs font-retro">1 Project</span>
              </div>
            </div>

            {/* Python Card */}
            <div className="retro-card p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">🐍</div>
              <h3 className="font-pixel text-retro-green text-sm mb-3">Python</h3>
              <p className="font-retro text-muted-foreground text-lg mb-4">
                The beginner-friendly language. Automate tasks, analyze data, build web apps, and dive into AI.
              </p>
              <div className="flex justify-center gap-2">
                <span className="px-2 py-1 bg-secondary rounded text-xs font-retro">4 Lessons</span>
                <span className="px-2 py-1 bg-secondary rounded text-xs font-retro">2 Projects</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-pixel text-xl md:text-2xl text-accent mb-12">
            The CodeQuest Method
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 border-2 border-primary">
                <span className="font-pixel text-primary text-lg">1</span>
              </div>
              <h3 className="font-pixel text-xs text-foreground mb-2">Learn</h3>
              <p className="font-retro text-muted-foreground">
                Bite-sized theory with real examples
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4 border-2 border-accent">
                <span className="font-pixel text-accent text-lg">2</span>
              </div>
              <h3 className="font-pixel text-xs text-foreground mb-2">Code</h3>
              <p className="font-retro text-muted-foreground">
                Apply concepts in interactive challenges
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-retro-pink/20 flex items-center justify-center mb-4 border-2 border-retro-pink">
                <span className="font-pixel text-retro-pink text-lg">3</span>
              </div>
              <h3 className="font-pixel text-xs text-foreground mb-2">Battle</h3>
              <p className="font-retro text-muted-foreground">
                Defeat monsters with your knowledge
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-retro-green/20 flex items-center justify-center mb-4 border-2 border-retro-green">
                <span className="font-pixel text-retro-green text-lg">4</span>
              </div>
              <h3 className="font-pixel text-xs text-foreground mb-2">Build</h3>
              <p className="font-retro text-muted-foreground">
                Create projects & earn certificates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Leaderboard Preview */}
      <section className="bg-secondary/50 starfield py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
            Join the Leaderboard
          </h2>
          <p className="font-retro text-muted-foreground text-lg mb-8">
            Compete with coders worldwide. Climb the ranks. Become a legend.
          </p>
          
          {/* Mini Leaderboard Preview */}
          <div className="retro-card p-4 mb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 bg-yellow-500/20 rounded-lg border border-yellow-500">
                <span>🥇</span>
                <span className="text-xl">🥷</span>
                <span className="font-pixel text-xs text-foreground flex-1 text-left">CodeNinja99</span>
                <span className="font-pixel text-xs text-accent">3,250 XP</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-gray-400/20 rounded-lg border border-gray-400">
                <span>🥈</span>
                <span className="text-xl">🧙</span>
                <span className="font-pixel text-xs text-foreground flex-1 text-left">ByteWizard</span>
                <span className="font-pixel text-xs text-accent">2,890 XP</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-orange-600/20 rounded-lg border border-orange-600">
                <span>🥉</span>
                <span className="text-xl">👾</span>
                <span className="font-pixel text-xs text-foreground flex-1 text-left">PixelHacker</span>
                <span className="font-pixel text-xs text-accent">2,450 XP</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-primary/20 rounded-lg border border-primary">
                <span className="font-pixel text-xs text-muted-foreground">???</span>
                <span className="text-xl">👤</span>
                <span className="font-pixel text-xs text-primary flex-1 text-left">You</span>
                <span className="font-pixel text-xs text-muted-foreground">Start now!</span>
              </div>
            </div>
          </div>
          
          <Link to="/auth?mode=signup">
            <Button variant="pixel" size="pixel-lg">
              Claim Your Spot
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
            Ready to Begin?
          </h2>
          <p className="font-retro text-muted-foreground text-xl mb-4">
            Stop watching tutorials. Start building skills.
          </p>
          <p className="font-retro text-accent text-lg mb-8">
            ✅ Free to start • ✅ No credit card • ✅ Learn by doing
          </p>
          <Link to="/auth?mode=signup">
            <Button variant="pixel" size="pixel-lg" className="animate-pulse-glow">
              Start Learning Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎮</span>
            <span className="font-pixel text-primary text-xs">CodeQuest</span>
          </div>
          <p className="font-retro text-muted-foreground text-lg">
            © 2024 CodeQuest. Learn coding the fun way!
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
