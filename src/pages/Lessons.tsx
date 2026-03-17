import pythonService from "@/services/pythonService";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import pythonBanner from "@/assets/python-banner.png";
import cBanner from "@/assets/c-banner.png";
import cppBanner from "@/assets/cpp-banner.png";
import { ChevronDown, ChevronUp, ArrowLeft } from "lucide-react";
import DifficultySelect from "@/components/game/DifficultySelect";
import { getTrack, beginnerTracks, Chapter, Exercise } from "@/data/lessonTracks";


interface User {
  email: string;
  name: string;
}

const languageConfig = {
  python: {
    name: "Python",
    color: "text-retro-green",
    banner: pythonBanner,
    description: "Explore the jungle of possibilities with Python's simplicity.",
  },
  c: {
    name: "C",
    color: "text-retro-orange",
    banner: cBanner,
    description: "Master the ancient foundations of programming.",
  },
  cpp: {
    name: "C++",
    color: "text-retro-pink",
    banner: cppBanner,
    description: "Level up with object-oriented programming.",
  },
};

const Lessons = () => {
  const { language } = useParams<{ language: string }>();
// Fix: Convert "c++" from URL to "cpp" for our tracks
const normalizedLanguage = language === "c++" ? "cpp" : language || "python"; 
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [openChapters, setOpenChapters] = useState<Set<string>>(new Set(["1"]));
  const [difficulty, setDifficulty] = useState<"beginner" | "advanced" | null>(null);

 const config = languageConfig[normalizedLanguage as keyof typeof languageConfig] || languageConfig.python;

  // Load difficulty from URL or localStorage
  useEffect(() => {
    const urlDifficulty = searchParams.get("track") as "beginner" | "advanced" | null;
    const storedDifficulty = localStorage.getItem(`${language}-difficulty`) as "beginner" | "advanced" | null;
    
    if (urlDifficulty) {
      setDifficulty(urlDifficulty);
    } else if (storedDifficulty) {
      setDifficulty(storedDifficulty);
      setSearchParams({ track: storedDifficulty });
    }
  }, [language, searchParams, setSearchParams]);
  // Fetch completed lessons when user loads
  useEffect(() => {
    const fetchUserProgress = async () => {
      if (user && user.email) {
        try {
          const completed = await pythonService.getCompletedLessons(user.email);
          setCompletedLessons(completed);
        } catch (error) {
          console.error("Error fetching progress:", error);
        }
      }
    };

    fetchUserProgress();
  }, [user]);
  

  const handleDifficultySelect = (selected: "beginner" | "advanced") => {
    setDifficulty(selected);
    localStorage.setItem(`${normalizedLanguage}-difficulty`, selected);
    setSearchParams({ track: selected });
  };
const chapters = difficulty ? getTrack(normalizedLanguage, difficulty) : [];

// 🚨 DEBUG: Check what's happening with C++
console.log("🔍========== C++ DEBUG ==========");
console.log("🔍 Language from URL:", language);
console.log("🔍 Difficulty:", difficulty);
console.log("🔍 BeginnerTracks keys:", Object.keys(beginnerTracks));
console.log("🔍 Looking for track key:", language);
console.log("🔍 Track exists?", beginnerTracks[language as keyof typeof beginnerTracks] ? "YES ✅" : "NO ❌");
console.log("🔍 Chapters found:", chapters.length);
if (chapters.length > 0) {
  console.log("🔍 Chapter titles:", chapters.map(c => c.title));
}
console.log("🔍================================");

const stats = {
  xp: 225,
  badges: 3,
  level: 2,
};

  const courseProgress = {
    exercises: { done: 2, total: 26 },
    projects: { done: 0, total: 1 },
    xpEarned: { done: 20, total: 430 },
  };
  

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/auth?mode=login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const toggleChapter = (chapterId: string) => {
    setOpenChapters((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(chapterId)) {
        newSet.delete(chapterId);
      } else {
        newSet.add(chapterId);
      }
      return newSet;
    });
  };

  const getStatusButton = (exercise: Exercise, chapter: Chapter) => {
    const isAccessible = exercise.status !== "locked";
    const exerciseLink = `/exercise/${normalizedLanguage}/${chapter.number}-${exercise.number}?track=${difficulty}`;

    switch (exercise.status) {
      case "done":
        return (
          <Link to={exerciseLink}>
            <Button variant="pixel-outline" size="sm" className="font-pixel text-[10px]">
              Done!
            </Button>
          </Link>
        );
      case "xp":
        return (
          <Link to={exerciseLink}>
            <Button variant="pixel" size="sm" className="font-pixel text-[10px]">
              +{exercise.xp}XP
            </Button>
          </Link>
        );
      case "current":
        return (
          <Link to={exerciseLink}>
            <Button variant="pixel-green" size="sm" className="font-pixel text-[10px]">
              Start
            </Button>
          </Link>
        );
      case "locked":
        return (
          <Button variant="pixel-ghost" size="sm" className="font-pixel text-[10px]" disabled>
            ???
          </Button>
        );
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 border-b border-border">
        <Link to="/dashboard" className="flex items-center gap-2">
          <span className="text-2xl">🎮</span>
          <span className="font-pixel text-primary text-sm md:text-base">CodeQuest</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            <Button variant="pixel-ghost" size="sm">
              Dashboard
            </Button>
          </Link>
          <Link to="/profile">
            <Button variant="pixel-ghost" size="sm">
              Profile
            </Button>
          </Link>
        </div>
      </nav>

      {/* Difficulty Selection or Course Content */}
      {!difficulty ? (
        <DifficultySelect
          language={language || "python"}
          languageName={config.name}
          onSelect={handleDifficultySelect}
        />
      ) : (
        <>
          {/* Course Hero */}
          <div 
            className="h-64 md:h-80 bg-cover bg-center pixel-art relative"
            style={{ backgroundImage: `url(${config.banner})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="absolute inset-0 flex items-end p-6 md:p-12">
              <div>
                <button
                  onClick={() => {
                    setDifficulty(null);
                    localStorage.removeItem(`${language}-difficulty`);
                    setSearchParams({});
                  }}
                  className="flex items-center gap-2 font-retro text-muted-foreground hover:text-foreground mb-3 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Change Track
                </button>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`font-retro ${difficulty === "beginner" ? "text-retro-green bg-retro-green/20" : "text-retro-pink bg-retro-pink/20"} px-3 py-1 rounded text-sm uppercase`}>
                    {difficulty}
                  </span>
                  <span className="font-retro text-muted-foreground">TRACK</span>
                </div>
                <h1 className={`font-pixel text-3xl md:text-4xl ${config.color} mb-4`}>
                  {config.name}
                </h1>
                <p className="font-retro text-foreground/80 text-xl max-w-lg mb-6">
                  {config.description}
                </p>
                <Link to={`/exercise/${language}/1-1?track=${difficulty}`}>
                  <Button variant="pixel" size="pixel">
                    Start Learning
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Chapters */}
          <div className="space-y-4">
            {chapters.map((chapter) => (
              <div key={chapter.id} className="retro-card overflow-hidden">
                {/* Chapter Header */}
                <button
                  className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                  onClick={() => toggleChapter(chapter.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border-2 border-border">
                      <span className="font-pixel text-foreground text-xs">{chapter.number}</span>
                    </div>
                    <h2 className="font-pixel text-foreground text-sm">{chapter.title}</h2>
                  </div>
                  {openChapters.has(chapter.id) ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>

                {/* Exercises */}
                {openChapters.has(chapter.id) && (
                  <div className="border-t border-border">
                    <p className="font-retro text-muted-foreground px-4 py-3 bg-secondary/30">
                      {chapter.description}
                    </p>
                    <div className="divide-y divide-border">
                      {chapter.exercises.map((exercise, index) => {
                       // Check if this exercise OR its chapter is completed
                       const chapterId = exercise.id.split('-').slice(0, 2).join('-'); // "python-1-2" → "python-1"
                       const isThisCompleted = completedLessons.includes(exercise.id) || completedLessons.includes(chapterId);
                       const prevExercise = index > 0 ? chapter.exercises[index - 1] : null;
                       const isPrevCompleted = prevExercise ? (completedLessons.includes(prevExercise.id) || completedLessons.includes(chapterId)) : true;
                       const isAccessible = isThisCompleted || isPrevCompleted || exercise.status !== "locked";

                         // ⬇️ ADD DEBUG LOGS RIGHT HERE ⬇️
                         if (exercise.id === "python-4-2") {
                         console.log("🔍 DEBUG python-4-2:");
                         console.log("exercise.id:", exercise.id);
                         console.log("chapterId:", chapterId);
                         console.log("prevExercise.id:", prevExercise ? prevExercise.id : "none");
                         console.log("completedLessons:", completedLessons);
                         console.log("isThisCompleted:", isThisCompleted);
                         console.log("isPrevCompleted:", isPrevCompleted);
                         console.log("isAccessible:", isAccessible);
  }
  // ⬆️ END DEBUG LOGS ⬆️
  
                       // Calculate actual status for the button
                       let actualStatus = exercise.status;
                       if (isThisCompleted) {

                        actualStatus = "done";
                      } else if (isPrevCompleted && exercise.status === "locked") {

                        actualStatus = "current";
                      }

                      const exerciseLink = `/exercise/${normalizedLanguage}/${chapter.number}-${exercise.number}?track=${difficulty}`;
                      
                        return (
                          <div 
                            key={exercise.id}
                            className={`flex items-center justify-between px-4 py-3 ${
                               !isAccessible ? "opacity-50" : "cursor-pointer hover:bg-secondary/30"
                              }`}
                            onClick={() => isAccessible && navigate(exerciseLink)}
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-4">
                                <span className="font-retro text-muted-foreground">
                                  {exercise.number}.
                                </span>
                                <span className="font-retro text-foreground text-lg">
                                  {exercise.name}
                                </span>
                              </div>
                              {exercise.practical && (
                                <p className="font-retro text-muted-foreground text-sm ml-8 mt-1">
                                  → {exercise.practical}
                                </p>
                              )}
                            </div>
                           {getStatusButton({...exercise, status: actualStatus}, chapter)}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="retro-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center border-2 border-border">
                  <span className="text-2xl">👾</span>
                </div>
                <div>
                  <h3 className="font-pixel text-foreground text-xs">{user.name}</h3>
                  <p className="font-retro text-muted-foreground">Level {stats.level}</p>
                </div>
              </div>
              <Link to="/profile">
                <Button variant="pixel-outline" size="pixel" className="w-full">
                  View Profile
                </Button>
              </Link>
            </div>

            {/* Course Progress */}
            <div className="retro-card p-6">
              <h3 className="font-pixel text-foreground text-xs mb-4">Course Progress</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl">📝</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-retro text-foreground">Exercises</span>
                      <span className="font-retro text-muted-foreground">
                        {courseProgress.exercises.done} / {courseProgress.exercises.total}
                      </span>
                    </div>
                    <div className="progress-bar-retro">
                      <div 
                        className="progress-fill"
                        style={{ width: `${(courseProgress.exercises.done / courseProgress.exercises.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">📁</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-retro text-foreground">Projects</span>
                      <span className="font-retro text-muted-foreground">
                        {courseProgress.projects.done} / {courseProgress.projects.total}
                      </span>
                    </div>
                    <div className="progress-bar-retro">
                      <div 
                        className="progress-fill"
                        style={{ width: `${(courseProgress.projects.done / courseProgress.projects.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">⚡</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-retro text-foreground">XP Earned</span>
                      <span className="font-retro text-muted-foreground">
                        {courseProgress.xpEarned.done} / {courseProgress.xpEarned.total}
                      </span>
                    </div>
                    <div className="progress-bar-retro">
                      <div 
                        className="progress-fill"
                        style={{ width: `${(courseProgress.xpEarned.done / courseProgress.xpEarned.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Badges */}
            <div className="retro-card p-6">
              <h3 className="font-pixel text-foreground text-xs mb-2">Course Badges</h3>
              <p className="font-retro text-muted-foreground mb-4">
                Complete a chapter to earn a badge - collect 'em all!
              </p>
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center border-2 border-primary">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center border-2 border-border opacity-40">
                  <span className="text-2xl">🏆</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center border-2 border-border opacity-40">
                  <span className="text-2xl">⭐</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center border-2 border-border opacity-40">
                  <span className="text-2xl">👑</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  );
};

export default Lessons;
