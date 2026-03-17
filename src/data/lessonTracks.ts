export interface Exercise {
  id: string;
  number: number;
  name: string;
  status: "done" | "current" | "locked" | "xp";
  xp?: number;
  practical?: string; // Brief description of what you'll build
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  description: string;
  exercises: Exercise[];
  level?: "intermediate" | "advanced" | "capstone";
}

export interface Track {
  difficulty: "beginner" | "advanced";
  chapters: Chapter[];
}

// BEGINNER TRACKS - Fundamentals with practical mini-projects
export const beginnerTracks: Record<string, Chapter[]> = {
  python: [
    {
      id: "1",
      number: 1,
      title: "Getting Started",
      description: "Your first steps into Python - print, variables, and types.",
      exercises: [
        { id: "python-1-1", number: 1, name: "Hello World", status: "complete", practical: "Print a welcome message" },
        { id: "python-1-2", number: 2, name: "Variables", status: "current", practical: "Store player name & score" },
        { id: "python-1-3", number: 3, name: "Data Types", status: "locked", practical: "Build a user profile" },
        { id: "python-1-4", number: 4, name: "String Operations", status: "locked", practical: "Format a receipt" },
],
    },
    {
      id: "2",
      number: 2,
      title: "Making Decisions",
      description: "Control program flow with conditions and loops.",
      exercises: [
        { id: "python-2-1", number: 1, name: "If Statements", status: "locked", practical: "Age verification check" },
        { id: "python-2-2", number: 2, name: "Else & Elif", status: "locked", practical: "Grade calculator" },
        { id: "python-2-3", number: 3, name: "While Loops", status: "locked", practical: "Countdown timer" },
        { id: "python-2-4", number: 4, name: "For Loops", status: "locked", practical: "Shopping cart total" },
],
    },
    {
      id: "3",
      number: 3,
      title: "Functions",
      description: "Create reusable code blocks.",
      exercises: [
        { id: "python-3-1", number: 1, name: "Basic Functions", status: "locked", practical: "Greeting generator" },
        { id: "python-3-2", number: 2, name: "Parameters", status: "locked", practical: "Tip calculator" },
        { id: "python-3-3", number: 3, name: "Return Values", status: "locked", practical: "Password validator" },
      ],
    },
    {
      id: "4",
      number: 4,
      title: "🏆 Capstone: Calculator",
      description: "Build a working calculator from scratch!",
      exercises: [
        { id: "python-4-1", number: 1, name: "Add & Subtract", status: "locked", practical: "Basic operations" },
        { id: "python-4-2", number: 2, name: "Multiply & Divide", status: "locked", practical: "Complete calculator" },
        { id: "python-4-3", number: 3, name: "User Input", status: "locked", practical: "Interactive calculator" },
      ],
    },
  ],
  c: [
    {
      id: "1",
      number: 1,
      title: "C Foundations",
      description: "Learn the structure of C programs.",
      exercises: [
        { id: "c-1-1", number: 1, name: "Hello World", status: "current", practical: "Print welcome message" },
        { id: "c-1-2", number: 2, name: "Variables", status: "locked", practical: "Store game stats" },
        { id: "c-1-3", number: 3, name: "Data Types", status: "locked", practical: "Temperature converter" },
        { id: "c-1-4", number: 4, name: "Printf Format", status: "locked", practical: "Format a scoreboard" },
      ],
    },
    {
      id: "2",
      number: 2,
      title: "Control Flow",
      description: "Branching and looping in C.",
      exercises: [
        { id: "c-2-1", number: 1, name: "If-Else", status: "locked", practical: "Login validator" },
        { id: "c-2-2", number: 2, name: "Switch Case", status: "locked", practical: "Menu selector" },
        { id: "c-2-3", number: 3, name: "While Loop", status: "locked", practical: "Guess the number" },
        { id: "c-2-4", number: 4, name: "For Loop", status: "locked", practical: "Multiplication table" },
      ],
    },
    {
      id: "3",
      number: 3,
      title: "Functions",
      description: "Modular programming in C.",
      exercises: [
        { id: "c-3-1", number: 1, name: "Function Basics", status: "locked", practical: "Area calculator" },
        { id: "c-3-2", number: 2, name: "Parameters", status: "locked", practical: "BMI calculator" },
        { id: "c-3-3", number: 3, name: "Return Values", status: "locked", practical: "Prime checker" },
      ],
    },
    {
      id: "4",
      number: 4,
      title: "🏆 Capstone: Number Game",
      description: "Build an interactive number guessing game!",
      exercises: [
        { id: "c-4-1", number: 1, name: "Random Numbers", status: "locked", practical: "Generate secret" },
        { id: "c-4-2", number: 2, name: "Game Loop", status: "locked", practical: "Guess checker" },
        { id: "c-4-3", number: 3, name: "Score System", status: "locked", practical: "Complete game" },
      ],
    },
  ],
  cpp: [
    {
      id: "1",
      number: 1,
      title: "C++ Basics",
      description: "Modern C++ fundamentals with iostream.",
      exercises: [
        { id: "cpp-1-1", number: 1, name: "Hello World", status: "current", practical: "Print with cout" },
        { id: "cpp-1-2", number: 2, name: "Variables", status: "locked", practical: "Player stats" },
        { id: "cpp-1-3", number: 3, name: "Data Types", status: "locked", practical: "Inventory item" },
        { id: "cpp-1-4", number: 4, name: "User Input", status: "locked", practical: "Interactive form" },
      ],
    },
    {
      id: "2",
      number: 2,
      title: "Control Structures",
      description: "Decision making and iteration.",
      exercises: [
        { id: "cpp-2-1", number: 1, name: "Conditionals", status: "locked", practical: "Access control" },
        { id: "cpp-2-2", number: 2, name: "Loops", status: "locked", practical: "Pattern printer" },
        { id: "cpp-2-3", number: 3, name: "Nested Loops", status: "locked", practical: "Star pyramid" },
      ],
    },
    {
      id: "3",
      number: 3,
      title: "Functions & Scope",
      description: "Organize code with functions.",
      exercises: [
        { id: "cpp-3-1", number: 1, name: "Functions", status: "locked", practical: "Dice roller" },
        { id: "cpp-3-2", number: 2, name: "Overloading", status: "locked", practical: "Flexible calculator" },
        { id: "cpp-3-3", number: 3, name: "References", status: "locked", practical: "Swap values" },
      ],
    },
    {
      id: "4",
      number: 4,
      title: "🏆 Capstone: Quiz Game",
      description: "Build a console quiz game!",
      exercises: [
        { id: "cpp-4-1", number: 1, name: "Questions Array", status: "locked", practical: "Store Q&A" },
        { id: "cpp-4-2", number: 2, name: "Score Logic", status: "locked", practical: "Track answers" },
        { id: "cpp-4-3", number: 3, name: "Game Flow", status: "locked", practical: "Complete game" },
      ],
    },
  ],
};

