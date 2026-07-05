const STORAGE_KEY = "sinegim-state-v3";

const categories = [
  "أسئلة متنوعة",
  "ولا كلمة لاعب",
  "أغاني",
  "قصص الأنبياء",
  "رياضة",
  "تاريخ"
];

const values = [100, 100, 200, 200, 300, 300, 400, 400, 500, 500];

const questionData = [
  { category: "أسئلة متنوعة", points: 100, question: "ما هي عاصمة جمهورية مصر العربية؟", answer: "القاهرة" },
  { category: "أسئلة متنوعة", points: 100, question: "ما هو لون الدم البشري النقي؟", answer: "أحمر" },
  { category: "أسئلة متنوعة", points: 200, question: "ما هو أطول نهر في العالم؟", answer: "نهر النيل" },
  { category: "أسئلة متنوعة", points: 200, question: "ما هي أكبر قارة في العالم من حيث المساحة؟", answer: "قارة آسيا" },
  { category: "أسئلة متنوعة", points: 300, question: "ما هو الكوكب الذي يُعرف بـ 'الكوكب الأحمر'؟", answer: "المريخ" },
  { category: "أسئلة متنوعة", points: 300, question: "ما هو الغاز الذي يمتص الأشعة فوق البنفسجية في الغلاف الجوي؟", answer: "الأوزون" },
  { category: "أسئلة متنوعة", points: 400, question: "ما هي أصغر دولة في العالم من حيث المساحة؟", answer: "الفاتيكان" },
  { category: "أسئلة متنوعة", points: 400, question: "ما هو الحيوان الأثقل وزناً في العالم؟", answer: "الحوت الأزرق" },
  { category: "أسئلة متنوعة", points: 500, question: "من هو العالم الذي اكتشف البنسلين؟", answer: "ألكسندر فلمنج" },
  { category: "أسئلة متنوعة", points: 500, question: "ماذا يُسمى صغير الضفدع؟", answer: "الشرغوف" },

  { category: "ولا كلمة لاعب", points: 100, question: "من هو هذا اللاعب الكرواتي؟", answer: "لوكا مودريتش", imagepath: "images/modric.jpg" },
  { category: "ولا كلمة لاعب", points: 100, question: "من هو هذا الجناح البرازيلي السريع؟", answer: "فينيسيوس جونيور", imagepath: "images/vinicius.jpg" },
  { category: "ولا كلمة لاعب", points: 200, question: "من هو هذا اللاعب الملقب بـ 'الرسام'؟", answer: "أندريس إنييستا", imagepath: "images/iniesta.jpg" },
  { category: "ولا كلمة لاعب", points: 200, question: "من هو هذا المهاجم البولندي؟", answer: "روبرت ليفاندوفسكي", imagepath: "images/lewandowski.jpg" },
  { category: "ولا كلمة لاعب", points: 300, question: "من هو هذا الحارس الألماني المخضرم؟", answer: "مانويل نوير", imagepath: "images/neuer.jpg" },
  { category: "ولا كلمة لاعب", points: 300, question: "من هو هذا اللاعب السنغالي الشهير؟", answer: "ساديو ماني", imagepath: "images/mane.jpg" },
  { category: "ولا كلمة لاعب", points: 400, question: "من هو هذا المدافع الإسباني التاريخي؟", answer: "سيرجيو راموس", imagepath: "images/ramos.jpg" },
  { category: "ولا كلمة لاعب", points: 400, question: "من هو هذا اللاعب الملقب بـ 'الظاهرة'؟", answer: "رونالدو البرازيلي (R9)", imagepath: "images/r9.jpg" },
  { category: "ولا كلمة لاعب", points: 500, question: "من هو هذا الأسطورة الأرجنتينية؟", answer: "دييغو مارادونا", imagepath: "images/maradona.jpg" },
  { category: "ولا كلمة لاعب", points: 500, question: "من هو هذا الأسطورة البرازيلية الملقب بـ 'الجوهرة السوداء'؟", answer: "بيليه", imagepath: "images/pele.jpg" },

  { category: "أغاني", points: 100, question: "من غنى أغنية '3 دقات'؟", answer: "أبو و يسرا" },
  { category: "أغاني", points: 100, question: "من هو صاحب أغنية 'برج الحوت'؟", answer: "عمرو دياب" },
  { category: "أغاني", points: 200, question: "اسمع واحزر:", answer: "فلان", audiopath: "song2.mp3" },
  { category: "أغاني", points: 200, question: "من هي الفنانة صاحبة أغنية 'حالة حب'؟", answer: "إليسا" },
  { category: "أغاني", points: 300, question: "اسمع اللحن واحزر الأغنية:", answer: "أغنية رقم 6", audiopath: "song3.mp3" },
  { category: "أغاني", points: 300, question: "من هو المطرب الملقب بـ 'صقر الأغنية الخليجية'؟", answer: "رابح صقر" },
  { category: "أغاني", points: 400, question: "اسمع اللحن واحزر الأغنية:", answer: "أغنية رقم 7", audiopath: "waed.mp3" },
  { category: "أغاني", points: 400, question: "من غنى أغنية 'بالبنط العريض'؟", answer: "حسين الجسمي" },
  { category: "أغاني", points: 500, question: "اسمع اللحن واحزر الأغنية:", answer: "أغنية رقم 8", audiopath: "wmshina.mp3" },
  { category: "أغاني", points: 500, question: "من غنى قصيدة 'قارئة الفنجان'؟", answer: "عبد الحليم حافظ" },

  { category: "قصص الأنبياء", points: 100, question: "من هو النبي الذي رماه إخوته في البئر؟", answer: "يوسف عليه السلام" },
  { category: "قصص الأنبياء", points: 100, question: "من هو النبي الذي بنى الكعبة مع ابنه إسماعيل؟", answer: "إبراهيم عليه السلام" },
  { category: "قصص الأنبياء", points: 200, question: "من هو النبي الذي ألان الله له الحديد؟", answer: "داود عليه السلام" },
  { category: "قصص الأنبياء", points: 200, question: "من هو النبي الذي كلمه الله تعالى عند جبل الطور؟", answer: "موسى عليه السلام" },
  { category: "قصص الأنبياء", points: 300, question: "من هو النبي الذي ابُتلي بالمرض الشديد لسنوات طويلة فصبر؟", answer: "أيوب عليه السلام" },
  { category: "قصص الأنبياء", points: 300, question: "من هو النبي الذي سخر الله له الريح والجن؟", answer: "سليمان عليه السلام" },
  { category: "قصص الأنبياء", points: 400, question: "من هو النبي الذي أُرسل إلى قوم عاد؟", answer: "هود عليه السلام" },
  { category: "قصص الأنبياء", points: 400, question: "من هو النبي الذي أحيا الموتى وأبرأ الأكمه والأبرص بإذن الله؟", answer: "عيسى عليه السلام" },
  { category: "قصص الأنبياء", points: 500, question: "من هو أول نبي خط بالقلم؟", answer: "إدريس عليه السلام" },
  { category: "قصص الأنبياء", points: 500, question: "من هو النبي الذي يُعتبر أول رسول أُرسل إلى أهل الأرض بعد آدم؟", answer: "نوح عليه السلام" },

  { category: "رياضة", points: 100, question: "ما هو المنتخب الفائز بكأس العالم 2022؟", answer: "الأرجنتين" },
  { category: "رياضة", points: 100, question: "كم عدد أشواط مباراة كرة السلة الرسمية؟", answer: "4 أشواط" },
  { category: "رياضة", points: 200, question: "ما هو النادي الأكثر فوزاً ببطولة دوري أبطال أوروبا؟", answer: "ريال مدريد" },
  { category: "رياضة", points: 200, question: "أين أقيمت أول بطولة كأس عالم لكرة القدم عام 1930؟", answer: "الأوروغواي" },
  { category: "رياضة", points: 300, question: "من هو الهداف التاريخي لبطولات كأس العالم؟", answer: "ميروسلاف كلوزه (ألمانيا)" },
  { category: "رياضة", points: 300, question: "ما هي الدولة الفائزة بكأس العالم 2018؟", answer: "فرنسا" },
  { category: "رياضة", points: 400, question: "من هو اللاعب الذي فاز بجائزة الكرة الذهبية 8 مرات؟", answer: "ليونيل ميسي" },
  { category: "رياضة", points: 400, question: "كم عدد الحلقات في شعار الألعاب الأولمبية؟", answer: "5 حلقات" },
  { category: "رياضة", points: 500, question: "من هو الملاكم العالمي الملقب بـ 'الأعظم'؟", answer: "محمد علي كلاي" },
  { category: "رياضة", points: 500, question: "في أي عام فازت إيطاليا بكأس العالم للمرة الرابعة؟", answer: "2006 م" },

  { category: "تاريخ", points: 100, question: "من هو الملك الفرعوني الذي بنى الهرم الأكبر؟", answer: "الملك خوفو" },
  { category: "تاريخ", points: 100, question: "ما هي المدينة التي تُعرف بـ 'مدينة الألف مئذنة'؟", answer: "القاهرة" },
  { category: "تاريخ", points: 200, question: "من هو القائد المسلم الذي فتح الأندلس؟", answer: "طارق بن زياد" },
  { category: "تاريخ", points: 200, question: "من هو المستكشف الذي يُنسب إليه اكتشاف قارة أمريكا عام 1492؟", answer: "كريستوفر كولومبوس" },
  { category: "تاريخ", points: 300, question: "في أي عام هجري وقعت غزوة بدر الكبرى؟", answer: "2 هـ" },
  { category: "تاريخ", points: 300, question: "من هو مؤسس الدولة الأموية؟", answer: "معاوية بن أبي سفيان" },
  { category: "تاريخ", points: 400, question: "من هو مؤسس الدولة العثمانية؟", answer: "عثمان الأول" },
  { category: "تاريخ", points: 400, question: "من هو الملك الفرنسي الذي لُقب بـ 'الملك الشمس'؟", answer: "لويس الرابع عشر" },
  { category: "تاريخ", points: 500, question: "ما هو اسم المعاهدة التي أنهت الحرب العالمية الأولى؟", answer: "معاهدة فرساي" },
  { category: "تاريخ", points: 500, question: "ما هي أقصر حرب مسجلة في التاريخ؟", answer: "الحرب الإنجليزية الزنجبارية (38 دقيقة)" }
];


