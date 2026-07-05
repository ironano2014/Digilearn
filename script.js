// === USERNAME & PROFILE MANAGEMENT ===
function setUsername() {
  const input = document.getElementById('usernameInput');
  const username = input.value.trim();
  
  if (!username) {
    alert('Please enter your name to continue!');
    return;
  }
  
  localStorage.setItem('digilearnUsername', username);
  localStorage.setItem('digilearnStars', localStorage.getItem('digilearnStars') || '0');
  
  document.getElementById('usernameSection').style.display = 'none';
  document.getElementById('userGreeting').style.display = 'block';
  document.getElementById('userWelcomeName').textContent = username;
  updateWelcomeStarCount();
  
  input.value = '';
}

function loadUsername() {
  const username = localStorage.getItem('digilearnUsername');
  
  const usernameSection = document.getElementById('usernameSection');
  const userGreeting = document.getElementById('userGreeting');
  
  if (!username) {
    if (usernameSection) usernameSection.style.display = 'block';
    if (userGreeting) userGreeting.style.display = 'none';
  } else {
    if (usernameSection) usernameSection.style.display = 'none';
    if (userGreeting) userGreeting.style.display = 'block';
    const nameEl = document.getElementById('userWelcomeName');
    if (nameEl) nameEl.textContent = username;
  }
  
  // Update sidebar with username
  if (document.getElementById('studentName')) {
    const studentDisplay = document.getElementById('studentName');
    studentDisplay.textContent = username || 'Guest Learner';
  }
  
  updateStarDisplay();
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('digilearnTheme', theme);
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

function initThemeToggle() {
  const savedTheme = localStorage.getItem('digilearnTheme') || 'light';
  setTheme(savedTheme);
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
}

function updateStarDisplay() {
  const stars = parseInt(localStorage.getItem('digilearnStars') || '0');
  const starElement = document.getElementById('starCount');
  if (starElement) {
    starElement.textContent = '⭐ ' + stars;
  }
  updateWelcomeStarCount();
}

function updateWelcomeStarCount() {
  const stars = localStorage.getItem('digilearnStars') || '0';
  const welcomeStarCount = document.getElementById('welcomeStarCount');
  if (welcomeStarCount) {
    welcomeStarCount.textContent = stars;
  }
}

function addStars(amount = 10) {
  const currentStars = parseInt(localStorage.getItem('digilearnStars') || '0');
  const newStars = currentStars + amount;
  localStorage.setItem('digilearnStars', newStars);
  updateStarDisplay();
  showStarReward();
}

function showStarReward() {
  const reward = document.getElementById('starReward');
  if (reward) {
    reward.style.display = 'block';
    setTimeout(() => {
      reward.style.animation = 'slideIn 0s';
    }, 100);
  }
}

function closeStar() {
  const reward = document.getElementById('starReward');
  if (reward) {
    reward.style.display = 'none';
  }
}

// === LESSON DATA ===
const lessons = [
  {
    id: 'english-reading',
    subject: 'English',
    title: 'Reading Comprehension',
    icon: '📖',
    description: 'HBC: Reading comprehension using local stories and contexts to build vocabulary and understanding.',
    difficulty: 'Beginner'
  },
  {
    id: 'english-grammar',
    subject: 'English',
    title: 'Grammar & Vocabulary',
    icon: '✍️',
    description: 'HBC: Grammar & vocabulary taught through local proverbs, songs and classroom dialogues.',
    difficulty: 'Beginner'
  },
  {
    id: 'maths-counting',
    subject: 'Maths',
    title: 'Counting & Numbers',
    icon: '🔢',
    description: 'HBC: Counting and number sense using local examples (animals, crops, trading).',
    difficulty: 'Beginner'
  },
  {
    id: 'maths-addition',
    subject: 'Maths',
    title: 'Addition & Subtraction',
    icon: '➕',
    description: 'HBC: Addition and subtraction problems framed around everyday village tasks and markets.',
    difficulty: 'Beginner'
  },
  {
    id: 'maths-shapes',
    subject: 'Maths',
    title: 'Shapes & Patterns',
    icon: '⬛',
    description: 'Explore geometric shapes and identify patterns.',
    difficulty: 'Intermediate'
  },
  {
    id: 'science-plants',
    subject: 'Science',
    title: 'Plants & Growth',
    icon: '🌱',
    description: 'Learn how plants grow, what they need, and why they matter.',
    difficulty: 'Beginner'
  },
  {
    id: 'science-machines',
    subject: 'Science',
    title: 'Simple Machines',
    icon: '⚙️',
    description: 'Discover how simple machines work and their everyday uses.',
    difficulty: 'Intermediate'
  },
  {
    id: 'shona-tsumo',
    subject: 'Shona',
    title: 'Tsumo (Proverbs)',
    icon: '💬',
    description: 'HBC: Understand traditional Shona proverbs, their cultural context and life lessons.',
    difficulty: 'Intermediate'
  },
  {
    id: 'shona-madimikira',
    subject: 'Shona',
    title: 'Madimikira (Idioms)',
    icon: '🗣️',
    description: 'HBC: Learn common Shona idioms and how they relate to local customs and storytelling.',
    difficulty: 'Intermediate'
  },
  {
    id: 'social-community',
    subject: 'Social Studies',
    title: 'Our Community',
    icon: '🏘️',
    description: 'Learn about community life, roles and responsibilities.',
    difficulty: 'Beginner'
  },
  {
    id: 'social-history',
    subject: 'Social Studies',
    title: 'Local History',
    icon: '📜',
    description: 'Explore the history and heritage of our local area.',
    difficulty: 'Beginner'
  },
  {
    id: 'pearts-movement',
    subject: 'PE & Arts',
    title: 'Physical Activities',
    icon: '🏃',
    description: 'Discover fun movement games and sports skills.',
    difficulty: 'Beginner'
  },
  {
    id: 'pearts-art',
    subject: 'PE & Arts',
    title: 'Drawing & Colour',
    icon: '🎨',
    description: 'Express creativity through drawing, painting, and design.',
    difficulty: 'Beginner'
  }
];

// === RENDER LESSONS IN GRID ===
function renderLessonGrid() {
  const grid = document.getElementById('lessonGrid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  lessons.forEach(lesson => {
    const lessonBox = document.createElement('div');
    lessonBox.className = 'lesson-box';
    lessonBox.innerHTML = `
      <div class="lesson-header">
        <div class="lesson-icon">${lesson.icon}</div>
        <h3>${lesson.title}</h3>
        <p style="margin:0.5rem 0 0;font-size:0.85rem;opacity:0.9;">${lesson.subject}</p>
      </div>
      <div class="lesson-body">
        <p class="lesson-meta">📚 ${lesson.difficulty}</p>
        <p class="lesson-description">${lesson.description}</p>
        <div class="lesson-actions">
          <button class="btn primary" onclick="completeLesson('${lesson.id}')">Start Lesson</button>
          <button class="btn secondary" onclick="viewLessonDetails('${lesson.id}')">Learn More</button>
        </div>
      </div>
    `;
    grid.appendChild(lessonBox);
  });
}

