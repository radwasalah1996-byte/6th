// النجوم تنور
document.querySelectorAll('.star').forEach(star => {
  star.addEventListener('click', () => {
    star.classList.toggle('active');
  });
});

// التنقل بين الاختيارات
document.querySelectorAll('.menu button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.content').forEach(sec => sec.style.display = 'none');
    document.getElementById(btn.dataset.target).style.display = 'block';
  });
});

// القاموس
const dictionary = [
  {en:'paramedic', ar:'مسعف'}, {en:'architect', ar:'مهندس معماري'},
  {en:'water resources engineer', ar:'مهندس موارد مائية'}, {en:'mechanic', ar:'ميكانيكي'},
  {en:'tailor', ar:'ترزي (خياط ملابس)'}, {en:'delivery person', ar:'عامل توصيل طلبات'},
  {en:'street cleaner', ar:'عامل نظافة الشارع'}, {en:'traffic officer', ar:'ضابط مرور'},
  {en:'community', ar:'مجتمع'}, {en:'research', ar:'بحث علمي'}, {en:'emergency', ar:'طوارئ'},
  {en:'brave', ar:'شجاع'}, {en:'vehicles', ar:'مركبات'}, {en:'control', ar:'تحكم'},
  {en:'afraid', ar:'خائف'}, {en:'difficult', ar:'صعب'}, {en:'success', ar:'نجاح'},
  {en:'quick', ar:'سريع'}, {en:'life', ar:'حياة'}, {en:'happen', ar:'يحدث'},
  {en:'stop', ar:'يتوقف'}, {en:'need', ar:'يحتاج'}, {en:'fix', ar:'يصلح'},
  {en:'save', ar:'ينقذ/يوفر'}, {en:'cross', ar:'يعبر'}, {en:'matter', ar:'يهم/أمر'},
  {en:'information', ar:'معلومات'}, {en:'scary', ar:'مخيف'}, {en:'sudden', ar:'مفاجئ'},
  {en:'situation', ar:'موقف (حالة)'}, {en:'list', ar:'قائمة'}, {en:'packages', ar:'طرود (بريدية)'},
  {en:'conversation', ar:'محادثة'}, {en:'uniform', ar:'زي موحد'}
];

