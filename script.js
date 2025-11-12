function showSection(id) {
  document.querySelectorAll("section").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}


let username = "";
function signup() {
  const name = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (!name || !pass) return alert("Enter username & password!");
  localStorage.setItem(name, pass);
  alert("Signup successful! Now login.");
}

function login() {
  const name = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (localStorage.getItem(name) === pass) {
    username = name;
    document.getElementById("usernameDisplay").textContent = username;
    showSection("quizSetup");
  } else alert("Invalid login!");
}


let score = 0, currentIndex = 0, shuffledQuestions = [];


function startQuiz() {
  const lang = document.getElementById("languageSelect").value;
  if (!lang) return alert("Select a language!");
  shuffledQuestions = shuffleArray(questions[lang]);
  score = 0;
  currentIndex = 0;
  showSection("quizSection");
  showQuestion();
}


function showQuestion() {
  const q = shuffledQuestions[currentIndex];
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("nextBtn");
  const progressEl = document.getElementById("progress");

  questionEl.textContent = q.q;
  optionsEl.innerHTML = "";
  nextBtn.classList.add("hidden");

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      if (opt === q.answer) {
        btn.style.backgroundColor = "green";
        score++;
      } else btn.style.backgroundColor = "red";
      document.getElementById("scoreDisplay").textContent = `Score: ${score}`;
      nextBtn.classList.remove("hidden");
    };
    optionsEl.appendChild(btn);
  });

  progressEl.textContent = `Question ${currentIndex + 1} of ${shuffledQuestions.length}`;
}


document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < shuffledQuestions.length) showQuestion();
  else {
    document.getElementById("question").textContent = `🎉 Quiz complete! Final score: ${score}/${shuffledQuestions.length}`;
    document.getElementById("options").innerHTML = "";
    document.getElementById("nextBtn").classList.add("hidden");
    document.getElementById("progress").textContent = "";
  }
});


function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}


function submitFeedback() {
  const msg = document.getElementById("feedbackText").value;
  if (msg.trim() === "") return alert("Please enter feedback!");
  document.getElementById("feedbackMsg").textContent = "✅ Thank you for your feedback!";
  document.getElementById("feedbackText").value = "";
}