function completeLesson(lessonId) {
  const lesson = lessons.find(l => l.id === lessonId);
  if (lesson) {
    alert(`Great work! You've completed "${lesson.title}"!\n\nYou earned 10 stars! 🌟`);
    addStars(10);
  }
}

function viewLessonDetails(lessonId) {
  const lesson = lessons.find(l => l.id === lessonId);
  if (lesson) {
    alert(`${lesson.icon} ${lesson.title}\n\n${lesson.description}\n\nDifficulty: ${lesson.difficulty}\n\nClick "Start Lesson" to begin this lesson and earn stars!`);
  }
}

const data = {
  subjects: [
    {
      id: 'shona',
      name: 'Shona',
      meta: 'HBC: Tsumo, Madimikira, Nyaudzosingwi, Poetry',
      topics: [
        { id: 'tsumo', title: 'Tsumo (Proverbs)', language: 'sn' },
        { id: 'madimikira', title: 'Madimikira (Idioms)', language: 'sn' },
        { id: 'nyaudzosingwi', title: 'Nyaudzosingwi (Laments/Traditional songs)', language: 'sn' },
        { id: 'reading', title: 'Reading Comprehension (Shona)', language: 'sn' }
      ]
    },
    {
      id: 'english', name: 'English', meta: 'HBC: Reading, Grammar, Writing (local texts)',
      topics: [
        { id: 'comprehension', title: 'Reading Comprehension' },
        { id: 'grammar', title: 'Grammar & Vocabulary' },
        { id: 'writing', title: 'Creative Writing' }
      ]
    },
    { id: 'maths', name: 'Maths', meta: 'HBC: Numbers and Operations',
      topics: [
        { id: 'counting', title: 'Counting & Number Sense' },
        { id: 'addition', title: 'Addition & Subtraction' },
        { id: 'shapes', title: 'Shapes & Patterns' }
      ]
    },
    { id: 'social', name: 'Social Science', meta: 'HBC: Local Community & Environment',
      topics: [
        { id: 'community', title: 'Our Community' },
        { id: 'history', title: 'Local History' }
      ]
    },
    { id: 'pearts', name: 'PE & Arts', meta: 'HBC: Movement, Drawing, Music',
      topics: [
        { id: 'movement', title: 'Physical Activities' },
        { id: 'art', title: 'Drawing & Colour' }
      ]
    },
    { id: 'science', name: 'Science & Tech', meta: 'HBC: Plants, Animals, Simple Machines',
      topics: [
        { id: 'plants', title: 'Plants & Growth' },
        { id: 'machines', title: 'Simple Machines' }
      ]
    }
  ]
}

function makeQuestion(subjectId, topicId, index){
  // Simple generator of sample questions; real content should be expanded from HBC textbooks.
  const num = index + 1
  if(subjectId === 'maths'){
    return `Q${num}. Solve: ${num} + ${index + 2} = ____`;
  }
  if(subjectId === 'shona'){
    const qmap = {
      tsumo: [`Tsumo: Tsanangura tsumo inoti "Gudo guru peta muswe."`,'Nyora tsumo imwe ine kudzidzisa vana.','Nyorai mutsara unoshandisa tsumo.','Rondedzera zvinorehwa netsumo yemhuri.','Cherechedza mashoko maviri anowanzoshandiswa mutsumo.','Sanganisa tsumo nechiito chezuva nezuva.','Nyora tsumo ine chirevo cheushamwari.','Nyora tsumo inorumbidza basa rakanaka.','Nyorazve tsumo iri muchidimbu.','Tsanangura tsumo kuti mwana apindure.'],
      madimikira: [`Madimikira: Tsanangura madimikira anotevera: "Kutakura muto wemusoro."`,'Nyora madimikira maviri anobva kumusha.','Gadzira chirevo chinoshanda uchishandisa madimikira.','Nyorai mutsara uchishandisa madimikira.','Tsanangura madimikira ine chekuita nerudo.','Enda uone madimikira anoratidza kusimba.','Nyora zvirevo 3 zvine madimikira.','Dudziro yemadimikira aripo.','Shandurai madimikira kuChirungu.','Shandisai madimikira mutsananguro pfupi.'],
      nyaudzosingwi: [`Nyaudzosingwi: Nyora rwiyo rwekurangarira rwevana.`,'Tsanangura chinangwa chenyaudzosingwi.','Nyora mimwe mitsetse yenyaudzosingwi.','Rondedzera manzwi anonyanya kushandiswa.','Nyora mutsara une rudo rwenyaudzosingwi.','Shandurai chirevo chenyaya yenyaudzosingwi.','Nyora mashoko anokurudzira vana.','Tsanangura nhoroondo pfupi yenyaya iyi.','Gadzira mubvunzo wemwana pamusoro penyaya.','Sanganisa nyaudzosingwi muhurukuro dzechikoro.'],
      reading: [`Verenga chidimbu chipfupi ugozopindura mibvunzo:`,'Tsanangura pfungwa huru yenyaya.','Nyora mazwi matatu asiri akajairika munyaya.','Nyorazve mutsara uchipfupisa.','Nyorai mibvunzo miviri kubva munyaya.','Ratidza manzwiro evatambi.','Sanganisa chiito chimwe kubva munyaya nemutauro.','Nyora chikonzero chemusoro wenyaya.','Gadzirisa mutsara une chikanganiso.','Nyora chinhu chinonakidza pamusoro penyaya.']
    }
    const list = qmap[topicId] || qmap['reading']
    return `Q${num}. ${list[index % list.length]}`
  }
  // default for others
  const defaults = [
    `Q${num}. Write one short answer about ${topicId}.`,
    `Q${num}. Draw or describe an example related to ${topicId}.`,
    `Q${num}. List two important facts about ${topicId}.`,
    `Q${num}. Explain why ${topicId} is important.`
  ]
  return defaults[index % defaults.length]
}

function renderSubjects(){
  const grid = document.getElementById('subjectGrid')
  if(!grid) return
  grid.innerHTML = ''
  data.subjects.forEach(sub =>{
    const card = document.createElement('div')
    card.className = 'subject-card'
    card.innerHTML = `
      <div style="display:flex;align-items:center">
        <div class="subject-icon">${iconFor(sub.id)}</div>
        <div>
          <h3>${sub.name}</h3>
          <div class="subject-meta">${sub.meta}</div>
        </div>
      </div>
      <div class="topic-list">
        ${sub.topics.map(t=>`<div class="topic"><div>${t.title}</div><div><a class="btn" href="papers/${sub.id}-${t.id}.html" target="_blank">Open Page</a> <button class="btn open-paper" data-sub="${sub.id}" data-topic="${t.id}">Open Paper</button></div></div>`).join('')}
      </div>
    `
    grid.appendChild(card)
  })
}

