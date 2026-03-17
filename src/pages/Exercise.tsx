import { useEffect, useMemo, useState } from "react";
import pythonService from "@/services/pythonService";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LessonContent } from "@/data/lessonContent";
import { getLessonContentByTrack, LessonTrack } from "@/data/lessonContentByTrack";
import { getTrack } from "@/data/lessonTracks";
import {
  getMiniGamesForLesson,
  MiniGame,
  QuizGame,
  CodeCompletionGame,
  BugFixGame,
  CodeOrderGame,
} from "@/data/miniGames";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Lightbulb, Play, CheckCircle, XCircle } from "lucide-react";
import Monster from "@/components/game/Monster";
import MiniGameQuiz from "@/components/game/MiniGameQuiz";
import MiniGameCodeCompletion from "@/components/game/MiniGameCodeCompletion";
import MiniGameBugFix from "@/components/game/MiniGameBugFix";
import MiniGameCodeOrder from "@/components/game/MiniGameCodeOrder";

interface User {
  email: string;
  name: string;
}

type GamePhase = "theory" | "challenge" | "minigames" | "complete";

const Exercise = () => {
  const { language, lessonId } = useParams<{ language: string; lessonId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [lesson, setLesson] = useState<LessonContent | null>(null);
  const [code, setCode] = useState("");
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [currentHint, setCurrentHint] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [playerXP, setPlayerXP] = useState(225);

  const track = useMemo(() => {
    const urlTrack = (searchParams.get("track") as LessonTrack | null) ?? null;
    if (urlTrack === "beginner" || urlTrack === "advanced") return urlTrack;
    const stored = localStorage.getItem(`${language}-difficulty`) as LessonTrack | null;
    if (stored === "beginner" || stored === "advanced") return stored;
    return "beginner";
  }, [language, searchParams]);

  // Game state
  const [gamePhase, setGamePhase] = useState<GamePhase>("theory");
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [monsterMaxHealth] = useState(100);
  const [monsterState, setMonsterState] = useState<"idle" | "damaged" | "happy" | "defeated">("idle");

  // Minigames state
  const [miniGames, setMiniGames] = useState<MiniGame[]>([]);
  const [currentMiniGameIndex, setCurrentMiniGameIndex] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/auth?mode=login");
      return;
    }
    setUser(JSON.parse(userData));

   if (lessonId && language) {
  // 🔧 FIX: Convert "c++" from URL to "cpp" for content lookup
  const normalizedLanguage = language === "c++" ? "cpp" : language;

  const [chapter, exercise] = lessonId.split("-").map(Number)


  // 🚨 ADD THESE DEBUG LOGS
  console.log("🔍 EXERCISE DEBUG:");
  console.log("  - Raw language from URL:", language);
  console.log("  - Normalized language:", normalizedLanguage);
  console.log("  - Track:", track);
  console.log("  - Lesson ID:", lessonId);
  console.log("  - Chapter:", chapter);
  console.log("  - Exercise:", exercise);
  
 
  const lessonData = getLessonContentByTrack(normalizedLanguage, track, chapter, exercise);

      if (lessonData) {
        setLesson(lessonData);
        setCode(lessonData.challenge.starterCode);

        // Load minigames for this lesson
        const games = getMiniGamesForLesson(`${language}-${lessonId}`);
        setMiniGames(games);
      } else {
        toast({
          title: "Lesson not found",
          description: "This lesson doesn't exist yet.",
          variant: "destructive",
        });
        navigate(`/lessons/${language}?track=${track}`);
      }
    }
  }, [language, lessonId, navigate, track]);

  const dealDamageToMonster = (damage: number) => {
    setMonsterState("damaged");
    setMonsterHealth(prev => {
      const newHealth = Math.max(0, prev - damage);
      if (newHealth <= 0) {
        setTimeout(() => setMonsterState("defeated"), 500);
      } else {
        setTimeout(() => setMonsterState("idle"), 500);
      }
      return newHealth;
    });
  };

  const healMonster = (amount: number) => {
    setMonsterState("happy");
    setMonsterHealth(prev => {
      const newHealth = Math.min(monsterMaxHealth, prev + amount);
      setTimeout(() => setMonsterState("idle"), 500);
      return newHealth;
    });
  };

  const useHint = () => {
    if (!lesson) return;
    
    if (hintsUsed >= lesson.hints.length) {
      toast({
        title: "No more hints!",
        description: "You've used all available hints for this exercise.",
      });
      return;
    }

    const hintCost = 2;
    setPlayerXP(prev => Math.max(0, prev - hintCost));
    setCurrentHint(lesson.hints[hintsUsed]);
    setHintsUsed(prev => prev + 1);
    setShowHint(true);
    
    // Monster grows stronger when hints are used
    healMonster(10);

    toast({
      title: `Hint ${hintsUsed + 1} unlocked!`,
      description: `-${hintCost} XP. Monster grows stronger! 😈`,
    });
  };

  const runCode = () => {
    if (!lesson) return;

    setOutput("Running code...");

    setTimeout(() => {
      const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
          // === FLEXIBLE VALIDATION SYSTEM ===
const validateCode = (code: string, challenge: any, language: string) => {
  const normalizedCode = normalize(code);
  
  // ===== C LANGUAGE SUPPORT =====
  if (language === 'c') {
    // For C Hello World
    if (challenge.description?.toLowerCase().includes('hello') || 
        challenge.description?.toLowerCase().includes('welcome')) {
      return normalizedCode.includes('printf') && 
             normalizedCode.includes('return 0') &&
             normalizedCode.includes('#include');
    }
    
    // For C variables
    if (challenge.description?.toLowerCase().includes('variable')) {
      return normalizedCode.includes('int') || 
             normalizedCode.includes('float') || 
             normalizedCode.includes('char');
    }
  }
  
  // ===== C++ LANGUAGE SUPPORT =====
  if (language === 'cpp') {
    // For C++ Hello World
    if (challenge.description?.toLowerCase().includes('hello') || 
        challenge.description?.toLowerCase().includes('welcome')) {
      return normalizedCode.includes('cout') && 
             normalizedCode.includes('<<') &&
             normalizedCode.includes('return 0') &&
             normalizedCode.includes('#include');
    }
    
    // For C++ variables
    if (challenge.description?.toLowerCase().includes('variable')) {
      return normalizedCode.includes('int') || 
             normalizedCode.includes('float') || 
             normalizedCode.includes('string') || 
             normalizedCode.includes('char');
    }
  }
  
  // ===== PYTHON SUPPORT (your existing code) =====
  // For Hello World exercises
  if (challenge.description?.toLowerCase().includes('welcome') || 
      challenge.description?.toLowerCase().includes('hello')) {
    return normalizedCode.includes('print') && 
           (normalizedCode.includes('"hello') || 
            normalizedCode.includes("'hello") ||
            normalizedCode.includes('"welcome') || 
            normalizedCode.includes("'welcome"));
  }
  
  // For variable exercises
  if (challenge.description?.toLowerCase().includes('variable')) {
    return normalizedCode.includes('=') && 
           normalizedCode.includes('print');
  }
  
  // For calculator/arithmetic
  if (challenge.description?.toLowerCase().includes('calculate') ||
      challenge.description?.toLowerCase().includes('add') ||
      challenge.description?.toLowerCase().includes('subtract')) {
    return normalizedCode.includes('+') || 
           normalizedCode.includes('-') || 
           normalizedCode.includes('*') || 
           normalizedCode.includes('/');
  }
  
  // Default fallback to exact match
  const normalizedSolution = normalize(challenge.solution || '');
  return normalizedSolution.length > 0 && normalizedCode.includes(normalizedSolution);
};
// === END FLEXIBLE VALIDATION ===
      // === END FLEXIBLE VALIDATION ===
      const normalizedCode = normalize(code);
      const normalizedSolution = normalize(lesson.challenge.solution);

            const isCodeCorrect = validateCode(code, lesson.challenge, language);

      if (isCodeCorrect) {
  setIsCorrect(true);
  
  // Try to capture what the code would output
  let userOutput = "";
  try {
    // This is a simplified example - you'll need to actually run the code
    // For now, let's show a message with what they printed
    const printMatch = code.match(/print\(['"](.+)['"]\)/);
    if (printMatch) {
      userOutput = printMatch[1]; // Extract what's inside print()
    } else {
      userOutput = "Code executed successfully";
    }
  } catch (e) {
    userOutput = "Code ran successfully";
  }
  
  setOutput(`✅ Correct! Output: ${userOutput}`);


        // Deal damage to monster
        dealDamageToMonster(40);

        const earnedXP = Math.max(lesson.xpReward - hintsUsed * 2, 5);
        setPlayerXP((prev) => prev + earnedXP);
        // Save to Python backend
        if (user && lesson) {
          pythonService.saveProgress(
            user.id,
            user.email, 
             // Use logged-in user's email  // For now, use user ID 1
            language,
            `${lesson.chapter}-${lesson.exercise}`,
            earnedXP
          );
        }

        toast({
          title: "🎉 Critical Hit!",
          description: `+${earnedXP} XP! Monster takes 40 damage!`,
        });
      } else {
        setIsCorrect(false);
          setOutput("❌ Not quite right. Check your code and try again!");

        // Monster heals on wrong answer
        healMonster(15);

        toast({
          title: "Wrong answer! 😈",
          description: "Monster grows stronger! Try again.",
          variant: "destructive",
        });
      }
    }, 500);
  };

  const handleMiniGameComplete = (correct: boolean) => {
    if (correct) {
      dealDamageToMonster(20);
      const earnedXP = 5;
      setPlayerXP(prev => prev + earnedXP);
      toast({
        title: "🎯 Correct!",
        description: `+${earnedXP} XP! Monster takes 20 damage!`,
      });
    } else {
      healMonster(10);
      toast({
        title: "Wrong! 😈",
        description: "Monster grows stronger!",
        variant: "destructive"
      });
    }

    // Move to next minigame or complete
    setTimeout(() => {
      if (currentMiniGameIndex < miniGames.length - 1) {
        setCurrentMiniGameIndex(prev => prev + 1);
      } else {
        setGamePhase("complete");
      }
    }, 1500);
  };

  const proceedToChallenge = () => setGamePhase("challenge");
  
  const proceedToMinigames = () => {
    if (miniGames.length > 0) {
      setGamePhase("minigames");
      setCurrentMiniGameIndex(0);
    } else {
      setGamePhase("complete");
    }
  };

  const nextExercise = () => {
    if (!lesson || !language) return;

    const chapters = getTrack(language, track);
    const chapterIdx = chapters.findIndex((c) => c.number === lesson.chapter);
    const currentChapter = chapters[chapterIdx];

    if (!currentChapter) {
      navigate(`/lessons/${language}?track=${track}`);
      return;
    }

    const exIdx = currentChapter.exercises.findIndex((e) => e.number === lesson.exercise);

    // Next exercise in same chapter
    const nextInChapter = currentChapter.exercises[exIdx + 1];
    if (nextInChapter) {
      navigate(`/exercise/${language}/${lesson.chapter}-${nextInChapter.number}?track=${track}`);
      return;
    }

    // First exercise in next chapter
    const nextChapter = chapters[chapterIdx + 1];
    if (nextChapter && nextChapter.exercises[0]) {
      navigate(`/exercise/${language}/${nextChapter.number}-${nextChapter.exercises[0].number}?track=${track}`);
      return;
    }

    navigate(`/lessons/${language}?track=${track}`);
  };

  const renderMiniGame = () => {
    if (miniGames.length === 0) return null;
    const game = miniGames[currentMiniGameIndex];
    
    switch (game.type) {
      case "quiz":
        const quizData = game.data as QuizGame;
        return (
          <MiniGameQuiz
            question={quizData.question}
            options={quizData.options}
            explanation={quizData.explanation}
            onComplete={handleMiniGameComplete}
          />
        );
      case "code-completion":
        const completionData = game.data as CodeCompletionGame;
        return (
          <MiniGameCodeCompletion
            question={completionData.question}
            codeTemplate={completionData.codeTemplate}
            blanks={completionData.blanks}
            onComplete={handleMiniGameComplete}
            language={language || "python"}
          />
        );
      case "bug-fix":
        const bugFixData = game.data as BugFixGame;
        return (
          <MiniGameBugFix
            question={bugFixData.question}
            buggyCode={bugFixData.buggyCode}
            options={bugFixData.options}
            explanation={bugFixData.explanation}
            onComplete={handleMiniGameComplete}
            language={language || "python"}
          />
        );
      case "code-order":
        const orderData = game.data as CodeOrderGame;
        return (
          <MiniGameCodeOrder
            question={orderData.question}
            codeLines={orderData.codeLines}
            onComplete={handleMiniGameComplete}
            language={language || "python"}
          />
        );
      default:
        return null;
    }
  };

  if (!user || !lesson) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-float">🎮</div>
          <p className="font-pixel text-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const languageColors: Record<string, string> = {
    python: "text-retro-green",
    c: "text-retro-orange",
    "c++": "text-retro-pink"
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 border-b border-border">
        <div className="flex items-center gap-4">
          <Link to={`/lessons/${language}?track=${track}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-retro text-lg">Back to {language}</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-lg">
            <span className="text-xl">⚡</span>
            <span className="font-pixel text-primary text-sm">{playerXP} XP</span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Exercise Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-retro text-muted-foreground">Chapter {lesson.chapter} • Exercise {lesson.exercise}</span>
            <span className="px-2 py-1 bg-accent/20 text-accent font-pixel text-[10px] rounded">
              {gamePhase.toUpperCase()}
            </span>
          </div>
          <h1 className={`font-pixel text-2xl md:text-3xl ${languageColors[lesson.language]} mb-2`}>
            {lesson.title}
          </h1>
          
          {/* Phase Progress */}
          <div className="flex items-center gap-2 mt-4">
            {["theory", "challenge", "minigames", "complete"].map((phase, i) => (
              <div key={phase} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  gamePhase === phase ? "bg-primary border-primary text-primary-foreground" :
                  ["theory", "challenge", "minigames", "complete"].indexOf(gamePhase) > i ? "bg-retro-green border-retro-green text-primary-foreground" :
                  "bg-secondary border-border text-muted-foreground"
                }`}>
                  <span className="font-pixel text-[10px]">{i + 1}</span>
                </div>
                {i < 3 && <div className={`w-8 h-1 ${
                  ["theory", "challenge", "minigames", "complete"].indexOf(gamePhase) > i ? "bg-retro-green" : "bg-border"
                }`} />}
              </div>
            ))}
          </div>
        </div>

        {/* THEORY PHASE */}
        {gamePhase === "theory" && (
          <div className="grid lg:grid-cols-[1fr_300px] gap-8">
            <div className="space-y-6">
              <div className="retro-card p-6">
                <h2 className="font-pixel text-accent text-sm mb-4">📚 Theory</h2>
                <div className="font-retro text-foreground text-lg leading-relaxed whitespace-pre-wrap">
                  {lesson.theory.split('\n').map((line, i) => {
                    if (line.startsWith('# ')) {
                      return <h3 key={i} className="font-pixel text-primary text-sm mt-4 mb-2">{line.replace('# ', '')}</h3>;
                    } else if (line.startsWith('## ')) {
                      return <h4 key={i} className="font-pixel text-accent text-xs mt-3 mb-2">{line.replace('## ', '')}</h4>;
                    } else if (line.startsWith('- ')) {
                      return <li key={i} className="ml-4">{line.replace('- ', '')}</li>;
                    } else if (line.includes('`') && !line.startsWith('```')) {
                      const parts = line.split('`');
                      return (
                        <p key={i}>
                          {parts.map((part, j) => 
                            j % 2 === 1 ? <code key={j} className="bg-secondary px-1 rounded text-accent">{part}</code> : part
                          )}
                        </p>
                      );
                    }
                    return <p key={i}>{line}</p>;
                  })}
                </div>
              </div>

              <div className="retro-card p-6">
                <h2 className="font-pixel text-accent text-sm mb-4">💡 Example</h2>
                <pre className="bg-background p-4 rounded-lg overflow-x-auto">
                  <code className="font-mono text-sm text-foreground whitespace-pre">
                    {lesson.codeExample}
                  </code>
                </pre>
              </div>

              <Button variant="pixel" size="pixel" className="w-full" onClick={proceedToChallenge}>
                Start Challenge! ⚔️
              </Button>
            </div>

            {/* Monster Preview */}
            <div className="retro-card p-6">
              <h3 className="font-pixel text-destructive text-xs mb-4 text-center">🎮 YOUR OPPONENT</h3>
              <Monster 
                health={monsterHealth} 
                maxHealth={monsterMaxHealth} 
                state={monsterState}
                name="Code Bug"
              />
              <p className="font-retro text-muted-foreground text-center mt-4">
                Defeat the bug by answering correctly!
              </p>
            </div>
          </div>
        )}

        {/* CHALLENGE PHASE */}
        {gamePhase === "challenge" && (
          <div className="grid lg:grid-cols-[1fr_300px] gap-8">
            <div className="space-y-6">
              <div className="retro-card p-6">
                <h2 className="font-pixel text-primary text-sm mb-4">🎯 Challenge</h2>
                <p className="font-retro text-foreground text-xl leading-relaxed">
                  {lesson.challenge.description.split('**').map((part, i) => 
                    i % 2 === 1 ? <strong key={i} className="text-accent">{part}</strong> : part
                  )}
                </p>
              </div>

              <div className="retro-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-pixel text-foreground text-sm">Your Code</h2>
                  <Button 
                    variant="pixel-outline" 
                    size="sm" 
                    onClick={useHint}
                    disabled={hintsUsed >= lesson.hints.length}
                  >
                    <Lightbulb className="w-4 h-4 mr-1" />
                    Hint ({lesson.hints.length - hintsUsed} left)
                  </Button>
                </div>
                
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-48 bg-background border-2 border-border rounded-lg p-4 font-mono text-sm text-foreground focus:border-primary focus:outline-none resize-none"
                  placeholder="Write your code here..."
                  spellCheck={false}
                />

                {showHint && currentHint && (
                  <div className="mt-4 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-pixel text-primary text-xs mb-1">Hint {hintsUsed}:</p>
                        <p className="font-retro text-foreground text-lg">{currentHint}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <Button 
                    variant="pixel-green" 
                    size="pixel" 
                    className="w-full"
                    onClick={runCode}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Run Code
                  </Button>
                </div>
              </div>

              {output !== null && (
                <div className={`retro-card p-6 ${isCorrect ? 'border-2 border-retro-green' : isCorrect === false ? 'border-2 border-destructive' : ''}`}>
                  <div className="flex items-center gap-2 mb-4">
                    {isCorrect === true && <CheckCircle className="w-5 h-5 text-retro-green" />}
                    {isCorrect === false && <XCircle className="w-5 h-5 text-destructive" />}
                    <h2 className="font-pixel text-foreground text-sm">Output</h2>
                  </div>
                  <pre className="bg-background p-4 rounded-lg">
                    <code className={`font-mono text-sm ${isCorrect ? 'text-retro-green' : isCorrect === false ? 'text-destructive' : 'text-foreground'}`}>
                      {output}
                    </code>
                  </pre>

                  {isCorrect && (
                    <div className="mt-4">
                      <Button variant="pixel" size="pixel" onClick={proceedToMinigames} className="w-full">
                        {miniGames.length > 0 ? "Continue to Mini-Games! 🎮" : "Complete! 🎉"}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Monster Battle */}
            <div className="space-y-6">
              <div className="retro-card p-6">
                <h3 className="font-pixel text-destructive text-xs mb-4 text-center">⚔️ BATTLE</h3>
                <Monster 
                  health={monsterHealth} 
                  maxHealth={monsterMaxHealth} 
                  state={monsterState}
                  name="Code Bug"
                />
              </div>

              <div className="retro-card p-4 bg-secondary/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">⭐</span>
                    <span className="font-retro text-muted-foreground">Reward:</span>
                  </div>
                  <span className="font-pixel text-primary text-sm">+{lesson.xpReward} XP</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">💡</span>
                    <span className="font-retro text-muted-foreground">Hint penalty:</span>
                  </div>
                  <span className="font-pixel text-destructive text-sm">-2 XP each</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MINIGAMES PHASE */}
        {gamePhase === "minigames" && (
          <div className="grid lg:grid-cols-[1fr_300px] gap-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-pixel text-accent text-sm">
                  Mini-Game {currentMiniGameIndex + 1} of {miniGames.length}
                </h2>
                <div className="flex gap-1">
                  {miniGames.map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-3 h-3 rounded-full ${
                        i < currentMiniGameIndex ? "bg-retro-green" :
                        i === currentMiniGameIndex ? "bg-primary animate-pulse" : "bg-border"
                      }`} 
                    />
                  ))}
                </div>
              </div>

              {renderMiniGame()}
            </div>

            {/* Monster Battle */}
            <div className="retro-card p-6">
              <h3 className="font-pixel text-destructive text-xs mb-4 text-center">⚔️ BATTLE</h3>
              <Monster 
                health={monsterHealth} 
                maxHealth={monsterMaxHealth} 
                state={monsterState}
                name="Code Bug"
              />
            </div>
          </div>
        )}

        {/* COMPLETE PHASE */}
        {gamePhase === "complete" && (
          <div className="max-w-xl mx-auto text-center space-y-8">
            <div className="retro-card p-8">
              <div className="text-8xl mb-4">
                {monsterHealth <= 0 ? "🎉" : "✅"}
              </div>
              <h2 className="font-pixel text-primary text-xl mb-4">
                {monsterHealth <= 0 ? "Monster Defeated!" : "Lesson Complete!"}
              </h2>
              <p className="font-retro text-muted-foreground text-xl mb-6">
                {monsterHealth <= 0 
                  ? "You crushed the Code Bug! Great job, coder!" 
                  : "You completed all the challenges!"}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="retro-card p-4 bg-secondary/50">
                  <span className="text-2xl">⚡</span>
                  <p className="font-pixel text-primary text-lg">{playerXP}</p>
                  <p className="font-retro text-muted-foreground">Total XP</p>
                </div>
                <div className="retro-card p-4 bg-secondary/50">
                  <span className="text-2xl">💡</span>
                  <p className="font-pixel text-foreground text-lg">{hintsUsed}</p>
                  <p className="font-retro text-muted-foreground">Hints Used</p>
                </div>
              </div>

              <Monster 
                health={monsterHealth} 
                maxHealth={monsterMaxHealth} 
                state={monsterHealth <= 0 ? "defeated" : "idle"}
                name="Code Bug"
              />
            </div>

            <Button variant="pixel" size="pixel-lg" onClick={nextExercise}>
              Next Exercise →
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Exercise;
