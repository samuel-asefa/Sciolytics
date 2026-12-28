---
focus: A trial event in both divisions, run on CodeHS. Quizzes and coding on programming, AI, cryptography and Python
team: Up to 2 students
time: About 50 minutes
bring: A laptop that runs Google Chrome; a mouse and keyboard if you like. No notes
score: Three parts worth one third each. High score wins
official: https://www.soinc.org/learn/trial-events
wiki: https://scioly.org/wiki/Code_Craze
---
## How the event works {#overview}
Code Craze is a **trial event**, so a tournament may choose whether to run it, and it usually does not count toward the team score. It is supported by CodeHS, and you compete inside a CodeHS module that the supervisor opens for you.

| Part | Suggested time | What is measured |
|---|---|---|
| Gamified quiz | 15 minutes | Being right **and** being fast, against other teams |
| Individual quiz | 20 minutes | Being right. Multiple choice and short pieces of code |
| Coding challenges | 15 minutes | Whether your program gives the right result |

Each part is worth a third of your score. Your rank in the gamified quiz breaks ties.

> warn: The parts and times above come from the rules published for the 2026 season. For 2027 the event is still two students and about 50 minutes on CodeHS, but read the current rules in your division's manual and ask your tournament how many laptops to bring.

You may not use notes, outside code or **any AI tool** during the event. Copying code from outside CodeHS or the supervisor's material means disqualification.

### What to study
| Area | Both divisions | Extra for Division C |
|---|---|---|
| Programming ideas | Sequence, loops, conditions, functions, debugging | Algorithms and their steps |
| AI | What AI is, training data, generated text and images, bias | Machine learning types, risks, simple models |
| Cryptography | History, public keys, hashes, certificates | The same, in more depth |
| Python | Input and output, conditions, loops, functions, exceptions | Strings, lists, dictionaries, libraries |
| Higher levels | Possible extra topics at State and National | Quantum computing, data structures |

## Programming ideas {#concepts}
A program is a list of instructions that run in order. Three ideas build almost everything: **sequence** (one after another), **selection** (if this, do that) and **repetition** (loops).

The practice course starts with **Karel**, a robot dog on a grid. Karel knows only a few commands, such as `move()`, `turn_left()`, `put_ball()` and `take_ball()`. There is no command to turn right, so you make one:

```
def turn_right():
    turn_left()
    turn_left()
    turn_left()
```

That is the main idea behind **functions**: name a job once and then use the name.

!dia flow | The three building blocks. Every program is made of these.

| Kind of bug | What happens | Example |
|---|---|---|
| Syntax error | The program does not start | A missing colon or bracket |
| Runtime error (exception) | It stops partway | Dividing by zero |
| Logic error | It runs but gives the wrong answer | Using `<` where you need `<=` |

> tip: To debug, read the **last** line of the error message first. It names the problem. The line above it says where.

## Python you need {#python}
### Values and operators
| Code | Result | Why |
|---|---|---|
| `7 / 2` | 3.5 | Normal division |
| `7 // 2` | 3 | Whole-number division |
| `7 % 2` | 1 | The remainder |
| `2 ** 5` | 32 | A power |
| `"3" + "4"` | "34" | Joining text, not adding |
| `int("3") + 4` | 7 | Text turned into a number first |
| `5 == 5` | True | Two equals signs compare. One stores a value |

`input()` always gives **text**. To do math with it, use `int()` or `float()`.

### Conditions and functions
```
def medal(place):
    if place == 1:
        return "gold"
    elif place == 2:
        return "silver"
    elif place == 3:
        return "bronze"
    return "ribbon"

print(medal(2))      # silver
print(medal(6))      # ribbon
```

`return` hands a value back and ends the function. `print` only shows it on the screen.

### Loops
```
total = 0
for n in range(1, 6):
    total = total + n
print(total)         # 15
```

`range(1, 6)` gives 1, 2, 3, 4, 5. **The end is never included**, which is the most common trap in quiz questions.

? How many times does this loop run? Start with n = 100. While n > 1, set n = n // 2.
100, 50, 25, 12, 6, 3, 1. That is six halvings.
The loop stops as soon as n is 1.
Use a small table with a column for each variable. It is the surest way to answer "what does this print?".

### Handling errors
```
try:
    age = int("twelve")
except ValueError:
    print("Please type a number")
```

### Strings, lists and dictionaries (Division C)
Counting starts at **0**, and negative positions count from the end.

```
events = ["Codebusters", "Optics", "Scrambler"]
events[0]            # "Codebusters"
events[-1]           # "Scrambler"
len(events)          # 3
"PLANET"[1:4]        # "LAN"
```

```
counts = {}
for ch in "SCIENCE":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)        # {'S': 1, 'C': 2, 'I': 1, 'E': 2, 'N': 1}
```

A **list** keeps things in order and can change. A **tuple** cannot change. A **dictionary** looks things up by a key.

## Cryptography {#crypto}
Cryptography keeps messages secret and proves who sent them.

