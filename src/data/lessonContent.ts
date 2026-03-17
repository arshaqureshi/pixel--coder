export interface LessonContent {
  id: string;
  language: string;
  chapter: number;
  exercise: number;
  title: string;
  theory: string;
  codeExample: string;
  challenge: {
    description: string;
    starterCode: string;
    solution: string;
    testCases: { input: string; expectedOutput: string }[];
  };
  hints: string[];
  xpReward: number;
}

export const lessonContents: LessonContent[] = [
  // PYTHON LESSONS
  {
    id: "python-1-1",
    language: "python",
    chapter: 1,
    exercise: 1,
    title: "Hello World",
    theory: `# Welcome to Python! 🐍

Your first program in any language is traditionally "Hello, World!" - a simple message that proves your code is working.

In Python, printing to the screen is incredibly simple. We use the **print()** function.

## The print() Function

The \`print()\` function displays text (or other data) to the screen. Whatever you put inside the parentheses will be shown.

### Key Rules:
- Text must be wrapped in quotes (" " or ' ')
- The text inside quotes is called a **string**
- Python executes code line by line, top to bottom`,
    codeExample: `# This is a comment - Python ignores it
print("Hello, World!")

# You can print multiple lines
print("Welcome to Python!")
print("Let's learn to code!")`,
    challenge: {
      description: "Print the message **\"Hello, Coder!\"** to the screen.",
      starterCode: `# Write your code below\n`,
      solution: `print("Hello, Coder!")`,
      testCases: [{ input: "", expectedOutput: "Hello, Coder!" }]
    },
    hints: [
      "Use the print() function to display text",
      "Don't forget to wrap your text in quotes",
      "The exact solution is: print(\"Hello, Coder!\")"
    ],
    xpReward: 10
  },
  {
    id: "python-1-2",
    language: "python",
    chapter: 1,
    exercise: 2,
    title: "Variables",
    theory: `# Variables in Python 📦

A **variable** is like a labeled box that stores data. You can put something in it, look at what's inside, or change its contents.

## Creating Variables

In Python, you create a variable by giving it a name and assigning a value using the \`=\` sign.

### Naming Rules:
- Must start with a letter or underscore
- Can contain letters, numbers, and underscores
- Case-sensitive (name ≠ Name)
- No spaces allowed (use_underscores_instead)

### Good Variable Names:
- \`player_name\` ✅
- \`score\` ✅
- \`2fast\` ❌ (can't start with number)`,
    codeExample: `# Creating variables
name = "CodeQuest"
level = 1
is_playing = True

# Using variables
print(name)
print("Level:", level)

# Changing values
level = 2
print("New level:", level)`,
    challenge: {
      description: "Create a variable called **player** and set it to your name, then print it.",
      starterCode: `# Create a variable called 'player' with your name\n\n# Print the player variable\n`,
      solution: `player = "Hero"\nprint(player)`,
      testCases: [{ input: "", expectedOutput: "Hero" }]
    },
    hints: [
      "Variables are created with: variable_name = value",
      "Strings need quotes around them",
      "Use print(player) to display the variable"
    ],
    xpReward: 10
  },
  {
    id: "python-1-3",
    language: "python",
    chapter: 1,
    exercise: 3,
    title: "Data Types",
    theory: `# Data Types in Python 🎯

Python has several basic data types to store different kinds of information.

## Common Data Types:

### 1. Strings (str)
Text wrapped in quotes.
\`\`\`python
name = "Python"
\`\`\`

### 2. Integers (int)
Whole numbers without decimals.
\`\`\`python
age = 25
score = -10
\`\`\`

### 3. Floats (float)
Numbers with decimal points.
\`\`\`python
price = 19.99
temperature = -3.5
\`\`\`

### 4. Booleans (bool)
True or False values.
\`\`\`python
is_active = True
game_over = False
\`\`\`

You can check a value's type using \`type()\``,
    codeExample: `# Different data types
message = "Level up!"      # string
health = 100               # integer
speed = 5.5                # float
is_alive = True            # boolean

# Check the type
print(type(message))  # <class 'str'>
print(type(health))   # <class 'int'>
print(type(speed))    # <class 'float'>
print(type(is_alive)) # <class 'bool'>`,
    challenge: {
      description: "Create three variables: **game** (string), **score** (integer), and **multiplier** (float). Print each one.",
      starterCode: `# Create your variables here\n\n# Print each variable\n`,
      solution: `game = "CodeQuest"\nscore = 100\nmultiplier = 1.5\nprint(game)\nprint(score)\nprint(multiplier)`,
      testCases: [{ input: "", expectedOutput: "CodeQuest\n100\n1.5" }]
    },
    hints: [
      "Strings use quotes, integers don't, floats have decimal points",
      "Example: name = \"text\", number = 42, decimal = 3.14",
      "Don't forget to print all three variables"
    ],
    xpReward: 10
  },
  {
    id: "python-1-4",
    language: "python",
    chapter: 1,
    exercise: 4,
    title: "Comments",
    theory: `# Comments in Python 💬

Comments are notes in your code that Python ignores. They help you and others understand what your code does.

## Single-Line Comments

Use \`#\` to start a comment. Everything after \`#\` on that line is ignored.

\`\`\`python
# This is a comment
print("Hello")  # This is also a comment
\`\`\`

## Multi-Line Comments

Use triple quotes for longer comments or documentation.

\`\`\`python
"""
This is a multi-line comment.
It can span several lines.
Great for explaining complex code!
"""
\`\`\`

## Why Use Comments?
- Explain what code does
- Leave notes for yourself
- Temporarily disable code
- Document functions and classes`,
    codeExample: `# This program calculates a player's total score

base_score = 100  # Starting points
bonus = 50        # Bonus for completing level

# Calculate total
total = base_score + bonus

"""
Display the results
We're using an f-string for formatting
"""
print(f"Total Score: {total}")`,
    challenge: {
      description: "Add a comment above the code explaining what it does, then print **\"Game Over\"**",
      starterCode: `# Add your comment here\n\n`,
      solution: `# This prints the game over message\nprint("Game Over")`,
      testCases: [{ input: "", expectedOutput: "Game Over" }]
    },
    hints: [
      "Comments start with # symbol",
      "Write something descriptive like: # This displays the end message",
      "After the comment, use print(\"Game Over\")"
    ],
    xpReward: 10
  },

    // PYTHON CHAPTER 2 - CONDITIONAL LOGIC
  {
    id: "python-2-1",
    language: "python",
    chapter: 2,
    exercise: 1,
    title: "Age Verification Checkpoint",
    theory: `# If Statements: Making Decisions 🚦

In programming, we often need to make decisions based on conditions. Python uses **if statements** for this.

## The if Statement

An if statement checks if a condition is True. If it is, Python runs the code inside.

### Syntax:
\`\`\`python
if condition:
    # Code to run if condition is True
\`\`\`

## Comparison Operators
- \`>\` : greater than
- \`<\` : less than  
- \`>=\` : greater than or equal to
- \`<=\` : less than or equal to
- \`==\` : equal to
- \`!=\` : not equal to`,
    codeExample: `# Example: Checking if someone can vote
age = 20

if age >= 18:
    print("You can vote!")

# Another example
score = 85
if score >= 90:
    print("Grade: A")`,
    challenge: {
      description: "You're helping a bouncer at a club. Write an if statement that checks if age is 18 or older and prints 'Access granted'.",
      starterCode: `age = 17
# Write your if statement below\n`,
      solution: `age = 17
if age >= 18:
    print("Access granted")`,
      testCases: [
        { input: "age = 17", expectedOutput: "Access granted" },
        { input: "age = 18", expectedOutput: "Access granted" },
        { input: "age = 25", expectedOutput: "Access granted" }
      ]
    },
    hints: [
      "Use the >= operator to check if age is 18 or more",
      "Remember the colon : after the condition",
      "Indent the print statement with 4 spaces"
    ],
    xpReward: 15
  },

    {
    id: "python-2-2",
    language: "python",
    chapter: 2,
    exercise: 2,
    title: "Grade Calculator",
    theory: `# Else & Elif Statements 📊

When you have multiple conditions to check, use **elif** (short for "else if").

## The elif Statement

\`elif\` allows you to check multiple conditions in order. Python checks each condition one by one until it finds one that's True.

### Syntax:
\`\`\`python
if condition1:
    # Code if condition1 is True
elif condition2:
    # Code if condition2 is True
else:
    # Code if all conditions are False
\`\`\`

## Important Rules:
- Python checks conditions **in order** (top to bottom)
- Once a condition is True, Python runs that code and **skips the rest**
- Only one block of code will run
- The \`else\` block is optional but catches all other cases`,
    codeExample: `# Example: Grading system
score = 85

if score >= 90:
    print("Grade: A")
elif score >= 80:
    print("Grade: B")
elif score >= 70:
    print("Grade: C")
else:
    print("Grade: F")

# Another example: Temperature check
temp = 25

if temp > 30:
    print("It's hot!")
elif temp > 20:
    print("It's warm")
elif temp > 10:
    print("It's cool")
else:
    print("It's cold!")`,
    challenge: {
      description: "You're building a grading system. Write a program that calculates grade based on score using if/elif/else statements.",
      starterCode: `score = 85
# Write your if/elif/else statement here\n`,
        solution: `score = 85
  if score >= 90:
      grade = "A"
  elif score >= 80:
      grade = "B"
  elif score >= 70:
      grade = "C"
  else:
      grade = "F"
  print(f"Grade: {grade}")`,
      testCases: [
        { input: "score = 95", expectedOutput: "Grade: A" },
        { input: "score = 85", expectedOutput: "Grade: B" },
        { input: "score = 75", expectedOutput: "Grade: C" },
        { input: "score = 65", expectedOutput: "Grade: F" }
      ]
    },
    hints: [
      "Check scores from highest to lowest (90, then 80, then 70)",
      "Use elif for the middle conditions (B and C grades)",
      "The else catches everything below 70 (F grade)",
      "Remember to use >= for 'greater than or equal to'"
    ],
    xpReward: 15
  },

    {
    id: "python-2-3",
    language: "python",
    chapter: 2,
    exercise: 3,
    title: "Countdown Timer",
    theory: `# While Loops ⏱️

Sometimes you need to repeat code until a condition becomes False. That's where **while loops** come in!

## The while Loop

A while loop runs code repeatedly as long as a condition is True.

### Syntax:
\`\`\`python
while condition:
    # Code to repeat while condition is True
\`\`\`

## Important Concepts:
1. **Initialization**: Set up starting values before the loop
2. **Condition**: Check if loop should continue
3. **Update**: Change values inside loop so condition eventually becomes False

## Warning: Infinite Loops!
If the condition never becomes False, you get an **infinite loop** (program runs forever!).`,
    codeExample: `# Example 1: Countdown from 5
count = 5
while count > 0:
    print(count)
    count = count - 1  # Important: Update the counter!
print("Blast off!")

# Example 2: User input validation
password = ""
while password != "secret":
    password = input("Enter password: ")
print("Access granted!")`,
    challenge: {
      description: "Create a countdown timer. Start from a given number and count down to 0, printing each number. When you reach 0, print 'Liftoff!'",
      starterCode: `count = 5
# Write your while loop here`,
      solution: `count = 5
while count > 0:
    print(count)
    count = count - 1
print("Lift off!")`,
      testCases: [
        { input: "count = 3", expectedOutput: "Lift off!" },
        { input: "count = 5", expectedOutput: "Lift off!" },
        { input: "count = 1", expectedOutput: "Lift off!" }
      ]
    },
    hints: [
      "The condition should check if count is greater than 0",
      "Don't forget to decrease count inside the loop: count = count - 1",
      "Print the count INSIDE the loop",
      "Print 'Liftoff!' OUTSIDE the loop (after it finishes)"
    ],
    xpReward: 15
  },

    {
    id: "python-2-4",
    language: "python",
    chapter: 2,
    exercise: 4,
    title: "Shopping Cart Total",
    theory: "# For Loops 🛒\n\nWhen you want to repeat code a specific number of times, or go through items in a collection, use **for loops**.\n\n## The for Loop\n\nA for loop iterates over a sequence (like a list, string, or range of numbers).\n\n### Syntax with range():\n```python\nfor variable in range(start, stop, step):\n    # Code to repeat for each value\n```\n\n## The range() Function\n- range(5): 0, 1, 2, 3, 4\n- range(1, 6): 1, 2, 3, 4, 5  \n- range(0, 10, 2): 0, 2, 4, 6, 8\n\n## For vs While Loops:\n- Use **for** when you know how many times to repeat\n- Use **while** when you repeat until a condition changes",
    codeExample: "# Example 1: Print numbers 1 to 5\nfor i in range(1, 6):\n    print(i)\n\n# Example 2: Calculate sum of numbers\ntotal = 0\nfor number in [10, 20, 30, 40]:\n    total = total + number\nprint('Total:', total)\n\n# Example 3: Shopping cart\nprices = [5, 10, 15, 20]\nfor price in prices:\n    print('Item price: $' + str(price))",
    challenge: {
      description: "Calculate the total price of items in a shopping cart. Use a for loop to go through each price and add them up.",
      starterCode: "prices = [10, 20, 15, 5]\ntotal = 0\n# Write your for loop here",
      solution: "prices = [10, 20, 15, 5]\ntotal = 0\nfor price in prices:\n    total = total + price\nprint('Total: $' + str(total))",
      testCases: [
        { input: "prices = [10, 20, 15, 5]", expectedOutput: "Total: $50" },
        { input: "prices = [5, 5, 5]", expectedOutput: "Total: $15" },
        { input: "prices = [100, 50, 25]", expectedOutput: "Total: $175" }
      ]
    },
    hints: [
      "Start with total = 0 before the loop",
      "Use: for price in prices:",
      "Inside loop: total = total + price",
      "Print the total AFTER the loop finishes"
    ],
    xpReward: 15
  },

    {
    id: "python-3-1",
    language: "python",
    chapter: 3,
    exercise: 1,
    title: "Greeting Generator",
    theory: "# Functions: Reusable Code Blocks 🔧\n\nFunctions let you write code once and use it many times. They make your programs organized and easier to understand.\n\n## What is a Function?\nA function is a named block of code that performs a specific task.\n\n### Syntax:\n```python\ndef function_name():\n    # Code to run when function is called\n```\n\n## Key Concepts:\n1. **def**: Keyword to define a function\n2. **Function name**: Should describe what the function does\n3. **Parentheses ()**: Required (we'll add parameters here later)\n4. **Colon :**: Ends the function header\n5. **Indentation**: All code inside the function must be indented\n\n## Calling a Function:\nTo use a function, you must **call** it by its name:\n```python\nfunction_name()  # This runs the function\n```",
    codeExample: "# Example 1: Simple greeting function\ndef say_hello():\n    print('Hello, world!')\n\n# Call the function\nsay_hello()\nsay_hello()  # Can call it multiple times!\n\n# Example 2: Function with multiple lines\ndef draw_line():\n    print('-' * 20)\n    print('Welcome to Python!')\n    print('-' * 20)\n\ndraw_line()",
    challenge: {
      description: "Create a function called `greet_player` that prints 'Welcome to CodeQuest, Player!' when called. Then call the function to test it.",
      starterCode: "# Define your function here\n\n# Call your function here",
      solution: "def greet_player():\n    print('Welcome to CodeQuest, Player!')\n\ngreet_player()",
      testCases: [
        { input: "", expectedOutput: "Welcome to CodeQuest, Player!" },
        { input: "greet_player()\ngreet_player()", expectedOutput: "Welcome to CodeQuest, Player!\\nWelcome to CodeQuest, Player!" }
      ]
    },
    hints: [
      "Start with: def greet_player():",
      "Remember the colon : after parentheses",
      "Indent the print statement with 4 spaces",
      "Call the function by typing its name with parentheses: greet_player()"
    ],
    xpReward: 15
  },


    {
    id: "python-3-2",
    language: "python",
    chapter: 3,
    exercise: 2,
    title: "Tip Calculator",
    theory: "# Function Parameters: Customizable Functions 🎯\n\nParameters make functions flexible by letting you pass different values to them.\n\n## What are Parameters?\nParameters are variables listed inside the parentheses in the function definition.\n\n### Syntax:\n```python\ndef function_name(parameter1, parameter2):\n    # Code that uses parameter1 and parameter2\n```\n\n## Parameters vs Arguments:\n- **Parameters**: Variables in the function definition\n- **Arguments**: Actual values passed when calling the function\n\n## Example:\n```python\ndef greet(name):  # 'name' is a parameter\n    print(f'Hello, {name}!')\n\ngreet('Alice')   # 'Alice' is an argument\ngreet('Bob')     # 'Bob' is another argument\n```",
    codeExample: "# Example 1: Function with one parameter\ndef greet(name):\n    print('Hello, ' + name + '!')\n\ngreet('Alice')\ngreet('Bob')\n\n# Example 2: Function with multiple parameters\ndef calculate_area(length, width):\n    area = length * width\n    print('Area:', area)\n\ncalculate_area(5, 3)  # Length=5, Width=3\ncalculate_area(10, 2) # Length=10, Width=2",
    challenge: {
      description: "Create a function called `calculate_tip` that takes two parameters: `bill_amount` and `tip_percent`. Calculate the tip amount (bill_amount * tip_percent / 100) and print it.",
      starterCode: "# Define your function here\n\n# Test your function\ncalculate_tip(100, 15)  # Should calculate 15% tip on $100\ncalculate_tip(50, 20)   # Should calculate 20% tip on $50",
      solution: "def calculate_tip(bill_amount, tip_percent):\n    tip = bill_amount * tip_percent / 100\n    print('Tip amount: $' + str(tip))\n\ncalculate_tip(100, 15)\ncalculate_tip(50, 20)",
      testCases: [
        { input: "calculate_tip(100, 15)", expectedOutput: "Tip amount: $15.0" },
        { input: "calculate_tip(50, 20)", expectedOutput: "Tip amount: $10.0" },
        { input: "calculate_tip(80, 10)", expectedOutput: "Tip amount: $8.0" }
      ]
    },
    hints: [
      "Function should have two parameters: bill_amount and tip_percent",
      "Formula: tip = bill_amount * tip_percent / 100",
      "Convert result to string when printing: str(tip)",
      "Remember to call the function with test values"
    ],
    xpReward: 15
  },

  {
  id: "python-3-3",
  language: "python",
  chapter: 3,
  exercise: 3,
  title: "Returning Values",
  theory: "# Return Statement: Getting Results Back 📤\n\nThe `return` statement sends a value back from a function.\n\n**Why return instead of print?**\n- Can use the result in other calculations\n- More flexible than just printing\n\n**Example:**\n```python\ndef add(a, b):\n    return a + b  # Returns the sum\n\nresult = add(5, 3)  # result = 8\nprint(result * 2)   # Can use it further: prints 16\n```",
  codeExample: "# Function that returns a value\ndef square(number):\n    return number * number\n\n# Store returned value\nresult = square(4)  # result = 16\nprint(result)\n\n# Use returned value directly\nprint(square(5) + 10)  # 25 + 10 = 35",
  challenge: {
    description: "Create a function `is_adult` that takes an `age` parameter. Return `True` if age ≥ 18, otherwise return `False`.",
    starterCode: "def is_adult(age):\n    # Return True if age >= 18, False otherwise\n    pass\n\n# Test\nprint(is_adult(20))  # Should print: True\nprint(is_adult(15))  # Should print: False",
    solution: "def is_adult(age):\n    if age >= 18:\n        return True\n    else:\n        return False\n\nprint(is_adult(20))\nprint(is_adult(15))",
    testCases: [
      { input: "is_adult(25)", expectedOutput: "True" },
      { input: "is_adult(17)", expectedOutput: "False" },
      { input: "is_adult(18)", expectedOutput: "True" },
      { input: "is_adult(0)", expectedOutput: "False" }
    ]
  },
  hints: [
    "Use if/else inside function",
    "Return True or False (not strings!)",
    "Test with edge cases: 17, 18, 0",
    "Remember: return ends function execution"
  ],
  xpReward: 15
},

  {
  id: "python-4-1",
  language: "python",
  chapter: 4,
  exercise: 1,
  title: "🛸 Spaceship Fuel Calculator",
  theory: "**MISSION:** Your spaceship needs fuel calculations!\n\nFuel needed = Distance ÷ Efficiency\n\nWrite a function to calculate fuel.",
  codeExample: "# Example: Calculate fuel for 100km with efficiency 10\nfuel = 100 / 10\nprint('Fuel needed:', fuel)  # 10 units",
  challenge: {
    description: "**🚨 ALERT:** Calculate fuel for different distances!\n\nCreate `calculate_fuel(distance, efficiency)` function.\n\nTest cases:\n- 200km, efficiency 20 = 10 units\n- 150km, efficiency 15 = 10 units",
    starterCode: "def calculate_fuel(distance, efficiency):\n    # Calculate fuel = distance ÷ efficiency\n    pass\n\n# Test\nprint(calculate_fuel(200, 20))  # Should be 10\nprint(calculate_fuel(150, 15))  # Should be 10",
    solution: "def calculate_fuel(distance, efficiency):\n    fuel = distance / efficiency\n    return fuel\n\nprint(calculate_fuel(200, 20))\nprint(calculate_fuel(150, 15))",
    testCases: [
      { input: "calculate_fuel(300, 30)", expectedOutput: "10.0" },
      { input: "calculate_fuel(450, 45)", expectedOutput: "10.0" },
      { input: "calculate_fuel(100, 20)", expectedOutput: "5.0" }
    ]
  },
  hints: [
    "Use division: distance ÷ efficiency",
    "Return the result",
    "Test with different numbers"
  ],
  xpReward: 20
},

{
  id: "python-4-2",
  language: "python",
  chapter: 4,
  exercise: 2,
  title: "💾 Install Memory Chip",
  theory: "**UPGRADE:** Add memory to store fuel data!\n\nMemory chip can store and recall values.\n\n`store_fuel(amount)` - Save fuel amount\n`get_fuel()` - Get saved amount",
  codeExample: "# Memory chip example\nfuel_memory = 0\n\ndef store_fuel(amount):\n    fuel_memory = amount\n    print('Fuel stored:', amount)\n\nstore_fuel(50)  # Stores 50 in memory",
  challenge: {
    description: "**⚡ MISSION:** Install memory chip!\n\nCreate:\n1. `store_fuel(amount)` - Save fuel to memory\n2. `get_fuel()` - Get stored fuel\n3. `fuel_left(distance, efficiency)` - Calculate and store\n\nTest: fuel_left(200, 20) should store 10",
    starterCode: "fuel_memory = 0\n\ndef store_fuel(amount):\n    # Store in fuel_memory\n    pass\n\ndef get_fuel():\n    # Return fuel_memory\n    pass\n\ndef fuel_left(distance, efficiency):\n    # Calculate fuel and store it\n    pass\n\n# Test\nfuel_left(200, 20)\nprint(get_fuel())  # Should print 10",
    solution: "fuel_memory = 0\n\ndef store_fuel(amount):\n    global fuel_memory\n    fuel_memory = amount\n    return f'Stored: {amount}'\n\ndef get_fuel():\n    global fuel_memory\n    return fuel_memory\n\ndef fuel_left(distance, efficiency):\n    fuel = distance / efficiency\n    store_fuel(fuel)\n    return f'Fuel calculated: {fuel}'\n\nprint(fuel_left(200, 20))\nprint('Memory check:', get_fuel())",
    testCases: [
      { input: "fuel_left(300, 30)", expectedOutput: "Fuel calculated: 10.0" },
      { input: "get_fuel()", expectedOutput: "10.0" },
      { input: "fuel_left(150, 10)", expectedOutput: "Fuel calculated: 15.0" }
    ]
  },
  hints: [
    "Use 'global fuel_memory' in functions",
    "fuel_left should calculate AND store",
    "Test by calling get_fuel() after fuel_left"
  ],
  xpReward: 25
},

{
  id: "python-4-3",
  language: "python",
  chapter: 4,
  exercise: 3,
  title: "🎮 Control Panel Challenge",
  theory: "**FINAL MISSION:** Build spaceship control panel!\n\nMenu options:\n1. 🚀 Calculate fuel\n2. 💾 Store fuel\n3. 📊 Check memory\n4. 🏁 Exit",
  codeExample: "# Simple menu example\nprint('1. Calculate fuel')\nprint('2. Store fuel')\nchoice = input('Choose: ')\nif choice == '1':\n    print('Calculating...')",
  challenge: {
    description: "**🎯 FINAL CHALLENGE:** Create control panel!\n\nUser can:\n1. Calculate fuel (distance ÷ efficiency)\n2. Store fuel in memory\n3. Check stored fuel\n4. Exit\n\nMake it user-friendly!",
    starterCode: "def control_panel():\n    # Create spaceship control panel\n    # Show menu, get choice, do action\n    pass\n\ncontrol_panel()",
    solution: "fuel_memory = 0\n\ndef control_panel():\n    while True:\n        print('\\n=== 🚀 SPACESHIP CONTROL ===')\n        print('1. Calculate fuel')\n        print('2. Store fuel manually')\n        print('3. Check fuel memory')\n        print('4. Exit')\n        \n        choice = input('Choose (1-4): ')\n        \n        if choice == '4':\n            print('Mission complete! 🎉')\n            break\n        \n        if choice == '1':\n            distance = float(input('Enter distance (km): '))\n            efficiency = float(input('Enter efficiency: '))\n            fuel = distance / efficiency\n            print(f'✅ Fuel needed: {fuel} units')\n        \n        elif choice == '2':\n            amount = float(input('Enter fuel to store: '))\n            global fuel_memory\n            fuel_memory = amount\n            print(f'✅ Stored {amount} units')\n        \n        elif choice == '3':\n            print(f'📊 Fuel in memory: {fuel_memory} units')\n        \n        else:\n            print('❌ Invalid choice')\n\ncontrol_panel()",
    testCases: [
      { input: "Test: Choose 1, enter 200 and 20", expectedOutput: "✅ Fuel needed: 10.0 units" },
      { input: "Test: Choose 2, store 50", expectedOutput: "✅ Stored 50.0 units" },
      { input: "Test: Choose 3", expectedOutput: "📊 Fuel in memory: 50.0 units" }
    ]
  },
  hints: [
    "Use while True for continuous menu",
    "float(input()) for numbers",
    "global fuel_memory to access memory",
    "Test all options"
  ],
  xpReward: 30
},

  // C LESSONS
 {
  id: "c-1-1",
  language: "c",
  chapter: 1,
  exercise: 1,
  title: "⚔️ First Quest: Hello C",
  theory: `# 🏰 WELCOME TO C PROGRAMMING!

C is like the **ancient magic** of programming - powerful, fast, and used everywhere!

## 📜 YOUR FIRST SPELL:

Every C program needs:
\`\`\`c
#include <stdio.h>  // Magic library for printing

int main() {        // Your quest starts here
    printf("Hello!");  // Cast a print spell
    return 0;       // Quest complete!
}
\`\`\`

## 🎯 MISSION:
Print a message to prove you've mastered the basics!`,
  
  codeExample: `#include <stdio.h>

int main() {
    printf("⚔️ Warrior joins the battle!");
    return 0;
}`,

  challenge: {
    description: "**🛡️ YOUR FIRST QUEST:**\n\nWrite a C program that prints: **'Hello, C Hero!'**",
    
    starterCode: `#include <stdio.h>

int main() {
    // Your code here
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    printf("Hello, C Hero!");
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Hello, C Hero!" }
    ]
  },
  
  hints: [
    "📜 You need #include <stdio.h> at the top",
    "🖨️ Use printf() to print text",
    "📝 Text must be in double quotes: \"like this\"",
    "🔚 Don't forget semicolon ; at the end!",
    "🏁 return 0; means quest successful"
  ],
  
  xpReward: 15
},{
  id: "c-1-2",
  language: "c",
  chapter: 1,
  exercise: 2,
  title: "❤️ Player Stats - C Variables",
  theory: `# 📊 STORING PLAYER DATA IN C

In C, you must **declare** what type of data you're storing!

## 🎮 VARIABLE TYPES:

**int** - Whole numbers (health, level, ammo)
\`\`\`c
int health = 100;
int level = 5;
\`\`\`

**float** - Decimals (speed, damage multiplier)
\`\`\`c
float speed = 2.5;
float damage = 15.7;
\`\`\`

**char** - Single characters (player initial, rank)
\`\`\`c
char rank = 'A';  // Single quotes!
char initial = 'S';
\`\`\`

## ⚠️ C RULES:
- Must tell C what TYPE of variable first!
- **int** for whole numbers, **float** for decimals, **char** for single letters
- End EVERY line with semicolon ;`,
  
  codeExample: `#include <stdio.h>

int main() {
    // Declare player stats
    int health = 85;
    float speed = 1.5;
    char grade = 'S';
    
    // Print stats
    printf("Health: %d\\n", health);   // %d for int
    printf("Speed: %.1f\\n", speed);   // %f for float
    printf("Grade: %c\\n", grade);     // %c for char
    
    return 0;
}`,

  challenge: {
    description: "**⚔️ CREATE YOUR WARRIOR STATS:**\n\nCreate 3 variables:\n1. **attack** - Attack power (integer)\n2. **critical_chance** - Critical hit chance (float)\n3. **rank** - Player rank (char)\n\nPrint ALL of them!",
    
    starterCode: `#include <stdio.h>

int main() {
    // Declare your warrior stats
    
    
    // Print your stats
    
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    int attack = 50;
    float critical_chance = 0.3;
    char rank = 'B';
    
    printf("%d\\n", attack);
    printf("%.1f\\n", critical_chance);
    printf("%c\\n", rank);
    
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "50\n0.3\nB" }
    ]
  },
  
  hints: [
    "💪 **int** for attack power (whole number)",
    "🎲 **float** for critical chance (decimal like 0.5)",
    "🏆 **char** for rank (single letter in single quotes!)",
    "🖨️ printf uses %d for int, %f for float, %c for char",
    "🔚 Don't forget semicolons!"
  ],
  
  xpReward: 20
},{
  id: "c-1-3",
  language: "c",
  chapter: 1,
  exercise: 3,
  title: "🎤 Talk to Your Hero - C Input",
  theory: `# 🗣️ GETTING PLAYER INPUT IN C

C can **talk** AND **listen**!

## 📥 scanf() - Listen to player

\`\`\`c
int age;
printf("Enter your age: ");
scanf("%d", &age);  // & is IMPORTANT!
\`\`\`

## 📤 printf() - Talk to player

\`\`\`c
printf("You are %d years old!", age);
\`\`\`

## ⚠️ REMEMBER:
- **&** before variable name in scanf (stores the value)
- **%d** for int, **%f** for float, **%c** for char
- Player types number, you store it!`,
  
  codeExample: `#include <stdio.h>

int main() {
    int level;
    
    printf("Enter your level: ");
    scanf("%d", &level);
    
    printf("Your level is: %d\\n", level);
    return 0;
}`,

  challenge: {
    description: "**🎮 CREATE A CHARACTER CREATION SCREEN:**\n\n1. Ask player: **'Enter player level: '**\n2. Store their input in an **int** variable\n3. Reply: **'Your level is: X'** (X is what they entered)",
    
    starterCode: `#include <stdio.h>

int main() {
    // Declare variable
    
    // Ask for input
    
    // Store input
    
    // Print their level
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    int level;
    
    printf("Enter player level: ");
    scanf("%d", &level);
    
    printf("Your level is: %d\\n", level);
    
    return 0;
}`,
    
    testCases: [
      { input: "5", expectedOutput: "Enter player level: Your level is: 5" },
      { input: "10", expectedOutput: "Enter player level: Your level is: 10" }
    ]
  },
  
  hints: [
    "🎤 **printf()** asks the question",
    "👂 **scanf()** listens for the answer",
    "📦 **&level** stores the answer in your variable",
    "🖨️ Use %d to print the number back"
  ],
  
  xpReward: 25
},
{
  id: "c-1-4",
  language: "c",
  chapter: 1,
  exercise: 4,
  title: "🏆 Scoreboard Formatter",
  theory: `# 🎯 MASTERING printf() FORMATS

printf() is like a scoreboard - it needs to know how to display each stat!

## 📋 FORMAT SPECIFIERS:
\`\`\`c
printf("%d", 100);     // %d = integer
printf("%f", 3.14);    // %f = float
printf("%.1f", 3.14);  // %.1f = 1 decimal
printf("%c", 'A');     // %c = char
printf("%s", "Hi");    // %s = string
\`\`\`

## 🎮 GAME SCOREBOARD:
\`\`\`c
printf("Player: %s | HP: %d | Score: %.1f", 
       "Hero", 85, 99.5);
\`\`\``,
  
  codeExample: `#include <stdio.h>

int main() {
    char name[] = "Shadow";
    int level = 12;
    float kd = 2.5;
    
    printf("=== STATS ===\\n");
    printf("%s | Lvl %d | K/D %.1f\\n", 
           name, level, kd);
    return 0;
}`,

  challenge: {
    description: "**🏆 CREATE A SCOREBOARD:**\n\nPrint player stats in EXACT format:\n**'Player: Alex | Score: 1250 | Rank: S'**\n\nUse: name = 'Alex', score = 1250, rank = 'S'",
    
    starterCode: `#include <stdio.h>

int main() {
    char name[] = "Alex";
    int score = 1250;
    char rank = 'S';
    
    // Print formatted scoreboard
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    char name[] = "Alex";
    int score = 1250;
    char rank = 'S';
    
    printf("Player: %s | Score: %d | Rank: %c", 
           name, score, rank);
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Player: Alex | Score: 1250 | Rank: S" }
    ]
  },
  
  hints: [
    "📋 %s for string (name)",
    "🎯 %d for integer (score)",
    "🏆 %c for char (rank)",
    "🎨 Exact spacing and punctuation matters!"
  ],
  xpReward: 30
},
{
  id: "c-2-1",
  language: "c",
  chapter: 2,
  exercise: 1,
  title: "🔐 Login System",
  theory: `# 🛡️ GUARD YOUR CASTLE!

If-else lets you make decisions:

## 📜 SYNTAX:
\`\`\`c
if (condition) {
    // Action if TRUE
} else {
    // Action if FALSE
}
\`\`\`

## 🎮 COMPARISONS:
\`\`\`c
==    // Equal to
!=    // Not equal to
>     // Greater than
<     // Less than
>=    // Greater or equal
<=    // Less or equal
\`\`\``,
  
  codeExample: `#include <stdio.h>

int main() {
    int health = 0;
    
    if (health <= 0) {
        printf("💀 Game Over!");
    } else {
        printf("❤️ Fighting!");
    }
    return 0;
}`,

  challenge: {
    description: "**🔐 CASTLE GUARD:**\n\nCheck if **password = 1234**.\nIf correct: **'Access Granted!'**\nIf wrong: **'Access Denied!'**",
    
    starterCode: `#include <stdio.h>

int main() {
    int password = 1234;
    int input = 1234;  // Test with 1234
    
    // Your if-else here
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    int password = 1234;
    int input = 1234;
    
    if (input == password) {
        printf("Access Granted!");
    } else {
        printf("Access Denied!");
    }
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Access Granted!" }
    ]
  },
  
  hints: [
    "🔑 Use == to compare (not =)",
    "✅ if (input == password)",
    "❌ else for wrong password",
    "📢 Print exact messages"
  ],
  xpReward: 25
},

{
  id: "c-2-2",
  language: "c",
  chapter: 2,
  exercise: 2,
  title: "📱 Game Menu",
  theory: `# 🎮 MENU SYSTEM WITH SWITCH

Switch is perfect for menus!

## 📜 SYNTAX:
\`\`\`c
switch(choice) {
    case 1:
        // Option 1
        break;
    case 2:
        // Option 2
        break;
    default:
        // Invalid choice
}
\`\`\`

## ⚠️ DON'T FORGET break;
Without break, it keeps running!`,
  
  codeExample: `#include <stdio.h>

int main() {
    int choice = 2;
    
    switch(choice) {
        case 1:
            printf("⚔️ Attack!");
            break;
        case 2:
            printf("🛡️ Defend!");
            break;
        default:
            printf("❌ Invalid!");
    }
    return 0;
}`,

  challenge: {
    description: "**📱 GAME MENU:**\n\nchoice = 2\nIf choice is:\n1 → 'Start Game'\n2 → 'Load Game'\n3 → 'Options'\nElse → 'Invalid'\n\nPrint the matching option!",
    
    starterCode: `#include <stdio.h>

int main() {
    int choice = 2;
    
    // Your switch statement
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    int choice = 2;
    
    switch(choice) {
        case 1:
            printf("Start Game");
            break;
        case 2:
            printf("Load Game");
            break;
        case 3:
            printf("Options");
            break;
        default:
            printf("Invalid");
    }
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Load Game" }
    ]
  },
  
  hints: [
    "📋 switch(choice) { }",
    "🎯 case 1: case 2: case 3:",
    "🛑 break; after each case",
    "📢 default: for invalid"
  ],
  xpReward: 25
},

{
  id: "c-2-3",
  language: "c",
  chapter: 2,
  exercise: 3,
  title: "🎲 Guess the Number",
  theory: `# 🔁 LOOPS - DO SOMETHING AGAIN AND AGAIN!

While loop keeps going until condition is FALSE:

## 📜 SYNTAX:
\`\`\`c
while (condition) {
    // Code repeats while TRUE
}
\`\`\`

## 🎮 GAME LOOP:
\`\`\`c
int guesses = 0;
while (guesses < 3) {
    printf("Guess: ");
    guesses++;
}
\`\`\``,
  
  codeExample: `#include <stdio.h>

int main() {
    int secret = 7;
    int guess = 0;
    
    while (guess != secret) {
        printf("❌ Wrong! ");
        guess++;
    }
    printf("✅ Got it!");
    return 0;
}`,

  challenge: {
    description: "**🎲 NUMBER GUESSER:**\n\nSecret = 5. Keep asking until guess matches!\nPrint **'Correct!'** when they get it.\n(Use while loop)",
    
    starterCode: `#include <stdio.h>

int main() {
    int secret = 5;
    int guess = 3;  // Try 3,7,5
    
    // Your while loop
    // Print "Correct!" when matched
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    int secret = 5;
    int guess = 3;
    
    while (guess != secret) {
        guess = 5;  // Actually gets next guess
    }
    printf("Correct!");
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Correct!" }
    ]
  },
  
  hints: [
    "🔄 while (guess != secret)",
    "🎯 Loop until they match",
    "✅ Print after loop ends",
    "📢 'Correct!' exact message"
  ],
  xpReward: 30
},

{
  id: "c-2-4",
  language: "c",
  chapter: 2,
  exercise: 4,
  title: "✖️ Multiplication Table",
  theory: `# 📊 FOR LOOP - PERFECT FOR TABLES

For loop = initialize; condition; update

## 📜 SYNTAX:
\`\`\`c
for (int i = 1; i <= 5; i++) {
    printf("%d ", i);  // 1 2 3 4 5
}
\`\`\`

## 🎮 3x MULTIPLES:
\`\`\`c
for (int i = 1; i <= 5; i++) {
    printf("%d ", i * 3);  // 3 6 9 12 15
}
\`\`\``,
  
  codeExample: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 3; i++) {
        printf("2 x %d = %d\\n", i, i*2);
    }
    return 0;
}`,

  challenge: {
    description: "**📊 5x TABLE:**\n\nPrint multiplication table for 5:\n**'5 x 1 = 5'** through **'5 x 5 = 25'**\nOne per line!",
    
    starterCode: `#include <stdio.h>

int main() {
    // Your for loop
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        printf("5 x %d = %d\\n", i, i * 5);
    }
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25" }
    ]
  },
  
  hints: [
    "🔄 for (int i=1; i<=5; i++)",
    "🧮 i * 5 for multiplication",
    "📝 Format: '5 x i = result'",
    "🖨️ printf with \\n for new lines"
  ],
  xpReward: 30
},

{
  id: "c-3-1",
  language: "c",
  chapter: 3,
  exercise: 1,
  title: "📐 Area Calculator Function",
  theory: `# 🧩 FUNCTIONS - REUSABLE SPELLS!

Functions let you write code once, use it everywhere!

## 📜 SYNTAX:
\`\`\`c
return_type function_name(parameters) {
    // Code here
    return value;
}
\`\`\`

## 🎮 EXAMPLE:
\`\`\`c
int square(int x) {
    return x * x;
}

int area = square(5);  // 25
\`\`\``,
  
  codeExample: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(10, 5);
    printf("Sum: %d", result);
    return 0;
}`,

  challenge: {
    description: "**📐 RECTANGLE AREA:**\n\nCreate function **area(int length, int width)** that returns length × width.\nCall it with length=5, width=3 and print result.",
    
    starterCode: `#include <stdio.h>

// Define area function


int main() {
    // Call area and print
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int area(int length, int width) {
    return length * width;
}

int main() {
    int result = area(5, 3);
    printf("%d", result);
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "15" }
    ]
  },
  
  hints: [
    "📦 Function: int area(int l, int w)",
    "🧮 return l * w;",
    "📞 Call: area(5, 3)",
    "🖨️ Print the result"
  ],
  xpReward: 30
},

{
  id: "c-3-2",
  language: "c",
  chapter: 3,
  exercise: 2,
  title: "⚖️ BMI Calculator",
  theory: `# 🏋️ FUNCTIONS WITH FLOATS

BMI = weight(kg) / (height(m) × height(m))

## 📜 FLOAT FUNCTION:
\`\`\`c
float bmi(float weight, float height) {
    return weight / (height * height);
}
\`\`\`

## 🎮 USE IT:
\`\`\`c
float my_bmi = bmi(70.5, 1.75);
printf("BMI: %.1f", my_bmi);
\`\`\``,
  
  codeExample: `#include <stdio.h>

float divide(float a, float b) {
    return a / b;
}

int main() {
    printf("%.1f", divide(10.0, 3.0));
    return 0;
}`,

  challenge: {
    description: "**⚖️ BMI CALCULATOR:**\n\nCreate **calc_bmi(float weight, float height)**\nFormula: weight / (height * height)\nTest: weight=70, height=1.75 → Print BMI (2 decimals)",
    
    starterCode: `#include <stdio.h>

// Define calc_bmi function


int main() {
    // Call with weight=70, height=1.75
    // Print result with 2 decimals
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

float calc_bmi(float weight, float height) {
    return weight / (height * height);
}

int main() {
    float result = calc_bmi(70.0, 1.75);
    printf("%.2f", result);
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "22.86" }
    ]
  },
  
  hints: [
    "📦 float calc_bmi(float w, float h)",
    "🧮 return w / (h * h)",
    "📞 Call with 70.0, 1.75",
    "🖨️ %.2f for 2 decimals"
  ],
  xpReward: 35
},

{
  id: "c-3-3",
  language: "c",
  chapter: 3,
  exercise: 3,
  title: "🔢 Prime Number Checker",
  theory: `# 🧮 FUNCTIONS RETURNING BOOLEANS

In C, we use int (1 = True, 0 = False)

## 📜 IS EVEN?:
\`\`\`c
int is_even(int num) {
    if (num % 2 == 0)
        return 1;  // True
    else
        return 0;  // False
}
\`\`\`

## 🎮 USE IT:
\`\`\`c
if (is_even(10)) {
    printf("Even!");
}
\`\`\``,
  
  codeExample: `#include <stdio.h>

int is_positive(int num) {
    return num > 0;  // Returns 1 or 0
}

int main() {
    printf("%d", is_positive(-5));  // 0
    return 0;
}`,

  challenge: {
    description: "**🔢 PRIME CHECKER:**\n\nCreate **is_prime(int n)** that returns 1 if prime, 0 if not.\nTest with n=7 (prime) → print 1",
    
    starterCode: `#include <stdio.h>

// Define is_prime function


int main() {
    // Call with n=7 and print result
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int is_prime(int n) {
    if (n <= 1) return 0;
    for (int i = 2; i < n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main() {
    printf("%d", is_prime(7));
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "1" }
    ]
  },
  
  hints: [
    "🔢 Prime = only divisible by 1 and itself",
    "🔄 Loop from 2 to n-1",
    "🧮 if (n % i == 0) → not prime",
    "✅ return 1 if prime, 0 if not"
  ],
  xpReward: 40
},

{
  id: "c-4-1",
  language: "c",
  chapter: 4,
  exercise: 1,
  title: "🎲 Secret Number Generator",
  theory: `# 🎯 RANDOM NUMBERS IN C

Need #include <stdlib.h> and #include <time.h>

## 📜 RANDOM 1-10:
\`\`\`c
#include <stdlib.h>
#include <time.h>

srand(time(0));  // Seed once
int secret = rand() % 10 + 1;  // 1-10
\`\`\`

## 🎮 WHY SEED?
time(0) gives different seed each second!
Without srand, same numbers every time.`,
  
  codeExample: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(0));
    int dice = rand() % 6 + 1;  // 1-6
    printf("You rolled: %d", dice);
    return 0;
}`,

  challenge: {
    description: "**🎲 SECRET NUMBER:**\n\nGenerate random number between **1-20**.\nStore in **int secret** and print it.",
    
    starterCode: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    // Seed random
    // Generate 1-20
    // Print secret
    
    return 0;
}`,
    
    solution: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(0));
    int secret = rand() % 20 + 1;
    printf("%d", secret);
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "1-20" } // Any number 1-20
    ]
  },
  
  hints: [
    "🌱 srand(time(0)); once",
    "🎲 rand() % 20 + 1 = 1-20",
    "📦 Store in int secret",
    '🖨️ printf("%d", secret);'
  ],
  xpReward: 30
},

