import { LessonContent } from "@/data/lessonContent";

// Interactive, game-like advanced lesson content
// Structure: Quick Intro → Power Moves → Mini Example → Mission

type Lang = "python" | "c" | "c++";

interface AdvancedLessonData {
  language: Lang;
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

// ============================================
// PYTHON ADVANCED LESSONS
// ============================================

const pythonAdvancedLessons: AdvancedLessonData[] = [
  // Chapter 1: Data Structures
  {
    language: "python",
    chapter: 1,
    exercise: 1,
    title: "Lists & Slicing",
    theory: `# 🎯 Lists & Slicing

Lists are Python's **Swiss Army knife** – they store anything and let you slice through data like a ninja!

## ⚡ Power Moves

\`\`\`python
songs = ["A", "B", "C", "D"]
songs[0]      # → "A" (first item)
songs[-1]     # → "D" (last item)
songs[1:3]    # → ["B", "C"] (slice)
songs[::-1]   # → reverse the list!
\`\`\`

## 🔧 Essential Methods
- \`append(item)\` – add to end
- \`insert(i, item)\` – add at position i
- \`pop()\` – remove & return last item
- \`remove(item)\` – delete first match`,
    codeExample: `# 🎵 Playlist Manager Example
playlist = ["Song A", "Song B", "Song C"]

# Add a banger
playlist.append("Song D")
print(playlist)  # ['Song A', 'Song B', 'Song C', 'Song D']

# Get top 2 songs
top_two = playlist[:2]
print(top_two)   # ['Song A', 'Song B']

# Reverse for shuffle mode
reversed_list = playlist[::-1]
print(reversed_list)`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Playlist Manager

Create a playlist with 3 songs, then print:
1. The **first** song
2. The **last** song  
3. **All songs reversed**

**Expected Output:**
\`\`\`
First: Rock Anthem
Last: Jazz Vibes
Reversed: ['Jazz Vibes', 'Pop Hit', 'Rock Anthem']
\`\`\``,
      starterCode: `# Create your playlist
playlist = ["Rock Anthem", "Pop Hit", "Jazz Vibes"]

# Print first song
print("First:", playlist[0])

# Print last song (use negative index!)
# YOUR CODE HERE

# Print reversed list (use slicing!)
# YOUR CODE HERE`,
      solution: `playlist = ["Rock Anthem", "Pop Hit", "Jazz Vibes"]
print("First:", playlist[0])
print("Last:", playlist[-1])
print("Reversed:", playlist[::-1])`,
      testCases: [{ input: "", expectedOutput: "First: Rock Anthem\nLast: Jazz Vibes\nReversed: ['Jazz Vibes', 'Pop Hit', 'Rock Anthem']" }],
    },
    hints: [
      "Use playlist[-1] to get the last item",
      "Use playlist[::-1] to reverse without modifying original",
      "The step value -1 means 'go backwards'",
    ],
    xpReward: 20,
  },
  {
    language: "python",
    chapter: 1,
    exercise: 2,
    title: "Dictionaries",
    theory: `# 📖 Dictionaries

Dicts are like **real-world phone books** – look up values by their name (key), not position!

## ⚡ Power Moves

\`\`\`python
contact = {"name": "Alex", "phone": "555-1234"}
contact["name"]           # → "Alex"
contact.get("email", "N/A")  # → "N/A" (safe lookup)
contact["email"] = "a@b.com"  # add new key
\`\`\`

## 🔧 Essential Methods
- \`.keys()\` – all keys
- \`.values()\` – all values  
- \`.items()\` – key-value pairs
- \`.get(key, default)\` – safe lookup`,
    codeExample: `# 📇 Contact Book Example
contacts = {
    "Alice": "555-0001",
    "Bob": "555-0002",
    "Charlie": "555-0003"
}

# Lookup
print(contacts["Alice"])  # 555-0001

# Safe lookup (won't crash!)
print(contacts.get("Dave", "Not found"))

# Add new contact
contacts["Dave"] = "555-0004"

# Loop through
for name, phone in contacts.items():
    print(f"{name}: {phone}")`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Contact Book Lookup

Create a contact book and implement lookup!

**Expected Output:**
\`\`\`
Alice's number: 555-1234
Unknown contact: Not found
All contacts: Alice, Bob, Charlie
\`\`\``,
      starterCode: `# Contact book
contacts = {
    "Alice": "555-1234",
    "Bob": "555-5678",
    "Charlie": "555-9999"
}

# Look up Alice
print("Alice's number:", contacts["Alice"])

# Try to find "Dave" safely (use .get with default!)
# YOUR CODE HERE

# Print all contact names (use .keys()!)
# YOUR CODE HERE`,
      solution: `contacts = {
    "Alice": "555-1234",
    "Bob": "555-5678",
    "Charlie": "555-9999"
}
print("Alice's number:", contacts["Alice"])
print("Unknown contact:", contacts.get("Dave", "Not found"))
print("All contacts:", ", ".join(contacts.keys()))`,
      testCases: [{ input: "", expectedOutput: "Alice's number: 555-1234\nUnknown contact: Not found\nAll contacts: Alice, Bob, Charlie" }],
    },
    hints: [
      "Use .get('key', 'default') for safe lookups",
      "Use ', '.join(list) to join strings",
      "contacts.keys() returns all contact names",
    ],
    xpReward: 20,
  },
  {
    language: "python",
    chapter: 1,
    exercise: 3,
    title: "Sets & Operations",
    theory: `# 🎲 Sets & Operations

Sets are **unique-only collections** – duplicates automatically vanish! Perfect for finding what's different or common.

## ⚡ Power Moves

\`\`\`python
nums = {1, 2, 2, 3}  # → {1, 2, 3} (no dupes!)
a = {1, 2, 3}
b = {2, 3, 4}
a & b  # → {2, 3} (intersection)
a | b  # → {1, 2, 3, 4} (union)
a - b  # → {1} (difference)
\`\`\`

## 🔧 Essential Methods
- \`.add(item)\` – add item
- \`.remove(item)\` – remove (error if missing)
- \`.discard(item)\` – remove (no error)`,
    codeExample: `# 🔍 Find Duplicates Example
emails = ["a@b.com", "c@d.com", "a@b.com", "e@f.com", "c@d.com"]

# Find unique emails
unique = set(emails)
print(f"Unique: {len(unique)}")  # 3

# Find duplicates
seen = set()
duplicates = set()
for email in emails:
    if email in seen:
        duplicates.add(email)
    seen.add(email)

print(f"Duplicates: {duplicates}")`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Find Duplicates

Given a list of usernames, find and print:
1. Total unique users
2. Which usernames are duplicated

**Expected Output:**
\`\`\`
Unique users: 4
Duplicates: {'player1', 'player3'}
\`\`\``,
      starterCode: `usernames = ["player1", "player2", "player1", "player3", "player4", "player3"]

# Find unique count
unique = set(usernames)
print("Unique users:", len(unique))

# Find duplicates
seen = set()
duplicates = set()
for user in usernames:
    # YOUR CODE: check if already seen, add to duplicates
    # Then add to seen
    pass

print("Duplicates:", duplicates)`,
      solution: `usernames = ["player1", "player2", "player1", "player3", "player4", "player3"]
unique = set(usernames)
print("Unique users:", len(unique))
seen = set()
duplicates = set()
for user in usernames:
    if user in seen:
        duplicates.add(user)
    seen.add(user)
print("Duplicates:", duplicates)`,
      testCases: [{ input: "", expectedOutput: "Unique users: 4\nDuplicates: {'player1', 'player3'}" }],
    },
    hints: [
      "Check 'if user in seen' before adding",
      "Add to duplicates when you see something twice",
      "Always add to seen after checking",
    ],
    xpReward: 25,
  },
  {
    language: "python",
    chapter: 1,
    exercise: 4,
    title: "List Comprehensions",
    theory: `# 🚀 List Comprehensions

**One-liners** that replace clunky for loops! Write less, do more.

## ⚡ Power Moves

\`\`\`python
# Old way
squares = []
for x in range(5):
    squares.append(x**2)

# Comprehension way ✨
squares = [x**2 for x in range(5)]

# With filter
evens = [x for x in range(10) if x % 2 == 0]
\`\`\`

## 📝 Pattern
\`[expression for item in iterable if condition]\``,
    codeExample: `# 🎮 Filter User Data Example
users = [
    {"name": "Alice", "age": 25, "active": True},
    {"name": "Bob", "age": 17, "active": True},
    {"name": "Charlie", "age": 30, "active": False},
]

# Get names of active adults
active_adults = [
    u["name"] 
    for u in users 
    if u["active"] and u["age"] >= 18
]
print(active_adults)  # ['Alice']

# Get all ages doubled
ages_doubled = [u["age"] * 2 for u in users]
print(ages_doubled)  # [50, 34, 60]`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Filter User Data

Use list comprehension to filter scores!

**Expected Output:**
\`\`\`
Passing scores: [85, 92, 78]
Doubled scores: [170, 110, 184, 130, 156]
\`\`\``,
      starterCode: `scores = [85, 55, 92, 65, 78]

# Get only passing scores (>= 70) using comprehension
passing = # YOUR CODE HERE

print("Passing scores:", passing)

# Double all scores using comprehension
doubled = # YOUR CODE HERE

print("Doubled scores:", doubled)`,
      solution: `scores = [85, 55, 92, 65, 78]
passing = [s for s in scores if s >= 70]
print("Passing scores:", passing)
doubled = [s * 2 for s in scores]
print("Doubled scores:", doubled)`,
      testCases: [{ input: "", expectedOutput: "Passing scores: [85, 92, 78]\nDoubled scores: [170, 110, 184, 130, 156]" }],
    },
    hints: [
      "[s for s in scores if condition] for filtering",
      "[expression for s in scores] for transformation",
      "No need for append – just return the expression",
    ],
    xpReward: 25,
  },

  // Chapter 2: File & Error Handling
  {
    language: "python",
    chapter: 2,
    exercise: 1,
    title: "Read Files",
    theory: `# 📂 Reading Files

Open, read, and conquer! Python makes file reading super clean.

## ⚡ Power Moves

\`\`\`python
# The safe way (auto-closes!)
with open("file.txt", "r") as f:
    content = f.read()      # entire file
    lines = f.readlines()   # list of lines

# Read line by line (memory efficient)
with open("file.txt") as f:
    for line in f:
        print(line.strip())
\`\`\`

## 📝 Mode Types
- \`"r"\` – read (default)
- \`"w"\` – write (overwrites!)
- \`"a"\` – append`,
    codeExample: `# 📄 Config Parser Example
# Imagine config.txt contains:
# name=GameBot
# version=1.0
# debug=true

config = {}
# Simulating file read
lines = ["name=GameBot", "version=1.0", "debug=true"]

for line in lines:
    key, value = line.strip().split("=")
    config[key] = value

print(config)
# {'name': 'GameBot', 'version': '1.0', 'debug': 'true'}`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Parse Config

Parse a config-style list into a dictionary!

**Expected Output:**
\`\`\`
Config: {'host': 'localhost', 'port': '8080', 'debug': 'false'}
Host is: localhost
\`\`\``,
      starterCode: `# Simulated config lines
config_lines = [
    "host=localhost",
    "port=8080",
    "debug=false"
]

config = {}

# Parse each line into key-value pairs
for line in config_lines:
    # YOUR CODE: split by "=" and add to config dict
    pass

print("Config:", config)
print("Host is:", config["host"])`,
      solution: `config_lines = [
    "host=localhost",
    "port=8080",
    "debug=false"
]
config = {}
for line in config_lines:
    key, value = line.split("=")
    config[key] = value
print("Config:", config)
print("Host is:", config["host"])`,
      testCases: [{ input: "", expectedOutput: "Config: {'host': 'localhost', 'port': '8080', 'debug': 'false'}\nHost is: localhost" }],
    },
    hints: [
      "Use line.split('=') to separate key and value",
      "Assign result to key, value using tuple unpacking",
      "Add to dict with config[key] = value",
    ],
    xpReward: 20,
  },
  {
    language: "python",
    chapter: 2,
    exercise: 2,
    title: "Write Files",
    theory: `# ✍️ Writing Files

Save your data! Write mode creates or overwrites, append mode adds.

## ⚡ Power Moves

\`\`\`python
# Write (creates/overwrites)
with open("save.txt", "w") as f:
    f.write("Level: 5\\n")
    f.write("Score: 1000\\n")

# Append (adds to end)
with open("log.txt", "a") as f:
    f.write("New entry\\n")

# Write list of lines
lines = ["line1", "line2"]
with open("out.txt", "w") as f:
    f.writelines([l + "\\n" for l in lines])
\`\`\``,
    codeExample: `# 💾 Save Game Progress Example
player = {
    "name": "Hero",
    "level": 10,
    "gold": 500
}

# Build save data
save_data = []
for key, value in player.items():
    save_data.append(f"{key}={value}")

# Simulating file write (printing instead)
print("Saving to file:")
for line in save_data:
    print(line)`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Save Game Progress

Convert player stats to save format and print!

**Expected Output:**
\`\`\`
=== SAVE FILE ===
name=Warrior
hp=100
xp=2500
\`\`\``,
      starterCode: `player = {
    "name": "Warrior",
    "hp": 100,
    "xp": 2500
}

print("=== SAVE FILE ===")

# Convert each stat to "key=value" format and print
for key, value in player.items():
    # YOUR CODE HERE
    pass`,
      solution: `player = {
    "name": "Warrior",
    "hp": 100,
    "xp": 2500
}
print("=== SAVE FILE ===")
for key, value in player.items():
    print(f"{key}={value}")`,
      testCases: [{ input: "", expectedOutput: "=== SAVE FILE ===\nname=Warrior\nhp=100\nxp=2500" }],
    },
    hints: [
      "Use f-strings: f\"{key}={value}\"",
      "player.items() gives you key-value pairs",
      "Print each formatted line",
    ],
    xpReward: 20,
  },
  {
    language: "python",
    chapter: 2,
    exercise: 3,
    title: "Try/Except",
    theory: `# 🛡️ Error Handling

Don't let your program crash! Catch errors gracefully.

## ⚡ Power Moves

\`\`\`python
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Can't divide by zero!")
except Exception as e:
    print(f"Error: {e}")
finally:
    print("Always runs!")
\`\`\`

## 🎯 Common Errors
- \`ValueError\` – wrong type conversion
- \`KeyError\` – missing dict key
- \`IndexError\` – list index out of range
- \`FileNotFoundError\` – file doesn't exist`,
    codeExample: `# 🎮 Crash-Proof Input Example
def get_player_age():
    user_input = "twenty"  # Simulated bad input
    try:
        age = int(user_input)
        return age
    except ValueError:
        print("⚠️ Please enter a number!")
        return None

age = get_player_age()
if age:
    print(f"Age: {age}")
else:
    print("Using default age: 18")`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Crash-Proof Input

Handle bad input gracefully!

**Expected Output:**
\`\`\`
Converted: 42
Error: invalid number
Converted: 100
\`\`\``,
      starterCode: `def safe_convert(value):
    # YOUR CODE: try to convert to int
    # If it fails, return "invalid number"
    pass

# Test cases
print("Converted:", safe_convert("42"))
print("Error:", safe_convert("hello"))
print("Converted:", safe_convert("100"))`,
      solution: `def safe_convert(value):
    try:
        return int(value)
    except ValueError:
        return "invalid number"

print("Converted:", safe_convert("42"))
print("Error:", safe_convert("hello"))
print("Converted:", safe_convert("100"))`,
      testCases: [{ input: "", expectedOutput: "Converted: 42\nError: invalid number\nConverted: 100" }],
    },
    hints: [
      "Wrap int(value) in try block",
      "Catch ValueError for bad conversions",
      "Return the result or error message",
    ],
    xpReward: 25,
  },
  {
    language: "python",
    chapter: 2,
    exercise: 4,
    title: "JSON Handling",
    theory: `# 📋 JSON Handling

JSON is the **universal language** of data! Parse API responses, configs, and more.

## ⚡ Power Moves

\`\`\`python
import json

# Parse JSON string
data = json.loads('{"name": "Alex", "score": 100}')
print(data["name"])  # → Alex

# Convert to JSON string
player = {"name": "Alex", "level": 5}
json_str = json.dumps(player, indent=2)
\`\`\`

## 🔧 Key Functions
- \`json.loads(str)\` – string → dict
- \`json.dumps(obj)\` – dict → string
- \`json.load(file)\` – file → dict
- \`json.dump(obj, file)\` – dict → file`,
    codeExample: `import json

# 🌐 API Response Parser Example
api_response = '''
{
    "users": [
        {"id": 1, "name": "Alice", "active": true},
        {"id": 2, "name": "Bob", "active": false}
    ],
    "total": 2
}
'''

data = json.loads(api_response)
active_users = [u["name"] for u in data["users"] if u["active"]]
print(f"Active: {active_users}")  # Active: ['Alice']`,
    challenge: {
      description: `## 🏆 YOUR MISSION: API Response Parser

Parse JSON and extract player data!

**Expected Output:**
\`\`\`
Players found: 3
Top player: Alice with 1500 points
\`\`\``,
      starterCode: `import json

api_response = '''
{
    "players": [
        {"name": "Alice", "score": 1500},
        {"name": "Bob", "score": 1200},
        {"name": "Charlie", "score": 900}
    ]
}
'''

# Parse the JSON
data = json.loads(api_response)

# Get player count
print("Players found:", len(data["players"]))

# Find top player (highest score)
# YOUR CODE: find player with max score
top_player = # YOUR CODE HERE
print(f"Top player: {top_player['name']} with {top_player['score']} points")`,
      solution: `import json

api_response = '''
{
    "players": [
        {"name": "Alice", "score": 1500},
        {"name": "Bob", "score": 1200},
        {"name": "Charlie", "score": 900}
    ]
}
'''

data = json.loads(api_response)
print("Players found:", len(data["players"]))
top_player = max(data["players"], key=lambda p: p["score"])
print(f"Top player: {top_player['name']} with {top_player['score']} points")`,
      testCases: [{ input: "", expectedOutput: "Players found: 3\nTop player: Alice with 1500 points" }],
    },
    hints: [
      "Use max() with key parameter",
      "key=lambda p: p['score'] finds max by score",
      "Access nested data with data['players']",
    ],
    xpReward: 30,
  },

  // Chapter 3: OOP Fundamentals
  {
    language: "python",
    chapter: 3,
    exercise: 1,
    title: "Classes & Objects",
    theory: `# 🏗️ Classes & Objects

Classes are **blueprints** for creating objects. Think of them like character templates in a game!

## ⚡ Power Moves

\`\`\`python
class Player:
    def __init__(self, name, level=1):
        self.name = name
        self.level = level
        self.hp = 100
    
    def attack(self):
        return f"{self.name} attacks!"

# Create a player
hero = Player("Alex", 5)
print(hero.name)    # → Alex
print(hero.attack())  # → Alex attacks!
\`\`\`

## 🔧 Key Concepts
- \`__init__\` – constructor (runs on creation)
- \`self\` – refers to the instance
- Methods – functions inside class`,
    codeExample: `# 🎮 Player Class Example
class Player:
    def __init__(self, name, hp=100):
        self.name = name
        self.hp = hp
        self.xp = 0
    
    def take_damage(self, amount):
        self.hp -= amount
        return f"{self.name} took {amount} damage! HP: {self.hp}"
    
    def heal(self, amount):
        self.hp += amount
        return f"{self.name} healed! HP: {self.hp}"

hero = Player("Warrior", 100)
print(hero.take_damage(20))
print(hero.heal(10))`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Player Class

Create a Player class with name and score!

**Expected Output:**
\`\`\`
Player: Hero
Score: 0
Score after bonus: 50
\`\`\``,
      starterCode: `class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0
    
    def add_score(self, points):
        # YOUR CODE: add points to score
        pass

# Create player and test
player = Player("Hero")
print("Player:", player.name)
print("Score:", player.score)

player.add_score(50)
print("Score after bonus:", player.score)`,
      solution: `class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0
    
    def add_score(self, points):
        self.score += points

player = Player("Hero")
print("Player:", player.name)
print("Score:", player.score)
player.add_score(50)
print("Score after bonus:", player.score)`,
      testCases: [{ input: "", expectedOutput: "Player: Hero\nScore: 0\nScore after bonus: 50" }],
    },
    hints: [
      "Use self.score += points in add_score",
      "self refers to the current instance",
      "__init__ sets up initial values",
    ],
    xpReward: 25,
  },
  {
    language: "python",
    chapter: 3,
    exercise: 2,
    title: "Inheritance",
    theory: `# 🧬 Inheritance

Child classes **inherit** from parent classes – reuse code like a boss!

## ⚡ Power Moves

\`\`\`python
class Enemy:
    def __init__(self, name, hp):
        self.name = name
        self.hp = hp
    
    def attack(self):
        return "Basic attack!"

class Dragon(Enemy):  # Inherits from Enemy
    def __init__(self, name):
        super().__init__(name, 200)  # Call parent
        self.fire_power = 50
    
    def breathe_fire(self):
        return f"🔥 {self.name} breathes fire!"
\`\`\`

## 🔧 Key Concepts
- \`class Child(Parent)\` – inherit
- \`super().__init__()\` – call parent constructor
- Override methods by redefining them`,
    codeExample: `# 👾 Enemy Hierarchy Example
class Enemy:
    def __init__(self, name, hp):
        self.name = name
        self.hp = hp
    
    def attack(self):
        return f"{self.name} attacks!"

class Goblin(Enemy):
    def __init__(self):
        super().__init__("Goblin", 30)

class Dragon(Enemy):
    def __init__(self):
        super().__init__("Dragon", 200)
    
    def attack(self):  # Override!
        return f"🔥 {self.name} breathes fire!"

g = Goblin()
d = Dragon()
print(g.attack())  # Goblin attacks!
print(d.attack())  # 🔥 Dragon breathes fire!`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Enemy Hierarchy

Create a Boss that inherits from Enemy with special attack!

**Expected Output:**
\`\`\`
Slime attacks for 5 damage!
Dragon Lord uses MEGA ATTACK for 100 damage!
\`\`\``,
      starterCode: `class Enemy:
    def __init__(self, name, damage):
        self.name = name
        self.damage = damage
    
    def attack(self):
        return f"{self.name} attacks for {self.damage} damage!"

class Boss(Enemy):
    def __init__(self, name):
        # YOUR CODE: call super().__init__ with 100 damage
        pass
    
    def attack(self):
        # YOUR CODE: override with "MEGA ATTACK" message
        pass

# Test
slime = Enemy("Slime", 5)
boss = Boss("Dragon Lord")
print(slime.attack())
print(boss.attack())`,
      solution: `class Enemy:
    def __init__(self, name, damage):
        self.name = name
        self.damage = damage
    
    def attack(self):
        return f"{self.name} attacks for {self.damage} damage!"

class Boss(Enemy):
    def __init__(self, name):
        super().__init__(name, 100)
    
    def attack(self):
        return f"{self.name} uses MEGA ATTACK for {self.damage} damage!"

slime = Enemy("Slime", 5)
boss = Boss("Dragon Lord")
print(slime.attack())
print(boss.attack())`,
      testCases: [{ input: "", expectedOutput: "Slime attacks for 5 damage!\nDragon Lord uses MEGA ATTACK for 100 damage!" }],
    },
    hints: [
      "Use super().__init__(name, 100) in Boss",
      "Override attack() method in Boss class",
      "Use self.name and self.damage in the message",
    ],
    xpReward: 30,
  },
  {
    language: "python",
    chapter: 3,
    exercise: 3,
    title: "Encapsulation",
    theory: `# 🔒 Encapsulation

Protect your data! Use **private attributes** and **getters/setters**.

## ⚡ Power Moves

\`\`\`python
class BankAccount:
    def __init__(self, balance):
        self._balance = balance  # "protected"
        self.__secret = "hidden"  # "private"
    
    @property
    def balance(self):
        return self._balance
    
    def deposit(self, amount):
        if amount > 0:
            self._balance += amount
\`\`\`

## 🔧 Naming Conventions
- \`_single\` – "protected" (don't touch!)
- \`__double\` – "private" (name mangled)
- \`@property\` – make method act like attribute`,
    codeExample: `# 🏦 Bank Account Example
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance  # Protected
    
    @property
    def balance(self):
        return self._balance
    
    def deposit(self, amt):
        if amt > 0:
            self._balance += amt
            return f"Deposited {amt}"
        return "Invalid amount"
    
    def withdraw(self, amt):
        if 0 < amt <= self._balance:
            self._balance -= amt
            return f"Withdrew {amt}"
        return "Insufficient funds"

acc = BankAccount("Alice", 100)
print(acc.deposit(50))   # Deposited $50
print(acc.balance)       # 150`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Bank Account

Create a secure bank account with deposit validation!

**Expected Output:**
\`\`\`
Balance: 100
Deposited: 50
Balance: 150
Invalid deposit!
\`\`\``,
      starterCode: `class BankAccount:
    def __init__(self, initial_balance):
        self._balance = initial_balance
    
    @property
    def balance(self):
        return self._balance
    
    def deposit(self, amount):
        # YOUR CODE: only allow positive amounts
        # Return True if successful, False otherwise
        pass

acc = BankAccount(100)
print("Balance:", acc.balance)

if acc.deposit(50):
    print("Deposited: 50")
print("Balance:", acc.balance)

if not acc.deposit(-20):
    print("Invalid deposit!")`,
      solution: `class BankAccount:
    def __init__(self, initial_balance):
        self._balance = initial_balance
    
    @property
    def balance(self):
        return self._balance
    
    def deposit(self, amount):
        if amount > 0:
            self._balance += amount
            return True
        return False

acc = BankAccount(100)
print("Balance:", acc.balance)
if acc.deposit(50):
    print("Deposited: 50")
print("Balance:", acc.balance)
if not acc.deposit(-20):
    print("Invalid deposit!")`,
      testCases: [{ input: "", expectedOutput: "Balance: 100\nDeposited: 50\nBalance: 150\nInvalid deposit!" }],
    },
    hints: [
      "Check if amount > 0 before adding",
      "Return True on success, False on failure",
      "_balance is protected, accessed via property",
    ],
    xpReward: 30,
  },
  {
    language: "python",
    chapter: 3,
    exercise: 4,
    title: "Magic Methods",
    theory: `# ✨ Magic Methods

**Dunder methods** (double underscore) let you customize how objects behave!

## ⚡ Power Moves

\`\`\`python
class Player:
    def __init__(self, name, level):
        self.name = name
        self.level = level
    
    def __str__(self):  # print(player)
        return f"{self.name} (Lv.{self.level})"
    
    def __repr__(self):  # for debugging
        return f"Player('{self.name}', {self.level})"
    
    def __eq__(self, other):  # player1 == player2
        return self.level == other.level
\`\`\`

## 🔧 Common Magic Methods
- \`__str__\` – human-readable string
- \`__repr__\` – debug representation
- \`__eq__\` – equality comparison
- \`__len__\` – len(obj)
- \`__add__\` – obj1 + obj2`,
    codeExample: `# 🎮 Custom Print Example
class Item:
    def __init__(self, name, value):
        self.name = name
        self.value = value
    
    def __str__(self):
        return f"📦 {self.name} (${self.value})"
    
    def __add__(self, other):
        return Item(f"{self.name}+{other.name}", self.value + other.value)

sword = Item("Sword", 50)
shield = Item("Shield", 30)
print(sword)           # 📦 Sword ($50)
combined = sword + shield
print(combined)        # 📦 Sword+Shield ($80)`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Custom Print

Add __str__ to make items print nicely!

**Expected Output:**
\`\`\`
Inventory:
- Health Potion x3
- Mana Potion x5
\`\`\``,
      starterCode: `class Item:
    def __init__(self, name, quantity):
        self.name = name
        self.quantity = quantity
    
    def __str__(self):
        # YOUR CODE: return "- Name xQuantity" format
        pass

items = [Item("Health Potion", 3), Item("Mana Potion", 5)]

print("Inventory:")
for item in items:
    print(item)`,
      solution: `class Item:
    def __init__(self, name, quantity):
        self.name = name
        self.quantity = quantity
    
    def __str__(self):
        return f"- {self.name} x{self.quantity}"

items = [Item("Health Potion", 3), Item("Mana Potion", 5)]
print("Inventory:")
for item in items:
    print(item)`,
      testCases: [{ input: "", expectedOutput: "Inventory:\n- Health Potion x3\n- Mana Potion x5" }],
    },
    hints: [
      "__str__ returns a string for print()",
      "Use f-string: f\"- {self.name} x{self.quantity}\"",
      "print(item) automatically calls __str__",
    ],
    xpReward: 25,
  },
];

