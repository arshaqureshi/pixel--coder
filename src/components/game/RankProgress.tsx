import { getRank, getNextRank, getXPProgress } from "@/data/progressionSystem";

interface RankProgressProps {
  xp: number;
  showPerks?: boolean;
}

const RankProgress = ({ xp, showPerks = false }: RankProgressProps) => {
  const currentRank = getRank(xp);
  const nextRank = getNextRank(xp);
  const progress = getXPProgress(xp);

  return (
    <div className="retro-card p-6 space-y-4">
      {/* Current Rank Display */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg bg-primary/20 flex items-center justify-center border-2 border-primary">
            <span className="text-4xl">{currentRank.icon}</span>
          </div>
          <div>
            <p className="font-retro text-muted-foreground text-sm">Current Rank</p>
            <h3 className={`font-pixel text-sm ${currentRank.color}`}>{currentRank.name}</h3>
          </div>
        </div>
        
        {nextRank && (
          <div className="text-right">
            <p className="font-retro text-muted-foreground text-sm">Next Rank</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl opacity-50">{nextRank.icon}</span>
              <span className={`font-pixel text-xs ${nextRank.color} opacity-50`}>{nextRank.name}</span>
            </div>
          </div>
        )}
      </div>

      {/* XP Progress Bar */}
      {nextRank && (
        <div className="space-y-2">
          <div className="flex justify-between font-retro text-sm">
            <span className="text-muted-foreground">{progress.current} XP</span>
            <span className="text-accent">{progress.max} XP to {nextRank.name}</span>
          </div>
          <div className="progress-bar-retro h-4">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
          <p className="text-center font-pixel text-xs text-muted-foreground">
            {progress.percentage}% to next rank
          </p>
        </div>
      )}

      {/* Current Rank Perks */}
      {showPerks && (
        <div className="border-t border-border pt-4 mt-4">
          <p className="font-pixel text-xs text-accent mb-2">🎁 Current Perks</p>
          <ul className="space-y-1">
            {currentRank.perks.map((perk, i) => (
              <li key={i} className="font-retro text-muted-foreground text-sm flex items-center gap-2">
                <span className="text-retro-green">✓</span> {perk}
              </li>
            ))}
          </ul>
          
          {nextRank && (
            <>
              <p className="font-pixel text-xs text-muted-foreground mt-4 mb-2">🔒 Unlock at {nextRank.name}</p>
              <ul className="space-y-1 opacity-60">
                {nextRank.perks.map((perk, i) => (
                  <li key={i} className="font-retro text-muted-foreground text-sm flex items-center gap-2">
                    <span>🔒</span> {perk}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default RankProgress;
