import { useState } from "react";
import { Button } from "@/components/ui/button";

interface BugFixProps {
  question: string;
  buggyCode: string;
  options: { id: string; code: string; isCorrect: boolean }[];
  explanation: string;
  onComplete: (correct: boolean) => void;
  language: string;
}

const MiniGameBugFix = ({ 
  question, 
  buggyCode, 
  options, 
  explanation,
  onComplete,
  language 
}: BugFixProps) => {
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
    }, 2000);
  };

  return (
    <div className="retro-card p-6 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🐛</span>
        <h3 className="font-pixel text-destructive text-xs">BUG HUNT</h3>
      </div>

      <p className="font-retro text-foreground text-lg">{question}</p>

      {/* Buggy Code Display */}
      <div className="bg-background rounded-lg p-4 border-2 border-destructive/50">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">🔴</span>
          <span className="font-pixel text-destructive text-[10px]">BUGGY CODE</span>
        </div>
        <pre className="font-mono text-sm text-foreground whitespace-pre-wrap">
          {buggyCode}
        </pre>
      </div>

      {/* Options */}
      <div className="space-y-3">
        <p className="font-retro text-muted-foreground">Select the correct fix:</p>
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => !showResult && setSelectedId(option.id)}
            disabled={showResult}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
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
            <pre className="font-mono text-sm text-foreground whitespace-pre-wrap">
              {option.code}
            </pre>
            {showResult && option.isCorrect && (
              <span className="inline-block mt-2 text-retro-green font-pixel text-[10px]">✓ CORRECT</span>
            )}
          </button>
        ))}
      </div>

      {/* Result Message */}
      {showResult && (
        <div className={`p-4 rounded-lg ${isCorrect ? "bg-retro-green/20 border-2 border-retro-green" : "bg-destructive/20 border-2 border-destructive"}`}>
          <p className={`font-pixel text-xs mb-2 ${isCorrect ? "text-retro-green" : "text-destructive"}`}>
            {isCorrect ? "Bug squashed! 🎯" : "Wrong fix! Bug multiplies! 🐛🐛"}
          </p>
          <p className="font-retro text-foreground text-sm">{explanation}</p>
        </div>
      )}

      {/* Submit Button */}
      {!showResult && (
        <Button
          variant="pixel-green"
          size="pixel"
          onClick={handleSubmit}
          disabled={!selectedId}
          className="w-full"
        >
          Fix The Bug!
        </Button>
      )}
    </div>
  );
};

export default MiniGameBugFix;