let gameState = createDefaultState();
let audioContext = null;
let currentSongAudio = null;
let timerInterval = null;

const el = {
  homeScreen:         document.getElementById("homeScreen"),
  gameScreen:         document.getElementById("gameScreen"),
  gameBoard:          document.getElementById("gameBoard"),
  team1NameInput:     document.getElementById("team1NameInput"),
  team2NameInput:     document.getElementById("team2NameInput"),
  team1NameLabel:     document.getElementById("team1NameLabel"),
  team2NameLabel:     document.getElementById("team2NameLabel"),
  team1Score:         document.getElementById("team1Score"),
  team2Score:         document.getElementById("team2Score"),
  timerValue:         document.getElementById("timerValue"),

 
  questionModal:      document.getElementById("questionModal"),
  modalCategory:      document.getElementById("modalCategory"),
  modalPoints:        document.getElementById("modalPoints"),
  modalDifficulty:    document.getElementById("modalDifficulty"),
  modalTimer:         document.getElementById("modalTimer"),
  modalQuestion:      document.getElementById("modalQuestion"),
  modalImage:         document.getElementById("modalImage"),
  audioControlBtn:    document.getElementById("audioControlBtn"),
  showAnswerBtn:      document.getElementById("showAnswerBtn"),
  answerBox:          document.getElementById("answerBox"),
  modalAnswer:        document.getElementById("modalAnswer"),
  correctTeam1Btn:    document.getElementById("correctTeam1Btn"),
  correctTeam2Btn:    document.getElementById("correctTeam2Btn"),
  wrongModalBtn:      document.getElementById("wrongModalBtn"),
  cancelBtn:          document.getElementById("cancelBtn"),
  closeModalBtn:      document.getElementById("closeModalBtn"),
  modalTeam1TimeBtn:  document.getElementById("modalTeam1TimeBtn"),
  modalTeam2TimeBtn:  document.getElementById("modalTeam2TimeBtn"),

 
  settingsModal:      document.getElementById("settingsModal"),
  timerRange:         document.getElementById("timerRange"),
  timerRangeValue:    document.getElementById("timerRangeValue"),
  soundToggle:        document.getElementById("soundToggle"),

 
  celebrationOverlay: document.getElementById("celebrationOverlay"),
  celebrationTitle:   document.getElementById("celebrationTitle"),
  celebrationText:    document.getElementById("celebrationText"),
};


