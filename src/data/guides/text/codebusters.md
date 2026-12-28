---
focus: The Homophonic cipher is new. Affine and Hill are gone. Atbash and Caesar are Division B only
team: Up to 3 students
time: About 50 minutes
bring: Writing utensils only. No calculators and no notes. A resource sheet is provided
score: Question points + timing bonus + special bonus. High score wins
official: https://www.soinc.org/codebusters-c
wiki: https://scioly.org/wiki/Codebusters
scioly: https://www.scio.ly/guides/codebusters
---
## How the event works {#overview}
Your team gets a packet of encrypted messages and works on as many as it can in 50 minutes. Three people can solve different questions at the same time, so splitting the work well matters as much as solving fast.

The supervisor gives you a **resource sheet** with Morse code, English and Spanish letter frequencies, the Porta table and the Baconian alphabet. Everything else has to be in your head.

### Scoring
| Part | How it works |
|---|---|
| Plaintext answers | Up to 2 wrong letters are free. Each further error costs 100 points, never below zero for that question |
| Cryptarithms and keyword answers | Any error costs 100 points |
| Timing bonus | 2 × (600 − seconds) for the first question, if you solve it within 10 minutes |
| Special bonus | 150, 400 or 750 points for solving 1, 2 or 3 of the marked questions with no penalty |

? A team earns 2,800 question points, solves the timed question in 4 minutes, and gets two special bonus questions. What is its score?
4 minutes = 240 s. Timing bonus = 2 × (600 − 240) = 720.
Two special bonus questions = 400.
Total = 2,800 + 720 + 400 = 3,920.

> tip: Wrong attempts on the timed question cost nothing. Hand it in as soon as it reads like English, then go on.

### What is on the test
| Cipher | Division B | Division C |
|---|---|---|
| Aristocrat | K1 or random alphabet | K1, K2, K3 or random |
| Patristocrat | K1 | K1 or K2 |
| Xenocrypt (Spanish) | At most 1 at Regional | At most 2 at Regional |
| Atbash and Caesar | Yes | No |
| Baconian, Fractionated Morse, Cryptarithm | Yes | Yes |
| Porta, Nihilist, Checkerboard, Complete Columnar | Yes | Yes |
| Homophonic | Yes, new | Yes, new |

State and National tests use the same ciphers with less help: you may get a **crib** (a piece of the plaintext) in place of the key.

## Aristocrats: start here {#aristocrats}
Every letter is swapped for another one, the same way all through the message. Spaces stay. **No letter ever stands for itself.** This is the most common question type, and the timed question is always one of these.

1. Single letters are A or I.
2. Look for common short words: THE, AND, THAT, IS, OF, TO.
3. Count letters. In English, E is the most common, then T, A, O, I, N.
4. Look at endings (ING, ED, LY) and double letters (LL, SS, EE, OO).
5. Write each find above every copy of that letter at once.

? Solve: FJUF BRJ SGCF GF G FEQJ GRI XCEFJ IBXR XMGF HMGRLJI
G stands alone, so try G = A. F appears 7 times, and GF is then A_, so F = T gives AT.
XMGF is _ _ A T. THAT would need X = T, already used, so it is WHAT: X = W, M = H.
GRI starts with A and has three letters: AND. So R = N and I = D.
FEQJ is T _ _ _, and J ends three words: J = E. Then BRJ = _NE is ONE, and FEQJ is TIME.
FJUF = TE_T is TEST, SGCF = _A_T is PART, and the rest falls out.
TEST ONE PART AT A TIME AND WRITE DOWN WHAT CHANGED.

### Keyed alphabets
Many tests build the swap from a keyword. Knowing the type fills gaps for free.

```
K1, keyword ORBIT, moved one place
plain   O R B I T A C D E F G H J K L M N P Q S U V W X Y Z
cipher  B C D E F G H I J K L M N O P Q R S T U V W X Y Z A
```

| Type | Where the keyword sits |
|---|---|
| K1 | In the plaintext alphabet. The cipher alphabet is in order |
| K2 | In the cipher alphabet. The plaintext alphabet is in order |
| K3 | The same keyed alphabet in both rows, shifted |

After the keyword, the unused letters follow in order. So once you see S, U, V, W, X in a row, you can fill in the letters between them.

**Patristocrats** are the same cipher with the spaces taken out and the text cut into groups of five. Use letter counts and common pairs: TH, HE, IN, ER, AN. **Xenocrypts** are aristocrats in Spanish. E and A lead, and short words such as DE, LA, EL, QUE, EN and LOS are everywhere.

## Quick ciphers {#quick}
### Atbash and Caesar (Division B)
Atbash flips the alphabet: A↔Z, B↔Y, C↔X. So GLIDER becomes TORWVI, and doing it again brings it back.

