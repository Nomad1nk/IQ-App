let selectedCoffees = 1;
let supportMessage = "";

function supportCoffee(count) {
    selectedCoffees = count;
    const buttons = document.querySelectorAll('.coffee-btn');
    buttons.forEach(btn => btn.style.background = 'rgba(255, 255, 255, 0.1)');
    event.target.style.background = 'rgba(76, 175, 80, 0.3)';
}

function submitSupport() {
    supportMessage = document.getElementById('supportMessage').value;
    const amount = selectedCoffees * 5;
    
    // Here you would typically integrate with a payment processor like PayPal or Stripe
    // For this example, we'll just show the thank you message
    
    document.querySelector('.support-card').classList.add('hidden');
    const thankYouCard = document.getElementById('thankYouCard');
    thankYouCard.classList.remove('hidden');
    
    const supportDetails = document.getElementById('supportDetails');
    supportDetails.innerHTML = `
        You're supporting me with ${selectedCoffees} coffee${selectedCoffees > 1 ? 's' : ''}!<br>
        Total: $${amount}<br>
        ${supportMessage ? `<br>"${supportMessage}"` : ''}
    `;
    
    // Update Facebook share button URL with support details
    const shareButton = document.querySelector('.fb-share-button');
    const shareUrl = `https://your-domain.com/thanks?coffees=${selectedCoffees}&message=${encodeURIComponent(supportMessage)}`;
    shareButton.setAttribute('data-href', shareUrl);
    FB.XFBML.parse(); // Refresh Facebook button
}


const QUESTIONS = [
  { q: 'What is the next: 2, 6, 12, 20, ?', a: ['30', '32', '36', '40'], correct: '30', diff: 'veryhard', weight: 5 },
  { q: 'sqrt(81) = ?', a: ['7', '8', '9', '10'], correct: '9', diff: 'hard', weight: 3 },
  { q: 'Integral of x dx = ?', a: ['x', 'x^2/2', '2x', 'x^2'], correct: 'x^2/2', diff: 'veryhard', weight: 5 },
{
    q: "Choose the word most opposite in meaning to 'Obsequious'.",
    a: ["Arrogant", "Independent", "Submissive", "Polite"],
    correct: "Independent",
    weight: 3,
    diff: "hard"
  },
  {
    q: "Which pair of words best expresses a relationship similar to 'Seed : Tree'?",
    a: ["Egg : Bird", "Metal : Machine", "Cloud : Rain", "Child : Parent"], correct: "Egg : Bird", weight: 3, diff: "hard"
  },
   {
    q: "Sequence: 2, 3, 7, 42, 1806, ?",
    a: ["720", "362880", "3263442", "1810"],
    correct: "3263442",
    weight: 3,
    diff: "hard"
  },
  {
    q: "Solve for x: 1 / (2 + 1 / (2 + 1 / (2 + x))) = 1/5",
    a: ["x = 2", "x = -3", "x = 0", "x = 1"],
    correct: "x = -3",
    weight: 3,
    diff: "hard"
  },
  {
    q: "The product of two siblings’ ages is 288. The older is 6 years older. Find the younger's approximate age.",
    a: ["14.23", "15", "12", "10"],
    correct: "14.23",
    weight: 3,
    diff: "hard"
  },
  {
    q: "A circle has radius 10. A chord is 6 units from the center. What is the chord length?",
    a: ["12", "16", "14", "18"],
    correct: "16",
    weight: 3,
    diff: "hard"
  },
  {
    q: "Solve 3^(2x - 1) = 81.",
    a: ["x = 3", "x = 14", "x = 4", "x = 2"],
    correct: "x = 14",
    weight: 3,
    diff: "hard"
  },
  {
    q: "Find all three-digit numbers equal to 7 × (sum of their digits).",
    a: ["105", "189", "None", "147"],
    correct: "None",
    weight: 3,
    diff: "hard"
  },
  {
    q: "Find the smallest positive integer n such that n ≡ 2 (mod 3), n ≡ 3 (mod 4), and n ≡ 4 (mod 5).",
    a: ["59", "60", "29", "39"],
    correct: "59",
    weight: 3,
    diff: "hard"
  },
  {
    q: "Find distinct positive integers x and y such that x^y = y^x.",
    a: ["(3,5)", "(2,4)", "(5,2)", "(4,2)"],
    correct: "(2,4)",
    weight: 3,
    diff: "hard"
  }
];

let questions = [];
let index = 0;
let score = 0;
let totalWeight = 0;

let questionEl = document.getElementById('question');
let choicesEl = document.getElementById('choices');
let nextBtn = document.getElementById('nextBtn');
let setup = document.getElementById('setup');
let result = document.getElementById('result');
let quiz = document.getElementById('quiz');
let progressBar = document.getElementById('progressBar');
let scoreText = document.getElementById('scoreText');

function startTest(){
questions = shuffle(QUESTIONS);
index = 0; score = 0; totalWeight = questions.reduce((s,q)=>s+q.weight,0);
setup.classList.add('hidden');
result.classList.add('hidden');
quiz.classList.remove('hidden');
showQuestion();
updateProgress();
}

function shuffle(arr) {
  return arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
}

function showQuestion(){
if(index >= questions.length) {
  showResult();
  return;
}
const q = questions[index];
questionEl.textContent = q.q;
choicesEl.innerHTML = '';
q.a.forEach(choice => {
const btn = document.createElement('button');
btn.textContent = choice;
btn.className = 'choice-btn';
btn.onclick = () => selectAnswer(btn, q);
choicesEl.appendChild(btn);
});
}

function selectAnswer(btn, q){
const selected = btn.textContent;
const buttons = choicesEl.querySelectorAll('button');
buttons.forEach(b=>{
b.disabled = true;
if(b.textContent === q.correct) b.style.background = '#2cb67d';
else if(b.textContent === selected && selected!==q.correct) b.style.background = '#ef4565';
});
if(selected===q.correct) score += q.weight;
setTimeout(() => {
  index++;
  showQuestion();
  updateProgress();
}, 900);
}


function updateProgress(){
const progress = (index / questions.length) * 100;
progressBar.style.width = progress + '%';
}


function showResult(){
quiz.classList.add('hidden');
result.classList.remove('hidden');
const percent = (score / totalWeight) * 100;
const iqEstimate = 80 + Math.round(percent * 0.9);
let level = iqEstimate > 130 ? 'Genius' : iqEstimate > 110 ? 'Above Average' : iqEstimate > 90 ? 'Average' : 'Below Average';
const resultText = `Weighted Score: ${score}/${totalWeight}\nEstimated IQ: ${iqEstimate}\nLevel: ${level}`;
scoreText.innerHTML = `<img src='https://cdn.buymeacoffee.com/assets/img/home-page/coffee-cup.svg' style='width:60px;margin-bottom:8px;'><br>${resultText.replace(/\n/g,'<br>')}`;

// Facebook share button for result
const fbShareDiv = document.getElementById('fb-share-result');
const shareUrl = `https://www.buymeacoffee.com/nomad1nk?iq=${iqEstimate}&level=${encodeURIComponent(level)}`;
const shareQuote = `I scored ${iqEstimate} (${level}) on this IQ test!`;
fbShareDiv.innerHTML = `<div class='fb-share-button' data-href='${shareUrl}' data-layout='button' data-size='large' data-quote='${shareQuote}'></div>`;
if(window.FB) FB.XFBML.parse();
progressBar.style.width = '100%';
}


function restart(){
setup.classList.remove('hidden');
quiz.classList.add('hidden');
result.classList.add('hidden');
progressBar.style.width = '0%';
}