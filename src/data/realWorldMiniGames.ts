import { MiniGame, QuizGame, CodeCompletionGame, BugFixGame, CodeOrderGame } from "./miniGames";

// Real-world application-based minigames
export const realWorldMiniGames: Record<string, MiniGame[]> = {
  // Python Real-World Scenarios
  "python-1-1": [
    {
      type: "quiz",
      data: {
        question: "A web server needs to log every visitor. Which Python output method would you use?",
        options: [
          { id: "a", text: "console.log()", isCorrect: false },
          { id: "b", text: "print() or logging module", isCorrect: true },
          { id: "c", text: "echo()", isCorrect: false },
          { id: "d", text: "output.write()", isCorrect: false },
        ],
        explanation: "print() is great for development, but production apps typically use Python's logging module for better control over log levels and output destinations.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "You're building a CLI tool. Complete the welcome message that shows the app version:",
        codeTemplate: `APP_VERSION = "2.1.0"
{{BLANK_1}}(f"🚀 MyApp v{APP_VERSION} - Ready!")`,
        blanks: [
          { id: "1", answer: "print", options: ["print", "echo", "log", "display"] },
        ],
      } as CodeCompletionGame,
    },
    {
      type: "bug-fix",
      data: {
        question: "This e-commerce checkout is crashing! The error says 'Print is not defined'. Fix it:",
        buggyCode: `# E-commerce checkout
total = 99.99
Print(f"Your total: $" + str(total))`,
        options: [
          { id: "a", code: `total = 99.99\nprint(f"Your total: $" + str(total))`, isCorrect: true },
          { id: "b", code: `total = 99.99\nPRINT(f"Your total: $" + str(total))`, isCorrect: false },
          { id: "c", code: `total = "99.99"\nPrint(f"Your total: $" + str(total))`, isCorrect: false },
        ],
        explanation: "Python is case-sensitive! 'print' must be lowercase. This is a common bug when developers switch between languages.",
      } as BugFixGame,
    },
  ],

  "python-1-2": [
    {
      type: "quiz",
      data: {
        question: "You're building a game. The player's score can change during gameplay. What's the best approach?",
        options: [
          { id: "a", text: "Hardcode the score in multiple places", isCorrect: false },
          { id: "b", text: "Store it in a variable and update it", isCorrect: true },
          { id: "c", text: "Print the score each time without storing", isCorrect: false },
          { id: "d", text: "Use a separate file for each score value", isCorrect: false },
        ],
        explanation: "Variables let you store and modify data. In games, scores, health, and positions are all stored in variables that change as the game progresses.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "You're building a shopping cart. Create a variable to track the total price:",
        codeTemplate: `# Shopping cart total
{{BLANK_1}} = {{BLANK_2}}
print("Cart Total: $" + str(cart_total))`,
        blanks: [
          { id: "1", answer: "cart_total", options: ["cart_total", "Cart Total", "cartTotal", "CART_TOTAL"] },
          { id: "2", answer: "0.00", options: ["0.00", "'0.00'", "zero", "null"] },
        ],
      } as CodeCompletionGame,
    },
    {
      type: "bug-fix",
      data: {
        question: "This user registration is broken! Users are seeing each other's emails:",
        buggyCode: `# User registration - BUG: All users see same email
email = "default@example.com"
user_email = email  # Should be unique per user!`,
        options: [
          { id: "a", code: `# Fixed: Get actual user email\nuser_email = input("Enter your email: ")`, isCorrect: true },
          { id: "b", code: `email = "user@example.com"\nuser_email = email`, isCorrect: false },
          { id: "c", code: `# Just remove the variable\nprint("default@example.com")`, isCorrect: false },
        ],
        explanation: "Variables should hold dynamic data. Hardcoded values mean everyone sees the same thing - use input() or database queries for user-specific data.",
      } as BugFixGame,
    },
    {
      type: "code-order",
      data: {
        question: "Arrange this code to correctly update a player's inventory after finding an item:",
        codeLines: [
          { id: "1", code: "inventory_count = 0", correctPosition: 0 },
          { id: "2", code: "found_item = True", correctPosition: 1 },
          { id: "3", code: "if found_item:", correctPosition: 2 },
          { id: "4", code: "    inventory_count = inventory_count + 1", correctPosition: 3 },
          { id: "5", code: 'print(f"Items: {inventory_count}")', correctPosition: 4 },
        ],
      } as CodeOrderGame,
    },
  ],

  "python-1-3": [
    {
      type: "quiz",
      data: {
        question: "A banking app stores account balances. Should '$1500.50' be stored as a string or float?",
        options: [
          { id: "a", text: "String - it has a dollar sign", isCorrect: false },
          { id: "b", text: "Float - for math operations like withdrawals", isCorrect: true },
          { id: "c", text: "Integer - money should be whole numbers", isCorrect: false },
          { id: "d", text: "Boolean - either have money or don't", isCorrect: false },
        ],
        explanation: "Use float (or Decimal for precision) to store money values. The dollar sign is for display only - store 1500.50, display as '$1,500.50'.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "Fix this API response parser - the age is coming as a string but we need to add 1 for birthday:",
        codeTemplate: `api_response_age = "25"
actual_age = {{BLANK_1}}(api_response_age)
next_birthday_age = actual_age + 1
print(f"Next year you'll be {next_birthday_age}")`,
        blanks: [
          { id: "1", answer: "int", options: ["int", "str", "float", "number"] },
        ],
      } as CodeCompletionGame,
    },
    {
      type: "bug-fix",
      data: {
        question: "This price calculator is broken! It's concatenating instead of adding:",
        buggyCode: `# Bug: Shows "1020" instead of "30"
item_price = "10"
tax = "20"
total = item_price + tax
print(f"Total: {total}")`,
        options: [
          { id: "a", code: `item_price = 10\ntax = 20\ntotal = item_price + tax`, isCorrect: true },
          { id: "b", code: `item_price = "10"\ntax = "20"\ntotal = item_price - tax`, isCorrect: false },
          { id: "c", code: `total = "10" + "20"\nprint(total)`, isCorrect: false },
        ],
        explanation: "String concatenation vs number addition! '10' + '20' = '1020', but 10 + 20 = 30. Always use proper data types for math.",
      } as BugFixGame,
    },
  ],

  "python-1-4": [
    {
      type: "quiz",
      data: {
        question: "A junior dev joins your team. Why are code comments important?",
        options: [
          { id: "a", text: "They make the program run faster", isCorrect: false },
          { id: "b", text: "They help others (and future you) understand the code", isCorrect: true },
          { id: "c", text: "Python requires at least one comment per file", isCorrect: false },
          { id: "d", text: "Comments are compiled into machine code", isCorrect: false },
        ],
        explanation: "Comments are documentation! They explain WHY code does something, not just what. Good comments save hours of debugging and onboarding time.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "Add a comment explaining this confusing business logic:",
        codeTemplate: `{{BLANK_1}} Discount: 20% off for orders over $100, applied before tax
if order_total > 100:
    discount = order_total * 0.20
    order_total = order_total - discount`,
        blanks: [
          { id: "1", answer: "#", options: ["#", "//", "/*", "<!--"] },
        ],
      } as CodeCompletionGame,
    },
  ],

  // C Real-World Scenarios
  "c-1-1": [
    {
      type: "quiz",
      data: {
        question: "Embedded systems in cars, ATMs, and microwaves use C. Why must every C program have main()?",
        options: [
          { id: "a", text: "It's just a naming convention", isCorrect: false },
          { id: "b", text: "main() is the entry point where execution starts", isCorrect: true },
          { id: "c", text: "To make the code look professional", isCorrect: false },
          { id: "d", text: "C compiler requires it for syntax highlighting", isCorrect: false },
        ],
        explanation: "When you power on a device, the CPU needs to know WHERE to start. main() is that universal starting point - the first function that runs.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "Complete this ATM welcome screen code:",
        codeTemplate: `#include <stdio.h>

int main() {
    {{BLANK_1}}("=== Welcome to SecureBank ATM ===\\n");
    {{BLANK_1}}("Please insert your card...\\n");
    return 0;
}`,
        blanks: [
          { id: "1", answer: "printf", options: ["printf", "print", "cout", "echo"] },
        ],
      } as CodeCompletionGame,
    },
    {
      type: "bug-fix",
      data: {
        question: "This IoT sensor code won't compile! The device shows 'syntax error':",
        buggyCode: `#include <stdio.h>

int main() {
    printf("Sensor initialized")
    printf("Reading temperature...\\n");
    return 0;
}`,
        options: [
          { id: "a", code: `printf("Sensor initialized");`, isCorrect: true },
          { id: "b", code: `printf("Sensor initialized")`, isCorrect: false },
          { id: "c", code: `print("Sensor initialized");`, isCorrect: false },
        ],
        explanation: "Missing semicolon! In embedded systems, a syntax error means the device won't function. Every C statement MUST end with ';'.",
      } as BugFixGame,
    },
  ],

  "c-1-2": [
    {
      type: "quiz",
      data: {
        question: "A game engine tracks player HP. Why must you declare 'int health = 100;' instead of just 'health = 100;'?",
        options: [
          { id: "a", text: "To make the code longer", isCorrect: false },
          { id: "b", text: "C needs to know the type to allocate memory", isCorrect: true },
          { id: "c", text: "It's optional, both work the same", isCorrect: false },
          { id: "d", text: "For backwards compatibility only", isCorrect: false },
        ],
        explanation: "C is statically typed. The compiler allocates exactly 4 bytes for an int. Without the type, it doesn't know how much memory to reserve.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "Complete this game state tracker:",
        codeTemplate: `#include <stdio.h>

int main() {
    {{BLANK_1}} player_health = 100;
    {{BLANK_2}} player_speed = 5.5;
    
    printf("Health: %d\\n", player_health);
    printf("Speed: %.1f\\n", player_speed);
    return 0;
}`,
        blanks: [
          { id: "1", answer: "int", options: ["int", "integer", "num", "number"] },
          { id: "2", answer: "float", options: ["float", "decimal", "double", "real"] },
        ],
      } as CodeCompletionGame,
    },
    {
      type: "code-order",
      data: {
        question: "Arrange this code to properly update a sensor reading:",
        codeLines: [
          { id: "1", code: "float temperature;", correctPosition: 0 },
          { id: "2", code: "temperature = 23.5;", correctPosition: 1 },
          { id: "3", code: 'printf("Current: %.1f°C\\n", temperature);', correctPosition: 2 },
          { id: "4", code: "temperature = temperature + 0.5;", correctPosition: 3 },
          { id: "5", code: 'printf("Updated: %.1f°C\\n", temperature);', correctPosition: 4 },
        ],
      } as CodeOrderGame,
    },
  ],

  "c-1-3": [
    {
      type: "quiz",
      data: {
        question: "A payment terminal displays '$19.99'. Which format specifier prints this float correctly?",
        options: [
          { id: "a", text: "%d - for displaying numbers", isCorrect: false },
          { id: "b", text: "%s - for displaying text", isCorrect: false },
          { id: "c", text: "%f or %.2f - for decimals", isCorrect: true },
          { id: "d", text: "%c - for currency", isCorrect: false },
        ],
        explanation: "%.2f shows exactly 2 decimal places - perfect for currency. %d is integers only, %s is strings, %c is single characters.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "Fix this receipt printer to show the correct price format:",
        codeTemplate: `float item_price = 29.99;
char currency = '$';
printf("Price: %c{{BLANK_1}}\\n", currency, item_price);`,
        blanks: [
          { id: "1", answer: "%.2f", options: ["%.2f", "%d", "%s", "%f"] },
        ],
      } as CodeCompletionGame,
    },
  ],

  // C++ Real-World Scenarios  
  "c++-1-1": [
    {
      type: "quiz",
      data: {
        question: "Game engines like Unreal use C++. What advantage does 'cout <<' have over printf()?",
        options: [
          { id: "a", text: "cout is faster than printf", isCorrect: false },
          { id: "b", text: "cout is type-safe and doesn't need format specifiers", isCorrect: true },
          { id: "c", text: "printf doesn't work in C++", isCorrect: false },
          { id: "d", text: "cout uses less memory", isCorrect: false },
        ],
        explanation: "cout automatically handles types! No risk of '%d' with a string causing crashes. Type safety prevents a whole class of bugs in large game codebases.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "Complete this game startup sequence:",
        codeTemplate: `#include <iostream>
using namespace std;

int main() {
    {{BLANK_1}} << "🎮 Loading game assets..." << endl;
    {{BLANK_1}} << "✅ Game ready!" << endl;
    return 0;
}`,
        blanks: [
          { id: "1", answer: "cout", options: ["cout", "print", "printf", "output"] },
        ],
      } as CodeCompletionGame,
    },
    {
      type: "bug-fix",
      data: {
        question: "This multiplayer game lobby display is broken! Players see garbled text:",
        buggyCode: `cout >> "Welcome to the Arena!" >> endl;
cout >> "Waiting for players..." >> endl;`,
        options: [
          { id: "a", code: `cout << "Welcome to the Arena!" << endl;\ncout << "Waiting for players..." << endl;`, isCorrect: true },
          { id: "b", code: `cout < "Welcome to the Arena!" < endl;`, isCorrect: false },
          { id: "c", code: `cout >> "Welcome to the Arena!" << endl;`, isCorrect: false },
        ],
        explanation: "Insertion operator confusion! << pushes data TO cout. >> extracts data FROM cin. A common bug when switching between input/output.",
      } as BugFixGame,
    },
  ],

  "c++-1-2": [
    {
      type: "quiz",
      data: {
        question: "C++ supports 'auto' for variables. When is this useful in game development?",
        options: [
          { id: "a", text: "Never - always specify types explicitly", isCorrect: false },
          { id: "b", text: "When the type is obvious or very long (like iterators)", isCorrect: true },
          { id: "c", text: "Auto makes code run faster", isCorrect: false },
          { id: "d", text: "Auto is only for numbers", isCorrect: false },
        ],
        explanation: "auto is great for long types like 'std::vector<GameObject*>::iterator'. The compiler deduces the type, making code cleaner while staying type-safe.",
      } as QuizGame,
    },
    {
      type: "code-completion",
      data: {
        question: "Complete this player profile system:",
        codeTemplate: `#include <iostream>
#include <string>
using namespace std;

int main() {
    {{BLANK_1}} playerName = "DragonSlayer99";
    int playerLevel = 42;
    
    cout << "Player: " << playerName << endl;
    cout << "Level: " << playerLevel << endl;
    return 0;
}`,
        blanks: [
          { id: "1", answer: "string", options: ["string", "String", "str", "char"] },
        ],
      } as CodeCompletionGame,
    },
  ],

  "c++-1-3": [
    {
      type: "quiz",
      data: {
        question: "A 3D renderer stores millions of vertices. Why is choosing the right data type critical?",
        options: [
          { id: "a", text: "It only affects code readability", isCorrect: false },
          { id: "b", text: "Wrong types can waste GB of memory or lose precision", isCorrect: true },
          { id: "c", text: "Data types don't matter in modern C++", isCorrect: false },
          { id: "d", text: "The GPU automatically converts types", isCorrect: false },
        ],
        explanation: "In graphics, float vs double can mean 4 bytes vs 8 bytes per vertex. With millions of vertices, that's GB of difference! Plus, GPUs prefer floats.",
      } as QuizGame,
    },
    {
      type: "code-order",
      data: {
        question: "Arrange to properly initialize a game character with different data types:",
        codeLines: [
          { id: "1", code: "#include <iostream>", correctPosition: 0 },
          { id: "2", code: "#include <string>", correctPosition: 1 },
          { id: "3", code: "using namespace std;", correctPosition: 2 },
          { id: "4", code: 'string name = "Hero";', correctPosition: 3 },
          { id: "5", code: "int health = 100;", correctPosition: 4 },
          { id: "6", code: "float speed = 5.5f;", correctPosition: 5 },
        ],
      } as CodeOrderGame,
    },
  ],
};

export const getRealWorldMiniGames = (lessonId: string): MiniGame[] => {
  return realWorldMiniGames[lessonId] || [];
};