Caesar shifts every letter by the same amount.

? Decrypt JOLJR AOL IHAALYF.
AOL is a three-letter word in the middle, so try THE.
T to A is a shift of 7. H to O is 7. E to L is 7. It matches.
Move every letter back 7: CHECK THE BATTERY.

### Baconian
Each letter becomes five symbols of two kinds, A and B. The alphabet on the sheet has 24 letters, because I and J share a code and so do U and V.

$ A = AAAAA, B = AAAAB, C = AAABA … | it is counting in binary with A as 0 and B as 1

? Decrypt ABABA AAAAA AAAAB.
ABABA is 01010 = 10. Counting from A = 0 and skipping J, 10 is L.
AAAAA is A, and AAAAB is B.
LAB.

On harder questions the two kinds are hidden: bold and plain, vowels and consonants, or two families of symbols. Write A or B under every symbol first. The last code is BABBB for Z, so no group can start with BB. If one does, swap your two kinds.

!dia bacon | Sort the symbols into two kinds, group them by five, then look up each group.

## Porta {#porta}
The key letters come in pairs. Each pair picks one row, and in that row every letter swaps with a partner. The same steps encrypt and decrypt.

```
key      A B C D E F G H I J K L M
A or B   N O P Q R S T U V W X Y Z
C or D   O P Q R S T U V W X Y Z N
E or F   P Q R S T U V W X Y Z N O
```

? Encrypt LAUNCH with the key CAB.
Write the key over the message: C A B C A B.
Key C: L is over Z, so Z. Key A: A is over N, so N. Key B: U is under H, so H.
Key C: N is under M, so M. Key A: C gives P. Key B: H gives U.
ZNHMPU. Run the same steps on that and you get LAUNCH back.

A letter from A to M always becomes one from N to Z, and the other way round. Use that to check a crib: if both letters are in the same half, the crib is in the wrong place.

## Number and grid ciphers {#grids}
Both of these use a **Polybius square**: a 5 × 5 grid filled with a keyword, then the rest of the alphabet, with I and J in one cell.

```
key ROCKET    1 2 3 4 5
          1   R O C K E
          2   T A B D F
          3   G H I L M
          4   N P Q S U
          5   V W X Y Z
```

Row first, then column. T is 21 and M is 35.

### Nihilist
Add the number of each message letter to the number of the key letter above it.

? Encrypt TEST with the square above and the key MARS.
TEST = 21 15 44 21. MARS = 35 22 11 44.
Add: 56, 37, 55, 65.
To decrypt, subtract the key numbers: 56 − 35 = 21 = T.
It is ordinary addition, so 15 + 25 would be 40.

To find an unknown key letter, use the limits. Every number in the square has digits 1 to 5, so a sum of 22 can only be 11 + 11, and sums of 100 or more need two letters from row 5 (or 4 and 5 with a carry).

### 5 × 5 Checkerboard
The rows and columns are named by the letters of two five-letter words, not by numbers. Each plaintext letter becomes a pair: row letter, then column letter.

? Encrypt WIND with the same square, rows named HOUSE and columns named PLANT.
W is in row 5, column 2: E and L, so EL.
I is in row 3, column 3: UA. N is in row 4, column 1: SP. D is in row 2, column 4: ON.
EL UA SP ON.

When you have to break one, list the letters seen in first place and in second place. This season every keyword letter has to appear in the ciphertext, so the two lists are anagrams of the two keywords.

## Fractionated Morse {#morse}
1. Write the message in Morse. Put x between letters and xx between words.
2. Cut it into groups of three.
3. Swap each group for a letter using a keyed alphabet.

!dia fracmorse | LIFT OFF with the keyword PLANET. The order of the 26 groups never changes, only the letters under them.

The 26 groups always run in this order: dot, dash, x in each place, starting at `...` and ending at `xx-`. There is no xxx. To decrypt, turn letters back into groups and read the Morse.

With a crib, write the crib in Morse with its x marks and slide it along the ciphertext. A letter that appears twice must give the same group both times, which quickly rules out wrong places.

## Complete Columnar {#columnar}
The letters are not changed, only moved. Write the message in rows under a keyword, then read down the columns in alphabetical order of the key letters.

? Encrypt BRING THE SPARE BATTERY with the key LAKE.
Rows of four: BRIN, GTHE, SPAR, EBAT, TERY.
Alphabetical order of L A K E is A, E, K, L, which is columns 2, 4, 3, 1.
Read down: RTPBE, NERTY, IHAAR, BGSET.
Ciphertext: RTPBE NERTY IHAAR BGSET.

