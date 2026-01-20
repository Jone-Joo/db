// ===============================
// Database MCQs - Auto Simple Quiz
// ===============================

// ---------- QUESTIONS (50) ----------
const mcqData = [
{question:"What is a database?",options:["A programming language","A collection of related data","A hardware device","An operating system"],correctAnswer:1},
{question:"DBMS stands for:",options:["Data Base Management Software","Data Backup Management System","Database Management System","Data Business Management System"],correctAnswer:2},
{question:"Which term refers to a part of the real world represented in a database?",options:["Schema","Instance","Mini-world","Domain"],correctAnswer:2},
{question:"Which of the following is a high-level data model?",options:["Physical","Conceptual","Internal","File"],correctAnswer:1},
{question:"What does a database schema describe?",options:["Current data","Database structure","Query results","User permissions"],correctAnswer:1},
{question:"Database state is also called:",options:["Schema","Intension","Extension","Constraint"],correctAnswer:2},
{question:"Which level describes physical storage?",options:["External","Conceptual","Internal","Logical"],correctAnswer:2},
{question:"Which language defines database structure?",options:["DML","DDL","SQL","API"],correctAnswer:1},
{question:"SQL is a:",options:["Procedural","Low-level","Declarative","Assembly"],correctAnswer:2},
{question:"Which interface allows direct SQL input?",options:["Forms","Menu","Standalone query","Speech"],correctAnswer:2},

{question:"Entities are represented using:",options:["Ovals","Diamonds","Rectangles","Lines"],correctAnswer:2},
{question:"Attributes are represented using:",options:["Rectangles","Ovals","Diamonds","Lines"],correctAnswer:1},
{question:"Key attribute is shown as:",options:["Bold","Italic","Underlined","Double oval"],correctAnswer:2},
{question:"Which attribute has multiple values?",options:["Simple","Composite","Multivalued","Derived"],correctAnswer:2},
{question:"Composite attributes are:",options:["Atomic","Single","Made of sub-parts","Keys"],correctAnswer:2},
{question:"Relationship between two entities:",options:["Unary","Binary","Ternary","Recursive"],correctAnswer:1},
{question:"Relationship involving same entity:",options:["Binary","Ternary","Recursive","Weak"],correctAnswer:2},
{question:"Relationship symbol is:",options:["Oval","Rectangle","Diamond","Triangle"],correctAnswer:2},
{question:"Weak entity:",options:["Has own key","Depends on another","Optional","Multivalued"],correctAnswer:1},
{question:"Identifying relationship is for:",options:["Strong entity","Composite","Weak entity","Derived"],correctAnswer:2},

{question:"Logical data independence means:",options:["Change internal only","Change conceptual without external","Change external only","Physical change"],correctAnswer:1},
{question:"Physical data independence allows:",options:["External change","Conceptual change","Internal change","User views"],correctAnswer:2},
{question:"Which is NOT DBMS language?",options:["DDL","DML","VDL","HTML"],correctAnswer:3},
{question:"Which relationship is M:N?",options:["MANAGES","WORKS_FOR","WORKS_ON","CONTROLS"],correctAnswer:2},
{question:"Relationship attributes used with:",options:["1:1","1:N","M:N","Recursive"],correctAnswer:2},
{question:"Partial key is for:",options:["Strong","Multivalued","Weak","Derived"],correctAnswer:2},
{question:"Total participation shown by:",options:["Single line","Double line","Dashed","Arrow"],correctAnswer:1},
{question:"(1,1) participation means:",options:["Optional","At least one","Exactly one","Many"],correctAnswer:2},
{question:"Self-describing model:",options:["Relational","Hierarchical","XML","Network"],correctAnswer:2},
{question:"ER model used in:",options:["Physical","Conceptual","Implementation","Optimization"],correctAnswer:1},

{question:"Entity set represents:",options:["Schema","Attribute","Collection of entities","Relationship"],correctAnswer:2},
{question:"Minimum participation constraint:",options:["Cardinality","Degree","Participation","Attribute"],correctAnswer:2},
{question:"SUPERVISION is:",options:["Weak","Unary","Recursive","Ternary"],correctAnswer:2},
{question:"Multivalued attribute shown as:",options:["Double rectangle","Double diamond","Double oval","Dashed oval"],correctAnswer:2},
{question:"Secure architecture:",options:["Centralized","Two-tier","Three-tier","File"],correctAnswer:2},
{question:"JDBC is:",options:["Query language","DBMS","API","Schema"],correctAnswer:2},
{question:"Declarative languages focus on:",options:["How","What","Memory","Files"],correctAnswer:1},
{question:"Backup handled by:",options:["Query processor","Loader","Backup utility","Optimizer"],correctAnswer:2},
{question:"Legacy DBMS model:",options:["Relational","OO","Network","NoSQL"],correctAnswer:2},
{question:"Distributed DBMS has:",options:["One DB","One PC","Multiple DBs","No DBMS"],correctAnswer:2},

{question:"Which change updates mappings only?",options:["External","Logical","Physical","Redundancy"],correctAnswer:2},
{question:"Weak entity identified by:",options:["Full key","Partial only","Owner + partial","Relation"],correctAnswer:2},
{question:"Hardest constraint for n-ary:",options:["Attribute","Domain","Structural","Key"],correctAnswer:2},
{question:"Derived relationship is:",options:["Mandatory","Redundant","Weak","Recursive"],correctAnswer:1},
{question:"(0,n) participation means:",options:["Mandatory","Weak","Optional","Total"],correctAnswer:2},
{question:"Model for complex objects:",options:["Hierarchical","Network","Object-oriented","File"],correctAnswer:2},
{question:"Attribute depending on another:",options:["Simple","Composite","Derived","Key"],correctAnswer:2},
{question:"1:N relationship attribute moves to:",options:["Key","Weak key","N-side entity","Composite"],correctAnswer:2},
{question:"Query optimization done by:",options:["Storage","Processor","Optimizer","Transaction"],correctAnswer:2},
{question:"Document-based DBMS:",options:["Relational","Network","NoSQL","Hierarchical"],correctAnswer:2}
];

