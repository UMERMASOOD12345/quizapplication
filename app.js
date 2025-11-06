const firebaseConfig = {
    apiKey: "AIzaSyCHV92iN_fkwhP5WZnPoBG67YdZoR31id8",
    authDomain: "quiz-appplication.firebaseapp.com",
    databaseURL: "https://quiz-appplication-default-rtdb.firebaseio.com",
    projectId: "quiz-appplication",
    storageBucket: "quiz-appplication.firebasestorage.app",
    messagingSenderId: "988490456407",
    appId: "1:988490456407:web:a6cd8855a43f13dd19f212",
    measurementId: "G-P652RKEVJ4"
  };

  // Initialize Firebase
  const app = firebase.initializeApp(firebaseConfig);
var db = firebase.database();

console.log(app);



// var questions  = [
//   {
//     question: "Which of the following is used to define a block of code in JavaScript?",
//     option1: "Curly braces {}",
//     option2: "Square brackets []",
//     option3: "Parentheses ()",
//     corrAnswer: "Curly braces {}"
//   },
//   {
//     question: "Which method adds one or more elements to the end of an array?",
//     option1: "push()",
//     option2: "pop()",
//     option3: "shift()",
//     corrAnswer: "push()"
//   },
//   {
//     question: "What does DOM stand for?",
//     option1: "Document Object Model",
//     option2: "Data Object Management",
//     option3: "Digital Ordinance Model",
//     corrAnswer: "Document Object Model"
//   },
//   {
//     question: "Which operator is used to compare both value and type?",
//     option1: "==",
//     option2: "===",
//     option3: "=",
//     corrAnswer: "==="
//   },
//   {
//     question: "Which method is used to remove the last element of an array?",
//     option1: "pop()",
//     option2: "slice()",
//     option3: "splice()",
//     corrAnswer: "pop()"
//   },
//   {
//     question: "Which of the following is a looping structure in JavaScript?",
//     option1: "if-else",
//     option2: "for",
//     option3: "switch",
//     corrAnswer: "for"
//   },
//   {
//     question: "Which function is used to parse an integer from a string?",
//     option1: "parseInt()",
//     option2: "parseFloat()",
//     option3: "Number()",
//     corrAnswer: "parseInt()"
//   },
//   {
//     question: "Which event occurs when a user clicks on an HTML element?",
//     option1: "onchange",
//     option2: "onclick",
//     option3: "onmousehover",
//     corrAnswer: "onclick"
//   },
//   {
//     question: "Which built-in method returns the length of a string?",
//     option1: "len",
//     option2: "length",
//     option3: "size",
//     corrAnswer: "length"
//   },
//   {
//     question: "Which symbol is used to make comments in JavaScript?",
//     option1: "//",
//     option2: "/* */",
//     option3: "<!-- -->",
//     corrAnswer: "//"
//   }
// ];
var questions = [
  {
    question: "Who is the creator of JavaScript?",
    option1: "Brendan Eich",
    option2: "Dennis Ritchie",
    option3: "James Gosling",
    corrAnswer: "Brendan Eich"
  },
  {
    question: "What is the file extension for JavaScript files?",
    option1: ".js",
    option2: ".java",
    option3: ".jvs",
    corrAnswer: ".js"
  },
  {
    question: "What is the starting index of an array in JavaScript?",
    option1: "0",
    option2: "1",
    option3: "-1",
    corrAnswer: "0"
  },
  {
    question: "Which operator compares both value and type in JavaScript?",
    option1: "==",
    option2: "===",
    option3: "=",
    corrAnswer: "==="
  },
  {
    question: "Which method converts a value to a string in JavaScript?",
    option1: "toString()",
    option2: "Stringify()",
    option3: "convertToString()",
    corrAnswer: "toString()"
  },
  {
    question: "How do you define a function in JavaScript?",
    option1: "function myFunc() {}",
    option2: "create function myFunc() {}",
    option3: "def myFunc() {}",
    corrAnswer: "function myFunc() {}"
  },
  {
    question: "Which method removes the last element from an array?",
    option1: "pop()",
    option2: "shift()",
    option3: "slice()",
    corrAnswer: "pop()"
  },
  {
    question: "Which method is used to set a timer in JavaScript?",
    option1: "setInterval()",
    option2: "setTimeout()",
    option3: "delay()",
    corrAnswer: "setTimeout()"
  },
  {
    question: "Which event is triggered when a page has completely loaded?",
    option1: "onload",
    option2: "onstart",
    option3: "onready",
    corrAnswer: "onload"
  },
  {
    question: "What is the purpose of 'use strict' in JavaScript?",
    option1: "To enable strict mode",
    option2: "To disable debugging",
    option3: "To turn off type checking",
    corrAnswer: "To enable strict mode"
  }
];



var quesElement = document.getElementById("ques");
var option1 = document.getElementById("opt1");
var option2 = document.getElementById("opt2");
var option3 = document.getElementById("opt3");
var index = 0;
var nextBtn = document.getElementById("btn");
var score = 0;
var min = 1;
var sec = 59;


function timer() {
  var pElement = document.getElementById("time");

  pElement.innerHTML = min + ":" + sec;
  sec--;
  if (sec < 0) {
    min--;
    sec = 59;
    if (min < 0) {
      min = 1;
      sec = 59;
      nextQuestion();
    }
  }
}


setInterval(timer, 400);

function nextQuestion() {
  var allInputs = document.getElementsByTagName("input");

  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      allInputs[i].checked = false;
      var userSelectedValue = allInputs[i].value;

      var selectedOption = questions[index - 1]["option" + userSelectedValue];
     
      

      var correctAnswer = questions[index - 1]["corrAnswer"];

   

      

      if (correctAnswer === selectedOption) {
        score++;
        
      }
    }
    nextBtn.disabled = true;
     min = 1;
     sec = 59;

  }

if (index > questions.length - 1) {
  var percentage = ((score / questions.length) * 100).toFixed(2);

  var grade = "";
  if (percentage >= 90 && percentage <= 100) {
    grade = "Outstanding performance! ";
  } else if (percentage >= 80) {
    grade = " Very good work!";
  } else if (percentage >= 70) {
    grade = "Good job! ";
  } else if (percentage >= 60) {
    grade = "Needs improvement, keep trying! ";
  } else {
    grade = "Don’t give up — try again! ";
  }

  Swal.fire({
    title: "Quiz Done",
    html: `
      <b>Result:</b> ${percentage}%<br>
      <b>Grade:</b> ${grade}
    `,
    icon: "success",
    confirmButtonText: "start quiz again"

  }).then(() => {
    
    resetQuiz();
  });
}

   else {
    quesElement.innerText = "Q"+ [index +1] + ": "+questions[index].question;
    option1.innerText = questions[index].option1;
    option2.innerText = questions[index].option2;
    option3.innerText = questions[index].option3;
    index++;

    
  }


   var obj ={
    question:questions[index -2].question,
    selectedOption:selectedOption,
    correctAnswer:correctAnswer,
    score:score,
   }
   console.log(obj);

   firebase.database().ref("useranswer").push(obj)
   .then(function(response){
    console.log(response);
   })

   .catch(function(error){
    console.log(error);
    
   })
   
   
}
function resetQuiz() {
  index = 0;
  score = 0;
  userResponses = [];
  min = 1;
  sec = 59;

  nextBtn.disabled = true; 
  nextQuestion();           

}
nextQuestion();

function trigger() {
  nextBtn.disabled = false;
}