| Idea | Meaning |
|---|---|
| Plaintext and ciphertext | The readable message and the scrambled one |
| Symmetric key | The same key locks and unlocks. Fast, but you must share it safely. AES is one |
| Public key | Two keys. Anyone can lock with the public one, and only the private one unlocks. RSA is one |
| Hash | A fixed-length fingerprint of any data. It cannot be reversed |
| Digital signature | Made with a private key and checked with the public key. It shows who signed and that nothing changed |
| Certificate | A trusted authority's statement that a public key belongs to a website |

!dia keys | Public-key encryption. The lock can be handed to everyone because it cannot open itself.

Here is a Caesar cipher in Python:

```
def caesar(text, shift):
    result = ""
    for ch in text:
        if ch.isalpha():
            place = ord(ch.upper()) - ord("A")
            result += chr((place + shift) % 26 + ord("A"))
        else:
            result += ch
    return result

print(caesar("Lab at 3", 5))    # QFG FY 3
```

`ord` turns a letter into its number and `chr` turns it back. `% 26` wraps Z round to A. To decrypt, use the shift −5.

? A tiny RSA example uses n = 33, public key 3 and private key 7. Encrypt the number 4, then decrypt it.
Encrypt: 4^3^ = 64, and 64 mod 33 = 31.
Decrypt: 31^7^ mod 33 = 4. The message is back.
Real keys use numbers hundreds of digits long, because splitting n into its two primes must be too slow to try.

A good **hash** changes completely if one letter of the input changes. Websites store hashes of passwords, not the passwords. SHA-256 always gives 256 bits, however long the input is.

There is more on classical ciphers in the [Codebusters guide](/wiki/codebusters#aristocrats).

## AI and machine learning {#ai}
**Artificial intelligence** is software that does tasks we link with human thinking. **Machine learning** is the part of it that learns patterns from examples, not from rules someone typed in.

| Type | Learns from | Example |
|---|---|---|
| Supervised | Examples with the right answers (labels) | Spam or not spam |
| Unsupervised | Examples with no labels | Grouping similar songs |
| Reinforcement | Rewards and penalties | A program learning a game |

The usual steps: collect data, clean it, split it into **training** and **test** sets, train, test, use, and keep checking.

!dia ml | Test on data the model has never seen. Otherwise you only learn how well it memorized.

- Overfitting: the model memorizes its training examples and does badly on new ones.
- Bias: unfair results, often because the training data left people out.
- Hallucination: a language model states something false as if it were true.
- Prompt: the instructions you give a generative AI. Clear goals and examples give better results.

? A filter checks 200 emails. It catches 40 of 60 spam emails and wrongly flags 10 good ones. Find its accuracy, precision and recall.
Correct: 40 spam caught plus 130 good ones left alone = 170.
Accuracy = 170 ÷ 200 = 85%.
Precision = 40 ÷ (40 + 10) = 80%: how often a flag is right.
Recall = 40 ÷ 60 = 67%: how much spam it finds.

| Model (Division C) | How it decides |
|---|---|
| Linear regression | Fits a line to predict a number |
| k-nearest neighbors | Takes a vote among the closest examples |
| Decision tree | Asks a series of yes or no questions |
| Neural network | Passes numbers through layers and adjusts the weights |
| Clustering | Groups points that are close together |

## Quantum computing {#quantum}
This may appear at higher levels, mostly as vocabulary.

- Qubit: the basic unit. Unlike a bit, it can be in a mix of 0 and 1.
- Superposition: being in that mix until it is measured.
- Measurement: gives 0 or 1 and ends the superposition.
- Entanglement: two qubits whose results are linked, wherever they are.
- Why it matters: a large quantum computer could break RSA, so new "post-quantum" methods are being put into use.

## Practice plan {#practice}
1. Do the free CodeHS practice course for your division, start to finish. It is the closest thing to the real test.
2. Every day, predict what a short program prints **before** you run it.
3. Type programs yourself. Copying and pasting teaches very little.
4. Practice quick quizzes with a timer, because the first part rewards speed.
5. Take turns: one person types and the other reads each line aloud and looks for bugs.

## Test-day tips {#test-day}
- Charge the laptop, bring the charger, and update Chrome the night before.
- Sign in to CodeHS early and know your password.
- In the gamified quiz, answer what you know at once. Skip nothing, but do not stare.
- For coding, get a simple version working first. Then handle the special cases.
- Match the output exactly. A missing space or capital letter can fail an automatic grader.
- Turn off AI helpers and extensions that complete code.

## Facts to memorize {#notesheet}
- `range(a, b)` stops before b
- Counting starts at 0
- `=` stores, `==` compares
- `//` whole division, `%` remainder
- Public key locks, private key unlocks. Private key signs, public key checks
- A hash cannot be reversed

## Videos and links {#resources}
!vid ljVgam8Telw | Code Craze: How to get Started | Science Olympiad TV | An introduction to the event and its practice material
!link https://codehs.com/course/ScienceOlympiadMS/overview | CodeHS: Code Craze for middle school | The official practice course for Division B
!link https://codehs.com/course/ScienceOlympiadHS/overview | CodeHS: Code Craze for high school | The official practice course for Division C
!link https://docs.python.org/3/tutorial/ | The Python Tutorial | From the people who make Python
!link https://teachablemachine.withgoogle.com/ | Teachable Machine | Train a small model in your browser
!link https://www.soinc.org/learn/trial-events | Official trial events page | Where this event's rules and news are posted