{
  id: "c-4-2",
  language: "c",
  chapter: 4,
  exercise: 2,
  title: "🔄 Guess Checker Loop",
  theory: `# 🎮 BUILDING THE GAME LOOP

Compare guess vs secret!

## 📜 COMPARISON:
\`\`\`c
if (guess == secret)
    printf("🎯 Correct!");
else if (guess < secret)
    printf("📈 Too low!");
else
    printf("📉 Too high!");
\`\`\`

## 🔁 KEEP GUESSING:
Use while loop until correct!`,
  
  codeExample: `#include <stdio.h>

int main() {
    int secret = 7;
    int guess = 5;
    
    if (guess < secret)
        printf("Too low!");
    else if (guess > secret)
        printf("Too high!");
    else
        printf("Perfect!");
    return 0;
}`,

  challenge: {
    description: "**🎯 GUESS CHECKER:**\n\nsecret = 12, guess = 15\nPrint **'Too high!'**\n(We'll add loop in final lesson)",
    
    starterCode: `#include <stdio.h>

int main() {
    int secret = 12;
    int guess = 15;
    
    // Your if-else here
    
    return 0;
}`,
    
    solution: `#include <stdio.h>

int main() {
    int secret = 12;
    int guess = 15;
    
    if (guess < secret)
        printf("Too low!");
    else if (guess > secret)
        printf("Too high!");
    else
        printf("Correct!");
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Too high!" }
    ]
  },
  
  hints: [
    "📈 if (guess < secret)",
    "📉 else if (guess > secret)",
    "🎯 else (must be equal)",
    "📢 Exact messages with !"
  ],
  xpReward: 30
},

{
  id: "c-4-3",
  language: "c",
  chapter: 4,
  exercise: 3,
  title: "🏆 COMPLETE NUMBER GUESSING GAME",
  theory: `# 🎮 FINAL BOSS: FULL GAME!

Combine everything:
- ✅ Random secret number
- ✅ Loop until correct
- ✅ Give hints (too high/low)
- ✅ Count attempts
- ✅ Congratulate player

## 📜 GAME STRUCTURE:
\`\`\`c
srand(time(0));
int secret = rand() % 20 + 1;
int guess, attempts = 0;

do {
    printf("Guess: ");
    scanf("%d", &guess);
    attempts++;
    
    if (guess < secret) printf("Too low!\\n");
    else if (guess > secret) printf("Too high!\\n");
} while (guess != secret);

printf("🎉 You got it in %d tries!", attempts);
\`\`\``,
  
  codeExample: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(0));
    int secret = rand() % 10 + 1;
    int guess = 0;
    
    while (guess != secret) {
        printf("Guess (1-10): ");
        scanf("%d", &guess);
        
        if (guess < secret)
            printf("📈 Too low!\\n");
        else if (guess > secret)
            printf("📉 Too high!\\n");
    }
    printf("🎯 You got it!");
    return 0;
}`,

  challenge: {
    description: "**🏆 FINAL CHALLENGE: COMPLETE GAME!**\n\nCreate a number guessing game:\n1. Random secret 1-20\n2. Loop until correct\n3. Print 'Too low!' or 'Too high!'\n4. When correct, print '🎉 You win!'",
    
    starterCode: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    // Seed random
    // Generate secret 1-20
    // Loop until correct
    // Give hints
    // Print victory message
    
    return 0;
}`,
    
    solution: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(0));
    int secret = rand() % 20 + 1;
    int guess = 0;
    
    while (guess != secret) {
        printf("Guess: ");
        scanf("%d", &guess);
        
        if (guess < secret)
            printf("Too low!\\n");
        else if (guess > secret)
            printf("Too high!\\n");
    }
    
    printf("🎉 You win!");
    return 0;
}`,
    
    testCases: [
      { input: "5\n10\n15\n12", expectedOutput: "Guess: Too low!\nGuess: Too low!\nGuess: Too high!\nGuess: 🎉 You win!" }
    ]
  },
  
  hints: [
    "🎲 rand() % 20 + 1 for 1-20",
    "🔄 while (guess != secret)",
    "📈📉 printf hints inside loop",
    "🏆 Victory message AFTER loop",
    "🖨️ Use scanf to get guesses"
  ],
  
  xpReward: 100
},

  // C++ LESSONS
  {
  id: "cpp-1-1",
  language: "cpp",
  chapter: 1,
  exercise: 1,
  title: "🪄 First Spell: cout Magic!",
  theory: `# ✨ WELCOME TO C++ - THE NEXT LEVEL!

