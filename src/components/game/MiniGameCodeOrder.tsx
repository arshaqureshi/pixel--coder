import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp, ArrowDown } from "lucide-react";

interface CodeOrderProps {
  question: string;
  codeLines: { id: string; code: string; correctPosition: number }[];
  onComplete: (correct: boolean) => void;
  language: string;
}

const MiniGameCodeOrder = ({ question, codeLines, onComplete, language }: CodeOrderProps) => {
  const [lines, setLines] = useState(() => 
    [...codeLines].sort(() => Math.random() - 0.5)
  );
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newLines = [...lines];
    [newLines[index - 1], newLines[index]] = [newLines[index], newLines[index - 1]];
    setLines(newLines);
  };

  const moveDown = (index: number) => {
    if (index === lines.length - 1) return;
    const newLines = [...lines];
    [newLines[index], newLines[index + 1]] = [newLines[index + 1], newLines[index]];
    setLines(newLines);
  };

  const handleSubmit = () => {
    const correct = lines.every((line, index) => line.correctPosition === index);
    setIsCorrect(correct);
    setShowResult(true);
    setTimeout(() => {
      onComplete(correct);
    }, 1500);
  };

  return (
    <div className="retro-card p-6 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🔀</span>
        <h3 className="font-pixel text-retro-pink text-xs">CODE SCRAMBLE</h3>
      </div>

      <p className="font-retro text-foreground text-lg">{question}</p>

      {/* Sortable Code Lines */}
      <div className="space-y-2">
        {lines.map((line, index) => (
          <div 
            key={line.id}
            className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
              showResult
                ? line.correctPosition === index
                  ? "border-retro-green bg-retro-green/10"
                  : "border-destructive bg-destructive/10"
                : "border-border bg-card"
            }`}
          >
            <span className="font-pixel text-muted-foreground text-xs w-6">{index + 1}</span>
            <code className="flex-1 font-mono text-sm text-foreground">{line.code}</code>
            {!showResult && (
              <div className="flex flex-col gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => moveDown(index)}
                  disabled={index === lines.length - 1}
                >
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </div>
            )}
            {showResult && (
              <span className={`font-pixel text-[10px] ${
                line.correctPosition === index ? "text-retro-green" : "text-destructive"
              }`}>
                {line.correctPosition === index ? "✓" : `→ ${line.correctPosition + 1}`}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Result Message */}
      {showResult && (
        <div className={`p-4 rounded-lg ${isCorrect ? "bg-retro-green/20 border-2 border-retro-green" : "bg-destructive/20 border-2 border-destructive"}`}>
          <p className={`font-pixel text-xs ${isCorrect ? "text-retro-green" : "text-destructive"}`}>
            {isCorrect ? "Perfect order! Code runs smoothly! 🚀" : "Wrong order! Syntax error! 💥"}
          </p>
        </div>
      )}

      {/* Submit Button */}
      {!showResult && (
        <Button
          variant="pixel-green"
          size="pixel"
          onClick={handleSubmit}
          className="w-full"
        >
          Run Code
        </Button>
      )}
    </div>
  );
};

export default MiniGameCodeOrder;
