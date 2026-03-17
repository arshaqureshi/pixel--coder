import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import pythonBanner from "@/assets/python-banner.png";
import cBanner from "@/assets/c-banner.png";
import cppBanner from "@/assets/cpp-banner.png";

interface User {
  email: string;
  name: string;
}

interface CourseProgress {
  language: string;
  progress: number;
  nextExercise: string;
  banner: string;
  color: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  const courses: CourseProgress[] = [
    { language: "Python", progress: 30, nextExercise: "Data Types", banner: pythonBanner, color: "text-retro-green" },
    { language: "C", progress: 0, nextExercise: "Hello World", banner: cBanner, color: "text-retro-orange" },
    { language: "C++", progress: 0, nextExercise: "Introduction", banner: cppBanner, color: "text-retro-pink" },
  ];

  const stats = {
    xp: 225,
    badges: 3,
    streak: 1,
    rank: "Bronze",
  };

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/auth?mode=login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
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
          <Link to="/profile">
            <Button variant="pixel-ghost" size="sm">
              Profile
            </Button>
          </Link>
          <Button variant="pixel-outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Main Content */}
          <div className="space-y-8">
            {/* Welcome Banner */}
            <div className="flex items-center gap-4">
              <div className="text-5xl animate-float">🤖</div>
              <div className="flex-1 bg-card rounded-lg p-4 retro-card">
                <p className="font-retro text-foreground text-xl">
                  Hi @{user.name}! We've been waiting for ya. 
                  <span className="text-primary ml-2">01001000 01101001 ;)</span>
                </p>
              </div>
            </div>

            {/* Continue Learning */}
            <div>
              <h2 className="font-pixel text-accent text-sm mb-6">Jump back in</h2>
              
              {/* Active Course Card */}
              <div className="retro-card overflow-hidden">
                <div 
                  className="relative h-64 bg-cover bg-center pixel-art"
                  style={{ backgroundImage: `url(${courses[0].banner})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    {/* Progress Bar */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="progress-bar-retro flex-1 max-w-[200px]">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${courses[0].progress}%` }} 
                        />
                      </div>
                      <span className="font-retro text-foreground/80">{courses[0].progress}%</span>
                    </div>
                    
                    <p className="font-retro text-foreground/70 text-lg">COURSE</p>
                    <h3 className={`font-pixel text-2xl ${courses[0].color} mb-2`}>
                      {courses[0].language}
                    </h3>
                    <p className="font-retro text-foreground/80 text-lg mb-4">
                      Next exercise: {courses[0].nextExercise}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <Link to={`/exercise/${courses[0].language.toLowerCase()}/1-1`}>
                        <Button variant="pixel-cyan" size="pixel">
                          Continue Learning
                        </Button>
                      </Link>
                      <Link to={`/lessons/${courses[0].language.toLowerCase()}`}>
                        <Button variant="pixel-ghost" size="sm">
                          View course
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* All Courses */}
            <div>
              <h2 className="font-pixel text-accent text-sm mb-6">All Courses</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {courses.map((course) => (
                  <Link 
                    key={course.language} 
                    to={`/lessons/${course.language.toLowerCase()}`}
                    className="retro-card overflow-hidden hover:scale-105 transition-transform"
                  >
                    <div 
                      className="h-32 bg-cover bg-center pixel-art"
                      style={{ backgroundImage: `url(${course.banner})` }}
                    >
                      <div className="h-full bg-gradient-to-t from-card to-transparent" />
                    </div>
                    <div className="p-4">
                      <h3 className={`font-pixel text-xs ${course.color} mb-2`}>{course.language}</h3>
                      <div className="progress-bar-retro mb-2">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${course.progress}%` }} 
                        />
                      </div>
                      <p className="font-retro text-muted-foreground">{course.progress}% complete</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="retro-card p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-lg bg-secondary flex items-center justify-center border-2 border-border">
                  <span className="text-3xl">👾</span>
                </div>
                <div>
                  <h3 className="font-pixel text-foreground text-xs">{user.name}</h3>
                  <p className="font-retro text-muted-foreground">Level 2</p>
                  <Link to="/profile" className="font-retro text-accent text-sm hover:underline">
                    Edit
                  </Link>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <p className="font-pixel text-foreground text-xs">{stats.xp}</p>
                    <p className="font-retro text-muted-foreground text-sm">Total XP</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <p className="font-pixel text-foreground text-xs">{stats.rank}</p>
                    <p className="font-retro text-muted-foreground text-sm">Rank</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎖️</span>
                  <div>
                    <p className="font-pixel text-foreground text-xs">{stats.badges}</p>
                    <p className="font-retro text-muted-foreground text-sm">Badges</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🔥</span>
                  <div>
                    <p className="font-pixel text-foreground text-xs">{stats.streak}</p>
                    <p className="font-retro text-muted-foreground text-sm">Day streak</p>
                  </div>
                </div>
              </div>

              <Link to="/profile">
                <Button variant="pixel-outline" size="pixel" className="w-full">
                  View Profile
                </Button>
              </Link>
            </div>

            {/* Achievements Preview */}
            <div className="retro-card p-6">
              <h3 className="font-pixel text-foreground text-xs mb-4">Recent Badges</h3>
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center border-2 border-primary">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center border-2 border-accent">
                  <span className="text-2xl">⭐</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-retro-green/20 flex items-center justify-center border-2 border-retro-green">
                  <span className="text-2xl">🚀</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