function createDefaultState() {
  return {
    screen: "home",
    scores: [0, 0],
    usedCards: [],
    timerDuration: 30,
    soundsEnabled: true,
    activeCard: null,
    activeCardKey: null,
    secondsLeft: 30,
    gameEnded: false,
    teamNames: ["الفريق الأول", "الفريق الثاني"],
    team1DoubleUsed: false,
    team2DoubleUsed: false,
    team1SilenceUsed: false,
    team2SilenceUsed: false,
    isDoubleActive: false,
    activeDoubleTeam: null
  };
}


function initGame() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { gameState = JSON.parse(saved); } catch(e) { gameState = createDefaultState(); }
  }
  bindEvents();
  restoreUI();
}

function restoreUI() {
  if (gameState.screen === "game") {
    showGameScreen();
  } else {
    showHomeScreen();
  }
}


function bindEvents() {

  document.getElementById("startGameBtn").addEventListener("click", startGame);
  document.getElementById("homeSettingsBtn").addEventListener("click", openSettings);


  document.getElementById("settingsBtn").addEventListener("click", openSettings);
  document.getElementById("resetScoresBtn").addEventListener("click", resetScores);
  document.getElementById("restartBtn").addEventListener("click", restartGame);
  document.getElementById("endGameBtn").addEventListener("click", endGame);


  document.getElementById("team1DoubleBtn").addEventListener("click", () => activateDouble(0));
  document.getElementById("team2DoubleBtn").addEventListener("click", () => activateDouble(1));
  document.getElementById("team1SilenceBtn").addEventListener("click", () => activateSilence(0));
  document.getElementById("team2SilenceBtn").addEventListener("click", () => activateSilence(1));


  el.closeModalBtn.addEventListener("click", closeQuestionModal);
  el.showAnswerBtn.addEventListener("click", showAnswer);
  el.correctTeam1Btn.addEventListener("click", () => handleAnswer(true, 0));
  el.correctTeam2Btn.addEventListener("click", () => handleAnswer(true, 1));
  el.wrongModalBtn.addEventListener("click", () => handleAnswer(false, null));
  el.cancelBtn.addEventListener("click", closeQuestionModal);
  el.modalTeam1TimeBtn.addEventListener("click", () => addTime(15));
  el.modalTeam2TimeBtn.addEventListener("click", () => addTime(15));
  el.audioControlBtn.addEventListener("click", toggleAudio);


  el.team1Score.addEventListener("change", () => {
    gameState.scores[0] = parseInt(el.team1Score.value) || 0;
    saveState();
  });
  el.team2Score.addEventListener("change", () => {
    gameState.scores[1] = parseInt(el.team2Score.value) || 0;
    saveState();
  });


  el.timerRange.addEventListener("input", () => {
    el.timerRangeValue.textContent = el.timerRange.value + " ثانية";
  });
  document.getElementById("applySettingsBtn").addEventListener("click", applySettings);
  document.getElementById("resetGameBtn").addEventListener("click", hardReset);
  document.getElementById("closeSettingsBtn").addEventListener("click", closeSettings);


  document.getElementById("playAgainBtn").addEventListener("click", restartGame);
}