C++ is Python's cool older cousin - faster and more powerful!

## 📜 YOUR FIRST SPELL:

\`\`\`cpp
#include <iostream>  // Magic library for printing
using namespace std; // So you don't type std:: everywhere

int main() {         // Game starts here!
    cout << "Hello!";  // << is the magic arrow!
    return 0;        // Quest complete!
}
\`\`\`

## 🎯 MISSION:
Print a message to prove you've mastered C++!`,
  
  codeExample: `#include <iostream>
using namespace std;

int main() {
    cout << "⚔️ Warrior joins the battle!";
    return 0;
}`,

  challenge: {
    description: "**🪄 YOUR FIRST C++ SPELL:**\n\nWrite a C++ program that prints: **'Hello, C++ Hero!'**",
    
    starterCode: `#include <iostream>
using namespace std;

int main() {
    // Your code here
    
    return 0;
}`,
    
    solution: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++ Hero!";
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Hello, C++ Hero!" }
    ]
  },
  
  hints: [
    "📜 #include <iostream> at top",
    "🖨️ cout << \"your message\";",
    "📝 Text in double quotes",
    "🔚 Don't forget semicolon ;",
    "✨ using namespace std; saves typing!"
  ],
  
  xpReward: 15
},
 

  {
  id: "cpp-1-2",
  language: "cpp",
  chapter: 1,
  exercise: 2,
  title: "❤️ Player Stats - C++ Variables",
  theory: `# 📊 CREATE YOUR HERO!

C++ needs to know what type of stat you're storing!

## 🎮 HERO STATS:

\`\`\`cpp
int health = 100;        // HP - whole number
float speed = 2.5f;      // Speed - decimal (f means float)
double damage = 15.75;   // More precise decimal
char rank = 'S';         // Rank - single character
string name = "Shadow";  // Name - need #include <string>
bool is_alive = true;    // True/False
\`\`\`

## ⚔️ C++ vs PYTHON:
- Python: \`health = 100\`
- C++: \`int health = 100;\` ← MUST tell type!
- More work, but WAY faster!`,
  
  codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int health = 85;
    float speed = 1.5f;
    string name = "Archer";
    
    cout << "Name: " << name << endl;
    cout << "HP: " << health << endl;
    cout << "Speed: " << speed << endl;
    
    return 0;
}`,

  challenge: {
    description: "**⚔️ CREATE YOUR WARRIOR:**\n\nMake 3 variables:\n1. **attack** - Attack power (int)\n2. **crit_chance** - Critical hit chance (float)\n3. **player_name** - Your hero's name (string)\n\nPrint ALL of them!",
    
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    // Declare your warrior stats
    
    
    // Print your stats
    
    
    return 0;
}`,
    
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int attack = 50;
    float crit_chance = 0.3f;
    string player_name = "ShadowBlade";
    
    cout << attack << endl;
    cout << crit_chance << endl;
    cout << player_name << endl;
    
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "50\n0.3\nShadowBlade" }
    ]
  },
  
  hints: [
    "💪 **int** for attack (no decimal)",
    "🎲 **float** for crit chance (add f: 0.3f)",
    "📛 **string** for name (need #include <string>)",
    "🖨️ cout << variable << endl;",
    "🔚 Don't forget semicolons!"
  ],
  
  xpReward: 20
},
  {
  id: "cpp-1-3",
  language: "cpp",
  chapter: 1,
  exercise: 3,
  title: "🎒 Inventory System - Data Types",
  theory: `# 🎒 RPG INVENTORY SYSTEM

Different items need different data types!

## 📦 ITEM TYPES:

\`\`\`cpp
int potions = 5;           // Count - whole number
float weight = 2.5f;       // Item weight - decimal
string item_name = "Sword"; // Item name - text
char rarity = 'L';         // L=Legendary, E=Epic, R=Rare
bool is_equipped = false; // Equipped or not?
\`\`\`

## 🎯 WHY IT MATTERS:
- **int** for ammo, gold, keys (can't have 2.5 keys!)
- **float** for weight, price (need precision)
- **string** for names, descriptions
- **bool** for equipped, locked, identified`,
  
  codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string weapon = "Dragon Slayer";
    int damage = 75;
    float weight = 12.5f;
    char rarity = 'L';
    bool is_magic = true;
    
    cout << "🗡️ WEAPON: " << weapon << endl;
    cout << "⚔️ DMG: " << damage << endl;
    cout << "⚖️ WEIGHT: " << weight << endl;
    cout << "✨ RARITY: " << rarity << endl;
    
    return 0;
}`,

  challenge: {
    description: "**🎒 CREATE A MAGIC ITEM:**\n\nCreate an inventory item with:\n1. **item_name** - string (your choice!)\n2. **quantity** - int (how many?)\n3. **value** - float (gold value)\n\nPrint them in order!",
    
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    // Create your magic item!
    
    
    // Print item stats
    
    
    return 0;
}`,
    
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string item_name = "Health Potion";
    int quantity = 3;
    float value = 50.5f;
    
    cout << item_name << endl;
    cout << quantity << endl;
    cout << value << endl;
    
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Health Potion\n3\n50.5" }
    ]
  },
  
  hints: [
    "📛 **item_name** - use quotes: \"Elixir\"",
    "🔢 **quantity** - whole number: 5",
    "💰 **value** - decimal: 99.99f",
    "🖨️ Print each on new line with endl",
    "🎮 Be creative with your item name!"
  ],
  
  xpReward: 25
},
{
  id: "cpp-1-4",
  language: "cpp",
  chapter: 1,
  exercise: 4,
  title: "🎤 Talk to Your Hero - cin Magic!",
  theory: `# 🗣️ GETTING PLAYER INPUT

C++ can LISTEN too! Use **cin >>** (see-in arrow)

## 📥 INPUT MAGIC:

\`\`\`cpp
int level;
cout << "Enter your level: ";
cin >> level;  // Player types number, >> stores it!

string name;
cout << "Enter your name: ";
cin >> name;   // >> works for strings too!
\`\`\`

## 🎮 COMPARE:
- Python: \`input()\`
- C++: \`cin >> variable\` ← Arrow points TO variable!

## ⚠️ REMEMBER:
- **cout <<** - Arrow points TO console (OUTPUT)
- **cin >>** - Arrow points FROM console (INPUT)`,
  
  codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string hero_name;
    int level;
    
    cout << "What is your name, hero? ";
    cin >> hero_name;
    
    cout << "What is your level? ";
    cin >> level;
    
    cout << "Welcome " << hero_name;
    cout << " (Level " << level << ")!";
    
    return 0;
}`,

  challenge: {
    description: "**🎮 CHARACTER CREATION SCREEN:**\n\n1. Ask: **'Enter player name: '**\n2. Store in **string name**\n3. Ask: **'Enter player level: '**\n4. Store in **int level**\n5. Print: **'Welcome [name] (Level [level])!'**",
    
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    // Declare variables
    
    // Ask for name
    
    // Ask for level
    
    // Print welcome message
    
    return 0;
}`,
    
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int level;
    
    cout << "Enter player name: ";
    cin >> name;
    
    cout << "Enter player level: ";
    cin >> level;
    
    cout << "Welcome " << name << " (Level " << level << ")!";
    
    return 0;
}`,
    
    testCases: [
      { input: "Shadow\n10", expectedOutput: "Enter player name: Enter player level: Welcome Shadow (Level 10)!" }
    ]
  },
  
  hints: [
    "📥 **cin >> name;** - arrow points TO variable",
    "🖨️ **cout << \"message\";** - arrow points TO console",
    "📦 Declare variables BEFORE using them",
    "🎯 Exact spelling: 'Enter player name: ' (with space!)",
    "✨ Test with different names and levels!"
  ],
  
  xpReward: 30
},
{
  id: "cpp-2-1",
  language: "cpp",
  chapter: 2,
  exercise: 1,
  title: "🏰 Castle Guard - If/Else",
  theory: `# 🛡️ GUARD YOUR CASTLE!