// ============================================
// C ADVANCED LESSONS  
// ============================================

const cAdvancedLessons: AdvancedLessonData[] = [
  // Chapter 1: Pointers Mastery
  {
    language: "c",
    chapter: 1,
    exercise: 1,
    title: "Pointer Basics",
    theory: `# 🎯 Pointer Basics

Pointers are **memory addresses** – they point to where data lives!

## ⚡ Power Moves

\`\`\`c
int x = 42;
int *ptr = &x;    // ptr holds address of x

printf("%d", x);     // 42 (value)
printf("%p", &x);    // 0x7fff... (address)
printf("%p", ptr);   // same address!
printf("%d", *ptr);  // 42 (dereference)
\`\`\`

## 🔧 Key Operators
- \`&\` – "address of" operator
- \`*\` – dereference (get value at address)
- \`%p\` – print address format`,
    codeExample: `#include <stdio.h>

int main() {
    int score = 100;
    int *ptr = &score;
    
    printf("Value: %d\\n", score);
    printf("Address: %p\\n", (void*)&score);
    printf("Pointer holds: %p\\n", (void*)ptr);
    printf("Value via pointer: %d\\n", *ptr);
    
    *ptr = 200;  // Modify through pointer!
    printf("New value: %d\\n", score);
    
    return 0;
}`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Address Viewer

Create a pointer and print address info!

**Expected Output:**
\`\`\`
Value: 42
Value via pointer: 42
Modified: 100
\`\`\``,
      starterCode: `#include <stdio.h>

int main() {
    int num = 42;
    int *ptr = &num;
    
    printf("Value: %d\\n", num);
    printf("Value via pointer: %d\\n", *ptr);
    
    // YOUR CODE: modify num through ptr to be 100
    
    printf("Modified: %d\\n", num);
    
    return 0;
}`,
      solution: `#include <stdio.h>

int main() {
    int num = 42;
    int *ptr = &num;
    
    printf("Value: %d\\n", num);
    printf("Value via pointer: %d\\n", *ptr);
    
    *ptr = 100;
    
    printf("Modified: %d\\n", num);
    
    return 0;
}`,
      testCases: [{ input: "", expectedOutput: "Value: 42\nValue via pointer: 42\nModified: 100" }],
    },
    hints: [
      "Use *ptr = 100 to modify value at address",
      "*ptr dereferences (accesses the value)",
      "Changes via pointer affect original variable",
    ],
    xpReward: 20,
  },
  {
    language: "c",
    chapter: 1,
    exercise: 2,
    title: "Pointer Arithmetic",
    theory: `# ➕ Pointer Arithmetic

Pointers can do **math** – perfect for traversing arrays!

## ⚡ Power Moves

\`\`\`c
int arr[] = {10, 20, 30, 40};
int *ptr = arr;  // points to first element

printf("%d", *ptr);       // 10
printf("%d", *(ptr + 1)); // 20
printf("%d", *(ptr + 2)); // 30

ptr++;  // Move to next element
printf("%d", *ptr);  // 20
\`\`\`

## 🔧 Key Concepts
- \`ptr + 1\` moves by sizeof(type) bytes
- Array name IS a pointer to first element
- \`arr[i]\` is same as \`*(arr + i)\``,
    codeExample: `#include <stdio.h>

int main() {
    int scores[] = {85, 92, 78, 95, 88};
    int *ptr = scores;
    int n = 5;
    
    // Traverse with pointer
    printf("Scores: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", *(ptr + i));
    }
    printf("\\n");
    
    // Or use ptr++
    ptr = scores;
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += *ptr;
        ptr++;
    }
    printf("Total: %d\\n", sum);
    
    return 0;
}`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Array Traversal

Use pointer arithmetic to find the sum!

**Expected Output:**
\`\`\`
Sum: 150
\`\`\``,
      starterCode: `#include <stdio.h>

int main() {
    int nums[] = {10, 20, 30, 40, 50};
    int *ptr = nums;
    int sum = 0;
    
    // YOUR CODE: use pointer to sum all elements
    for (int i = 0; i < 5; i++) {
        // Add value at pointer to sum
        // Move pointer forward
    }
    
    printf("Sum: %d\\n", sum);
    
    return 0;
}`,
      solution: `#include <stdio.h>

int main() {
    int nums[] = {10, 20, 30, 40, 50};
    int *ptr = nums;
    int sum = 0;
    
    for (int i = 0; i < 5; i++) {
        sum += *ptr;
        ptr++;
    }
    
    printf("Sum: %d\\n", sum);
    
    return 0;
}`,
      testCases: [{ input: "", expectedOutput: "Sum: 150" }],
    },
    hints: [
      "Use *ptr to get current value",
      "ptr++ moves to next element",
      "Add *ptr to sum before moving",
    ],
    xpReward: 25,
  },
];

