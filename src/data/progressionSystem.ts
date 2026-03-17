// Rank progression system
export interface Rank {
  id: string;
  name: string;
  icon: string;
  minXP: number;
  maxXP: number;
  color: string;
  perks: string[];
}

export const ranks: Rank[] = [
  { id: "novice", name: "Novice", icon: "🌱", minXP: 0, maxXP: 99, color: "text-muted-foreground", perks: ["Access to basics"] },
  { id: "apprentice", name: "Apprentice", icon: "📚", minXP: 100, maxXP: 299, color: "text-retro-green", perks: ["Unlock hints system", "Basic badge collection"] },
  { id: "coder", name: "Coder", icon: "💻", minXP: 300, maxXP: 599, color: "text-accent", perks: ["Access to mini-projects", "Custom avatar frames"] },
  { id: "developer", name: "Developer", icon: "⚡", minXP: 600, maxXP: 999, color: "text-primary", perks: ["Unlock algorithm challenges", "Leaderboard visibility"] },
  { id: "engineer", name: "Engineer", icon: "🔧", minXP: 1000, maxXP: 1499, color: "text-retro-orange", perks: ["Access to capstone projects", "Certificate eligibility"] },
  { id: "architect", name: "Architect", icon: "🏗️", minXP: 1500, maxXP: 2499, color: "text-retro-pink", perks: ["Exclusive challenges", "Community mentor badge"] },
  { id: "master", name: "Code Master", icon: "👑", minXP: 2500, maxXP: Infinity, color: "text-primary", perks: ["All content unlocked", "Hall of Fame eligibility"] },
];

export const getRank = (xp: number): Rank => {
  return ranks.find(r => xp >= r.minXP && xp <= r.maxXP) || ranks[0];
};

export const getNextRank = (xp: number): Rank | null => {
  const currentIndex = ranks.findIndex(r => xp >= r.minXP && xp <= r.maxXP);
  return currentIndex < ranks.length - 1 ? ranks[currentIndex + 1] : null;
};

export const getXPProgress = (xp: number): { current: number; max: number; percentage: number } => {
  const rank = getRank(xp);
  const nextRank = getNextRank(xp);
  if (!nextRank) return { current: xp, max: xp, percentage: 100 };
  
  const progressInRank = xp - rank.minXP;
  const rankRange = nextRank.minXP - rank.minXP;
  return {
    current: progressInRank,
    max: rankRange,
    percentage: Math.round((progressInRank / rankRange) * 100)
  };
};

// Certificate system
export interface Certificate {
  id: string;
  name: string;
  description: string;
  language: string;
  requirements: {
    lessonsCompleted: number;
    minigamesCompleted: number;
    projectCompleted: boolean;
  };
  icon: string;
}

export const certificates: Certificate[] = [
  {
    id: "python-fundamentals",
    name: "Python Fundamentals",
    description: "Mastered the basics of Python programming",
    language: "python",
    requirements: { lessonsCompleted: 4, minigamesCompleted: 10, projectCompleted: true },
    icon: "🐍"
  },
  {
    id: "c-fundamentals",
    name: "C Programming Fundamentals",
    description: "Mastered the foundations of C programming",
    language: "c",
    requirements: { lessonsCompleted: 3, minigamesCompleted: 8, projectCompleted: true },
    icon: "⚙️"
  },
  {
    id: "cpp-fundamentals",
    name: "C++ Fundamentals",
    description: "Mastered the basics of C++ programming",
    language: "c++",
    requirements: { lessonsCompleted: 3, minigamesCompleted: 8, projectCompleted: true },
    icon: "🚀"
  },
];

// Capstone projects that unlock after completing lessons
export interface CapstoneProject {
  id: string;
  name: string;
  description: string;
  language: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  xpReward: number;
  unlockRequirement: number; // lessons needed
  tasks: string[];
  preview: string;
}