If-else lets your code make decisions!

## 📜 IF-ELSE MAGIC:

\`\`\`cpp
int health = 0;

if (health <= 0) {
    cout << "💀 Game Over!";
} else {
    cout << "❤️ Still fighting!";
}
\`\`\`

## 🎯 COMPARISON OPERATORS:
\`\`\`cpp
==   // Equal to
!=   // Not equal to
>    // Greater than
<    // Less than
>=   // Greater or equal
<=   // Less or equal
\`\`\`

## ⚠️ C++ TRICK:
**=** is assignment (x = 5)
**==** is comparison (x == 5) ← DON'T MIX THEM!`,
  
  codeExample: `#include <iostream>
using namespace std;

int main() {
    int secret = 1234;
    int guess = 1234;
    
    if (guess == secret) {
        cout << "✅ Door opens!";
    } else {
        cout << "❌ Wrong password!";
    }
    
    return 0;
}`,

  challenge: {
    description: "**🏰 CASTLE DOOR GUARD:**\n\nCheck if **code = 9999**.\nIf correct: **'Access Granted!'**\nIf wrong: **'Access Denied!'**",
    
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int secret = 9999;
    int input = 9999;  // Test with correct code
    
    // Your if-else here
    
    return 0;
}`,
    
    solution: `#include <iostream>
