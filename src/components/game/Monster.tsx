import { useEffect, useState } from "react";

interface MonsterProps {
  health: number;
  maxHealth: number;
  state: "idle" | "damaged" | "happy" | "defeated";
  name?: string;
}

const Monster = ({ health, maxHealth, state, name = "Code Bug" }: MonsterProps) => {
  const [shake, setShake] = useState(false);
  const [grow, setGrow] = useState(false);

  useEffect(() => {
    if (state === "damaged") {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } else if (state === "happy") {
      setGrow(true);
      setTimeout(() => setGrow(false), 500);
    }
  }, [state, health]);

  const healthPercentage = (health / maxHealth) * 100;

  const getMonsterEmoji = () => {
    if (state === "defeated") return "💀";
    if (health <= maxHealth * 0.25) return "😵";
    if (health <= maxHealth * 0.5) return "😰";
    if (state === "happy") return "😈";
    if (state === "damaged") return "😫";
    return "👾";
  };

  const getMonsterSize = () => {
    // Monster grows bigger with more health (wrong answers)
    const baseSize = 80;
    const growthFactor = health / maxHealth;
    return baseSize + (growthFactor * 40);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Monster Name */}
      <h3 className="font-pixel text-destructive text-xs">{name}</h3>

      {/* Monster Body */}
      <div 
        className={`
          relative transition-all duration-300 ease-out
          ${shake ? "animate-shake" : ""}
          ${grow ? "scale-110" : "scale-100"}
          ${state === "defeated" ? "opacity-50 grayscale" : ""}
        `}
        style={{ 
          fontSize: `${getMonsterSize()}px`,
          filter: state === "damaged" ? "brightness(1.5) saturate(0.5)" : 
                  state === "happy" ? "brightness(1.2) saturate(1.5)" : "none"
        }}
      >
        <span className="select-none">{getMonsterEmoji()}</span>
        
        {/* Damage flash effect */}
        {state === "damaged" && (
          <div className="absolute inset-0 bg-destructive/30 rounded-full animate-ping" />
        )}
        
        {/* Happy growth effect */}
        {state === "happy" && (
          <div className="absolute -inset-2">
            <span className="absolute top-0 left-0 text-xl animate-float">💚</span>
            <span className="absolute top-0 right-0 text-xl animate-float" style={{ animationDelay: "0.2s" }}>+</span>
            <span className="absolute bottom-0 left-1/2 text-xl animate-float" style={{ animationDelay: "0.4s" }}>💪</span>
          </div>
        )}
      </div>

      {/* Health Bar */}
      <div className="w-full max-w-[200px]">
        <div className="flex items-center justify-between mb-1">
          <span className="font-retro text-muted-foreground text-sm">HP</span>
          <span className="font-pixel text-xs text-foreground">{health}/{maxHealth}</span>
        </div>
        <div className="h-4 rounded-full overflow-hidden bg-muted border-2 border-border">
          <div 
            className={`h-full transition-all duration-500 ${
              healthPercentage > 50 ? "bg-retro-green" :
              healthPercentage > 25 ? "bg-primary" : "bg-destructive"
            }`}
            style={{ width: `${healthPercentage}%` }}
          />
        </div>
      </div>

      {/* Status Text */}
      <p className="font-retro text-muted-foreground text-center">
        {state === "defeated" && "Monster defeated! 🎉"}
        {state === "damaged" && "Critical hit! 💥"}
        {state === "happy" && "Monster grows stronger! 😈"}
        {state === "idle" && health < maxHealth && "Keep attacking!"}
        {state === "idle" && health >= maxHealth && "Defeat the bug!"}
      </p>
    </div>
  );
};

export default Monster;