// ADVANCED TRACKS - Intermediate to Advanced: Algorithms, data structures, design patterns, real projects
export const advancedTracks: Record<string, Chapter[]> = {
  python: [
    // INTERMEDIATE
    {
      id: "1",
      number: 1,
      title: "🔵 Data Structures",
      description: "Master lists, dicts, sets for real applications.",
      level: "intermediate",
      exercises: [
        { id: "1-1", number: 1, name: "Lists & Slicing", status: "current", practical: "Playlist manager" },
        { id: "1-2", number: 2, name: "Dictionaries", status: "locked", practical: "Contact book lookup" },
        { id: "1-3", number: 3, name: "Sets & Operations", status: "locked", practical: "Find duplicates" },
        { id: "1-4", number: 4, name: "List Comprehensions", status: "locked", practical: "Filter user data" },
      ],
    },
    {
      id: "2",
      number: 2,
      title: "🔵 File & Error Handling",
      description: "Work with files and handle errors gracefully.",
      level: "intermediate",
      exercises: [
        { id: "2-1", number: 1, name: "Read Files", status: "locked", practical: "Parse config.json" },
        { id: "2-2", number: 2, name: "Write Files", status: "locked", practical: "Save game progress" },
        { id: "2-3", number: 3, name: "Try/Except", status: "locked", practical: "Crash-proof input" },
        { id: "2-4", number: 4, name: "JSON Handling", status: "locked", practical: "API response parser" },
      ],
    },
    {
      id: "3",
      number: 3,
      title: "🔵 OOP Fundamentals",
      description: "Object-oriented programming essentials.",
      level: "intermediate",
      exercises: [
        { id: "3-1", number: 1, name: "Classes & Objects", status: "locked", practical: "Player class" },
        { id: "3-2", number: 2, name: "Inheritance", status: "locked", practical: "Enemy hierarchy" },
        { id: "3-3", number: 3, name: "Encapsulation", status: "locked", practical: "Bank account" },
        { id: "3-4", number: 4, name: "Magic Methods", status: "locked", practical: "Custom print" },
      ],
    },
    // ADVANCED
    {
      id: "4",
      number: 4,
      title: "🔴 Algorithms & Complexity",
      description: "Essential algorithms every developer must know.",
      level: "advanced",
      exercises: [
        { id: "4-1", number: 1, name: "Binary Search", status: "locked", practical: "Find in sorted array" },
        { id: "4-2", number: 2, name: "Sorting Algorithms", status: "locked", practical: "Leaderboard sorter" },
        { id: "4-3", number: 3, name: "Recursion Mastery", status: "locked", practical: "Tree traversal" },
        { id: "4-4", number: 4, name: "Big O Analysis", status: "locked", practical: "Optimize bottleneck" },
      ],
    },
    {
      id: "5",
      number: 5,
      title: "🔴 Advanced Data Structures",
      description: "Stacks, queues, linked lists, trees.",
      level: "advanced",
      exercises: [
        { id: "5-1", number: 1, name: "Stack Implementation", status: "locked", practical: "Undo system" },
        { id: "5-2", number: 2, name: "Queue Implementation", status: "locked", practical: "Task scheduler" },
        { id: "5-3", number: 3, name: "Linked Lists", status: "locked", practical: "Music playlist" },
        { id: "5-4", number: 4, name: "Binary Trees", status: "locked", practical: "File explorer" },
      ],
    },
    {
      id: "6",
      number: 6,
      title: "🔴 Decorators & Generators",
      description: "Advanced Python patterns for clean code.",
      level: "advanced",
      exercises: [
        { id: "6-1", number: 1, name: "Decorators Basics", status: "locked", practical: "Timing decorator" },
        { id: "6-2", number: 2, name: "Parameterized Decorators", status: "locked", practical: "Retry logic" },
        { id: "6-3", number: 3, name: "Generators", status: "locked", practical: "Large file reader" },
        { id: "6-4", number: 4, name: "Context Managers", status: "locked", practical: "Safe file ops" },
      ],
    },
    {
      id: "7",
      number: 7,
      title: "🔴 Async & Concurrency",
      description: "Parallel execution for fast applications.",
      level: "advanced",
      exercises: [
        { id: "7-1", number: 1, name: "Threading Basics", status: "locked", practical: "Download manager" },
        { id: "7-2", number: 2, name: "Async/Await", status: "locked", practical: "API batch calls" },
        { id: "7-3", number: 3, name: "Multiprocessing", status: "locked", practical: "Image processor" },
      ],
    },
    {
      id: "8",
      number: 8,
      title: "🏆 Capstone: REST API Client",
      description: "Build a complete API client with caching!",
      level: "capstone",
      exercises: [
        { id: "8-1", number: 1, name: "HTTP Requests", status: "locked", practical: "Fetch data" },
        { id: "8-2", number: 2, name: "Data Parsing", status: "locked", practical: "Transform JSON" },
        { id: "8-3", number: 3, name: "Caching Layer", status: "locked", practical: "Speed up requests" },
        { id: "8-4", number: 4, name: "Error Handling", status: "locked", practical: "Production ready" },
      ],
    },
  ],
  c: [
    // INTERMEDIATE
    {
      id: "1",
      number: 1,
      title: "🔵 Pointers Mastery",
      description: "Master pointers and memory addresses.",
      level: "intermediate",
      exercises: [
        { id: "1-1", number: 1, name: "Pointer Basics", status: "current", practical: "Address viewer" },
        { id: "1-2", number: 2, name: "Pointer Arithmetic", status: "locked", practical: "Array traversal" },
        { id: "1-3", number: 3, name: "Pointers to Pointers", status: "locked", practical: "2D dynamic array" },
        { id: "1-4", number: 4, name: "Function Pointers", status: "locked", practical: "Callback system" },
      ],
    },
    {
      id: "2",
      number: 2,
      title: "🔵 Arrays & Strings",
      description: "Work with collections and text.",
      level: "intermediate",
      exercises: [
        { id: "2-1", number: 1, name: "Array Operations", status: "locked", practical: "Score tracker" },
        { id: "2-2", number: 2, name: "2D Arrays", status: "locked", practical: "Tic-tac-toe board" },
        { id: "2-3", number: 3, name: "String Functions", status: "locked", practical: "Text formatter" },
        { id: "2-4", number: 4, name: "String Parsing", status: "locked", practical: "CSV parser" },
      ],
    },
    {
      id: "3",
      number: 3,
      title: "🔵 Structures & Unions",
      description: "Create custom data types.",
      level: "intermediate",
      exercises: [
        { id: "3-1", number: 1, name: "Struct Basics", status: "locked", practical: "Student record" },
        { id: "3-2", number: 2, name: "Nested Structs", status: "locked", practical: "Address book" },
        { id: "3-3", number: 3, name: "Struct Arrays", status: "locked", practical: "Inventory system" },
        { id: "3-4", number: 4, name: "Unions", status: "locked", practical: "Variant data type" },
      ],
    },
    // ADVANCED
    {
      id: "4",
      number: 4,
      title: "🔴 Dynamic Memory",
      description: "Heap allocation and management.",
      level: "advanced",
      exercises: [
        { id: "4-1", number: 1, name: "malloc & free", status: "locked", practical: "Dynamic array" },
        { id: "4-2", number: 2, name: "realloc", status: "locked", practical: "Growing buffer" },
        { id: "4-3", number: 3, name: "Memory Leaks", status: "locked", practical: "Leak detector" },
        { id: "4-4", number: 4, name: "Valgrind Basics", status: "locked", practical: "Debug memory" },
      ],
    },
    {
      id: "5",
      number: 5,
      title: "🔴 Data Structures in C",
      description: "Implement classic data structures.",
      level: "advanced",
      exercises: [
        { id: "5-1", number: 1, name: "Linked List", status: "locked", practical: "Dynamic list" },
        { id: "5-2", number: 2, name: "Stack", status: "locked", practical: "Expression parser" },
        { id: "5-3", number: 3, name: "Queue", status: "locked", practical: "Print spooler" },
        { id: "5-4", number: 4, name: "Hash Table", status: "locked", practical: "Symbol table" },
      ],
    },
    {
      id: "6",
      number: 6,
      title: "🔴 File I/O & System",
      description: "Advanced file operations.",
      level: "advanced",
      exercises: [
        { id: "6-1", number: 1, name: "Binary Files", status: "locked", practical: "Save game state" },
        { id: "6-2", number: 2, name: "File Seeking", status: "locked", practical: "Database index" },
        { id: "6-3", number: 3, name: "Buffered I/O", status: "locked", practical: "Fast file copy" },
      ],
    },
    {
      id: "7",
      number: 7,
      title: "🔴 Preprocessing & Macros",
      description: "Compile-time programming.",
      level: "advanced",
      exercises: [
        { id: "7-1", number: 1, name: "Macro Functions", status: "locked", practical: "Debug logger" },
        { id: "7-2", number: 2, name: "Conditional Compile", status: "locked", practical: "Cross-platform" },
        { id: "7-3", number: 3, name: "Header Guards", status: "locked", practical: "Library structure" },
      ],
    },
    {
      id: "8",
      number: 8,
      title: "🏆 Capstone: Memory Allocator",
      description: "Build a custom memory allocator!",
      level: "capstone",
      exercises: [
        { id: "8-1", number: 1, name: "Free List", status: "locked", practical: "Track free blocks" },
        { id: "8-2", number: 2, name: "Allocation Strategy", status: "locked", practical: "First-fit/best-fit" },
        { id: "8-3", number: 3, name: "Coalescing", status: "locked", practical: "Merge free blocks" },
        { id: "8-4", number: 4, name: "Testing", status: "locked", practical: "Stress test" },
      ],
    },
  ],
  "c++": [
    // INTERMEDIATE
    {
      id: "1",
      number: 1,
      title: "🔵 STL Containers",
      description: "Master the Standard Template Library.",
      level: "intermediate",
      exercises: [
        { id: "1-1", number: 1, name: "Vectors", status: "current", practical: "Dynamic list" },
        { id: "1-2", number: 2, name: "Maps & Unordered Maps", status: "locked", practical: "Word frequency" },
        { id: "1-3", number: 3, name: "Sets", status: "locked", practical: "Unique elements" },
        { id: "1-4", number: 4, name: "Iterators", status: "locked", practical: "Custom traversal" },
      ],
    },
    {
      id: "2",
      number: 2,
      title: "🔵 OOP Essentials",
      description: "Object-oriented programming in C++.",
      level: "intermediate",
      exercises: [
        { id: "2-1", number: 1, name: "Classes & Access", status: "locked", practical: "BankAccount class" },
        { id: "2-2", number: 2, name: "Constructors/Destructors", status: "locked", practical: "Resource manager" },
        { id: "2-3", number: 3, name: "Inheritance", status: "locked", practical: "Shape hierarchy" },
        { id: "2-4", number: 4, name: "Virtual Functions", status: "locked", practical: "Plugin system" },
      ],
    },
    {
      id: "3",
      number: 3,
      title: "🔵 Exception Handling",
      description: "Robust error handling in C++.",
      level: "intermediate",
      exercises: [
        { id: "3-1", number: 1, name: "Try/Catch/Throw", status: "locked", practical: "Safe division" },
        { id: "3-2", number: 2, name: "Custom Exceptions", status: "locked", practical: "Validation errors" },
        { id: "3-3", number: 3, name: "Exception Safety", status: "locked", practical: "Transaction rollback" },
      ],
    },
    // ADVANCED
    {
      id: "4",
      number: 4,
      title: "🔴 Smart Pointers & RAII",
      description: "Modern memory management.",
      level: "advanced",
      exercises: [
        { id: "4-1", number: 1, name: "unique_ptr", status: "locked", practical: "Exclusive ownership" },
        { id: "4-2", number: 2, name: "shared_ptr", status: "locked", practical: "Shared resources" },
        { id: "4-3", number: 3, name: "weak_ptr", status: "locked", practical: "Break cycles" },
        { id: "4-4", number: 4, name: "RAII Pattern", status: "locked", practical: "Lock guard" },
      ],
    },
    {
      id: "5",
      number: 5,
      title: "🔴 Templates & Generics",
      description: "Write reusable generic code.",
      level: "advanced",
      exercises: [
        { id: "5-1", number: 1, name: "Function Templates", status: "locked", practical: "Generic max" },
        { id: "5-2", number: 2, name: "Class Templates", status: "locked", practical: "Generic stack" },
        { id: "5-3", number: 3, name: "Template Specialization", status: "locked", practical: "String handling" },
        { id: "5-4", number: 4, name: "Variadic Templates", status: "locked", practical: "Print any args" },
      ],
    },
    {
      id: "6",
      number: 6,
      title: "🔴 Move Semantics",
      description: "Efficient resource transfer.",
      level: "advanced",
      exercises: [
        { id: "6-1", number: 1, name: "Lvalue vs Rvalue", status: "locked", practical: "Identify references" },
        { id: "6-2", number: 2, name: "Move Constructor", status: "locked", practical: "Efficient copy" },
        { id: "6-3", number: 3, name: "std::move", status: "locked", practical: "Transfer ownership" },
        { id: "6-4", number: 4, name: "Perfect Forwarding", status: "locked", practical: "Generic factory" },
      ],
    },
    {
      id: "7",
      number: 7,
      title: "🔴 Concurrency",
      description: "Multi-threaded programming.",
      level: "advanced",
      exercises: [
        { id: "7-1", number: 1, name: "std::thread", status: "locked", practical: "Parallel download" },
        { id: "7-2", number: 2, name: "Mutex & Locks", status: "locked", practical: "Thread-safe counter" },
        { id: "7-3", number: 3, name: "Condition Variables", status: "locked", practical: "Producer-consumer" },
        { id: "7-4", number: 4, name: "Async & Futures", status: "locked", practical: "Non-blocking calls" },
      ],
    },
    {
      id: "8",
      number: 8,
      title: "🏆 Capstone: Game Engine Core",
      description: "Build core game engine components!",
      level: "capstone",
      exercises: [
        { id: "8-1", number: 1, name: "Entity System", status: "locked", practical: "Game objects" },
        { id: "8-2", number: 2, name: "Component Pattern", status: "locked", practical: "Modular behavior" },
        { id: "8-3", number: 3, name: "Event System", status: "locked", practical: "Message passing" },
        { id: "8-4", number: 4, name: "Resource Manager", status: "locked", practical: "Asset loading" },
      ],
    },
  ],
};

export const getTrack = (language: string, difficulty: "beginner" | "advanced"): Chapter[] => {
  const tracks = difficulty === "beginner" ? beginnerTracks : advancedTracks;
  return tracks[language] || tracks.python;
};
