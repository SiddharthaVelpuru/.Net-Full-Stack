/* =====================================================================
   Student Information Management Application
   JavaScript Fundamentals - Practical Task
   Concepts: Tokens, Variables, Hoisting, Data Types, Array Methods
   Output goes to BOTH the browser console and the HTML page.
   ===================================================================== */

// ---------- Output helper: mirrors console.log() onto the web page ----------
const outputBox = typeof document !== "undefined" ? document.getElementById("output") : null;
let currentSection = null;

function section(title) {
  console.log("\n==================== " + title + " ====================");
  if (outputBox) {
    currentSection = document.createElement("section");
    const h2 = document.createElement("h2");
    h2.textContent = title;
    currentSection.appendChild(h2);
    outputBox.appendChild(currentSection);
  }
}

function show(label, value) {
  // console.log() is the main way outputs are displayed
  if (arguments.length > 1) console.log(label, value);
  else console.log(label);
  if (currentSection) {
    const p = document.createElement("p");
    let text = value;
    if (typeof value === "object" && value !== null) text = JSON.stringify(value);
    else if (typeof value === "bigint") text = value.toString() + "n";
    else if (typeof value === "symbol") text = value.toString();
    else if (value === undefined && arguments.length < 2) text = "";
    p.textContent = label + (arguments.length > 1 ? " " + text : "");
    currentSection.appendChild(p);
  }
}

/* =====================================================================
   1. JAVASCRIPT INTRODUCTION & TOKENS
   Tokens = smallest units of a program:
   identifiers, keywords, literals, operators, separators, comments
   ===================================================================== */
section("1. JavaScript Tokens");

// Single-line comment: explains code, ignored by the engine.
/* Multi-line comment:
   can span several lines. */

// KEYWORDS: reserved words with special meaning (const, let, if, function, return)
// IDENTIFIERS: names we choose (studentName, totalMarks, calculateAverage)
const studentName = "Siddhartha"; // literal: string
let totalMarks = 450;             // literal: number
const subjects = 5;               // separators: ; , ( ) { } [ ]

// OPERATORS: arithmetic (+ - * / %), comparison (>, ===), assignment (=), logical (&&)
let average = totalMarks / subjects;
let isPassed = average >= 40 && totalMarks > 0;

// LITERALS: fixed values written directly in code
const numberLiteral = 21;
const stringLiteral = "CSE (AI & ML)";
const booleanLiteral = true;
const nullLiteral = null;
const arrayLiteral = [85, 90, 78];
const objectLiteral = { name: "Ravi", roll: 101 };

show("Identifier + string literal  -> studentName:", studentName);
show("Operator (/) used            -> average:", average);
show("Logical operator (&&)        -> isPassed:", isPassed);
show("Literals                     ->", [numberLiteral, stringLiteral, booleanLiteral, nullLiteral]);
show("Array literal                ->", arrayLiteral);
show("Object literal               ->", objectLiteral);

// A function shows keywords (function, return), identifiers, separators together
function greetStudent(name) {
  return "Welcome, " + name + "!";
}
show("Function call                ->", greetStudent(studentName));

/* =====================================================================
   2. VARIABLES: var, let, const
   var   -> function scoped, can be redeclared and reassigned
   let   -> block scoped, can be reassigned, NOT redeclared in same scope
   const -> block scoped, cannot be reassigned or redeclared
   ===================================================================== */
section("2. Variables (var, let, const)");

// ---- var: redeclaration and reassignment both allowed ----
var studentCity = "Gudivada";
var studentCity = "Vijayawada"; // redeclaration allowed with var
studentCity = "Guntur";         // reassignment allowed
show("var after redeclare + reassign:", studentCity);

// ---- let: reassignment allowed, redeclaration NOT allowed ----
let studentYear = 3;
studentYear = 4; // reassignment OK
// let studentYear = 5; // SyntaxError: Identifier 'studentYear' has already been declared
show("let after reassignment:", studentYear);

