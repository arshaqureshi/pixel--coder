export interface MiniGame {
  type: "quiz" | "code-completion" | "bug-fix" | "code-order";
  data: QuizGame | CodeCompletionGame | BugFixGame | CodeOrderGame;
}

export interface QuizGame {
  question: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  explanation: string;
}

export interface CodeCompletionGame {
  question: string;
  codeTemplate: string;
  blanks: { id: string; answer: string; options: string[] }[];
}

export interface BugFixGame {
  question: string;
  buggyCode: string;
  options: { id: string; code: string; isCorrect: boolean }[];
  explanation: string;
}

export interface CodeOrderGame {
  question: string;
  codeLines: { id: string; code: string; correctPosition: number }[];
}

// Minigames for each lesson
export const lessonMiniGames: Record<string, MiniGame[]> = {
  // Python Hello World
  "python-1-1": [
    {
      type: "quiz",
      data: {
        question: "What function is used to display output in Python?",
        options: [
          { id: "a", text: "echo()", isCorrect: false },
          { id: "b", text: "print()", isCorrect: true },
          { id: "c", text: "display()", isCorrect: false },
          { id: "d", text: "output()", isCorrect: false },
        ],
        explanation: "print() is Python's built-in function for displaying output to the screen.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Complete the code to print 'Game Over!'",
        codeTemplate: `{{BLANK_1}}("Game Over!")`,
        blanks: [
          { id: "1", answer: "print", options: ["print", "echo", "say", "output"] },
        ],
      },
    },
    {
      type: "bug-fix",
      data: {
        question: "This code has a bug! Find the correct fix:",
        buggyCode: `Print("Hello, World!")`,
        options: [
          { id: "a", code: `PRINT("Hello, World!")`, isCorrect: false },
          { id: "b", code: `print("Hello, World!")`, isCorrect: true },
          { id: "c", code: `print(Hello, World!)`, isCorrect: false },
        ],
        explanation: "Python is case-sensitive! 'print' must be lowercase.",
      },
    },
  ],

  // Python Variables
  "python-1-2": [
    {
      type: "quiz",
      data: {
        question: "How do you create a variable called 'score' with value 100 in Python?",
        options: [
          { id: "a", text: "int score = 100", isCorrect: false },
          { id: "b", text: "var score = 100", isCorrect: false },
          { id: "c", text: "score = 100", isCorrect: true },
          { id: "d", text: "let score = 100", isCorrect: false },
        ],
        explanation: "In Python, you simply use 'variable_name = value' - no type declaration needed!",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Create a variable 'health' with value 50 and print it:",
        codeTemplate: `{{BLANK_1}} = {{BLANK_2}}
print(health)`,
        blanks: [
          { id: "1", answer: "health", options: ["health", "Health", "HEALTH", "hp"] },
          { id: "2", answer: "50", options: ["50", "'50'", "fifty", "50.0"] },
        ],
      },
    },
    {
      type: "code-order",
      data: {
        question: "Arrange these lines to create and update a variable:",
        codeLines: [
          { id: "1", code: "level = 1", correctPosition: 0 },
          { id: "2", code: "print(level)", correctPosition: 1 },
          { id: "3", code: "level = level + 1", correctPosition: 2 },
          { id: "4", code: "print(level)", correctPosition: 3 },
        ],
      },
    },
  ],

  // Python Data Types
  "python-1-3": [
    {
      type: "quiz",
      data: {
        question: "What data type is: player_name = 'Hero'?",
        options: [
          { id: "a", text: "int (integer)", isCorrect: false },
          { id: "b", text: "float (decimal)", isCorrect: false },
          { id: "c", text: "str (string)", isCorrect: true },
          { id: "d", text: "bool (boolean)", isCorrect: false },
        ],
        explanation: "Text enclosed in quotes ('...' or \"...\") is a string (str) in Python.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Check the type of a variable:",
        codeTemplate: `score = 100
print({{BLANK_1}}(score))`,
        blanks: [
          { id: "1", answer: "type", options: ["type", "typeof", "datatype", "check"] },
        ],
      },
    },
    {
      type: "bug-fix",
      data: {
        question: "Fix this code to make 'age' an integer, not a string:",
        buggyCode: `age = "25"
print(age + 5)  # Error!`,
        options: [
          { id: "a", code: `age = "25"\nprint(age + "5")`, isCorrect: false },
          { id: "b", code: `age = 25\nprint(age + 5)`, isCorrect: true },
          { id: "c", code: `age = "twenty five"\nprint(age + 5)`, isCorrect: false },
        ],
        explanation: "Remove the quotes to make it an integer. You can't add a string and number!",
      },
    },
  ],

  // Python Comments
  "python-1-4": [
    {
      type: "quiz",
      data: {
        question: "Which is the correct way to write a single-line comment in Python?",
        options: [
          { id: "a", text: "// This is a comment", isCorrect: false },
          { id: "b", text: "# This is a comment", isCorrect: true },
          { id: "c", text: "/* This is a comment */", isCorrect: false },
          { id: "d", text: "-- This is a comment", isCorrect: false },
        ],
        explanation: "Python uses # for single-line comments. The interpreter ignores everything after #.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Add a comment before the print statement:",
        codeTemplate: `{{BLANK_1}} This prints a greeting
print("Hello!")`,
        blanks: [
          { id: "1", answer: "#", options: ["#", "//", "/*", "--"] },
        ],
      },
    },
  ],

  // C Hello World
  "c-1-1": [
    {
      type: "quiz",
      data: {
        question: "What must every C program have to run?",
        options: [
          { id: "a", text: "A start() function", isCorrect: false },
          { id: "b", text: "A main() function", isCorrect: true },
          { id: "c", text: "A run() function", isCorrect: false },
          { id: "d", text: "A begin() function", isCorrect: false },
        ],
        explanation: "Every C program starts executing from the main() function.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Complete the Hello World program:",
        codeTemplate: `#include <stdio.h>

int main() {
    {{BLANK_1}}("Hello, World!\\n");
    return 0;
}`,
        blanks: [
          { id: "1", answer: "printf", options: ["printf", "print", "echo", "cout"] },
        ],
      },
    },
    {
      type: "bug-fix",
      data: {
        question: "Fix this C program:",
        buggyCode: `#include <stdio.h>

int main() {
    printf("Hello, World!")
    return 0;
}`,
        options: [
          { id: "a", code: `printf("Hello, World!");`, isCorrect: true },
          { id: "b", code: `printf("Hello, World!")`, isCorrect: false },
          { id: "c", code: `print("Hello, World!");`, isCorrect: false },
        ],
        explanation: "Every statement in C must end with a semicolon (;)!",
      },
    },
  ],

  // C Variables
  "c-1-2": [
    {
      type: "quiz",
      data: {
        question: "How do you declare an integer variable 'score' in C?",
        options: [
          { id: "a", text: "score = 100;", isCorrect: false },
          { id: "b", text: "int score = 100;", isCorrect: true },
          { id: "c", text: "integer score = 100;", isCorrect: false },
          { id: "d", text: "var score = 100;", isCorrect: false },
        ],
        explanation: "C requires you to declare the type (int) before the variable name.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Declare a float variable called 'health' with value 75.5:",
        codeTemplate: `{{BLANK_1}} health = {{BLANK_2}};`,
        blanks: [
          { id: "1", answer: "float", options: ["float", "decimal", "double", "number"] },
          { id: "2", answer: "75.5", options: ["75.5", "'75.5'", "75", "75.5f"] },
        ],
      },
    },
    {
      type: "code-order",
      data: {
        question: "Arrange to declare, assign, and print a variable:",
        codeLines: [
          { id: "1", code: "int level;", correctPosition: 0 },
          { id: "2", code: "level = 5;", correctPosition: 1 },
          { id: "3", code: 'printf("Level: %d\\n", level);', correctPosition: 2 },
        ],
      },
    },
  ],

  // C Data Types
  "c-1-3": [
    {
      type: "quiz",
      data: {
        question: "What format specifier prints an integer in printf?",
        options: [
          { id: "a", text: "%s", isCorrect: false },
          { id: "b", text: "%f", isCorrect: false },
          { id: "c", text: "%d", isCorrect: true },
          { id: "d", text: "%c", isCorrect: false },
        ],
        explanation: "%d is for integers, %f for floats, %c for characters, %s for strings.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Print a character variable:",
        codeTemplate: `char grade = 'A';
printf("Grade: {{BLANK_1}}\\n", grade);`,
        blanks: [
          { id: "1", answer: "%c", options: ["%c", "%s", "%d", "%char"] },
        ],
      },
    },
  ],

  // C++ Hello World
  "c++-1-1": [
    {
      type: "quiz",
      data: {
        question: "What is used to output text in C++?",
        options: [
          { id: "a", text: "printf()", isCorrect: false },
          { id: "b", text: "cout <<", isCorrect: true },
          { id: "c", text: "print()", isCorrect: false },
          { id: "d", text: "echo", isCorrect: false },
        ],
        explanation: "C++ uses cout (console output) with the << operator to display text.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Complete the C++ Hello World:",
        codeTemplate: `#include <iostream>
using namespace std;

int main() {
    {{BLANK_1}} << "Hello, World!" << endl;
    return 0;
}`,
        blanks: [
          { id: "1", answer: "cout", options: ["cout", "print", "printf", "output"] },
        ],
      },
    },
    {
      type: "bug-fix",
      data: {
        question: "Fix this C++ output statement:",
        buggyCode: `cout >> "Hello, World!" >> endl;`,
        options: [
          { id: "a", code: `cout << "Hello, World!" << endl;`, isCorrect: true },
          { id: "b", code: `cout < "Hello, World!" < endl;`, isCorrect: false },
          { id: "c", code: `cout >> "Hello, World!" << endl;`, isCorrect: false },
        ],
        explanation: "cout uses << (insertion operator), not >> (extraction operator)!",
      },
    },
  ],

  // C++ Variables
  "c++-1-2": [
    {
      type: "quiz",
      data: {
        question: "Which is NOT a valid C++ variable declaration?",
        options: [
          { id: "a", text: "int score = 100;", isCorrect: false },
          { id: "b", text: "auto level = 5;", isCorrect: false },
          { id: "c", text: "var health = 50;", isCorrect: true },
          { id: "d", text: "string name = \"Hero\";", isCorrect: false },
        ],
        explanation: "C++ doesn't have 'var' keyword. Use specific types or 'auto'.",
      },
    },
    {
      type: "code-completion",
      data: {
        question: "Create and print a string variable:",
        codeTemplate: `{{BLANK_1}} playerName = "Hero";
cout << playerName << endl;`,
        blanks: [
          { id: "1", answer: "string", options: ["string", "String", "str", "text"] },
        ],
      },
    },
  ],

  // C++ Data Types  
  "c++-1-3": [
    {
      type: "quiz",
      data: {
        question: "What header is needed for string in C++?",
        options: [
          { id: "a", text: "<stdio.h>", isCorrect: false },
          { id: "b", text: "<string>", isCorrect: true },
          { id: "c", text: "<text>", isCorrect: false },
          { id: "d", text: "<strings>", isCorrect: false },
        ],
        explanation: "The <string> header provides the string class in C++.",
      },
    },
    {
      type: "code-order",
      data: {
        question: "Arrange to properly use string in C++:",
        codeLines: [
          { id: "1", code: "#include <iostream>", correctPosition: 0 },
          { id: "2", code: "#include <string>", correctPosition: 1 },
          { id: "3", code: "using namespace std;", correctPosition: 2 },
          { id: "4", code: 'string name = "Player";', correctPosition: 3 },
        ],
      },
    },
  ],
};

export const getMiniGamesForLesson = (lessonId: string): MiniGame[] => {
  return lessonMiniGames[lessonId] || [];
};