function showHomeScreen() {
  el.homeScreen.classList.remove("hidden");
  el.gameScreen.classList.add("hidden");
  el.team1NameInput.value = gameState.teamNames[0];
  el.team2NameInput.value = gameState.teamNames[1];
}

function showGameScreen() {
  el.homeScreen.classList.add("hidden");
  el.gameScreen.classList.remove("hidden");
  updateScoreDisplay();
  updateLifelineButtons();
  renderBoard();
}

function startGame() {
  gameState.teamNames[0] = el.team1NameInput.value.trim() || "الفريق الأول";
  gameState.teamNames[1] = el.team2NameInput.value.trim() || "الفريق الثاني";
  gameState.screen = "game";
  saveState();
  showGameScreen();
}

function renderBoard() {
  el.gameBoard.innerHTML = "";
  el.team1NameLabel.textContent = gameState.teamNames[0];
  el.team2NameLabel.textContent = gameState.teamNames[1];


  const headerRow = document.createElement("div");
  headerRow.className = "board-header";
  categories.forEach(cat => {
    const cell = document.createElement("div");
    cell.className = "category-cell";
    cell.textContent = cat;
    headerRow.appendChild(cell);
  });
  el.gameBoard.appendChild(headerRow);


  const uniqueValues = [100, 200, 300, 400, 500];
  uniqueValues.forEach(val => {

    const row1 = document.createElement("div");
    row1.className = "board-row";
    const row2 = document.createElement("div");
    row2.className = "board-row";

    categories.forEach(cat => {
      const questionsForCell = questionData.filter(q => q.category === cat && q.points === val);


      const card1 = document.createElement("div");
      card1.className = "card";
      const cardKey1 = `${cat}-${val}-0`;

      if (questionsForCell.length === 0) {
        card1.classList.add("used");
        card1.innerHTML = `<span class="card-value">-</span>`;
      } else if (gameState.usedCards.includes(cardKey1)) {
        card1.classList.add("used");
        card1.innerHTML = `<span class="card-value">${val}</span><span class="card-label">✓</span>`;
      } else {
        card1.innerHTML = `<span class="card-value">${val}</span><span class="card-label">نقطة</span>`;
        card1.addEventListener("click", () => openQuestion(cat, val, questionsForCell[0], cardKey1));
      }
      row1.appendChild(card1);


      const card2 = document.createElement("div");
      card2.className = "card";
      const cardKey2 = `${cat}-${val}-1`;
      const q2 = questionsForCell[1] || questionsForCell[0]; 

      if (questionsForCell.length === 0) {
        card2.classList.add("used");
        card2.innerHTML = `<span class="card-value">-</span>`;
      } else if (gameState.usedCards.includes(cardKey2)) {
        card2.classList.add("used");
        card2.innerHTML = `<span class="card-value">${val}</span><span class="card-label">✓</span>`;
      } else {
        card2.innerHTML = `<span class="card-value">${val}</span><span class="card-label">نقطة</span>`;
        card2.addEventListener("click", () => openQuestion(cat, val, q2, cardKey2));
      }
      row2.appendChild(card2);
    });

    el.gameBoard.appendChild(row1);
    el.gameBoard.appendChild(row2);
  });

  checkAllUsed();
}