// ---- const: neither allowed ----
const collegeName = "SRGEC";
// collegeName = "Other"; // TypeError: Assignment to constant variable
try {
  collegeName = "Other";
} catch (error) {
  show("const reassignment error:", error.name + " - " + error.message);
}

// const with an object: the binding is fixed, but properties can change
const studentRecord = { name: "Ravi", marks: 80 };
studentRecord.marks = 92; // allowed
show("const object property modified:", studentRecord);

// ---- Scope difference ----
if (true) {
  var varInside = "I am var (function scoped)";
  let letInside = "I am let (block scoped)";
  const constInside = "I am const (block scoped)";
}
show("var is visible outside the block:", varInside);
show("let/const outside the block:", typeof letInside + " / " + typeof constInside);

/* =====================================================================
   3. HOISTING
   Declarations are moved to the top of their scope before execution.
   ===================================================================== */
section("3. Hoisting");

// ---- Example 1: var hoisting (declaration hoisted, value is undefined) ----
show("var before declaration:", hoistedRollNo); // undefined, no error
var hoistedRollNo = 101;
show("var after declaration :", hoistedRollNo); // 101

// ---- Example 2: let hoisting (hoisted but in the Temporal Dead Zone) ----
try {
  show("let before declaration:", hoistedGrade);
} catch (error) {
  show("let before declaration error:", error.name + " - " + error.message);
}
let hoistedGrade = "A";
show("let after declaration :", hoistedGrade);

// ---- Example 3: const hoisting (same Temporal Dead Zone behaviour) ----
try {
  show("const before declaration:", hoistedCollege);
} catch (error) {
  show("const before declaration error:", error.name + " - " + error.message);
}
const hoistedCollege = "SRGEC";
show("const after declaration :", hoistedCollege);

// ---- Example 4: function declarations are fully hoisted ----
show("Function called before definition:", getStudentBranch());
function getStudentBranch() {
  return "CSE (AI & ML)";
}

/* =====================================================================
   4. DATA TYPES (checked using typeof)
   ===================================================================== */
section("4. Data Types");

const rollNumber = 23;                          // Number
const fullName = "Velpuru Siddhartha";          // String
const hasPassed = true;                         // Boolean
let pendingFees;                                // Undefined (declared, no value)
const middleName = null;                        // Null (intentionally empty)
const universityId = 9007199254740993n;         // BigInt (note the n suffix)
const uniqueId = Symbol("studentId");           // Symbol (always unique)
const studentProfile = { name: "Ravi", age: 21, branch: "CSE" }; // Object

show("Number    :", rollNumber + "  -> typeof: " + typeof rollNumber);
show("String    :", fullName + "  -> typeof: " + typeof fullName);
show("Boolean   :", hasPassed + "  -> typeof: " + typeof hasPassed);
show("Undefined :", pendingFees + "  -> typeof: " + typeof pendingFees);
show("Null      :", middleName + "  -> typeof: " + typeof middleName + " (known quirk: null reports 'object')");
show("BigInt    :", universityId.toString() + "n  -> typeof: " + typeof universityId);
show("Symbol    :", uniqueId.toString() + "  -> typeof: " + typeof uniqueId);
show("Object    :", JSON.stringify(studentProfile) + "  -> typeof: " + typeof studentProfile);

/* =====================================================================
   5. ARRAYS AND BUILT-IN FUNCTIONS
   Each example prints BEFORE and AFTER values.
   ===================================================================== */
section("5. Arrays - Student Names");

let students = [
  "Aarav", "Bhavana", "Charan", "Divya", "Eshwar",
  "Farhan", "Gayatri", "Harsha", "Indu", "Jaswanth"
];
show("Original array (10 students):", students);
show("Length:", students.length);

// ---- push(): adds element(s) to the END, returns new length ----
section("5.1 push()");
show("Before:", [...students]);
students.push("Kiran");
show("After push('Kiran'):", [...students]);

// ---- pop(): removes the LAST element, returns it ----
section("5.2 pop()");
show("Before:", [...students]);
const removedLast = students.pop();
show("Removed element:", removedLast);
show("After:", [...students]);

