import { Button } from "@/components/ui/button";
import { BookOpen, Rocket, CheckCircle2 } from "lucide-react";

interface DifficultySelectProps {
  language: string;
  languageName: string;
  onSelect: (difficulty: "beginner" | "advanced") => void;
}

const DifficultySelect = ({ language, languageName, onSelect }: DifficultySelectProps) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-2xl md:text-3xl text-primary mb-4">
            Choose Your Path
          </h2>
          <p className="font-retro text-muted-foreground text-lg">
            Select your experience level for {languageName}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Beginner Track */}
          <button
            onClick={() => onSelect("beginner")}
            className="retro-card p-8 hover:border-retro-green transition-all group text-left"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-retro-green/20 flex items-center justify-center border-2 border-retro-green">
                <BookOpen className="w-8 h-8 text-retro-green" />
              </div>
              <div>
                <h3 className="font-pixel text-lg text-retro-green">Beginner</h3>
                <p className="font-retro text-muted-foreground">New to coding</p>
              </div>
            </div>
            
            <p className="font-retro text-foreground/80 mb-6">
              Start from scratch! Learn fundamentals with hands-on exercises.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-green" />
                <span className="font-retro text-foreground">Variables & Data Types</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-green" />
                <span className="font-retro text-foreground">Basic Input/Output</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-green" />
                <span className="font-retro text-foreground">Simple Loops & Conditions</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-green" />
                <span className="font-retro text-foreground">Build: Calculator App</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border flex justify-between items-center">
              <span className="font-retro text-muted-foreground">~15 exercises</span>
              <Button variant="pixel-green" size="sm" className="group-hover:animate-pulse">
                Start Journey
              </Button>
            </div>
          </button>

          {/* Advanced Track */}
          <button
            onClick={() => onSelect("advanced")}
            className="retro-card p-8 hover:border-retro-pink transition-all group text-left"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-retro-pink/20 flex items-center justify-center border-2 border-retro-pink">
                <Rocket className="w-8 h-8 text-retro-pink" />
              </div>
              <div>
                <h3 className="font-pixel text-lg text-retro-pink">Advanced</h3>
                <p className="font-retro text-muted-foreground">Know the basics</p>
              </div>
            </div>
            
            <p className="font-retro text-foreground/80 mb-6">
              Skip basics! Dive into algorithms, data structures & real projects.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-pink" />
                <span className="font-retro text-foreground">Data Structures</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-pink" />
                <span className="font-retro text-foreground">Algorithms & Sorting</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-pink" />
                <span className="font-retro text-foreground">File I/O & Error Handling</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-retro-pink" />
                <span className="font-retro text-foreground">Build: CLI Tool / API</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border flex justify-between items-center">
              <span className="font-retro text-muted-foreground">~20 exercises</span>
              <Button variant="pixel" size="sm" className="group-hover:animate-pulse bg-retro-pink hover:bg-retro-pink/80">
                Start Journey
              </Button>
            </div>
          </button>
        </div>

        <p className="text-center font-retro text-muted-foreground mt-8">
          💡 Don't worry - you can switch tracks anytime from your profile!
        </p>
      </div>
    </div>
  );
};

export default DifficultySelect;