export const capstoneProjects: CapstoneProject[] = [
  {
    id: "python-calculator",
    name: "Build a Calculator",
    description: "Create a command-line calculator that performs basic math operations",
    language: "python",
    difficulty: "beginner",
    xpReward: 100,
    unlockRequirement: 4,
    tasks: [
      "Get user input for two numbers",
      "Ask which operation to perform (+, -, *, /)",
      "Calculate and display the result",
      "Handle division by zero error"
    ],
    preview: `def calculator():
    num1 = float(input("Enter first number: "))
    op = input("Enter operator (+,-,*,/): ")
    num2 = float(input("Enter second number: "))
    
    if op == '+':
        print(f"Result: {num1 + num2}")
    # ... more operations`
  },
  {
    id: "python-guessing-game",
    name: "Number Guessing Game",
    description: "Build an interactive game where players guess a random number",
    language: "python",
    difficulty: "beginner",
    xpReward: 150,
    unlockRequirement: 4,
    tasks: [
      "Generate a random number between 1-100",
      "Get player guesses via input",
      "Give hints (too high/too low)",
      "Track number of attempts",
      "Celebrate when they win!"
    ],
    preview: `import random

secret = random.randint(1, 100)
attempts = 0

while True:
    guess = int(input("Guess: "))
    attempts += 1
    if guess == secret:
        print(f"You won in {attempts} tries!")`
  },
  {
    id: "c-temperature-converter",
    name: "Temperature Converter",
    description: "Convert temperatures between Celsius, Fahrenheit, and Kelvin",
    language: "c",
    difficulty: "beginner",
    xpReward: 100,
    unlockRequirement: 3,
    tasks: [
      "Create conversion functions",
      "Handle user menu selection",
      "Display formatted output",
      "Add input validation"
    ],
    preview: `float celsiusToFahrenheit(float c) {
    return (c * 9/5) + 32;
}

float fahrenheitToCelsius(float f) {
    return (f - 32) * 5/9;
}`
  },
  {
    id: "cpp-todo-list",
    name: "Todo List Manager",
    description: "Create a simple todo list with add, view, and complete features",
    language: "c++",
    difficulty: "beginner",
    xpReward: 120,
    unlockRequirement: 3,
    tasks: [
      "Store tasks in a vector",
      "Add new tasks",
      "Display all tasks",
      "Mark tasks as complete",
      "Delete completed tasks"
    ],
    preview: `#include <vector>
#include <string>

struct Task {
    string description;
    bool completed;
};

vector<Task> todos;`
  },
];

// Achievement badges with real-world goals
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: "learning" | "skill" | "streak" | "challenge" | "project";
  requirement: {
    type: string;
    count: number;
  };
  xpReward: number;
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
}

