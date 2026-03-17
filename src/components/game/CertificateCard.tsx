import { Certificate } from "@/data/progressionSystem";

interface CertificateCardProps {
  certificate: Certificate;
  progress: {
    lessonsCompleted: number;
    minigamesCompleted: number;
    projectCompleted: boolean;
  };
}

const CertificateCard = ({ certificate, progress }: CertificateCardProps) => {
  const lessonProgress = (progress.lessonsCompleted / certificate.requirements.lessonsCompleted) * 100;
  const minigameProgress = (progress.minigamesCompleted / certificate.requirements.minigamesCompleted) * 100;
  const isComplete = 
    progress.lessonsCompleted >= certificate.requirements.lessonsCompleted &&
    progress.minigamesCompleted >= certificate.requirements.minigamesCompleted &&
    progress.projectCompleted;

  return (
    <div className={`retro-card p-6 relative overflow-hidden ${isComplete ? "border-primary" : ""}`}>
      {/* Completion Badge */}
      {isComplete && (
        <div className="absolute top-4 right-4">
          <span className="text-4xl animate-pulse">🏆</span>
        </div>
      )}

      {/* Certificate Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-16 h-16 rounded-lg flex items-center justify-center border-2 ${isComplete ? "bg-primary/20 border-primary" : "bg-muted border-border"}`}>
          <span className="text-3xl">{certificate.icon}</span>
        </div>
        <div>
          <h3 className={`font-pixel text-xs ${isComplete ? "text-primary" : "text-foreground"}`}>
            {certificate.name}
          </h3>
          <p className="font-retro text-muted-foreground text-sm">{certificate.description}</p>
        </div>
      </div>

      {/* Progress Sections */}
      <div className="space-y-3">
        {/* Lessons */}
        <div>
          <div className="flex justify-between font-retro text-sm mb-1">
            <span className="text-muted-foreground">📚 Lessons</span>
            <span className={progress.lessonsCompleted >= certificate.requirements.lessonsCompleted ? "text-retro-green" : "text-foreground"}>
              {progress.lessonsCompleted}/{certificate.requirements.lessonsCompleted}
            </span>
          </div>
          <div className="progress-bar-retro h-2">
            <div 
              className={`h-full rounded-full transition-all ${lessonProgress >= 100 ? "bg-retro-green" : "bg-accent"}`}
              style={{ width: `${Math.min(100, lessonProgress)}%` }}
            />
          </div>
        </div>

        {/* Minigames */}
        <div>
          <div className="flex justify-between font-retro text-sm mb-1">
            <span className="text-muted-foreground">🎮 Minigames</span>
            <span className={progress.minigamesCompleted >= certificate.requirements.minigamesCompleted ? "text-retro-green" : "text-foreground"}>
              {progress.minigamesCompleted}/{certificate.requirements.minigamesCompleted}
            </span>
          </div>
          <div className="progress-bar-retro h-2">
            <div 
              className={`h-full rounded-full transition-all ${minigameProgress >= 100 ? "bg-retro-green" : "bg-primary"}`}
              style={{ width: `${Math.min(100, minigameProgress)}%` }}
            />
          </div>
        </div>

        {/* Capstone Project */}
        <div className="flex justify-between items-center font-retro text-sm">
          <span className="text-muted-foreground">🚀 Capstone Project</span>
          <span className={progress.projectCompleted ? "text-retro-green" : "text-muted-foreground"}>
            {progress.projectCompleted ? "✅ Complete" : "🔒 Not started"}
          </span>
        </div>
      </div>

      {/* Claim Button or Status */}
      <div className="mt-4 pt-4 border-t border-border">
        {isComplete ? (
          <button className="w-full py-2 bg-gradient-to-r from-primary to-accent rounded-lg font-pixel text-xs text-primary-foreground hover:opacity-90 transition-opacity">
            🎓 View Certificate
          </button>
        ) : (
          <p className="text-center font-retro text-muted-foreground text-sm">
            Complete all requirements to earn this certificate
          </p>
        )}
      </div>
    </div>
  );
};

export default CertificateCard;