// ---- shift(): removes the FIRST element, returns it ----
section("5.3 shift()");
show("Before:", [...students]);
const removedFirst = students.shift();
show("Removed element:", removedFirst);
show("After:", [...students]);

// ---- unshift(): adds element(s) to the START ----
section("5.4 unshift()");
show("Before:", [...students]);
students.unshift("Aarav");
show("After unshift('Aarav'):", [...students]);

// ---- slice(): returns a COPY of a portion, original unchanged ----
section("5.5 slice()");
show("Original:", [...students]);
const topThree = students.slice(0, 3);
show("slice(0, 3):", topThree);
show("Original after slice (unchanged):", [...students]);

// ---- splice(): adds/removes elements IN PLACE ----
section("5.6 splice()");
show("Before:", [...students]);
const spliced = students.splice(2, 2, "Chaitanya", "Deepak"); // at index 2, remove 2, add 2
show("Removed by splice:", spliced);
show("After splice(2, 2, 'Chaitanya', 'Deepak'):", [...students]);

// ---- indexOf(): first index of a value, or -1 ----
section("5.7 indexOf()");
show("Index of 'Eshwar':", students.indexOf("Eshwar"));
show("Index of 'Zoya' (not present):", students.indexOf("Zoya"));

// ---- includes(): true/false ----
section("5.8 includes()");
show("includes('Harsha'):", students.includes("Harsha"));
show("includes('Zoya'):", students.includes("Zoya"));

// ---- join(): array to string ----
section("5.9 join()");
show("join(', '):", students.join(", "));
show("join(' | '):", students.join(" | "));

// ---- concat(): merges arrays into a NEW array ----
section("5.10 concat()");
const newAdmissions = ["Lahari", "Manoj"];
show("students:", [...students]);
show("newAdmissions:", newAdmissions);
const allStudents = students.concat(newAdmissions);
show("After concat:", allStudents);

// ---- reverse(): reverses IN PLACE ----
section("5.11 reverse()");
const reverseDemo = [...students]; // copy so the main array keeps its order
show("Before:", [...reverseDemo]);
reverseDemo.reverse();
show("After reverse():", reverseDemo);

// ---- sort(): sorts IN PLACE (alphabetical by default) ----
section("5.12 sort()");
const sortDemo = [...students];
show("Before:", [...sortDemo]);
sortDemo.sort();
show("After sort() A-Z:", [...sortDemo]);
const marks = [75, 9, 100, 42];
show("Numbers before:", [...marks]);
marks.sort((a, b) => a - b); // compare function needed for numbers
show("Numbers after sort((a, b) => a - b):", marks);

// ---- forEach(): runs a function for each element, returns nothing ----
section("5.13 forEach()");
students.forEach(function (name, index) {
  show("Student " + (index + 1) + ":", name);
});

// ---- map(): returns a NEW array of transformed values ----
section("5.14 map()");
show("Before:", [...students]);
const upperNames = students.map((name) => name.toUpperCase());
show("After map(toUpperCase):", upperNames);
const nameLengths = students.map((name) => name.length);
show("After map(length):", nameLengths);

// ---- filter(): returns a NEW array of elements that pass a test ----
section("5.15 filter()");
show("Before:", [...students]);
const longNames = students.filter((name) => name.length > 5);
show("Names longer than 5 letters:", longNames);
const startsWithA = students.filter((name) => name.startsWith("A"));
show("Names starting with 'A':", startsWithA);

// ---- find(): returns the FIRST matching element (or undefined) ----
section("5.16 find()");
const firstLong = students.find((name) => name.length > 6);
show("First name longer than 6 letters:", firstLong);
const notFound = students.find((name) => name === "Zoya");
show("find() when nothing matches:", notFound);

// ---- Final summary ----
section("Summary");
show("Final students array:", students);
show("Total students:", students.length);
console.log("\nAll demonstrations completed. Check the console for the full output.");