export const achievements: Achievement[] = [
  // Learning badges
  { id: "first-steps", name: "First Steps", description: "Complete your first lesson", icon: "🎯", category: "learning", requirement: { type: "lessons", count: 1 }, xpReward: 10, rarity: "common" },
  { id: "dedicated-learner", name: "Dedicated Learner", description: "Complete 10 lessons", icon: "📖", category: "learning", requirement: { type: "lessons", count: 10 }, xpReward: 50, rarity: "uncommon" },
  { id: "knowledge-seeker", name: "Knowledge Seeker", description: "Complete 25 lessons", icon: "🧠", category: "learning", requirement: { type: "lessons", count: 25 }, xpReward: 100, rarity: "rare" },
  
  // Skill badges
  { id: "bug-hunter", name: "Bug Hunter", description: "Fix 10 bugs in minigames", icon: "🐛", category: "skill", requirement: { type: "bugs_fixed", count: 10 }, xpReward: 50, rarity: "uncommon" },
  { id: "perfectionist", name: "Perfectionist", description: "Complete 5 exercises without using hints", icon: "✨", category: "skill", requirement: { type: "no_hint_streak", count: 5 }, xpReward: 75, rarity: "rare" },
  { id: "speed-coder", name: "Speed Coder", description: "Complete an exercise in under 60 seconds", icon: "⚡", category: "skill", requirement: { type: "fast_complete", count: 1 }, xpReward: 30, rarity: "uncommon" },
  
  // Streak badges
  { id: "consistent", name: "Consistent", description: "Learn 3 days in a row", icon: "🔥", category: "streak", requirement: { type: "streak", count: 3 }, xpReward: 25, rarity: "common" },
  { id: "unstoppable", name: "Unstoppable", description: "Learn 7 days in a row", icon: "💪", category: "streak", requirement: { type: "streak", count: 7 }, xpReward: 75, rarity: "rare" },
  { id: "legendary-streak", name: "Legendary Streak", description: "Learn 30 days in a row", icon: "🏆", category: "streak", requirement: { type: "streak", count: 30 }, xpReward: 300, rarity: "legendary" },
  
  // Challenge badges
  { id: "algorithm-apprentice", name: "Algorithm Apprentice", description: "Solve your first algorithm challenge", icon: "🧩", category: "challenge", requirement: { type: "algorithms", count: 1 }, xpReward: 40, rarity: "uncommon" },
  { id: "debug-master", name: "Debug Master", description: "Find and fix 25 production bugs", icon: "🔍", category: "challenge", requirement: { type: "bugs_fixed", count: 25 }, xpReward: 150, rarity: "epic" },
  
  // Project badges
  { id: "project-starter", name: "Project Starter", description: "Complete your first capstone project", icon: "🚀", category: "project", requirement: { type: "projects", count: 1 }, xpReward: 100, rarity: "rare" },
  { id: "full-stack", name: "Full Stack Hero", description: "Complete projects in all 3 languages", icon: "👑", category: "project", requirement: { type: "language_projects", count: 3 }, xpReward: 500, rarity: "legendary" },
  
  // Language mastery
  { id: "python-master", name: "Python Tamer", description: "Complete all Python content", icon: "🐍", category: "learning", requirement: { type: "python_complete", count: 1 }, xpReward: 200, rarity: "epic" },
  { id: "c-master", name: "C Warrior", description: "Complete all C content", icon: "⚙️", category: "learning", requirement: { type: "c_complete", count: 1 }, xpReward: 200, rarity: "epic" },
  { id: "cpp-master", name: "C++ Champion", description: "Complete all C++ content", icon: "🚀", category: "learning", requirement: { type: "cpp_complete", count: 1 }, xpReward: 200, rarity: "epic" },
];

// Leaderboard mock data
export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  rankTitle: string;
  streak: number;
}

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "CodeNinja99", avatar: "🥷", xp: 3250, rankTitle: "Code Master", streak: 45 },
  { rank: 2, name: "ByteWizard", avatar: "🧙", xp: 2890, rankTitle: "Architect", streak: 32 },
  { rank: 3, name: "PixelHacker", avatar: "👾", xp: 2450, rankTitle: "Architect", streak: 28 },
  { rank: 4, name: "LoopLord", avatar: "🔄", xp: 2100, rankTitle: "Engineer", streak: 21 },
  { rank: 5, name: "DebugDragon", avatar: "🐉", xp: 1850, rankTitle: "Engineer", streak: 19 },
  { rank: 6, name: "ArrayAce", avatar: "🃏", xp: 1620, rankTitle: "Engineer", streak: 15 },
  { rank: 7, name: "SyntaxStar", avatar: "⭐", xp: 1400, rankTitle: "Developer", streak: 12 },
  { rank: 8, name: "FunctionFox", avatar: "🦊", xp: 1150, rankTitle: "Developer", streak: 10 },
  { rank: 9, name: "VariableViking", avatar: "⚔️", xp: 980, rankTitle: "Developer", streak: 8 },
  { rank: 10, name: "You", avatar: "👾", xp: 225, rankTitle: "Apprentice", streak: 1 },
];
