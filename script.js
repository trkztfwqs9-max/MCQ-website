// QUESTIONS (edit this!)
let questions = [
  {
    q: "HTML stands for?",
    options: ["Hyper Text Make Language", "Hyper Text Markup Language", "High Text Machine Language", "None"],
    correct: 1
  },
  {
    q: "Which is a programming language?",
    options: ["HTML", "Python", "CSS", "Bootstrap"],
    correct: 1
  }
];

let index = 0;
let score = 0;

function startQuiz(){
  index = 0;
  score = 0;
  document.getElementById("resultBox").classList.add("hidden");
  document.getElementById("quizBox").classList.remove("hidden");
  loadQuestion();
}

function loadQuestion(){
  let q = questions[index];

  document.getElementById("question").innerHTML = `Q${index+1}. ${q.q}`;
  
  let optionsBox = document.getElementById("options");
  optionsBox.innerHTML = "";
  optionsBox.classList.remove("disabled");

  q.options.forEach((opt,i)=>{
    let li = document.createElement("li");
    li.textContent = opt;
    li.dataset.index = i;

    li.onclick = function(){
      optionsBox.classList.add("disabled");

      if(i === q.correct){
        li.classList.add("correct");
        score++;
      } else {
        li.classList.add("wrong");
        optionsBox.children[q.correct].classList.add("correct");
      }

      setTimeout(() => {
        index++;
        if(index < questions.length) loadQuestion();
        else endQuiz();
      }, 800);
    };

    optionsBox.appendChild(li);
  });

  document.getElementById("progress").textContent = 
      `${index+1} / ${questions.length}`;
}

function endQuiz(){
  document.getElementById("quizBox").classList.add("hidden");
  document.getElementById("resultBox").classList.remove("hidden");
  document.getElementById("score").textContent = 
      `You scored ${score} out of ${questions.length}`;
}

startQuiz();