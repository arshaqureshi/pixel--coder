import { Button } from "@/components/ui/button";
import { CapstoneProject } from "@/data/progressionSystem";

interface ProjectCardProps {
  project: CapstoneProject;
  lessonsCompleted: number;
  onStart?: () => void;
}

const ProjectCard = ({ project, lessonsCompleted, onStart }: ProjectCardProps) => {
  const isUnlocked = lessonsCompleted >= project.unlockRequirement;
  const progressPercent = Math.min(100, (lessonsCompleted / project.unlockRequirement) * 100);

  const difficultyColors = {
    beginner: "text-retro-green",
    intermediate: "text-accent",
    advanced: "text-retro-pink",
  };

  const languageIcons: Record<string, string> = {
    python: "🐍",
    c: "⚙️",
    "c++": "🚀",
  };

  return (
    <div className={`retro-card p-6 transition-all ${isUnlocked ? "hover:scale-[1.02]" : "opacity-60"}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{languageIcons[project.language] || "📁"}</span>
          <div>
            <h3 className="font-pixel text-xs text-foreground">{project.name}</h3>
            <span className={`font-retro text-sm ${difficultyColors[project.difficulty]}`}>
              {project.difficulty}
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="font-pixel text-primary text-xs">+{project.xpReward} XP</span>
        </div>
      </div>

      {/* Description */}
      <p className="font-retro text-muted-foreground mb-4">{project.description}</p>

      {/* Tasks Preview */}
      <div className="mb-4">
        <p className="font-pixel text-xs text-accent mb-2">Tasks:</p>
        <ul className="space-y-1">
          {project.tasks.slice(0, 3).map((task, i) => (
            <li key={i} className="font-retro text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-border">•</span> {task}
            </li>
          ))}
          {project.tasks.length > 3 && (
            <li className="font-retro text-sm text-muted-foreground">
              +{project.tasks.length - 3} more...
            </li>
          )}
        </ul>
      </div>

      {/* Code Preview */}
      <div className="bg-secondary/50 rounded-lg p-3 mb-4 overflow-hidden">
        <pre className="font-mono text-xs text-muted-foreground overflow-x-auto">
          {project.preview.slice(0, 150)}...
        </pre>
      </div>

      {/* Unlock Progress / Start Button */}
      {isUnlocked ? (
        <Button variant="pixel" className="w-full" onClick={onStart}>
          Start Project 🚀
        </Button>
      ) : (
        <div className="space-y-2">
          <div className="progress-bar-retro h-3">
            <div 
              className="h-full rounded-full bg-muted-foreground/50 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="font-retro text-sm text-muted-foreground text-center">
            🔒 Complete {project.unlockRequirement - lessonsCompleted} more lessons to unlock
          </p>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
