import { useState } from "react";
import { Button } from "@/components/ui/button";

interface CodeCompletionProps {
  question: string;
  codeTemplate: string;
  blanks: { id: string; answer: string; options: string[] }[];
  onComplete: (correct: boolean) => void;
  language: string;
}

const MiniGameCodeCompletion = ({ 
  question, 
  codeTemplate, 
  blanks, 
  onComplete,
  language 
}: CodeCompletionProps) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSelect = (blankId: string, value: string) => {
    setSelectedAnswers(prev => ({ ...prev, [blankId]: value }));
  };

  const handleSubmit = () => {
    const allCorrect = blanks.every(blank => selectedAnswers[blank.id] === blank.answer);
    setIsCorrect(allCorrect);
    setShowResult(true);
    setTimeout(() => {
      onComplete(allCorrect);
    }, 1500);
  };

  const renderCodeWithBlanks = () => {
    let code = codeTemplate;
    blanks.forEach((blank, index) => {
      const selected = selectedAnswers[blank.id];
      const replacement = selected ? (
        `<span class="px-2 py-1 rounded ${
          showResult 
            ? selected === blank.answer 
              ? "bg-retro-green/30 text-retro-green" 
              : "bg-destructive/30 text-destructive"
            : "bg-accent/30 text-accent"
        }">${selected}</span>`
      ) : (
        `<span class="px-3 py-1 rounded bg-secondary border-2 border-dashed border-accent text-muted-foreground">___${index + 1}___</span>`
      );
      code = code.replace(`{{BLANK_${blank.id}}}`, replacement);
    });
    return code;
  };

  const allAnswered = blanks.every(blank => selectedAnswers[blank.id]);

  return (
    <div className="retro-card p-6 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🧩</span>
        <h3 className="font-pixel text-accent text-xs">CODE COMPLETION</h3>
      </div>

      <p className="font-retro text-foreground text-lg">{question}</p>

      {/* Code Display */}
      <div className="bg-background rounded-lg p-4 border-2 border-border overflow-x-auto">
        <pre 
          className="font-mono text-sm text-foreground"
          dangerouslySetInnerHTML={{ __html: renderCodeWithBlanks() }}
        />
      </div>

      {/* Options for each blank */}
      <div className="space-y-4">
        {blanks.map((blank, index) => (
          <div key={blank.id} className="space-y-2">
            <p className="font-retro text-muted-foreground">Fill blank {index + 1}:</p>
            <div className="flex flex-wrap gap-2">
              {blank.options.map(option => (
                <Button
                  key={option}
                  variant={selectedAnswers[blank.id] === option ? "pixel-cyan" : "pixel-outline"}
                  size="sm"
                  className="font-mono"
                  onClick={() => !showResult && handleSelect(blank.id, option)}
                  disabled={showResult}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Result Message */}
      {showResult && (
        <div className={`p-4 rounded-lg ${isCorrect ? "bg-retro-green/20 border-2 border-retro-green" : "bg-destructive/20 border-2 border-destructive"}`}>
          <p className={`font-pixel text-xs ${isCorrect ? "text-retro-green" : "text-destructive"}`}>
            {isCorrect ? "Perfect! Code completed! 🎉" : "Not quite right... The bug grows stronger! 👾"}
          </p>
        </div>
      )}

      {/* Submit Button */}
      {!showResult && (
        <Button
          variant="pixel-green"
          size="pixel"
          onClick={handleSubmit}
          disabled={!allAnswered}
          className="w-full"
        >
          Check Answer
        </Button>
      )}
    </div>
  );
};

export default MiniGameCodeCompletion;