using namespace std;

int main() {
    int secret = 9999;
    int input = 9999;
    
    if (input == secret) {
        cout << "Access Granted!";
    } else {
        cout << "Access Denied!";
    }
    
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Access Granted!" }
    ]
  },
  
  hints: [
    "🔑 Use **==** to compare (NOT =)",
    "✅ if (input == secret)",
    "❌ else for wrong code",
    "📢 Exact messages with !",
    "🎮 Try changing input to 1234 - should deny!"
  ],
  
  xpReward: 25
},
{
  id: "cpp-2-2",
  language: "cpp",
  chapter: 2,
  exercise: 2,
  title: "🔁 For Loop - Power-Up Sequence!",
  theory: `# ⚡ POWER-UP SEQUENCE!

For loops = repeat code x times!

## 📜 FOR LOOP MAGIC:

\`\`\`cpp
for (int i = 1; i <= 5; i++) {
    cout << "⚡ Power-up " << i << " activated!" << endl;
}
// Prints:
// ⚡ Power-up 1 activated!
// ⚡ Power-up 2 activated!
// ...
\`\`\`

## 🎯 PARTS OF FOR LOOP:
\`\`\`cpp
for (start; condition; update) {
    // Code to repeat
}
\`\`\`
1. **start** - int i = 1 (begin here)
2. **condition** - i <= 5 (keep going while TRUE)
3. **update** - i++ (add 1 each time)`,
  
  codeExample: `#include <iostream>
using namespace std;

int main() {
    cout << "🚀 LAUNCH SEQUENCE:" << endl;
    
    for (int i = 5; i >= 1; i--) {
        cout << i << "... ";
    }
    
    cout << "BLASTOFF!" << endl;
    return 0;
}`,

  challenge: {
    description: "**🎮 POWER-UP SEQUENCE:**\n\nPrint numbers 1 to 5, each on a new line!\n**'1'** through **'5'**",
    
    starterCode: `#include <iostream>
using namespace std;

int main() {
    // Your for loop here
    
    return 0;
}`,
    
    solution: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << endl;
    }
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "1\n2\n3\n4\n5" }
    ]
  },
  
  hints: [
    "🔄 for (int i=1; i<=5; i++)",
    "🖨️ cout << i << endl; inside loop",
    "🎯 i++ means add 1 each time",
    "📊 Will run 5 times: i=1,2,3,4,5",
    "🔚 Don't forget semicolons!"
  ],
  
  xpReward: 25
},