const dictTable = document.querySelector('#dictionary-table tbody');
dictionary.forEach(word => {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td>${word.en}</td><td>${word.ar}</td>`;
  dictTable.appendChild(tr);
});

// =================== راوند 1 ===================
let round1Index = 0;
const round1WordDiv = document.getElementById('round1-word');
const round1Input = document.getElementById('round1-input');
const round1Check = document.getElementById('round1-check');
const round1Feedback = document.getElementById('round1-feedback');
let countdownInterval;

function showRound1Word() {
  const word = dictionary[round1Index];
  let timeLeft = 20;
  round1WordDiv.textContent = `${word.ar} - ${word.en} (${timeLeft})`;
  round1Input.value = '';
  round1Feedback.textContent = '';

  countdownInterval = setInterval(() => {
    timeLeft--;
    round1WordDiv.textContent = `${word.ar} - ${word.en} (${timeLeft})`;
    if(timeLeft <= 0) {
      clearInterval(countdownInterval);
      round1WordDiv.textContent = '';
    }
  }, 1000);
}
showRound1Word();

round1Check.addEventListener('click', () => {
  const word = dictionary[round1Index];
  if(round1Input.value.trim().toLowerCase() === word.en.toLowerCase()) {
    round1Feedback.textContent = '✅ صح!';
    round1Feedback.style.color = 'green';
    round1Index = (round1Index + 1) % dictionary.length;
    setTimeout(showRound1Word, 1000);
  } else {
    round1Feedback.textContent = '❌ غلط حاول تاني';
    round1Feedback.style.color = 'red';
  }
});

// =================== راوند 2 ===================
let round2Index = 0;
const round2WordDiv = document.getElementById('round2-word');
const round2Input = document.getElementById('round2-input');
const round2Check = document.getElementById('round2-check');
const round2Feedback = document.getElementById('round2-feedback');

function showRound2Word() {
  const word = dictionary[round2Index];
  round2WordDiv.textContent = word.ar;
  round2Input.value = '';
  round2Feedback.textContent = '';
}
showRound2Word();

round2Check.addEventListener('click', () => {
  const word = dictionary[round2Index];
  if(round2Input.value.trim().toLowerCase() === word.en.toLowerCase()) {
    round2Feedback.textContent = '✅ صح!';
    round2Feedback.style.color = 'green';
    round2Index = (round2Index + 1) % dictionary.length;
    setTimeout(showRound2Word, 1000);
  } else {
    round2Feedback.textContent = '❌ غلط حاول تاني';
    round2Feedback.style.color = 'red';
  }
});

// =================== راوند 3 ===================
const round3Cards = document.getElementById('round3-cards');
const round3Boxes = document.getElementById('round3-boxes');
const round3Check = document.getElementById('round3-check');
const round3Feedback = document.getElementById('round3-feedback');

const round3Words = [
  {en:'travel', ar:'يسافر'}, {en:'stop', ar:'يتوقف'}, {en:'make', ar:'يصنع'}, {en:'get', ar:'يحصل'}
];

let round3Current = 0;
let round3User = [];

function loadRound3() {
  round3Cards.innerHTML = '';
  round3Boxes.innerHTML = '';
  round3Feedback.textContent = '';
  round3User = [];

  const word = round3Words[round3Current];
  const letters = word.en.split('').sort(() => Math.random()-0.5);
  letters.forEach(letter => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.textContent = letter;
    card.addEventListener('click', () => {
      round3User.push(letter);
      renderBoxes();
      card.style.visibility = 'hidden';
    });
    round3Cards.appendChild(card);
  });

  letters.forEach(() => {
    const box = document.createElement('div');
    box.classList.add('box');
    round3Boxes.appendChild(box);
  });
}

function renderBoxes() {
  round3Boxes.childNodes.forEach((box, i) => {
    box.textContent = round3User[i] || '';
  });
}

round3Check.addEventListener('click', () => {
  const word = round3Words[round3Current];
  if(round3User.join('') === word.en) {
    round3Feedback.textContent = `✅ صح! ${word.en} - ${word.ar}`;
    round3Feedback.style.color = 'green';
    round3Current = (round3Current+1) % round3Words.length;
    setTimeout(loadRound3, 1000);
  } else {
    round3Feedback.textContent = '❌ غلط حاول تاني';
    round3Feedback.style.color = 'red';
  }
});

loadRound3();

// =================== راوند 4 ===================
const verbs = [
  {en:'travel', ar:'يسافر', emoji:'✈️'}, {en:'traveled', ar:'سافر', emoji:'🛫'},
  {en:'happen', ar:'يحدث', emoji:'⚡'}, {en:'happened', ar:'حدث', emoji:'⏳'},
  {en:'stop', ar:'يتوقف', emoji:'🛑'}, {en:'stopped', ar:'توقف', emoji:'⛔'},
  {en:'need', ar:'يحتاج', emoji:'💡'}, {en:'needed', ar:'احتاج', emoji:'💭'},
  {en:'make', ar:'يعمل / يصنع', emoji:'🛠️'}, {en:'made', ar:'عمل / صنع', emoji:'✅'},
  {en:'get', ar:'يحصل على', emoji:'📥'}, {en:'got', ar:'حصل على', emoji:'📤'},
  {en:'bring', ar:'يحضر', emoji:'🎁'}, {en:'brought', ar:'أحضر', emoji:'📦'},
  {en:'drive', ar:'يقود', emoji:'🚗'}, {en:'drove', ar:'قاد', emoji:'🏎️'}
];

const verbsTable = document.querySelector('#verbs-table tbody');
verbs.forEach(v => {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td>${v.en}</td><td>${v.ar}</td><td>${v.emoji}</td>`;
  verbsTable.appendChild(tr);
});

// Fill in the blank مع زر check
const verbTestDiv = document.getElementById('verb-test');
const sentences = [
  "Yesterday, I ______ to Dubai for a short trip.",
  "Bad weather can ______ delays at the airport.",
  "He ______ late because of traffic.",
  "I always ______ my homework before dinner.",
  "She ______ a delicious cake for her friend’s birthday.",
  "We ______ some gifts from the store yesterday.",
  "I ______ some water for my little brother.",
  "The car ______ suddenly in front of us.",
  "I usually ______ up early to go to school.",
  "My dad ______ to work every day by car."
];

const wordsList = ['travel','traveled','happen','happened','stop','stopped','need','needed','make','made','get','got','bring','brought','drive','drove'];

sentences.forEach(sentence => {
  const div = document.createElement('div');
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'اكتب الكلمة هنا';
  
  const btn = document.createElement('button');
  btn.textContent = 'check';
  
  const feedback = document.createElement('span');
  feedback.style.marginLeft = '10px';
  
  btn.addEventListener('click', () => {
    const val = input.value.trim().toLowerCase();
    const correctWord = wordsList.find(w => sentence.includes(w));
    if(val === correctWord) {
      feedback.textContent = '✅ صح!';
      feedback.style.color = 'green';
    } else {
      feedback.textContent = '❌ غلط حاول تاني';
      feedback.style.color = 'red';
    }
  });
  
  div.appendChild(document.createTextNode(sentence + ' '));
  div.appendChild(input);
  div.appendChild(btn);
  div.appendChild(feedback);
  verbTestDiv.appendChild(div);
});