To break one with a crib, count the letters and list the factors. Twenty letters could be 4 × 5, 5 × 4, 2 × 10 or 10 × 2. For each width, split the text into columns and look for the crib's letters in the same row. Division B uses at most 9 columns.

!dia columnar | Fill across, read down. The key only sets the order of the columns.

## Homophonic: new this season {#homophonic}
Each letter has **four** numbers and the writer can use any of them, so letter counts no longer help. A four-letter keyword sets the table: the first key letter gets 01, the second 26, the third 51 and the fourth 76. Each row then counts up through a 25-letter alphabet (I and J together) and wraps round. 100 is written 00.

```
key MARS
A  B  C  D  E  F  G  H  IJ K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z
15 16 17 18 19 20 21 22 23 24 25 01 02 03 04 05 06 07 08 09 10 11 12 13 14
26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50
60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 51 52 53 54 55 56 57 58 59
84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 00 76 77 78 79 80 81 82 83
```

? Decrypt 21 36 68 87 19.
21 is in row 1 under G. 36 is in row 2 under L. 68 is in row 3 under I.
87 is in row 4 under D. 19 is in row 1 under E.
GLIDE.

With a crib you never need all four numbers. **One** known letter fixes its whole row, because every row just counts up. So one crib letter from each band of 25 gives the entire table and the keyword.

> note: The rules name this cipher and its four-letter keyword but do not print a table. This is the standard layout from the American Cryptogram Association. Check your tournament's practice material for the layout it uses.

## Cryptarithms {#cryptarithms}
Each letter stands for one digit, no two letters share a digit, and no number starts with 0.

? Solve LAB + LAB = DATA.
A sum of two three-digit numbers is below 2,000, so D = 1.
A is the last digit of B + B, so A is even. If A were 0 then B = 5 and T = 1, but D is 1. So A is 2, 4, 6 or 8.
Hundreds: L + L plus any carry = 10 + A. A is even, so there is no carry from the tens. Then A + A plus a carry is below 10, so A is 2 or 4.
A = 2 needs B = 1 (taken) or B = 6, which forces L = 6 as well. Not allowed.
A = 4: B = 2, T = 8, L = 7. (B = 7 would clash with L = 7.)
742 + 742 = 1484.

Look for these first: a carry at the far left is 1; a letter plus itself is even unless something was carried in; and X + Y = Y means X is 0, or 9 with a carry.

## Practice plan {#practice}
| Weeks | Do this |
|---|---|
| 1 and 2 | One aristocrat a day. Learn the 24 Baconian letters and the first 20 Morse letters |
| 3 and 4 | Learn Porta, Nihilist, Checkerboard and Columnar with the key given |
| 5 and 6 | Homophonic and Fractionated Morse. Start solving with cribs |
| 7 on | Full timed tests with three people. Log time and errors for each cipher |

Give each person two or three ciphers to own. Everyone should be fast at aristocrats.

## Test-day tips {#test-day}
- One person takes the timed question. The other two start on the special bonus questions or on easy points.
- Judge questions by points per minute, not by points.
- With the key given, Porta, Nihilist and Columnar are quick, sure points.
- Check the last word. Many errors sit there because people stop reading once they understand the message.
- If you have been stuck for three minutes, swap with a teammate.
- Leave ten seconds to check that every cipher letter you solved is written above every copy.

> mistake: Stopping when the message is readable. The grader counts letters. Three wrong letters cost 100 points, so finish every blank.

## Facts to memorize {#notesheet}
- Order of English letters: E T A O I N S H R D L U
- No letter stands for itself in a monoalphabetic cipher
- Baconian: 24 letters, I/J and U/V shared, count in binary
- Porta swaps the halves A to M and N to Z
- Fractionated Morse group order: dot, dash, x
- Nihilist and Homophonic: I and J share a place
- Timing bonus: 2 points for each second under 10 minutes

## Videos and links {#resources}
!vid rF8qobfKfdw | Codebusters: Advice and Preparation Idea | Science Olympiad TV | How to split practice between ciphers
!vid pcz_3ql8ebM | Science Olympiad CodeBusters Test Tools | John Toebes | Make your own practice tests with the tool many supervisors use
!vid rH18JSQiS6Q | Generating Cryptarithms for Science Olympiad Codebusters | John Toebes | See how cryptarithms are built, which helps you break them
!link https://toebes.com/codebusters/ | Codebusters tools by John Toebes | Free cipher and test builder
!link https://www.cryptogram.org/resource-area/cipher-types/ | American Cryptogram Association: cipher types | One page for each cipher with a worked example
!link https://www.soinc.org/events/rules-corrections | Official rules corrections | Check it the week before every tournament