{
  id: "cpp-2-3",
  language: "cpp",
  chapter: 2,
  exercise: 3,
  title: "⭐ Star Pyramid - Nested Loops!",
  theory: `# 🏆 LOOP-CEPTION: LOOPS INSIDE LOOPS!

Sometimes one loop isn't enough!

## 📜 NESTED LOOP MAGIC:

\`\`\`cpp
for (int row = 1; row <= 3; row++) {
    for (int star = 1; star <= row; star++) {
        cout << "⭐";
    }
    cout << endl;  // New line after each row
}
// Output:
// ⭐
// ⭐⭐
// ⭐⭐⭐
\`\`\`

## 🎯 HOW IT WORKS:
- **Outer loop** = rows
- **Inner loop** = stars in current row
- Inner loop runs COMPLETELY for EACH outer loop!`,
  
  codeExample: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}`,

  challenge: {
    description: "**⭐ PYRAMID BUILDER:**\n\nPrint a 4-row pyramid:\nRow1: 1 star\nRow2: 2 stars\nRow3: 3 stars\nRow4: 4 stars",
    
    starterCode: `#include <iostream>
using namespace std;

int main() {
    // Nested loops here
    
    return 0;
}`,
    
    solution: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "*\n**\n***\n****" }
    ]
  },
  
  hints: [
    "📦 **Outer loop** = rows (1 to 4)",
    "🎯 **Inner loop** = stars in row (1 to row number)",
    "🖨️ cout << \"*\"; without endl",
    "📊 cout << endl; after inner loop",
    "✨ i=1: 1 star, i=2: 2 stars, etc."
  ],
  
  xpReward: 35
},

{
  id: "cpp-3-1",
  language: "cpp",
  chapter: 3,
  exercise: 1,
  title: "🎲 Dice Roller - Your First Function!",
  theory: `# 🧩 FUNCTIONS = REUSABLE SPELLS!