function openQuestion(cat, val, q, cardKey) {

  gameState.activeCard = q;
  gameState.activeCardKey = cardKey;
  gameState.secondsLeft = gameState.timerDuration;


  el.modalCategory.textContent = cat;
  el.modalPoints.textContent = val + " نقطة";
  el.modalDifficulty.textContent = getDifficulty(val);
  el.modalQuestion.textContent = q.question;
  el.modalAnswer.textContent = q.answer;

  if (q.imagepath) {
    el.modalImage.src = q.imagepath;
    el.modalImage.classList.remove("hidden");
  } else {
    el.modalImage.src = "";
    el.modalImage.classList.add("hidden");
  }


  stopAudio();
  if (q.audiopath) {
    el.audioControlBtn.classList.remove("hidden");
    el.audioControlBtn.textContent = "▶️ تشغيل الصوت";
    currentSongAudio = new Audio(q.audiopath);
  } else {
    el.audioControlBtn.classList.add("hidden");
    currentSongAudio = null;
  }


  el.modalTeam1TimeBtn.textContent = `+15 ث لـ (${gameState.teamNames[0]})`;
  el.modalTeam2TimeBtn.textContent = `+15 ث لـ (${gameState.teamNames[1]})`;


  el.answerBox.classList.add("hidden");
  el.showAnswerBtn.classList.remove("hidden");


  el.questionModal.classList.remove("hidden");
  document.body.classList.add("no-scroll");


  el.correctTeam1Btn.textContent = `✅ صح للـ ${gameState.teamNames[0]}`;
  el.correctTeam2Btn.textContent = `✅ صح للـ ${gameState.teamNames[1]}`;

  startModalTimer();
}

function getDifficulty(val) {
  if (val <= 100) return "سهل";
  if (val <= 200) return "متوسط";
  if (val <= 300) return "صعب";
  return "خبير";
}