function bindHomeButtons(){
  const homeButtons = [
    ['openGeneralPaper1', openGeneralPaper1],
    ['openGeneralPaper2', openGeneralPaper2],
    ['openRandomQuiz', startRandomQuiz],
    ['downloadFullG1', downloadFullPaper1],
    ['downloadFullG2', downloadFullPaper2],
    ['closeModal', closeModal],
    ['closeMedia', closeMedia],
    ['downloadPaper', downloadPaper],
    ['printPaper', printPaper]
  ]
  homeButtons.forEach(([id, fn]) => {
    const button = document.getElementById(id)
    if(button) button.addEventListener('click', fn)
  })

  document.querySelectorAll('.play-cartoon').forEach(btn => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-video')
      if(url) openMedia(url)
    })
  })
  document.querySelectorAll('.start-practice').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = btn.getAttribute('data-sub')
      startSubjectPractice(sub)
    })
  })
  document.querySelectorAll('.start-paper1').forEach(btn => {
    btn.addEventListener('click', openGeneralPaper1)
  })
  document.querySelectorAll('.start-paper2').forEach(btn => {
    btn.addEventListener('click', openGeneralPaper2)
  })
  document.querySelectorAll('.open-paper').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = btn.getAttribute('data-sub')
      const topic = btn.getAttribute('data-topic')
      openPaper(sub, topic)
    })
  })
}

function iconFor(id){
  switch(id){
    case 'shona': return '🗣️'
    case 'english': return '📚'
    case 'maths': return '➗'
    case 'social': return '🧭'
    case 'pearts': return '🎨'
    case 'science': return '🔬'
    default: return '📘'
  }
}

function openPaper(subjectId, topicId){
  const subject = data.subjects.find(s=>s.id===subjectId)
  const topic = subject.topics.find(t=>t.id===topicId)
  const modal = document.getElementById('paperModal')
  const content = document.getElementById('paperContent')
  let html = `<div class="paper-title">${subject.name} — ${topic.title}</div>`
  html += `<div class="paper-meta">Source: HBC Primary Textbook (sample)</div>`
  html += `<div class="paper-questions"><ol>`
  for(let i=0;i<10;i++){
    html += `<li>${makeQuestion(subjectId, topicId, i)}</li>`
  }
  html += `</ol></div>`
  content.innerHTML = html
  modal.classList.remove('hidden')
  modal.setAttribute('aria-hidden','false')
}

function closeModal(){
  const modal = document.getElementById('paperModal')
  modal.classList.add('hidden')
  modal.setAttribute('aria-hidden','true')
}