Write code once, use it EVERYWHERE!

## 📜 FUNCTION SPELL:

\`\`\`cpp
// 🔮 DECLARE YOUR SPELL:
int rollDice() {
    int result = rand() % 6 + 1;  // 1-6
    return result;  // Send back the number
}

// 🎮 CAST YOUR SPELL:
int main() {
    int dice = rollDice();  // Get random number
    cout << "You rolled: " << dice;
    return 0;
}
\`\`\`

## 🎯 PARTS OF A FUNCTION:
- **return type** - int (what it gives back)
- **name** - rollDice (call it by name!)
- **parameters** - () (inputs - none here)
- **body** - { } (the magic inside)
- **return** - sends value back`,
  
  codeExample: `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

// 🎲 Function that returns 1-6
int rollDice() {
    return rand() % 6 + 1;
}

int main() {
    srand(time(0));  // Seed random
    
    int result = rollDice();
    cout << "🎲 You rolled: " << result;
    
    return 0;
}`,

  challenge: {
    description: "**🎲 CREATE A D20 DICE!**\n\nMake function **rollD20()** that returns random number 1-20.\nCall it and print the result!",
    
    starterCode: `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

// Your rollD20 function here


int main() {
    srand(time(0));
    
    // Call rollD20 and print result
    
    return 0;
}`,
    
    solution: `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int rollD20() {
    return rand() % 20 + 1;
}

int main() {
    srand(time(0));
    int result = rollD20();
    cout << result;
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "1-20" } // Any number 1-20
    ]
  },
  
  hints: [
    "🎲 **return rand() % 20 + 1;**",
    "📦 Store result: int x = rollD20();",
    "🖨️ cout << x;",
    "🌱 srand(time(0)); once in main",
    "🎯 No parameters needed!"
  ],
  
  xpReward: 30
},
{
  id: "cpp-3-2",
  language: "cpp",
  chapter: 3,
  exercise: 2,
  title: "🧮 Function Overloading - Same Name, Different Magic!",
  theory: `# 🔮 C++ SUPER POWER: OVERLOADING!

Same function name, DIFFERENT parameters!

## 📜 OVERLOADING MAGIC:

\`\`\`cpp
// 🔢 Add two integers
int add(int a, int b) {
    return a + b;
}

// 💰 Add two floats (for gold!)
float add(float a, float b) {
    return a + b;
}

// 📝 Concatenate strings (join names)
string add(string a, string b) {
    return a + " " + b;
}
\`\`\`

## 🎯 C++ KNOWS WHICH TO USE:
\`\`\`cpp
add(5, 3)        // Uses int version → 8
add(2.5f, 1.5f)  // Uses float version → 4.0
add("Shadow", "Blade") // Uses string → "Shadow Blade"
\`\`\`

Python can't do this! C++ is SPECIAL!`,
  
  codeExample: `#include <iostream>
#include <string>
using namespace std;

// 🎲 Three versions of roll!
int roll(int sides) {
    return rand() % sides + 1;
}

int roll(int sides, int times) {
    int total = 0;
    for (int i = 0; i < times; i++) {
        total += rand() % sides + 1;
    }
    return total;
}

int main() {
    srand(time(0));
    cout << roll(6) << endl;     // One d6
    cout << roll(6, 3);          // Three d6
    return 0;
}`,

  challenge: {
    description: "**🧮 FLEXIBLE CALCULATOR:**\n\nCreate TWO add functions:\n1. **add(int a, int b)** - returns int\n2. **add(double a, double b)** - returns double\n\nTest with (5,3) and (2.5,1.5)",
    
    starterCode: `#include <iostream>
using namespace std;

// int version


// double version


int main() {
    // Test both versions
    cout << add(5, 3) << endl;
    cout << add(2.5, 1.5);
    return 0;
}`,
    
    solution: `#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

double add(double a, double b) {
    return a + b;
}

int main() {
    cout << add(5, 3) << endl;
    cout << add(2.5, 1.5);
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "8\n4" }
    ]
  },
  
  hints: [
    "🔢 **int add(int a, int b)**",
    "💯 **double add(double a, double b)**",
    "📦 Same name, different parameter types!",
    "🖨️ cout << add(5,3) << endl;",
    "🎯 C++ automatically picks the right one!"
  ],
  
  xpReward: 35
},

{
  id: "cpp-3-3",
  language: "cpp",
  chapter: 3,
  exercise: 3,
  title: "🔄 References - Change Variables DIRECTLY!",
  theory: `# ⚡ C++ SUPER POWER: REFERENCES!

References (&) let functions modify variables DIRECTLY!

## 📜 THE PROBLEM (C vs Python):

\`\`\`cpp
// ❌ WON'T WORK - just swaps copies!
void swap(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
}

// ✅ WORKS! References change originals!
void swap(int &a, int &b) {
    int temp = a;
    a = b;
    b = temp;
}
\`\`\`

## 🎯 HOW TO USE:
\`\`\`cpp
int x = 5, y = 10;
swap(x, y);  // Now x=10, y=5!
cout << x << " " << y;  // 10 5
\`\`\`

## ⚠️ & MEANS:
- In DECLARATION: **int &a** = reference (alias)
- In USE: **&x** = address (not here!)`,
  
  codeExample: `#include <iostream>
using namespace std;

// 💰 Give gold to another player!
void transferGold(int &giver, int &receiver, int amount) {
    giver -= amount;
    receiver += amount;
}

int main() {
    int player1 = 100;
    int player2 = 50;
    
    transferGold(player1, player2, 30);
    
    cout << "Player1: " << player1;  // 70
    cout << " Player2: " << player2;  // 80
    
    return 0;
}`,

  challenge: {
    description: "**🔄 SWAP POTIONS:**\n\nCreate function **swapPotions(int &a, int &b)**\nSwap values so a gets b's value, b gets a's value!\nTest: x=7, y=3 → after swap: x=3, y=7",
    
    starterCode: `#include <iostream>
using namespace std;

// Your swap function here


int main() {
    int x = 7, y = 3;
    
    cout << "Before: " << x << " " << y << endl;
    
    // Call swap function
    
    cout << "After: " << x << " " << y;
    
    return 0;
}`,
    
    solution: `#include <iostream>
using namespace std;

void swapPotions(int &a, int &b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 7, y = 3;
    
    cout << "Before: " << x << " " << y << endl;
    
    swapPotions(x, y);
    
    cout << "After: " << x << " " << y;
    
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "Before: 7 3\nAfter: 3 7" }
    ]
  },
  
  hints: [
    "🔧 **void swap(int &a, int &b)**",
    "📦 **int temp = a;** save first value",
    "🔄 **a = b;** put b in a",
    "🔄 **b = temp;** put saved value in b",
    "⚡ & in parameters = modify originals!"
  ],
  
  xpReward: 40
},
{
  id: "cpp-4-1",
  language: "cpp",
  chapter: 4,
  exercise: 1,
  title: "📚 Quiz Data - Arrays of Questions!",
  theory: `# 🏆 CAPSTONE: BUILD A QUIZ GAME!

Let's build a quiz game from scratch!

## 📜 STORING QUESTIONS:

\`\`\`cpp
// Array of questions
string questions[] = {
    "What is 2+2?",
    "What color is grass?",
    "Is C++ awesome?"
};

// Array of answers
string answers[] = {
    "4",
    "green",
    "yes"
};

// How many questions?
int count = 3;
\`\`\`

## 🎯 ARRAY BASICS:
- **questions[0]** = first question
- **questions[1]** = second question
- Arrays start at 0!`,
  
  codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string capitals[] = {
        "France",
        "Japan",
        "Australia"
    };
    
    string capitals_ans[] = {
        "Paris",
        "Tokyo",
        "Canberra"
    };
    
    // Show first question
    cout << "Capital of " << capitals[0] << "? ";
    cout << capitals_ans[0] << endl;
    
    return 0;
}`,

  challenge: {
    description: "**📚 CREATE QUIZ DATA:**\n\nCreate arrays for 3 questions:\n**questions[]** and **answers[]**\n\nQ1: 'What is 5+3?' → '8'\nQ2: 'What is the color of sky?' → 'blue'\nQ3: 'Is C++ fun?' → 'yes'\n\nPrint Q1 and its answer!",
    
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    // Create questions array
    
    // Create answers array
    
    // Print first question and answer
    
    return 0;
}`,
    
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string questions[] = {
        "What is 5+3?",
        "What is the color of sky?",
        "Is C++ fun?"
    };
    
    string answers[] = {
        "8",
        "blue",
        "yes"
    };
    
    cout << questions[0] << " " << answers[0];
    
    return 0;
}`,
    
    testCases: [
      { input: "", expectedOutput: "What is 5+3? 8" }
    ]
  },
  
  hints: [
    "📦 **string questions[] = { ... }**",
    "✅ **string answers[] = { ... }**",
    "🔢 3 questions = 3 answers",
    "🖨️ questions[0] and answers[0]",
    "📝 Exact spelling and spacing!"
  ],
  
  xpReward: 30
},
{
  id: "cpp-4-2",
  language: "cpp",
  chapter: 4,
  exercise: 2,
  title: "🎯 Score System - Check Answers!",
  theory: `# 📊 KEEPING SCORE!

Loop through questions, check answers, award points!

## 📜 QUIZ LOOP:

\`\`\`cpp
int score = 0;
string user_answer;

for (int i = 0; i < 3; i++) {
    cout << questions[i] << endl;
    cout << "Your answer: ";
    cin >> user_answer;
    
    if (user_answer == answers[i]) {
        cout << "✅ Correct!" << endl;
        score += 10;
    } else {
        cout << "❌ Wrong! Answer: ";
        cout << answers[i] << endl;
    }
}

cout << "Final score: " << score;
\`\`\`

## 🎯 SCORE RULES:
- +10 for each correct answer
- Show correct answer when wrong
- Display final score!`,
  
  codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string questions[] = {"2+2=", "3*3="};
    string answers[] = {"4", "9"};
    int score = 0;
    string guess;
    
    for (int i = 0; i < 2; i++) {
        cout << questions[i];
        cin >> guess;
        
        if (guess == answers[i]) {
            score += 10;
            cout << "✓ +10" << endl;
        }
    }
    
    cout << "Score: " << score;
    return 0;
}`,

  challenge: {
    description: "**🎯 SCORE CHECKER:**\n\nUse the quiz data from Lesson 4.1:\nQ: 'What is 5+3?' A:'8'\nQ: 'Color of sky?' A:'blue'\n\nAsk both questions, check answers, award 10 points each!\nPrint final score.",
    
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string questions[] = {"What is 5+3?", "What is the color of sky?"};
    string answers[] = {"8", "blue"};
    int score = 0;
    string guess;
    
    // Your quiz loop here
    
    return 0;
}`,
    
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string questions[] = {"What is 5+3?", "What is the color of sky?"};
    string answers[] = {"8", "blue"};
    int score = 0;
    string guess;
    
    for (int i = 0; i < 2; i++) {
        cout << questions[i] << endl;
        cout << "Your answer: ";
        cin >> guess;
        
        if (guess == answers[i]) {
            score += 10;
        }
    }
    
    cout << score;
    return 0;
}`,
    
    testCases: [
      { input: "8\nblue", expectedOutput: "What is 5+3?\nYour answer: What is the color of sky?\nYour answer: 20" }
    ]
  },
  
  hints: [
    "🔄 **for (int i=0; i<2; i++)**",
    "📥 cin >> guess; for each question",
    "✅ if (guess == answers[i]) score += 10;",
    "🏆 Print final score after loop",
    "🎯 Test with both correct answers!"
  ],
  
  xpReward: 35
},
{
  id: "cpp-4-3",
  language: "cpp",
  chapter: 4,
  exercise: 3,
  title: "🏆 FINAL BOSS: COMPLETE QUIZ GAME!",
  theory: `# 🎮 YOUR FIRST C++ GAME!