const questions = {
  python: [
    { q: "Who developed Python?", options: ["Guido van Rossum", "Dennis Ritchie", "James Gosling", "Elon Musk"], answer: "Guido van Rossum" },
    { q: "What symbol is used for comments?", options: ["//", "#", "/* */", "<!--"], answer: "#" },
    { q: "Which keyword defines a function?", options: ["define", "def", "func", "lambda"], answer: "def" },
    { q: "Python is which type of language?", options: ["Compiled", "Interpreted", "Assembly", "Machine"], answer: "Interpreted" },
    { q: "Which function is used to get input?", options: ["scan()", "input()", "read()", "get()"], answer: "input()" },
    { q: "What data type is [1,2,3]?", options: ["list", "tuple", "set", "dict"], answer: "list" },
    { q: "Which keyword is used for loops?", options: ["repeat", "loop", "for", "iterate"], answer: "for" },
    { q: "How do you print in Python?", options: ["print()", "echo", "display()", "write()"], answer: "print()" },
    { q: "Which of these is immutable?", options: ["list", "tuple", "dict", "set"], answer: "tuple" },
    { q: "What is used to handle exceptions?", options: ["try-except", "if-else", "switch", "goto"], answer: "try-except" },
    { q: "Keyword to import module?", options: ["include", "require", "import", "use"], answer: "import" },
    { q: "Which operator is used for power?", options: ["^", "**", "%", "//"], answer: "**" },
    { q: "How to define a class?", options: ["function", "class", "object", "method"], answer: "class" },
    { q: "To stop loop use?", options: ["exit", "stop", "break", "return"], answer: "break" },
    { q: "What is the output of bool(0)?", options: ["True", "False", "None", "Error"], answer: "False" },
    { q: "Python file extension?", options: [".py", ".java", ".c", ".exe"], answer: ".py" },
    { q: "Which function gives length?", options: ["size()", "len()", "count()", "num()"], answer: "len()" },
    { q: "To get type of variable?", options: ["var()", "type()", "data()", "get()"], answer: "type()" },
    { q: "To convert string to int?", options: ["int()", "str()", "float()", "eval()"], answer: "int()" },
    { q: "To repeat string 'Hi'*3 gives?", options: ["Hi3", "HiHiHi", "Error", "Hi*3"], answer: "HiHiHi" },
    { q: "Which library for math?", options: ["numpy", "math", "os", "sys"], answer: "math" },
    { q: "Keyword for inheritance?", options: ["inherits", "extends", "class", "super"], answer: "super" },
    { q: "List indexing starts from?", options: ["1", "0", "-1", "None"], answer: "0" },
    { q: "To read a file use?", options: ["read()", "open()", "file()", "load()"], answer: "open()" },
    { q: "To find max number?", options: ["max()", "maximum()", "big()", "largest()"], answer: "max()" },
    { q: "Default data type of input()", options: ["int", "float", "str", "bool"], answer: "str" },
    { q: "Loop with condition only?", options: ["for", "while", "do", "loop"], answer: "while" },
    { q: "Which library is for arrays?", options: ["pandas", "numpy", "math", "os"], answer: "numpy" },
    { q: "Python is case sensitive?", options: ["Yes", "No"], answer: "Yes" },
    { q: "Keyword to exit program?", options: ["stop", "break", "exit", "end"], answer: "exit" }
  ],

  c: [
    { q: "Who developed C language?", options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Ken Thompson"], answer: "Dennis Ritchie" },
    { q: "File extension of C?", options: [".cpp", ".py", ".c", ".java"], answer: ".c" },
    { q: "Which header for printf?", options: ["stdio.h", "conio.h", "math.h", "string.h"], answer: "stdio.h" },
    { q: "Main function syntax?", options: ["main()", "int main()", "void main()", "main(void)"], answer: "int main()" },
    { q: "Which symbol ends statement?", options: [".", ":", ";", ","], answer: ";" },
    { q: "Which keyword defines variable?", options: ["int", "var", "define", "num"], answer: "int" },
    { q: "What is scanf used for?", options: ["Input", "Output", "Loop", "None"], answer: "Input" },
    { q: "Which loop executes at least once?", options: ["for", "while", "do-while", "none"], answer: "do-while" },
    { q: "To include header file?", options: ["import", "include", "#include", "add"], answer: "#include" },
    { q: "C is which type language?", options: ["Object Oriented", "Procedural", "Markup", "Functional"], answer: "Procedural" },
    { q: "Array index starts at?", options: ["1", "0", "-1", "None"], answer: "0" },
    { q: "To print integer use?", options: ["%s", "%d", "%f", "%c"], answer: "%d" },
    { q: "Pointer stores?", options: ["Value", "Address", "Character", "None"], answer: "Address" },
    { q: "To allocate memory dynamically?", options: ["malloc", "alloc", "memalloc", "new"], answer: "malloc" },
    { q: "Keyword to free memory?", options: ["delete", "free", "remove", "clear"], answer: "free" },
    { q: "What is sizeof(int)?", options: ["2", "4", "8", "Depends"], answer: "Depends" },
    { q: "C supports recursion?", options: ["Yes", "No"], answer: "Yes" },
    { q: "To terminate loop early?", options: ["stop", "exit", "break", "halt"], answer: "break" },
    { q: "To skip iteration?", options: ["skip", "continue", "pass", "jump"], answer: "continue" },
    { q: "Which operator for equality?", options: ["=", "==", "!=", "==="], answer: "==" },
    { q: "What is pointer symbol?", options: ["@", "&", "*", "#"], answer: "*" },
    { q: "Which keyword defines constant?", options: ["define", "const", "constant", "final"], answer: "const" },
    { q: "Which function ends program?", options: ["stop()", "exit()", "end()", "close()"], answer: "exit()" },
    { q: "Which operator gives remainder?", options: ["/", "%", "*", "-"], answer: "%" },
    { q: "Keyword for structure?", options: ["struct", "class", "record", "object"], answer: "struct" },
    { q: "String ends with?", options: ["\\0", "\\n", "EOF", "space"], answer: "\\0" },
    { q: "Which function compares strings?", options: ["strcmp()", "strcomp()", "compare()", "equals()"], answer: "strcmp()" },
    { q: "Header for math functions?", options: ["math.h", "stdlib.h", "stdio.h", "ctype.h"], answer: "math.h" },
    { q: "Which symbol for preprocessor?", options: ["$", "#", "&", "%"], answer: "#" },
    { q: "C language invented at?", options: ["Bell Labs", "MIT", "Microsoft", "Google"], answer: "Bell Labs" }
  ],

  java: [
    { q: "Who developed Java?", options: ["James Gosling", "Dennis Ritchie", "Guido van Rossum", "Bjarne Stroustrup"], answer: "James Gosling" },
    { q: "Extension of Java file?", options: [".class", ".java", ".js", ".jar"], answer: ".java" },
    { q: "JVM stands for?", options: ["Java Virtual Machine", "Java Variable Memory", "Just VM", "None"], answer: "Java Virtual Machine" },
    { q: "Which keyword inherits a class?", options: ["this", "extends", "super", "inherits"], answer: "extends" },
    { q: "Java supports OOP?", options: ["Yes", "No"], answer: "Yes" },
    { q: "Main method syntax?", options: ["public static void main()", "void main()", "main()", "start()"], answer: "public static void main()" },
    { q: "To print in Java?", options: ["System.out.println()", "print()", "cout", "printf"], answer: "System.out.println()" },
    { q: "Which keyword for superclass?", options: ["this", "super", "parent", "extends"], answer: "super" },
    { q: "To define class?", options: ["object", "class", "def", "new"], answer: "class" },
    { q: "Package keyword?", options: ["package", "import", "namespace", "module"], answer: "package" },
    { q: "To import a library?", options: ["#include", "require", "import", "load"], answer: "import" },
    { q: "To create object?", options: ["make", "create", "new", "object"], answer: "new" },
    { q: "Default value of int?", options: ["0", "1", "null", "undefined"], answer: "0" },
    { q: "Which collection allows duplicates?", options: ["Set", "Map", "List", "None"], answer: "List" },
    { q: "Parent class of all classes?", options: ["Object", "Main", "Base", "Root"], answer: "Object" },
    { q: "Exception handling keyword?", options: ["try-catch", "error", "handle", "debug"], answer: "try-catch" },
    { q: "To read input?", options: ["Scanner", "cin", "Input", "Read"], answer: "Scanner" },
    { q: "Java compiler name?", options: ["javac", "java", "jvm", "jre"], answer: "javac" },
    { q: "Which converts bytecode to machine code?", options: ["JVM", "JRE", "JDK", "Compiler"], answer: "JVM" },
    { q: "Method overloading means?", options: ["Same name diff params", "Same class", "Different return type", "None"], answer: "Same name diff params" },
    { q: "Inheritance in Java?", options: ["extends", "super", "inherit", "None"], answer: "extends" },
    { q: "Interface keyword?", options: ["interface", "implements", "abstract", "None"], answer: "interface" },
    { q: "To implement interface?", options: ["extend", "implement", "inherit", "super"], answer: "implement" },
    { q: "Java platform independent?", options: ["Yes", "No"], answer: "Yes" },
    { q: "Access specifiers?", options: ["public, private, protected", "only public", "none"], answer: "public, private, protected" },
    { q: "Wrapper for int?", options: ["Integer", "Int", "Number", "Float"], answer: "Integer" },
    { q: "Java supports multiple inheritance?", options: ["No", "Yes"], answer: "No" },
    { q: "Method overriding used in?", options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], answer: "Polymorphism" },
    { q: "Keyword for constants?", options: ["final", "const", "define", "static"], answer: "final" },
    { q: "String is mutable?", options: ["No", "Yes"], answer: "No" }
  ]
};
