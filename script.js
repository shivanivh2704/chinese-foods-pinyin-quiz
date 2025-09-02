const allQuestions = [
  // --- Grains & Staples ---
  { question: "I want to eat rice", answer: "wǒ xiǎng chī mǐ fàn", characters: ["wǒ","xiǎng","chī","mǐ","fàn"] },
  { question: "I like eating noodles", answer: "wǒ xǐ huān chī miàn tiáo", characters: ["wǒ","xǐ","huān","chī","miàn","tiáo"] },
  { question: "Can I have a bun and dumplings?", answer: "wǒ kě yǐ yào yī gè bāo zi hé jiǎo zi ma", characters: ["wǒ","kě","yǐ","yào","yī","gè","bāo","zi","hé","jiǎo","zi","ma"] },
  { question: "I would like fried rice, thanks", answer: "wǒ xiǎng yào chǎo fàn xiè xiè", characters: ["wǒ","xiǎng","yào","chǎo","fàn","xiè","xiè"] },
  { question: "Do you have bread?", answer: "nǐ men yǒu miàn bāo ma", characters: ["nǐ","men","yǒu","miàn","bāo","ma"] },

  // --- Meat & Protein ---
  { question: "I want chicken and beef", answer: "wǒ xiǎng chī jī ròu hé niú ròu", characters: ["wǒ","xiǎng","chī","jī","ròu","hé","niú","ròu"] },
  { question: "I would like pork fried rice", answer: "wǒ xiǎng yào zhū ròu chǎo fàn", characters: ["wǒ","xiǎng","yào","zhū","ròu","chǎo","fàn"] },
  { question: "Do you have fish and shrimp?", answer: "nǐ men yǒu yú hé xiā ma", characters: ["nǐ","men","yǒu","yú","hé","xiā","ma"] },
  { question: "I like lamb, not spicy", answer: "wǒ xǐ huān yáng ròu bù jiā là", characters: ["wǒ","xǐ","huān","yáng","ròu","bù","jiā","là"] },
  { question: "I want ham and bacon", answer: "wǒ yào huǒ tuǐ hé péi gēn", characters: ["wǒ","yào","huǒ","tuǐ","hé","péi","gēn"] },

  // --- Vegetables ---
  { question: "I like vegetables", answer: "wǒ xǐ huān shū cài", characters: ["wǒ","xǐ","huān","shū","cài"] },
  { question: "Can I have tomatoes?", answer: "wǒ kě yǐ yào xī hóng shì ma", characters: ["wǒ","kě","yǐ","yào","xī","hóng","shì","ma"] },
  { question: "I want cucumber and potatoes", answer: "wǒ yào huáng guā hé tǔ dòu", characters: ["wǒ","yào","huáng","guā","hé","tǔ","dòu"] },
  { question: "I like carrots and leafy greens", answer: "wǒ xǐ huān hú luó bo hé qīng cài", characters: ["wǒ","xǐ","huān","hú","luó","bo","hé","qīng","cài"] },
  { question: "I want vegetables, please", answer: "wǒ yào shū cài qǐng", characters: ["wǒ","yào","shū","cài","qǐng"] },

  // --- Fruits ---
  { question: "I want an apple", answer: "wǒ yào píng guǒ", characters: ["wǒ","yào","píng","guǒ"] },
  { question: "I like bananas", answer: "wǒ xǐ huān xiāng jiāo", characters: ["wǒ","xǐ","huān","xiāng","jiāo"] },
  { question: "Can I have watermelon?", answer: "wǒ kě yǐ yào xī guā ma", characters: ["wǒ","kě","yǐ","yào","xī","guā","ma"] },
  { question: "I like oranges and strawberries", answer: "wǒ xǐ huān chéng zi hé cǎo méi", characters: ["wǒ","xǐ","huān","chéng","zi","hé","cǎo","méi"] },
  { question: "I want grapes, thanks", answer: "wǒ yào pú táo xiè xiè", characters: ["wǒ","yào","pú","táo","xiè","xiè"] },

  // --- Snacks ---
  { question: "I want cake", answer: "wǒ yào dàn gāo", characters: ["wǒ","yào","dàn","gāo"] },

  // --- Drinks ---
  { question: "I want water", answer: "wǒ yào shuǐ", characters: ["wǒ","yào","shuǐ"] },
  { question: "I want tea", answer: "wǒ yào chá", characters: ["wǒ","yào","chá"] },
  { question: "I want coffee", answer: "wǒ yào kā fēi", characters: ["wǒ","yào","kā","fēi"] },
  { question: "I want juice", answer: "wǒ yào guǒ zhī", characters: ["wǒ","yào","guǒ","zhī"] },
  { question: "I want milk", answer: "wǒ yào niú nǎi", characters: ["wǒ","yào","niú","nǎi"] },
  { question: "I want cola", answer: "wǒ yào kě lè", characters: ["wǒ","yào","kě","lè"] },
  { question: "I want beer", answer: "wǒ yào pí jiǔ", characters: ["wǒ","yào","pí","jiǔ"] },
  { question: "I want hot chocolate", answer: "wǒ yào rè qiǎo kè lì", characters: ["wǒ","yào","rè","qiǎo","kè","lì"] },

  // --- Asking & Polite Phrases ---
  { question: "Is this tasty?", answer: "zhè ge hǎo chī ma", characters: ["zhè","ge","hǎo","chī","ma"] },
  { question: "Too spicy!", answer: "tài là le", characters: ["tài","là","le"] },
  { question: "Not spicy, thank you", answer: "bù là xiè xiè", characters: ["bù","là","xiè","xiè"] },
  { question: "Please", answer: "qǐng", characters: ["qǐng"] },
  { question: "Thank you", answer: "xiè xiè", characters: ["xiè","xiè"] },
  { question: "You're welcome", answer: "bù kè qì", characters: ["bù","kè","qì"] },
  { question: "Can I order chicken and rice?", answer: "wǒ kě yǐ dìng jī ròu hé mǐ fàn ma", characters: ["wǒ","kě","yǐ","dìng","jī","ròu","hé","mǐ","fàn","ma"] },
  { question: "I want two cups of tea", answer: "wǒ yào liǎng bēi chá", characters: ["wǒ","yào","liǎng","bēi","chá"] },
  { question: "Please give me pork dumplings and chicken fried rice", answer: "qǐng gěi wǒ zhū ròu jiǎo zi hé jī ròu chǎo fàn", characters: ["qǐng","gěi","wǒ","zhū","ròu","jiǎo","zi","hé","jī","ròu","chǎo","fàn"] },
  { question: "Do you want tea or cola?", answer: "nǐ xiǎng hē chá hái shì kě lè", characters: ["nǐ","xiǎng","hē","chá","hái","shì","kě","lè"] },
  { question: "This roast duck is delicious", answer: "zhè ge kǎo yā hěn hǎo chī", characters: ["zhè","ge","kǎo","yā","hěn","hǎo","chī"] },
  { question: "I will have one portion, thanks", answer: "wǒ yào yī fèn xiè xiè", characters: ["wǒ","yào","yī","fèn","xiè","xiè"] }
];