function closeQuestionModal() {
  stopModalTimer();
  stopAudio();
  el.questionModal.classList.add("hidden");
  document.body.classList.remove("no-scroll");
  gameState.isDoubleActive = false;
  gameState.activeDoubleTeam = null;
}

function startModalTimer() {
  stopModalTimer();
  updateModalTimerDisplay();

  timerInterval = setInterval(() => {
    gameState.secondsLeft--;
    updateModalTimerDisplay();

    if (gameState.secondsLeft <= 0) {
      stopModalTimer();
      playSound("wrong");
      el.modalTimer.textContent = "⏰ انتهى الوقت!";
    }
  }, 1000);
}

function stopModalTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateModalTimerDisplay() {
  el.modalTimer.textContent = gameState.secondsLeft + " ث";
  el.timerValue.textContent = gameState.secondsLeft + " ث";

  el.modalTimer.className = "modal-timer";
  if (gameState.secondsLeft <= 5) {
    el.modalTimer.classList.add("danger");
  } else if (gameState.secondsLeft <= 10) {
    el.modalTimer.classList.add("warning");
  }
}

function addTime(seconds) {
  gameState.secondsLeft += seconds;
  updateModalTimerDisplay();

  if (!timerInterval && gameState.secondsLeft > 0) {
    startModalTimer();
  }
}

function showAnswer() {
  stopModalTimer();
  stopAudio();
  el.answerBox.classList.remove("hidden");
  el.showAnswerBtn.classList.add("hidden");
}

function handleAnswer(isCorrect, teamIndex) {
  if (!gameState.activeCard) return;

  if (isCorrect && teamIndex !== null) {
    let points = gameState.activeCard.points;
    if (gameState.isDoubleActive && gameState.activeDoubleTeam === teamIndex) {
      points *= 2;
    }
    gameState.scores[teamIndex] += points;
    playSound("correct");
  } else {
    playSound("wrong");
  }


  if (!gameState.usedCards.includes(gameState.activeCardKey)) {
    gameState.usedCards.push(gameState.activeCardKey);
  }

  gameState.isDoubleActive = false;
  gameState.activeDoubleTeam = null;
  gameState.activeCard = null;
  gameState.activeCardKey = null;

  saveState();
  updateScoreDisplay();
  closeQuestionModal();
  renderBoard();
}

function activateDouble(teamIndex) {
  if (teamIndex === 0 && gameState.team1DoubleUsed) return;
  if (teamIndex === 1 && gameState.team2DoubleUsed) return;

  if (teamIndex === 0) {
    gameState.team1DoubleUsed = true;
  } else {
    gameState.team2DoubleUsed = true;
  }

  gameState.isDoubleActive = true;
  gameState.activeDoubleTeam = teamIndex;
  updateLifelineButtons();
  saveState();
  playSound("click");
  alert(`✖️2 مضاعفة النقاط مفعّلة للـ ${gameState.teamNames[teamIndex]}! ستُحسب للسؤال القادم.`);
}

function activateSilence(teamIndex) {
  if (teamIndex === 0 && gameState.team1SilenceUsed) return;
  if (teamIndex === 1 && gameState.team2SilenceUsed) return;

  if (teamIndex === 0) {
    gameState.team1SilenceUsed = true;
  } else {
    gameState.team2SilenceUsed = true;
  }

  updateLifelineButtons();
  saveState();
  playSound("click");
  alert(`🤫 تم استخدام الإسكات ضد فريق ${teamIndex === 0 ? 2 : 1}! لا يجوز لهم الكلام للسؤال القادم.`);
}

function updateLifelineButtons() {
  const t1d = document.getElementById("team1DoubleBtn");
  const t2d = document.getElementById("team2DoubleBtn");
  const t1s = document.getElementById("team1SilenceBtn");
  const t2s = document.getElementById("team2SilenceBtn");

  t1d.disabled = gameState.team1DoubleUsed;
  t2d.disabled = gameState.team2DoubleUsed;
  t1s.disabled = gameState.team1SilenceUsed;
  t2s.disabled = gameState.team2SilenceUsed;

  if (gameState.team1DoubleUsed) t1d.style.opacity = "0.3";
  if (gameState.team2DoubleUsed) t2d.style.opacity = "0.3";
  if (gameState.team1SilenceUsed) t1s.style.opacity = "0.3";
  if (gameState.team2SilenceUsed) t2s.style.opacity = "0.3";
}

