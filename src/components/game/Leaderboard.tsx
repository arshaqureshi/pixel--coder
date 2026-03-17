import { mockLeaderboard } from "@/data/progressionSystem";

interface LeaderboardProps {
  currentUserXP?: number;
}

const Leaderboard = ({ currentUserXP = 225 }: LeaderboardProps) => {
  const getRankStyle = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border-yellow-500";
    if (rank === 2) return "bg-gradient-to-r from-gray-400/20 to-gray-500/20 border-gray-400";
    if (rank === 3) return "bg-gradient-to-r from-orange-600/20 to-orange-700/20 border-orange-600";
    return "bg-card/50 border-border";
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  return (
    <div className="space-y-2">
      {mockLeaderboard.map((entry) => (
        <div
          key={entry.rank}
          className={`flex items-center gap-4 p-3 rounded-lg border-2 transition-all hover:scale-[1.02] ${getRankStyle(entry.rank)} ${entry.name === "You" ? "ring-2 ring-primary" : ""}`}
        >
          {/* Rank */}
          <div className="w-10 text-center">
            <span className={`font-pixel text-xs ${entry.rank <= 3 ? "text-2xl" : "text-muted-foreground"}`}>
              {getRankIcon(entry.rank)}
            </span>
          </div>

          {/* Avatar & Name */}
          <div className="flex items-center gap-3 flex-1">
            <span className="text-2xl">{entry.avatar}</span>
            <div>
              <p className={`font-pixel text-xs ${entry.name === "You" ? "text-primary" : "text-foreground"}`}>
                {entry.name}
              </p>
              <p className="font-retro text-muted-foreground text-sm">{entry.rankTitle}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="text-right">
            <p className="font-pixel text-accent text-xs">{entry.xp.toLocaleString()} XP</p>
            <p className="font-retro text-muted-foreground text-sm">🔥 {entry.streak}d</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Leaderboard;
