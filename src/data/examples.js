// Pre-built example programs: punch card era vs modern equivalents

const examples = [
  {
    id: 'hello',
    title: 'Hello World',
    description: 'The classic first program — printing a message to the screen.',
    punchCardCode: [
      "C     HELLO WORLD PROGRAM",
      "      WRITE(6,100)",
      "  100 FORMAT('HELLO, WORLD!')",
      "      STOP",
      "      END",
    ],
    punchCardLanguage: 'FORTRAN IV',
    modernCode: {
      python: 'print("Hello, World!")',
      javascript: 'console.log("Hello, World!");',
    },
    annotations: [
      { line: 0, note: 'Lines starting with C are comments — like // or # today' },
      { line: 1, note: 'WRITE outputs to unit 6 (the printer). Format 100 defines the text.' },
      { line: 2, note: 'FORMAT specifies exactly what to print — single quotes around text' },
      { line: 3, note: 'STOP halts the program' },
      { line: 4, note: 'END marks the physical end of the card deck' },
    ],
    funFact: 'Each line of FORTRAN was punched on its own card. A "Hello World" program was a 5-card deck!',
  },
  {
    id: 'addition',
    title: 'Simple Addition',
    description: 'Adding two numbers and printing the result.',
    punchCardCode: [
      "C     ADD TWO NUMBERS",
      "      INTEGER A, B, SUM",
      "      A = 5",
      "      B = 3",
      "      SUM = A + B",
      "      WRITE(6,200) SUM",
      "  200 FORMAT('SUM = ', I4)",
      "      STOP",
      "      END",
    ],
    punchCardLanguage: 'FORTRAN IV',
    modernCode: {
      python: `a = 5
b = 3
total = a + b
print(f"SUM = {total}")`,
      javascript: `const a = 5;
const b = 3;
const total = a + b;
console.log(\`SUM = \${total}\`);`,
    },
    annotations: [
      { line: 1, note: 'Variables had to be declared with their type — INTEGER means whole numbers' },
      { line: 4, note: 'Math looks the same! Some things never change.' },
      { line: 6, note: 'I4 means "print as an integer, 4 digits wide"' },
    ],
    funFact: 'FORTRAN columns 1-5 were for statement labels, column 6 for continuation, and 7-72 for code. Columns 73-80 were for sequence numbers in case you dropped the deck!',
  },
  {
    id: 'loop',
    title: 'Counting Loop',
    description: 'Counting from 1 to 10 using a loop.',
    punchCardCode: [
      "C     COUNT FROM 1 TO 10",
      "      DO 300 I = 1, 10",
      "      WRITE(6,300) I",
      "  300 FORMAT('COUNT: ', I3)",
      "      STOP",
      "      END",
    ],
    punchCardLanguage: 'FORTRAN IV',
    modernCode: {
      python: `for i in range(1, 11):
    print(f"COUNT: {i}")`,
      javascript: `for (let i = 1; i <= 10; i++) {
  console.log(\`COUNT: \${i}\`);
}`,
    },
    annotations: [
      { line: 1, note: 'DO loops are like for loops — "DO 300" means repeat until label 300' },
      { line: 2, note: 'This runs 10 times, with I going from 1 to 10' },
      { line: 3, note: 'Label 300 marks where the loop body ends AND defines the format' },
    ],
    funFact: 'If you dropped a deck of cards for a large program, it could take hours to re-sort them. Sequence numbers in columns 73-80 saved the day!',
  },
];

export default examples;