function playSound(type) {
  if (!gameState.soundsEnabled) return;
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const freqs = { correct: 523, wrong: 220, click: 600 };
    osc.frequency.value = freqs[type] || 400;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime + 0.15);
  } catch (e) {  }
}

function toggleAudio() {
  if (!currentSongAudio) return;
  if (currentSongAudio.paused) {
    currentSongAudio.play().catch(() => {});
    el.audioControlBtn.textContent = "⏸️ إيقاف الصوت";
  } else {
    currentSongAudio.pause();
    el.audioControlBtn.textContent = "▶️ تشغيل الصوت";
  }
}

function stopAudio() {
  if (currentSongAudio) {
    currentSongAudio.pause();
    currentSongAudio.currentTime = 0;
    currentSongAudio = null;
  }
}

function updateScoreDisplay() {
  el.team1Score.value = gameState.scores[0];
  el.team2Score.value = gameState.scores[1];
  el.team1NameLabel.textContent = gameState.teamNames[0];
  el.team2NameLabel.textContent = gameState.teamNames[1];
}

function checkAllUsed() {

  let totalCells = 0;
  categories.forEach(cat => {
    [100, 200, 300, 400, 500].forEach(v => {
      if (questionData.some(q => q.category === cat && q.points === v)) {
        totalCells += 2; // بطاقتان لكل خلية
      }
    });
  });

  if (gameState.usedCards.length >= totalCells && totalCells > 0) {
    setTimeout(endGame, 500);
  }
}

function endGame() {
  stopModalTimer();
  stopAudio();
  gameState.gameEnded = true;

  const s0 = gameState.scores[0];
  const s1 = gameState.scores[1];
  let title = "انتهت اللعبة! 🎉";
  let text = "";

  if (s0 > s1) {
    text = `🏆 الفائز هو: ${gameState.teamNames[0]}\n${s0} نقطة مقابل ${s1} نقطة`;
  } else if (s1 > s0) {
    text = `🏆 الفائز هو: ${gameState.teamNames[1]}\n${s1} نقطة مقابل ${s0} نقطة`;
  } else {
    text = `🤝 تعادل! كلا الفريقين على ${s0} نقطة`;
  }

  el.celebrationTitle.textContent = title;
  el.celebrationText.textContent = text;
  el.celebrationOverlay.classList.remove("hidden");
  saveState();
}

function openSettings() {
  el.timerRange.value = gameState.timerDuration;
  el.timerRangeValue.textContent = gameState.timerDuration + " ثانية";
  el.soundToggle.checked = gameState.soundsEnabled;
  el.settingsModal.classList.remove("hidden");
}

function closeSettings() {
  el.settingsModal.classList.add("hidden");
}

function applySettings() {
  gameState.timerDuration = parseInt(el.timerRange.value);
  gameState.soundsEnabled = el.soundToggle.checked;
  saveState();
  closeSettings();
}

function resetScores() {
  if (!confirm("هل تريد تصفير النقاط؟")) return;
  gameState.scores = [0, 0];
  saveState();
  updateScoreDisplay();
}

function restartGame() {
  if (!confirm("هل تريد بدء لعبة جديدة؟ سيتم مسح كل شيء.")) return;
  stopModalTimer();
  stopAudio();
  const names = [...gameState.teamNames];
  const duration = gameState.timerDuration;
  const sounds = gameState.soundsEnabled;
  gameState = createDefaultState();
  gameState.teamNames = names;
  gameState.timerDuration = duration;
  gameState.soundsEnabled = sounds;
  gameState.screen = "home";
  saveState();
  el.celebrationOverlay.classList.add("hidden");
  el.questionModal.classList.add("hidden");
  el.settingsModal.classList.add("hidden");
  document.body.classList.remove("no-scroll");
  showHomeScreen();
}

function hardReset() {
  if (!confirm("⚠️ هل تريد إعادة ضبط المصنع الكاملة؟")) return;
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

window.addEventListener("DOMContentLoaded", initGame);