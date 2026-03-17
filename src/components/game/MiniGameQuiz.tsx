import { useState } from "react";
import { Button } from "@/components/ui/button";

interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface QuizProps {
  question: string;
  options: QuizOption[];
  explanation: string;
  onComplete: (correct: boolean) => void;
}

const MiniGameQuiz = ({ question, options, explanation, onComplete }: QuizProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    const selected = options.find(o => o.id === selectedId);
    const correct = selected?.isCorrect || false;
    setIsCorrect(correct);
    setShowResult(true);
    setTimeout(() => {
      onComplete(correct);
    }, 1500);
  };

  return (
    <div className="retro-card p-6 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">❓</span>
        <h3 className="font-pixel text-primary text-xs">KNOWLEDGE CHECK</h3>
      </div>

      <p className="font-retro text-foreground text-xl">{question}</p>

      {/* Options */}
      <div className="space-y-3">
        {options.map((option, index) => (
          <button
            key={option.id}
            onClick={() => !showResult && setSelectedId(option.id)}
            disabled={showResult}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
              selectedId === option.id
                ? showResult
                  ? option.isCorrect
                    ? "border-retro-green bg-retro-green/20"
                    : "border-destructive bg-destructive/20"
                  : "border-accent bg-accent/10"
                : showResult && option.isCorrect
                  ? "border-retro-green bg-retro-green/10"
                  : "border-border bg-card hover:border-muted-foreground"
            }`}
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-pixel text-xs ${
              selectedId === option.id
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-foreground"
            }`}>
              {String.fromCharCode(65 + index)}
            </span>
            <span className="font-retro text-foreground text-lg">{option.text}</span>
          </button>
        ))}
      </div>

      {/* Result Message */}
      {showResult && (
        <div className={`p-4 rounded-lg ${isCorrect ? "bg-retro-green/20 border-2 border-retro-green" : "bg-destructive/20 border-2 border-destructive"}`}>
          <p className={`font-pixel text-xs mb-2 ${isCorrect ? "text-retro-green" : "text-destructive"}`}>
            {isCorrect ? "Correct! 🎉" : "Wrong answer! 😈"}
          </p>
          <p className="font-retro text-foreground text-sm">{explanation}</p>
        </div>
      )}

      {/* Submit Button */}
      {!showResult && (
        <Button
          variant="pixel"
          size="pixel"
          onClick={handleSubmit}
          disabled={!selectedId}
          className="w-full"
        >
          Submit Answer
        </Button>
      )}
    </div>
  );
};

export default MiniGameQuiz;