// ---------- LOGIC ----------
let current = 0;
let score = 0;
let locked = false;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultsScreen = document.getElementById("resultsScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const questionNum = document.getElementById("questionNum");
const progressFill = document.getElementById("progressFill");
const finalScore = document.getElementById("finalScore");
const scorePercentage = document.getElementById("scorePercentage");

startBtn.onclick = () => {
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    loadQuestion();
};

function loadQuestion() {
    locked = false;
    optionsContainer.innerHTML = "";
    questionText.textContent = mcqData[current].question;
    questionNum.textContent = current + 1;
    progressFill.style.width = (current / mcqData.length) * 100 + "%";

    mcqData[current].options.forEach((opt, i) => {
        const div = document.createElement("div");
        div.className = "option";
        div.innerHTML = `<span class="option-letter">${String.fromCharCode(65+i)}</span><span>${opt}</span>`;
        div.onclick = () => selectAnswer(div, i);
        optionsContainer.appendChild(div);
    });
}

function selectAnswer(el, i) {
    if (locked) return;
    locked = true;

    const correct = mcqData[current].correctAnswer;
    document.querySelectorAll(".option")[correct].classList.add("correct");

    if (i === correct) score++;
    else el.classList.add("wrong");

    setTimeout(() => {
        current++;
        current < mcqData.length ? loadQuestion() : showResults();
    }, 800);
}

function showResults() {
    quizScreen.classList.remove("active");
    resultsScreen.classList.add("active");
    finalScore.textContent = score;
    scorePercentage.textContent = Math.round((score / mcqData.length) * 100) + "%";
    progressFill.style.width = "100%";
}

restartBtn.onclick = () => location.reload();