let selectedQuestions = [];
let currentQuestion = 0;
let score = 0;

const dropArea = document.getElementById("dropArea");
const charactersDiv = document.getElementById("characters");
const questionText = document.getElementById("question");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("scoreDisplay");
const correctAnswerDisplay = document.getElementById("correctAnswer");
const restartBtn = document.getElementById("restartQuiz");

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function startQuiz() {
  selectedQuestions = shuffleArray(allQuestions);
  currentQuestion = 0;
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  restartBtn.style.display = "none";
  loadQuestion(currentQuestion);
}

function loadQuestion(index) {
  dropArea.innerHTML = "";
  charactersDiv.innerHTML = "";
  feedback.textContent = "";
  correctAnswerDisplay.textContent = "";

  const q = selectedQuestions[index];
  questionText.textContent = q.question;

  const shuffledChars = shuffleArray([...q.characters]);

  shuffledChars.forEach(char => {
    const el = document.createElement("div");
    el.className = "char";
    el.textContent = char;
    el.setAttribute("draggable", true);

    el.addEventListener("dragstart", dragStart);
    el.addEventListener("click", () => {
      moveToAnswerBox(char);
      el.remove();
    });

    charactersDiv.appendChild(el);
  });
}

function moveToAnswerBox(char) {
  const el = document.createElement("div");
  el.className = "char";
  el.textContent = char;
  el.setAttribute("draggable", true);
  el.addEventListener("dragstart", dragStart);
  el.addEventListener("click", () => {
    el.remove();
    const original = document.createElement("div");
    original.className = "char";
    original.textContent = char;
    original.setAttribute("draggable", true);
    original.addEventListener("dragstart", dragStart);
    original.addEventListener("click", () => {
      moveToAnswerBox(char);
      original.remove();
    });
    charactersDiv.appendChild(original);
  });
  dropArea.appendChild(el);
}

function dragStart(e) {
  e.dataTransfer.setData("text", e.target.innerText);
  e.dataTransfer.effectAllowed = "move";
}

dropArea.addEventListener("dragover", e => e.preventDefault());

dropArea.addEventListener("drop", e => {
  e.preventDefault();
  const char = e.dataTransfer.getData("text");
  const dragged = [...charactersDiv.children].find(c => c.textContent === char);
  if (dragged) dragged.remove();
  moveToAnswerBox(char);
});

function checkAnswer() {
  const userAnswer = Array.from(dropArea.querySelectorAll(".char")).map(el => el.textContent).join(" ");
  const correct = selectedQuestions[currentQuestion].answer;

  if (userAnswer === correct) {
    feedback.textContent = "✅ Correct!";
    feedback.style.color = "green";
    score++;
  } else {
    feedback.textContent = "❌ Wrong!";
    feedback.style.color = "red";
    correctAnswerDisplay.textContent = `Correct answer: ${correct}`;
  }
  scoreDisplay.textContent = `Score: ${score}`;
}

function nextQuestion() {
  if (currentQuestion < selectedQuestions.length - 1) {
    currentQuestion++;
    loadQuestion(currentQuestion);
  } else {
    questionText.textContent = "🎉 Quiz Finished!";
    charactersDiv.innerHTML = "";
    dropArea.innerHTML = "";
    feedback.textContent = `You scored ${score} out of ${selectedQuestions.length}`;
    feedback.style.color = "blue";
    correctAnswerDisplay.textContent = "";
    restartBtn.style.display = "inline-block";
  }
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();