import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import RankProgress from "@/components/game/RankProgress";
import Leaderboard from "@/components/game/Leaderboard";
import CertificateCard from "@/components/game/CertificateCard";
import ProjectCard from "@/components/game/ProjectCard";
import { certificates, capstoneProjects, achievements } from "@/data/progressionSystem";

interface User {
  email: string;
  name: string;
}

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "certificates" | "projects" | "leaderboard">("overview");

  const stats = {
    xp: 225,
    level: 2,
    badges: 3,
    streak: 1,
    lessonsCompleted: 8,
    minigamesCompleted: 12,
    exercisesDone: 12,
    timeSpent: "4h 32m",
  };

  const earnedAchievements = achievements.filter(a => 
    (a.requirement.type === "lessons" && stats.lessonsCompleted >= a.requirement.count) ||
    (a.requirement.type === "streak" && stats.streak >= a.requirement.count)
  );

  const courseProgress = [
    { language: "Python", progress: 30, lessonsCompleted: 2, color: "bg-retro-green" },
    { language: "C", progress: 0, lessonsCompleted: 0, color: "bg-retro-orange" },
    { language: "C++", progress: 0, lessonsCompleted: 0, color: "bg-retro-pink" },
  ];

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
          <Link to="/dashboard">
            <Button variant="pixel-ghost" size="sm">Dashboard</Button>
          </Link>
          <Button variant="pixel-outline" size="sm" onClick={handleLogout}>Logout</Button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Profile Header with Rank */}
        <div className="retro-card p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-lg bg-secondary flex items-center justify-center border-4 border-primary animate-pulse-glow">
              <span className="text-5xl">👾</span>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="font-pixel text-foreground text-lg md:text-xl mb-2">{user.name}</h1>
              <p className="font-retro text-muted-foreground text-xl mb-1">{user.email}</p>
              <p className="font-pixel text-primary text-xs">{stats.xp} XP Total</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: "overview", label: "Overview", icon: "📊" },
            { id: "certificates", label: "Certificates", icon: "🎓" },
            { id: "projects", label: "Projects", icon: "🚀" },
            { id: "leaderboard", label: "Leaderboard", icon: "🏆" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-lg font-pixel text-xs whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="grid lg:grid-cols-[1fr_400px] gap-8">
            <div className="space-y-8">
              {/* Rank Progress */}
              <RankProgress xp={stats.xp} showPerks />

              {/* Stats Grid */}
              <div>
                <h2 className="font-pixel text-accent text-sm mb-4">Your Stats</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="retro-card p-4 text-center">
                    <span className="text-3xl block mb-2">⚡</span>
                    <p className="font-pixel text-primary text-lg">{stats.xp}</p>
                    <p className="font-retro text-muted-foreground">Total XP</p>
                  </div>
                  <div className="retro-card p-4 text-center">
                    <span className="text-3xl block mb-2">📚</span>
                    <p className="font-pixel text-accent text-lg">{stats.lessonsCompleted}</p>
                    <p className="font-retro text-muted-foreground">Lessons</p>
                  </div>
                  <div className="retro-card p-4 text-center">
                    <span className="text-3xl block mb-2">🎮</span>
                    <p className="font-pixel text-retro-green text-lg">{stats.minigamesCompleted}</p>
                    <p className="font-retro text-muted-foreground">Minigames</p>
                  </div>
                  <div className="retro-card p-4 text-center">
                    <span className="text-3xl block mb-2">🔥</span>
                    <p className="font-pixel text-retro-orange text-lg">{stats.streak}d</p>
                    <p className="font-retro text-muted-foreground">Streak</p>
                  </div>
                </div>
              </div>

              {/* Course Progress */}
              <div>
                <h2 className="font-pixel text-accent text-sm mb-4">Course Progress</h2>
                <div className="space-y-4">
                  {courseProgress.map((course) => (
                    <div key={course.language} className="retro-card p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-pixel text-foreground text-xs">{course.language}</h3>
                        <span className="font-retro text-muted-foreground">{course.progress}%</span>
                      </div>
                      <div className="progress-bar-retro">
                        <div className={`h-full rounded-full ${course.color}`} style={{ width: `${course.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Achievements Sidebar */}
            <div>
              <h2 className="font-pixel text-accent text-sm mb-4">Achievements ({earnedAchievements.length}/{achievements.length})</h2>
              <div className="retro-card p-6">
                <div className="grid grid-cols-4 gap-4">
                  {achievements.slice(0, 12).map((badge) => {
                    const earned = earnedAchievements.includes(badge);
                    return (
                      <div key={badge.id} className={`relative group cursor-pointer transition-transform hover:scale-110 ${earned ? "" : "opacity-40 grayscale"}`}>
                        <div className={`w-full aspect-square rounded-lg flex items-center justify-center border-2 ${earned ? "bg-primary/20 border-primary" : "bg-muted border-border"}`}>
                          <span className="text-2xl">{badge.icon}</span>
                        </div>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-card border border-border rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                          <p className="font-pixel text-foreground text-[8px]">{badge.name}</p>
                          <p className="font-retro text-muted-foreground text-sm">{badge.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Certificates Tab */}
        {activeTab === "certificates" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                progress={{
                  lessonsCompleted: courseProgress.find(c => c.language.toLowerCase() === cert.language)?.lessonsCompleted || 0,
                  minigamesCompleted: cert.language === "python" ? 5 : 0,
                  projectCompleted: false,
                }}
              />
            ))}
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === "projects" && (
          <div className="grid md:grid-cols-2 gap-6">
            {capstoneProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                lessonsCompleted={courseProgress.find(c => c.language.toLowerCase() === project.language)?.lessonsCompleted || 0}
              />
            ))}
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === "leaderboard" && (
          <div className="max-w-2xl mx-auto">
            <div className="retro-card p-6">
              <h2 className="font-pixel text-accent text-sm mb-4 text-center">Global Leaderboard</h2>
              <Leaderboard currentUserXP={stats.xp} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