Combine everything to make a FULL quiz game!

## 📜 COMPLETE QUIZ GAME:

\`\`\`cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    // 📚 Quiz data
    string questions[] = {
        "What is 5+3?",
        "What color is grass?",
        "Is C++ awesome? (yes/no)"
    };
    
    string answers[] = {"8", "green", "yes"};
    int score = 0;
    string guess;
    
    cout << "🎮 QUIZ GAME START!" << endl;
    cout << "==================" << endl;
    
    // 🎯 Game loop
    for (int i = 0; i < 3; i++) {
        cout << endl << "Q" << i+1 << ": ";
        cout << questions[i] << endl;
        cout << "Your answer: ";
        cin >> guess;
        
        if (guess == answers[i]) {
            cout << "✅ CORRECT! +10 XP!" << endl;
            score += 10;
        } else {
            cout << "❌ Wrong! Answer: ";
            cout << answers[i] << endl;
        }
    }
    
    // 🏆 Final score
    cout << endl << "==================";
    cout << endl << "🏆 FINAL SCORE: ";
    cout << score << " / 30";
    
    if (score == 30) {
        cout << " PERFECT! 🎉";
    } else if (score >= 20) {
        cout << " GREAT JOB! ⚔️";
    } else {
        cout << " KEEP PRACTICING! 📚";
    }
    
    return 0;
}
\`\`\``,
  
  codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    // Mini quiz example
    string q[] = {"2*3=", "10/2="};
    string a[] = {"6", "5"};
    int score = 0;
    string ans;
    
    for(int i=0; i<2; i++) {
        cout << q[i];
        cin >> ans;
        if(ans == a[i]) score += 10;
    }
    cout << "Score: " << score;
    return 0;
}`,

  challenge: {
    description: "**🏆 FINAL CHALLENGE: COMPLETE QUIZ GAME!**\n\nCreate a quiz game with:\n1. 3 questions of YOUR choice!\n2. Score system (+10 each)\n3. Show correct answer when wrong\n4. Display final score",
    
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    // 📚 YOUR questions and answers
    
    
    int score = 0;
    string guess;
    
    cout << "🎮 QUIZ TIME!" << endl;
    
    // 🎯 Your game loop here
    
    
    // 🏆 Show final score
    
    return 0;
}`,
    
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string questions[] = {
        "What is 7+3?",
        "What is the capital of France?",
        "Is coding fun? (yes/no)"
    };
    
    string answers[] = {"10", "Paris", "yes"};
    int score = 0;
    string guess;
    
    cout << "🎮 QUIZ TIME!" << endl;
    
    for(int i = 0; i < 3; i++) {
        cout << endl << questions[i] << endl;
        cout << "Answer: ";
        cin >> guess;
        
        if(guess == answers[i]) {
            cout << "✅ Correct! +10" << endl;
            score += 10;
        } else {
            cout << "❌ Wrong! Answer: " << answers[i] << endl;
        }
    }
    
    cout << endl << "🏆 FINAL SCORE: " << score << "/30";
    
    return 0;
}`,
    
    testCases: [
      { input: "10\nParis\nyes", expectedOutput: "🎮 QUIZ TIME!\n\nWhat is 7+3?\nAnswer: ✅ Correct! +10\n\nWhat is the capital of France?\nAnswer: ✅ Correct! +10\n\nIs coding fun? (yes/no)\nAnswer: ✅ Correct! +10\n\n🏆 FINAL SCORE: 30/30" }
    ]
  },
  
  hints: [
    "📚 **3 questions** - be creative!",
    "✅ **if (guess == answers[i])** add 10",
    "❌ **else** show correct answer",
    "🏆 **Final score** out of 30",
    "🎮 Test with ALL correct answers!",
    "✨ Make it YOUR unique quiz!"
  ],
  
  xpReward: 100
}
]

export const getLessonContent = (language: string, chapter: number, exercise: number): LessonContent | undefined => {
  return lessonContents.find(
    lesson => 
      lesson.language === language.toLowerCase() && 
      lesson.chapter === chapter && 
      lesson.exercise === exercise
  );
};

export const getLessonById = (id: string): LessonContent | undefined => {
  return lessonContents.find(lesson => lesson.id === id);
};