function downloadPaper(){
  const content = document.getElementById('paperContent').innerText
  const blob = new Blob([content],{type:'text/plain'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'assignment.txt'; a.click(); URL.revokeObjectURL(url)
}

function printPaper(){
  const printWindow = window.open('','_blank','width=800,height=600')
  printWindow.document.write(`<html><head><title>Print</title><link rel="stylesheet" href="styles.css"></head><body>${document.getElementById('paperContent').innerHTML}</body></html>`)
  printWindow.document.close();
  printWindow.focus();
  setTimeout(()=>printWindow.print(),300)
}

// --- GENERAL PAPERS / QUIZ GENERATORS ---
function generateMCQs(count){
  const bank = [
    {
      subject: 'English', topic: 'Reading Comprehension', items: [
        {q:'Which sentence best describes the main idea of a story where a girl helps a lost puppy?', choices:['Helping a friend shows kindness.','The puppy is very fast.','The girl cannot read.','The girl is afraid of animals.'], correct:0},
        {q:'What is the best title for a passage about a family planting a garden?', choices:['A Garden for Everyone','The Trip to the Market','A Day at the Beach','My Favourite Toy'], correct:0},
        {q:'Why does the boy in the story want to learn new words?', choices:['To understand the story better.','To eat lunch faster.','To make a cake.','To sleep early.'], correct:0},
        {q:'Which detail tells us the character was happy?', choices:['She smiled when she saw her friend.','She closed the door.','She carried a heavy bag.','She woke up late.'], correct:0}
      ]
    },
    {
      subject: 'English', topic: 'Grammar & Vocabulary', items: [
        {q:'Which word is a noun in the sentence "The teacher reads a book"?', choices:['teacher','reads','a','book'], correct:0},
        {q:'Choose the correct past tense for "play".', choices:['played','play','playing','plays'], correct:0},
        {q:'Which word completes the sentence "The cat ___ on the mat"?', choices:['sits','sit','sitting','sat'], correct:0},
        {q:'Which word is an adjective in the phrase "a red apple"?', choices:['red','apple','a','the'], correct:0}
      ]
    },
    {
      subject: 'English', topic: 'Creative Writing', items: [
        {q:'Which sentence uses imagination best in a short story about a bird?', choices:['The bird flew over the shining river.','The bird ate a seed.','The bird slept in a nest.','The bird saw a tree.'], correct:0},
        {q:'What is the strongest opening sentence for a story about a rainy day?', choices:['It rained all morning and the children smiled.','The sky was blue.','The children went to school.','They ate lunch.'], correct:0},
        {q:'Which word makes the sentence more exciting: "The rabbit jumped"?', choices:['quickly','slowly','quiet','soft'], correct:0},
        {q:'Choose the best ending for a story about a lost puppy.', choices:['He found his family and wagged his tail.','He was tired.','He ate food.','He slept.'], correct:0}
      ]
    },
    {
      subject: 'Maths', topic: 'Counting & Number Sense', items: [
        {q:'What number comes next in the sequence 12, 13, 14, ___?', choices:['15','16','17','18'], correct:0},
        {q:'How many tens are in 50?', choices:['5','10','50','15'], correct:0},
        {q:'Which number is greater than 22?', choices:['24','21','20','18'], correct:0},
        {q:'If you count by twos, which number comes after 8?', choices:['10','9','7','12'], correct:0}
      ]
    },
    {
      subject: 'Maths', topic: 'Addition & Subtraction', items: [
        {q:'What is 7 + 5?', choices:['12','11','13','10'], correct:0},
        {q:'What is 14 - 6?', choices:['8','9','7','6'], correct:0},
        {q:'If you add 3 and 4, what do you get?', choices:['7','8','6','9'], correct:0},
        {q:'What is 20 - 9?', choices:['11','10','12','13'], correct:0}
      ]
    },
    {
      subject: 'Maths', topic: 'Shapes & Patterns', items: [
        {q:'Which shape has four equal sides and four right angles?', choices:['Square','Circle','Triangle','Rectangle'], correct:0},
        {q:'Which shape has three sides?', choices:['Triangle','Square','Oval','Diamond'], correct:0},
        {q:'What comes next in the pattern red, blue, red, blue, ___?', choices:['red','blue','green','yellow'], correct:0},
        {q:'How many corners does a rectangle have?', choices:['4','3','5','6'], correct:0}
      ]
    },
    {
      subject: 'Shona', topic: 'Tsumo (Proverbs)', items: [
        {q:'Which proverb teaches that even the strong must sometimes be humble?', choices:['Gudo guru peta muswe.','Chakafukidza dzimba matenga.','Mbudzi inofira payakasumbuka.','Rina imwe nzvimbo.'], correct:0},
        {q:'What does the proverb "Gudo guru peta muswe" mean?', choices:['Even a strong person should show respect.','Birds fly high.','The sun is hot.','Water is clear.'], correct:0},
        {q:'Which proverb teaches that parents and children are linked?', choices:['Chakafukidza dzimba matenga.','Hapana ndimo.','Mbeu haizi yehusiku.','Kumhanya kucharasika.'], correct:0},
        {q:'Which proverb means we share good news with others?', choices:['Rwendo rune utano rwunoenda zvakanaka.','Bhasikoro rinoenda.','Nguva ndeyembudzi.','Ndiyo nzira.'], correct:0}
      ]
    },
    {
      subject: 'Shona', topic: 'Madimikira (Idioms)', items: [
        {q:'What does "Kutora mwoyo" mean?', choices:['To encourage someone.','To draw a picture.','To cook food.','To sleep.'], correct:0},
        {q:'Which idiom means someone is careful and smart?', choices:['Kuzeya nyoka.','Kufara kumeso.','Kudzingirira mhepo.','Kudzimira mumvura.'], correct:0},
        {q:'What does "Kuseka ruoko" show?', choices:['Working together.','Eating alone.','Running fast.','Going home.'], correct:0},
        {q:'Which idiom talks about saving for the future?', choices:['Kuchengetedza upfumi.','Kupisa moto.','Kunda njodzi.','Kuruka shangu.'], correct:0}
      ]
    },
    {
      subject: 'Shona', topic: 'Nyaudzosingwi', items: [
        {q:'What is the main purpose of a nyaudzosingwi song?', choices:['To remember someone and show respect.','To count numbers.','To describe animals.','To sell food.'], correct:0},
        {q:'Which line is likely found in a nyaudzosingwi?', choices:['Ndakaramba ndichirangarira.','Ndiri kuverenga bhuku.','Ndiri kutaura nemhuka.','Ndiri kuona ruva.'], correct:0},
        {q:'What does a nyaudzosingwi often describe?', choices:['Loss and memory for loved ones.','A new game.','A kitchen recipe.','A bright colour.'], correct:0},
        {q:'Which feeling does a nyaudzosingwi usually share?', choices:['Sadness and reflection.','Joy only.','Hunger.','Fear of cats.'], correct:0}
      ]
    },
    {
      subject: 'Science', topic: 'Plants & Growth', items: [
        {q:'Which part of the plant takes in water from the soil?', choices:['Roots','Leaves','Flowers','Fruits'], correct:0},
        {q:'What does a plant need to grow?', choices:['Sunlight, water and soil','Only candy','Only darkness','Only noise'], correct:0},
        {q:'Which part of the plant makes food?', choices:['Leaf','Root','Stem','Flower'], correct:0},
        {q:'Which is a seed?', choices:['Sunflower seed','Stone','Stick','Sand'], correct:0}
      ]
    },
    {
      subject: 'Science', topic: 'Simple Machines', items: [
        {q:'Which simple machine helps lift a heavy bucket from a well?', choices:['Pulley','Spoon','Book','Glass'], correct:0},
        {q:'Which tool is a lever?', choices:['A seesaw','A pencil','A bowl','A shoe'], correct:0},
        {q:'What does a ramp help you do?', choices:['Move things up easily','Run faster','Write neatly','Eat slowly'], correct:0},
        {q:'Which machine changes the direction of force?', choices:['Pulley','Plate','Knife','Pencil'], correct:0}
      ]
    },
    {
      subject: 'Social Science', topic: 'Our Community', items: [
        {q:'Who helps keep the streets clean in a community?', choices:['A garbage collector','A teacher','A doctor','A farmer'], correct:0},
        {q:'Which place do children visit to learn about history?', choices:['Museum','Hospital','Cinema','Shop'], correct:0},
        {q:'What is a community leader called?', choices:['Chief','Bird','River','Tree'], correct:0},
        {q:'Who teaches children at school?', choices:['A teacher','A baker','A pilot','A driver'], correct:0}
      ]
    },
    {
      subject: 'Social Science', topic: 'Local History', items: [
        {q:'Which event is part of local history?', choices:['Building a bridge','Eating lunch','Sleeping early','Reading a book'], correct:0},
        {q:'What can we learn from old stories?', choices:['How people lived before.','How to swim.','How to fly.','How to cook rice.'], correct:0},
        {q:'What is a historical place in a village?', choices:['Old school','New car','Playground','Movie theatre'], correct:0},
        {q:'Why do we visit historical sites?', choices:['To remember the past.','To buy food.','To sleep.','To watch a movie.'], correct:0}
      ]
    },
    {
      subject: 'PE & Arts', topic: 'Physical Activities', items: [
        {q:'Which activity is good for strong legs?', choices:['Running','Reading','Drawing','Watching TV'], correct:0},
        {q:'What should children do before exercising?', choices:['Warm up','Sleep','Eat candy','Watch videos'], correct:0},
        {q:'Which is a team sport?', choices:['Football','Reading','Painting','Sleeping'], correct:0},
        {q:'Which activity helps improve balance?', choices:['Balancing on one foot','Eating fast','Listening to music','Watching TV'], correct:0}
      ]
    },
    {
      subject: 'PE & Arts', topic: 'Drawing & Colour', items: [
        {q:'Which tool is used for drawing?', choices:['Pencil','Plate','Shoe','Spoon'], correct:0},
        {q:'What colour is made by mixing blue and yellow?', choices:['Green','Red','Black','White'], correct:0},
        {q:'Which material is used for colouring pictures?', choices:['Crayons','Soap','Rice','Water'], correct:0},
        {q:'What line is curved?', choices:['Circle','Square','Triangle','Star'], correct:0}
      ]
    }
  ]
  const flat = []
  bank.forEach(section => section.items.forEach(item => flat.push({...item, subject: section.subject, topic: section.topic})))
  const questions = []
  for(let i=0;i<count;i++){
    const base = flat[i % flat.length]
    questions.push({id:`g1-${i+1}`, q:`Q${i+1}. ${base.q}`, choices: base.choices, correct: base.correct, subject: base.subject, topic: base.topic})
  }
  return questions
}

function generateOpenQuestions(count){
  const bank = [
    {subject:'English', topic:'Reading Comprehension', prompts:[
      'Read the passage and write one sentence about the main idea.',
      'Name two things the story character did.',
      'Explain why the character felt happy or sad.',
      'Write what you would do in the same situation.'
    ]},
    {subject:'English', topic:'Grammar & Vocabulary', prompts:[
      'Write the past tense of the verb "jump".',
      'Underline the noun in the sentence "The sun is bright.".',
      'Write one sentence using the word "friend".',
      'Choose a correct word to complete: "He ___ a book.".'
    ]},
    {subject:'English', topic:'Creative Writing', prompts:[
      'Write three sentences about your favourite animal.',
      'Describe a rainy day in two sentences.',
      'Imagine a magic garden and write what you see.',
      'Write a short ending for a story about a brave child.'
    ]},
    {subject:'Maths', topic:'Counting & Number Sense', prompts:[
      'Write the number that comes before 30.',
      'Count the objects and write the total number.',
      'Write the missing number: 45, 46, ____, 48.',
      'How many tens are in 70?'
    ]},
    {subject:'Maths', topic:'Addition & Subtraction', prompts:[
      'Solve 8 + 6 and write the answer.',
      'What is 15 - 7?',
      'If you have 4 apples and get 3 more, how many do you have?',
      'Subtract 9 from 14.'
    ]},
    {subject:'Maths', topic:'Shapes & Patterns', prompts:[
      'Name a shape with four equal sides.',
      'Draw or describe a pattern using colours.',
      'How many sides does a triangle have?',
      'What shape looks like a circle but is longer?'
    ]},
    {subject:'Shona', topic:'Tsumo (Proverbs)', prompts:[
      'Write a tsumo that teaches us to be patient.',
      'Explain the meaning of "Gudo guru peta muswe".',
      'Write a brief sentence using a tsumo about hard work.',
      'Why do people use tsumo in stories?'
    ]},
    {subject:'Shona', topic:'Madimikira (Idioms)', prompts:[
      'Explain what "Kutora mwoyo" means in your own words.',
      'Write a sentence using a Shona idiom.',
      'What does "Kuzeya nzombe" mean?',
      'Give one example of a madimikira you know.'
    ]},
    {subject:'Shona', topic:'Nyaudzosingwi', prompts:[
      'Write one sentence about why people sing nyaudzosingwi.',
      'Name one thing a nyaudzosingwi might remember.',
      'Describe how a nyaudzosingwi makes people feel.',
      'Write a short line that could belong in a nyaudzosingwi.'
    ]},
    {subject:'Science', topic:'Plants & Growth', prompts:[
      'Name one thing a plant needs to grow.',
      'Explain what roots do for a plant.',
      'Write the part of the plant that makes food.',
      'Why do plants need sunlight?'
    ]},
    {subject:'Science', topic:'Simple Machines', prompts:[
      'Name a simple machine used to lift heavy objects.',
      'Explain how a pulley helps us.',
      'Write one example of a lever.',
      'Why is a ramp easier than carrying something straight up?'
    ]},
    {subject:'Social Science', topic:'Our Community', prompts:[
      'Write one job people do in a community.',
      'Name a place in your community and why it is important.',
      'Explain how people can help keep the community clean.',
      'Write one thing you learn at school.'
    ]},
    {subject:'Social Science', topic:'Local History', prompts:[
      'Write one reason why local history is important.',
      'Name one old building or place in your area.',
      'Describe something from the past that changed your community.',
      'Why should we listen to elders and their stories?'
    ]},
    {subject:'PE & Arts', topic:'Physical Activities', prompts:[
      'Write one activity that helps you stay healthy.',
      'Explain why exercise is good for the body.',
      'Name one sport you can play with friends.',
      'Why should we warm up before running?'
    ]},
    {subject:'PE & Arts', topic:'Drawing & Colour', prompts:[
      'Write one thing you can draw with a pencil.',
      'Name two colours you can mix to make green.',
      'Describe your favourite picture using one sentence.',
      'Why is it fun to colour a drawing?'
    ]}
  ]
  const flat = []
  bank.forEach(section => section.prompts.forEach(prompt => flat.push({...section, prompt})))
  const questions = []
  for(let i=0;i<count;i++){
    const item = flat[i % flat.length]
    questions.push({id:`g2-${i+1}`, q:`Q${i+1}. ${item.prompt}`})
  }
  return questions
}

const generalPaper1 = generateMCQs(600)
const generalPaper2 = generateOpenQuestions(600)

function renderGeneralPaper1(startIndex=0, perPage=10){
  const content = document.getElementById('paperContent')
  let html = `<div class="paper-title">General Paper 1 — Multiple Choice</div>`
  html += `<div class="paper-meta">Total questions: ${generalPaper1.length}</div>`
  html += `<div id="gp1-list">`;
  for(let i=startIndex;i<Math.min(startIndex+perPage,generalPaper1.length);i++){
    const it = generalPaper1[i]
    html += `<div class="question" data-id="${it.id}"><div>${it.q}</div><div class="choices">${it.choices.map((c,idx)=>`<div class="choice" data-index="${idx}">${String.fromCharCode(65+idx)}. ${c}</div>`).join('')}</div></div>`
  }
  html += `</div>`
  html += `<div class="quiz-footer"><div class="small">Questions ${startIndex+1}-${Math.min(startIndex+perPage,generalPaper1.length)}</div><div><button id="gp1-prev" class="btn">Prev</button><button id="gp1-next" class="btn">Next</button><button id="gp1-submit" class="btn primary">Submit Answers</button></div></div>`
  content.innerHTML = html
  // attach choice handlers
  content.querySelectorAll('.choice').forEach(ch=>{
    ch.addEventListener('click', (e)=>{
      const parent = ch.closest('.question')
      parent.querySelectorAll('.choice').forEach(c=>c.classList.remove('selected'))
      ch.classList.add('selected')
    })
  })
  document.getElementById('gp1-prev').addEventListener('click', ()=>{
    if(startIndex-perPage>=0) renderGeneralPaper1(startIndex-perPage,perPage)
  })
  document.getElementById('gp1-next').addEventListener('click', ()=>{
    if(startIndex+perPage<generalPaper1.length) renderGeneralPaper1(startIndex+perPage,perPage)
  })
  document.getElementById('gp1-submit').addEventListener('click', ()=>{
    // grade this page only
    const questions = content.querySelectorAll('.question')
    let correct = 0; let total = questions.length
    questions.forEach(qel=>{
      const id = qel.getAttribute('data-id')
      const idx = parseInt(id.split('-')[1]) - 1
      const selected = qel.querySelector('.choice.selected')
      if(selected){
        const chosen = parseInt(selected.getAttribute('data-index'))
        if(chosen === generalPaper1[idx].correct) correct++
      }
    })
    const status = document.getElementById('paperStatus')
    if(correct < total){
      status.innerHTML = `<span class="paper-status"><span class="status-avatar">😔</span><span class="status-message">Wrong answer — Page score: ${correct}/${total}</span></span>`
    } else {
      status.innerHTML = `<span class="paper-status"><span class="status-avatar">😊</span><span class="status-message" style="color:#2e7d32">All correct — Page score: ${correct}/${total}</span></span>`
    }
  })
}

function renderGeneralPaper2(startIndex=0, perPage=10){
  const content = document.getElementById('paperContent')
  let html = `<div class="paper-title">General Paper 2 — Short Answer (no choices)</div>`
  html += `<div class="paper-meta">Total questions: ${generalPaper2.length}</div>`
  html += `<div id="gp2-list"><ol>`
  for(let i=startIndex;i<Math.min(startIndex+perPage,generalPaper2.length);i++){
    const it = generalPaper2[i]
    html += `<li class="question"><div>${it.q}</div><textarea rows="2" style="width:100%;margin-top:6px" placeholder="Type your answer here..."></textarea></li>`
  }
  html += `</ol></div>`
  html += `<div class="quiz-footer"><div class="small">Questions ${startIndex+1}-${Math.min(startIndex+perPage,generalPaper2.length)}</div><div><button id="gp2-prev" class="btn">Prev</button><button id="gp2-next" class="btn">Next</button></div></div>`
  content.innerHTML = html
  document.getElementById('gp2-prev').addEventListener('click', ()=>{
    if(startIndex-perPage>=0) renderGeneralPaper2(startIndex-perPage,perPage)
  })
  document.getElementById('gp2-next').addEventListener('click', ()=>{
    if(startIndex+perPage<generalPaper2.length) renderGeneralPaper2(startIndex+perPage,perPage)
  })
}

function openGeneralPaper1(){
  document.getElementById('paperStatus').innerText = ''
  renderGeneralPaper1(0,10)
  const modal = document.getElementById('paperModal')
  modal.classList.remove('hidden'); modal.setAttribute('aria-hidden','false')
}

function openGeneralPaper2(){
  document.getElementById('paperStatus').innerText = ''
  renderGeneralPaper2(0,10)
  const modal = document.getElementById('paperModal')
  modal.classList.remove('hidden'); modal.setAttribute('aria-hidden','false')
}

function startRandomQuiz(){
  const picks = []
  while(picks.length<10){
    const idx = Math.floor(Math.random()*generalPaper1.length)
    if(!picks.includes(idx)) picks.push(idx)
  }
  const content = document.getElementById('paperContent')
  let html = `<div class="paper-title">Random Quick Quiz — 10 MCQs</div>`
  picks.forEach(i=>{
    const it = generalPaper1[i]
    html += `<div class="question" data-id="${it.id}"><div>${it.q}</div><div class="choices">${it.choices.map((c,idx)=>`<div class="choice" data-index="${idx}">${String.fromCharCode(65+idx)}. ${c}</div>`).join('')}</div></div>`
  })
  html += `<div class="quiz-footer"><button id="quick-submit" class="btn primary">Submit</button></div>`
  content.innerHTML = html
  content.querySelectorAll('.choice').forEach(ch=>ch.addEventListener('click',()=>{ch.closest('.question').querySelectorAll('.choice').forEach(c=>c.classList.remove('selected'));ch.classList.add('selected')}))
  document.getElementById('quick-submit').addEventListener('click', ()=>{
    const qs = content.querySelectorAll('.question')
    let correct = 0
    qs.forEach(qel=>{
      const id = qel.getAttribute('data-id')
      const idx = parseInt(id.split('-')[1]) - 1
      const sel = qel.querySelector('.choice.selected')
      if(sel && parseInt(sel.getAttribute('data-index'))===generalPaper1[idx].correct) correct++
    })
    document.getElementById('paperStatus').innerText = `Score: ${correct}/${qs.length}`
  })
  const modal = document.getElementById('paperModal')
  modal.classList.remove('hidden'); modal.setAttribute('aria-hidden','false')
}

// practice per subject uses the makeQuestion generator
function startSubjectPractice(subjectId){
  const subject = data.subjects.find(s=>s.id===subjectId)
  const questions = []
  // generate 10 sample questions across topics
  subject.topics.forEach((t,i)=>{
    for(let j=0;j<3;j++) questions.push({q:makeQuestion(subjectId,t.id,(i*3 + j)),type:'open'})
  })
  const content = document.getElementById('paperContent')
  let html = `<div class="paper-title">Practice — ${subject.name}</div><ol>`
  questions.slice(0,10).forEach(it=>{html += `<li class="question"><div>${it.q}</div><textarea rows="2" style="width:100%;margin-top:6px" placeholder="Type your answer..."></textarea></li>`})
  html += `</ol>`
  content.innerHTML = html
  const modal = document.getElementById('paperModal')
  modal.classList.remove('hidden'); modal.setAttribute('aria-hidden','false')
}

// Download full papers as text files
function downloadFullPaper1(){
  let text = `General Paper 1 — ${generalPaper1.length} MCQs\n\n`
  generalPaper1.forEach((it,i)=>{
    text += `${i+1}. ${it.q}\n`
    it.choices.forEach((c,idx)=>{text += `   ${String.fromCharCode(65+idx)}. ${c}\n`})
    text += `   Answer: ${String.fromCharCode(65+it.correct)}\n\n`
  })
  const blob = new Blob([text],{type:'text/plain'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'GeneralPaper1_600_MCQ.txt'; a.click(); URL.revokeObjectURL(url)
}

function downloadFullPaper2(){
  let text = `General Paper 2 — ${generalPaper2.length} Questions (short answer)\n\n`
  generalPaper2.forEach((it,i)=>{text += `${i+1}. ${it.q}\n\n`})
  const blob = new Blob([text],{type:'text/plain'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'GeneralPaper2_600_ShortAnswer.txt'; a.click(); URL.revokeObjectURL(url)
}

// Media modal handlers for cartoons
function openMedia(url){
  const modal = document.getElementById('mediaModal')
  const content = document.getElementById('mediaContent')
  content.innerHTML = `<iframe src="${url}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
  modal.classList.remove('hidden'); modal.setAttribute('aria-hidden','false')
}

function closeMedia(){
  const modal = document.getElementById('mediaModal')
  const content = document.getElementById('mediaContent')
  content.innerHTML = ''
  modal.classList.add('hidden'); modal.setAttribute('aria-hidden','true')
}

function handleSubscribe(){
  const input = document.getElementById('subscribeEmail')
  const status = document.getElementById('subscribeStatus')
  if(!input || !status) return
  const email = input.value.trim()
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if(!emailPattern.test(email)){
    status.textContent = 'Please enter a valid email address.'
    status.style.color = '#a92b3c'
    return
  }
  const existing = JSON.parse(localStorage.getItem('digilearnSubscribers') || '[]')
  if(existing.includes(email)){
    status.textContent = 'You are already subscribed. Thank you!'
    status.style.color = '#29516d'
    input.value = ''
    return
  }
  existing.push(email)
  localStorage.setItem('digilearnSubscribers', JSON.stringify(existing))
  status.textContent = 'Subscribed successfully! You will receive updates here.'
  status.style.color = '#2e7d32'
  input.value = ''
}

window.addEventListener('DOMContentLoaded', ()=>{
  // Load username and setup profile
  loadUsername();
  initThemeToggle();
  
  // Render lessons on learn page
  renderLessonGrid();
  
  // Original setup
  renderSubjects()
  bindHomeButtons()
  document.body.addEventListener('click',(e)=>{
    const target = e.target.closest('button, a')
    if(!target) return
    if(target.matches('.open-paper')){
      const sub = target.getAttribute('data-sub')
      const topic = target.getAttribute('data-topic')
      openPaper(sub, topic)
      return
    }
    if(target.matches('#openGeneralPaper1')){ openGeneralPaper1(); return }
    if(target.matches('#openGeneralPaper2')){ openGeneralPaper2(); return }
    if(target.matches('#openRandomQuiz')){ startRandomQuiz(); return }
    if(target.matches('.start-practice')){
      const s = target.getAttribute('data-sub')
      startSubjectPractice(s)
      return
    }
    if(target.matches('.start-paper1')){
      openGeneralPaper1()
      return
    }
    if(target.matches('.start-paper2')){
      openGeneralPaper2()
      return
    }
    if(target.matches('#downloadFullG1')){ downloadFullPaper1(); return }
    if(target.matches('#downloadFullG2')){ downloadFullPaper2(); return }
    if(target.matches('.play-cartoon')){
      const url = target.getAttribute('data-video')
      if(url) openMedia(url)
      return
    }
    if(target.id === 'closeMedia'){ closeMedia(); return }
    if(target.id === 'closeModal'){ closeModal(); return }
    if(target.id === 'downloadPaper'){ downloadPaper(); return }
    if(target.id === 'printPaper'){ printPaper(); return }
    if(target.id === 'subscribeButton'){ handleSubscribe(); return }
  })
  
  // AI Chat setup
  setupAIChat()
})

const isFileProtocol = window.location.protocol === 'file:';
if (!isFileProtocol && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').catch(err => {
      console.warn('Service worker registration failed:', err)
    })
  })
} else if (isFileProtocol) {
  console.warn('Running from file:// disables service workers and may break some features. Serve the site via localhost for full Chrome support.');
}

// === AI CHAT FUNCTIONALITY ===
const aiResponses = {
  'english': [
    '📚 In English, remember to always use capital letters for proper nouns and the start of sentences!',
    '✍️ Good reading tip: Read the question carefully before finding your answer in the passage.',
    '📖 Grammar lesson: Verbs are action words like "run", "jump", and "read".',
    '🎯 Pro tip: Make a list of new words you learn and say them out loud 5 times!'
  ],
  'maths': [
    '🔢 Mathematics tip: Always check your work by counting on your fingers!',
    '➕ Addition trick: Start with the larger number and count up!',
    '🔑 Remember: Subtraction is the opposite of addition.',
    '💡 Math lesson: A square has 4 equal sides and 4 corners.'
  ],
  'science': [
    '🌱 Science fact: Plants need water, sunlight, and soil to grow strong!',
    '⚙️ Machines help us do work more easily.',
    '🔬 Did you know? Simple machines like levers help us lift heavy things!',
    '🌍 Science is about understanding how things work in our world.'
  ],
  'shona': [
    '🗣️ Tsumo: Traditional proverbs teach us important life lessons!',
    '💬 Madimikira are idioms that show clever use of language.',
    '📚 Shona language helps us connect with our culture and history.',
    '🎯 Pro tip: Listen to elders speak to learn proper Shona pronunciation.'
  ],
  'social': [
    '🏘️ Community members all work together to help each other!',
    '📜 History helps us understand how our community developed.',
    '👥 Every person in the community has an important role.',
    '🌍 Learning about our history makes us proud of our heritage.'
  ],
  'pe': [
    '🏃 Exercise keeps your body healthy and strong!',
    '🎨 Art helps us express our feelings and creativity.',
    '⚽ Sports teach us teamwork and fair play.',
    '💪 Regular physical activity helps you feel happy and energetic.'
  ],
  'default': [
    '🤖 Great question! Let me help you with that.',
    '⭐ Keep asking questions - that\'s how you learn!',
    '💡 Did you know? Learning happens when you practice every day.',
    '🎯 You\'re doing great! Keep practicing to earn more stars!',
    '📚 The more you learn, the smarter you become!',
    '✨ Every question you ask makes you a better learner!',
    '🌟 I\'m here to help you succeed in every subject!',
    '👍 Great effort! Let me give you some help.'
  ]
};

function getAIResponse(userMessage) {
  const message = userMessage.toLowerCase().trim();
  
  // Check for subject keywords
  if (message.includes('english') || message.includes('grammar') || message.includes('reading') || message.includes('write') || message.includes('writing')) {
    return aiResponses.english[Math.floor(Math.random() * aiResponses.english.length)];
  }
  if (message.includes('maths') || message.includes('math') || message.includes('add') || message.includes('subtract') || message.includes('number')) {
    return aiResponses.maths[Math.floor(Math.random() * aiResponses.maths.length)];
  }
  if (message.includes('science') || message.includes('plant') || message.includes('machine') || message.includes('grow')) {
    return aiResponses.science[Math.floor(Math.random() * aiResponses.science.length)];
  }
  if (message.includes('shona') || message.includes('tsumo') || message.includes('madimikira') || message.includes('proverb') || message.includes('idiom')) {
    return aiResponses.shona[Math.floor(Math.random() * aiResponses.shona.length)];
  }
  if (message.includes('social') || message.includes('community') || message.includes('history') || message.includes('culture')) {
    return aiResponses.social[Math.floor(Math.random() * aiResponses.social.length)];
  }
  if (message.includes('art') || message.includes('draw') || message.includes('pe') || message.includes('exercise') || message.includes('sport')) {
    return aiResponses.pe[Math.floor(Math.random() * aiResponses.pe.length)];
  }
  if (message.includes('help') || message.includes('question') || message.includes('how') || message.includes('what') || message.includes('why')) {
    const responses = [
      '💡 That\'s a great question! What subject are you learning about?',
      '📚 Ask me anything! I\'m here to help you learn.',
      '🎯 I can help! Tell me more about what you\'re studying.',
      '✨ Keep asking questions - curiosity is how we learn!'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  // Default responses
  return aiResponses.default[Math.floor(Math.random() * aiResponses.default.length)];
}

function setupAIChat() {
  const aiInput = document.getElementById('aiInput');
  if (!aiInput) return;
  
  // Allow Enter key to send message
  aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendAIMessage();
    }
  });
}

function sendAIMessage() {
  const aiInput = document.getElementById('aiInput');
  const aiMessages = document.getElementById('aiMessages');
  
  if (!aiInput || !aiMessages) return;
  
  const userMessage = aiInput.value.trim();
  
  if (!userMessage) {
    alert('Please type a message!');
    return;
  }
  
  // Add user message
  const userMsgEl = document.createElement('div');
  userMsgEl.className = 'ai-message';
  userMsgEl.style.background = 'rgba(255, 255, 255, 0.25)';
  userMsgEl.style.marginLeft = 'auto';
  userMsgEl.style.maxWidth = '80%';
  userMsgEl.textContent = '👤 You: ' + userMessage;
  aiMessages.appendChild(userMsgEl);
  
  // Get AI response
  const aiResponse = getAIResponse(userMessage);
  
  // Add AI response after a small delay for realism
  setTimeout(() => {
    const aiMsgEl = document.createElement('div');
    aiMsgEl.className = 'ai-message';
    aiMsgEl.textContent = aiResponse;
    aiMessages.appendChild(aiMsgEl);
    
    // Scroll to bottom
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }, 300);
  
  // Clear input
  aiInput.value = '';
  
  // Scroll to bottom
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

// Update sidebar AI and profile info on learn page
if (document.getElementById('sidebarUserName')) {
  window.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('digilearnUsername') || 'Learner';
    const stars = localStorage.getItem('digilearnStars') || '0';
    const userNameEl = document.getElementById('sidebarUserName');
    const starCountEl = document.getElementById('sidebarStarCount');
    if (userNameEl) userNameEl.textContent = username;
    if (starCountEl) starCountEl.textContent = '⭐ ' + stars + ' Stars';
  });
}

// ===== ACHIEVEMENT SYSTEM =====
const achievements = {
  'first-lesson': { title: '🎓 First Step', description: 'Complete your first lesson', icon: '🎓' },
  'ten-lessons': { title: '📚 Bookworm', description: 'Complete 10 lessons', icon: '📚' },
  'fifty-stars': { title: '⭐ Star Collector', description: 'Earn 50 stars', icon: '⭐' },
  'hundred-stars': { title: '🌟 Star Master', description: 'Earn 100 stars', icon: '🌟' },
  'perfect-quiz': { title: '💯 Perfect Score', description: 'Get 100% on a quiz', icon: '💯' },
  'seven-day': { title: '🔥 On Fire', description: 'Learn 7 days in a row', icon: '🔥' },
  'all-subjects': { title: '🏆 Polymath', description: 'Complete lessons in all subjects', icon: '🏆' },
  'speed-learner': { title: '⚡ Speed Learner', description: 'Complete 5 lessons in one day', icon: '⚡' }
};

function unlockAchievement(achievementId) {
  const unlockedAchievements = JSON.parse(localStorage.getItem('digilearnAchievements') || '[]');
  
  if (!unlockedAchievements.includes(achievementId)) {
    unlockedAchievements.push(achievementId);
    localStorage.setItem('digilearnAchievements', JSON.stringify(unlockedAchievements));
    
    const achievement = achievements[achievementId];
    if (achievement) {
      showAchievementNotification(achievement);
    }
  }
}

function showAchievementNotification(achievement) {
  const notification = document.createElement('div');
  notification.style.position = 'fixed';
  notification.style.top = '20px';
  notification.style.right = '20px';
  notification.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
  notification.style.color = 'white';
  notification.style.padding = '16px 24px';
  notification.style.borderRadius = '12px';
  notification.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
  notification.style.zIndex = '9999';
  notification.style.animation = 'slideIn 0.5s ease-out';
  notification.innerHTML = `
    <div style="font-weight:700;font-size:1.1rem;margin-bottom:8px;">
      ${achievement.icon} ${achievement.title}
    </div>
    <div style="font-size:0.9rem;opacity:0.9;">
      ${achievement.description}
    </div>
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.5s ease-out';
    setTimeout(() => notification.remove(), 500);
  }, 3000);
}

function checkAchievements() {
  const stars = parseInt(localStorage.getItem('digilearnStars') || '0');
  const lessonsCompleted = parseInt(localStorage.getItem('digilearnLessonsCompleted') || '0');
  
  // First lesson
  if (lessonsCompleted >= 1) unlockAchievement('first-lesson');
  
  // Ten lessons
  if (lessonsCompleted >= 10) unlockAchievement('ten-lessons');
  
  // Star milestones
  if (stars >= 50) unlockAchievement('fifty-stars');
  if (stars >= 100) unlockAchievement('hundred-stars');
  
  // Speed learner
  const todayLessons = parseInt(localStorage.getItem('digilearnTodayLessons') || '0');
  if (todayLessons >= 5) unlockAchievement('speed-learner');
}

function updateLessonsCompleted() {
  const current = parseInt(localStorage.getItem('digilearnLessonsCompleted') || '0');
  const newCount = current + 1;
  localStorage.setItem('digilearnLessonsCompleted', newCount);
  
  // Track today's lessons
  const today = new Date().toDateString();
  const lastDate = localStorage.getItem('digilearnLastLessonDate');
  
  if (lastDate === today) {
    const todayLessons = parseInt(localStorage.getItem('digilearnTodayLessons') || '0');
    localStorage.setItem('digilearnTodayLessons', todayLessons + 1);
  } else {
    localStorage.setItem('digilearnTodayLessons', '1');
    localStorage.setItem('digilearnLastLessonDate', today);
  }
  
  checkAchievements();
}

function getAchievementProgress() {
  const unlockedAchievements = JSON.parse(localStorage.getItem('digilearnAchievements') || '[]');
  const totalAchievements = Object.keys(achievements).length;
  
  return {
    unlocked: unlockedAchievements.length,
    total: totalAchievements,
    percentage: Math.round((unlockedAchievements.length / totalAchievements) * 100),
    achievements: unlockedAchievements.map(id => achievements[id])
  };
}

function displayAchievements() {
  const progress = getAchievementProgress();
  const container = document.getElementById('achievementsContainer');
  
  if (!container) return;
  
  let html = `
    <div style="margin-bottom:20px;">
      <div style="font-size:1.1rem;font-weight:700;margin-bottom:8px;">
        Achievements: ${progress.unlocked}/${progress.total}
      </div>
      <div style="background:#e0e0e0;height:8px;border-radius:4px;overflow:hidden;">
        <div style="background:linear-gradient(90deg,#667eea,#764ba2);height:100%;width:${progress.percentage}%;transition:width 0.3s;"></div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px;">
  `;
  
  Object.entries(achievements).forEach(([id, achievement]) => {
    const isUnlocked = progress.achievements.some(a => a.title === achievement.title);
    html += `
      <div style="
        padding:12px;
        border-radius:12px;
        text-align:center;
        background:${isUnlocked ? 'linear-gradient(135deg,#667eea,#764ba2)' : '#f0f0f0'};
        color:${isUnlocked ? 'white' : '#999'};
        opacity:${isUnlocked ? '1' : '0.5'};
        transition:all 0.3s;
        cursor:pointer;
      " title="${achievement.description}">
        <div style="font-size:2rem;margin-bottom:4px;">${achievement.icon}</div>
        <div style="font-size:0.85rem;font-weight:700;">${achievement.title}</div>
      </div>
    `;
  });
  
  html += '</div>';
  container.innerHTML = html;
}

// Initialize achievements on page load
window.addEventListener('load', () => {
  displayAchievements();
  checkAchievements();
});