// ============================================
// C++ ADVANCED LESSONS
// ============================================

const cppAdvancedLessons: AdvancedLessonData[] = [
  // Chapter 1: STL Containers
  {
    language: "c++",
    chapter: 1,
    exercise: 1,
    title: "Vectors",
    theory: `# 📦 Vectors

Vectors are **dynamic arrays** that grow automatically!

## ⚡ Power Moves

\`\`\`cpp
#include <vector>
using namespace std;

vector<int> nums = {1, 2, 3};
nums.push_back(4);     // Add to end
nums.pop_back();       // Remove last
nums.size();           // Get count
nums[0];               // Access by index
\`\`\`

## 🔧 Essential Methods
- \`.push_back()\` – add element
- \`.pop_back()\` – remove last
- \`.size()\` – element count
- \`.empty()\` – check if empty
- \`.clear()\` – remove all`,
    codeExample: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> scores;
    
    // Add scores
    scores.push_back(85);
    scores.push_back(92);
    scores.push_back(78);
    
    // Print all
    cout << "Scores: ";
    for (int s : scores) {
        cout << s << " ";
    }
    cout << endl;
    
    // Get size
    cout << "Count: " << scores.size() << endl;
    
    return 0;
}`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Dynamic List

Create a vector and add elements!

**Expected Output:**
\`\`\`
Items: 10 20 30
Count: 3
\`\`\``,
      starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> items;
    
    // YOUR CODE: add 10, 20, 30 to vector
    
    cout << "Items: ";
    for (int item : items) {
        cout << item << " ";
    }
    cout << endl;
    
    cout << "Count: " << items.size() << endl;
    
    return 0;
}`,
      solution: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> items;
    
    items.push_back(10);
    items.push_back(20);
    items.push_back(30);
    
    cout << "Items: ";
    for (int item : items) {
        cout << item << " ";
    }
    cout << endl;
    
    cout << "Count: " << items.size() << endl;
    
    return 0;
}`,
      testCases: [{ input: "", expectedOutput: "Items: 10 20 30\nCount: 3" }],
    },
    hints: [
      "Use items.push_back(value) to add",
      "Add 10, then 20, then 30",
      "The range-for loop handles iteration",
    ],
    xpReward: 20,
  },
  {
    language: "c++",
    chapter: 1,
    exercise: 2,
    title: "Maps & Unordered Maps",
    theory: `# 🗺️ Maps

Maps store **key-value pairs** – like dictionaries!

## ⚡ Power Moves

\`\`\`cpp
#include <map>
#include <unordered_map>
using namespace std;

map<string, int> scores;          // Sorted keys
unordered_map<string, int> fast;  // Faster lookup

scores["Alice"] = 100;
scores["Bob"] = 85;
scores["Alice"];  // → 100
scores.count("Alice");  // → 1 (exists)
\`\`\`

## 🔧 Key Differences
- \`map\` – sorted keys, O(log n) access
- \`unordered_map\` – hash table, O(1) average`,
    codeExample: `#include <iostream>
#include <map>
using namespace std;

int main() {
    map<string, int> wordCount;
    
    // Count words
    wordCount["hello"]++;
    wordCount["world"]++;
    wordCount["hello"]++;
    
    // Print counts
    for (auto& pair : wordCount) {
        cout << pair.first << ": " << pair.second << endl;
    }
    
    return 0;
}`,
    challenge: {
      description: `## 🏆 YOUR MISSION: Word Frequency

Count word occurrences!

**Expected Output:**
\`\`\`
cat: 2
dog: 1
bird: 1
\`\`\``,
      starterCode: `#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> wordFreq;
    string words[] = {"cat", "dog", "cat", "bird"};
    
    // YOUR CODE: count each word
    for (const string& word : words) {
        // Increment count for this word
    }
    
    for (auto& pair : wordFreq) {
        cout << pair.first << ": " << pair.second << endl;
    }
    
    return 0;
}`,
      solution: `#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> wordFreq;
    string words[] = {"cat", "dog", "cat", "bird"};
    
    for (const string& word : words) {
        wordFreq[word]++;
    }
    
    for (auto& pair : wordFreq) {
        cout << pair.first << ": " << pair.second << endl;
    }
    
    return 0;
}`,
      testCases: [{ input: "", expectedOutput: "bird: 1\ncat: 2\ndog: 1" }],
    },
    hints: [
      "wordFreq[word]++ increments count",
      "Maps auto-initialize ints to 0",
      "map keeps keys sorted alphabetically",
    ],
    xpReward: 25,
  },
];

// ============================================
// EXPORT FUNCTION
// ============================================

const allAdvancedLessons = [
  ...pythonAdvancedLessons,
  ...cAdvancedLessons,
  ...cppAdvancedLessons,
];

export function getAdvancedLessonContent(
  language: string,
  chapter: number,
  exercise: number
): LessonContent | undefined {
  const lang = language.toLowerCase() as Lang;
  
  const lesson = allAdvancedLessons.find(
    (l) => l.language === lang && l.chapter === chapter && l.exercise === exercise
  );

  if (!lesson) return undefined;

  return {
    id: `${lang}-adv-${chapter}-${exercise}`,
    language: lang,
    chapter,
    exercise,
    title: lesson.title,
    theory: lesson.theory,
    codeExample: lesson.codeExample,
    challenge: lesson.challenge,
    hints: lesson.hints,
    xpReward: lesson.xpReward,
  };
}
