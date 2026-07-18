/* ==========================================================================
   Discovery Grammar - Game Logic & Jungle Canvas Effects
   ========================================================================== */

// 1. High School Advanced Relative Grammar Database
const gameData = {
  // Category 1: 관계대명사 (Relative Clauses)
  "relative-clauses": [
    {
      korean: "내가 은퇴했다고 생각했던 그 교수는 새로운 강좌를 가르치고 있는 것으로 밝혀졌다.",
      english: ["The professor", "whom I thought", "was retired", "turned out to be", "teaching", "a new course."],
      chunks: ["was retired", "turned out to be", "whom I thought", "teaching", "The professor", "a new course."],
      emphasis: ["whom I thought", "turned out to be"],
      hint: {
        formula: "선행사 + 관계대명사 + [삽입절: 주어 + 동사] + (관계사절 내) 동사 ~ + 전체문장 본동사",
        vocab: "professor: 교수, retired: 은퇴한, turn out to be: ~임이 드러나다",
        desc: "관계대명사 뒤에 'I thought'(내가 생각하기에)가 삽입된 형태입니다. 관계사절 내 동사인 'was retired' 앞이므로 주격 대용으로 'whom'이나 'who'를 씁니다."
      }
    },
    {
      korean: "이곳은 혁신적인 실험들이 매일 수행되는 연구 시설이다.",
      english: ["This is", "the research facility", "in which", "groundbreaking experiments", "are conducted", "daily."],
      chunks: ["are conducted", "groundbreaking experiments", "the research facility", "This is", "daily.", "in which"],
      emphasis: ["in which", "are conducted"],
      hint: {
        formula: "선행사(장소) + 전치사 + 관계대명사 + 완전한 격식 문장",
        vocab: "facility: 시설, groundbreaking: 획기적인/혁신적인, conduct: 수행하다",
        desc: "전치사 'in'이 관계대명사 'which' 앞에 위치하여 뒤에 완벽한 수동태 형식 문장(experiments are conducted)이 뒤따릅니다."
      }
    },
    {
      korean: "그녀는 독창적인 비전이 패션 산업 전체를 변화시킨 디자이너이다.",
      english: ["She is", "the designer", "whose unique vision", "transformed", "the entire", "fashion industry."],
      chunks: ["transformed", "the entire", "whose unique vision", "the designer", "She is", "fashion industry."],
      emphasis: ["whose unique vision", "transformed"],
      hint: {
        formula: "선행사 + 소유격 관계대명사(whose) + 명사 + 동사 + 목적어",
        vocab: "designer: 디자이너, unique vision: 독창적 비전, transform: 변형시키다/변화시키다",
        desc: "선행사(the designer)의 소유격 명사구 역할을 수행하는 'whose'가 뒤따르는 명사 'unique vision'을 수식합니다."
      }
    },
    {
      korean: "우리는 홍수로 인해 집 전체가 파괴된 가족들을 도와야 한다.",
      english: ["We must assist", "the families", "all of whose homes", "were destroyed", "by the flood."],
      chunks: ["the families", "by the flood.", "were destroyed", "We must assist", "all of whose homes"],
      emphasis: ["all of whose homes", "were destroyed"],
      hint: {
        formula: "선행사 + [수량사 + of + 소유격 관계대명사] + 명사 + 동사(수동태)",
        vocab: "assist: 돕다, destroy: 파괴하다, flood: 홍수",
        desc: "'the families'의 집들 중 전체를 가리켜 'all of whose homes' 형태로 소유격 관계대명사 앞에 수량 표현을 결합한 고급 구문입니다."
      }
    },
    {
      korean: "그들이 압박감 속에서 내린 결정은 회사에 지속적인 영향을 미쳤다.",
      english: ["The decision", "which they made", "under pressure", "had", "a lasting impact", "on the company."],
      chunks: ["on the company.", "which they made", "had", "under pressure", "The decision", "a lasting impact"],
      emphasis: ["which they made", "had"],
      hint: {
        formula: "주어(선행사) + [관계대명사 + 주어 + 동사] + (부사구) + 본동사 + 목적어",
        vocab: "under pressure: 압박 하에, lasting impact: 지속적인 영향, company: 회사",
        desc: "관계대명사절 'which they made'가 주어 'The decision' 바로 뒤에 위치하여 주어와 본동사 'had' 사이가 멀어져 있는 구조입니다."
      }
    }
  ],
  // Category 2: 관계부사 (Relative Adverbs)
  "subjunctive-past": [
    {
      korean: "그때가 그 젊은 과학자가 그 이론의 진실을 깨달았던 순간이었다.",
      english: ["That was", "the moment", "when the young scientist", "realized", "the truth", "of the theory."],
      chunks: ["realized", "when the young scientist", "the moment", "That was", "of the theory.", "the truth"],
      emphasis: ["when the young scientist", "realized"],
      hint: {
        formula: "선행사(시간) + 관계부사(when) + 완전한 문장",
        vocab: "moment: 순간, scientist: 과학자, realize: 깨닫다, theory: 이론",
        desc: "시간을 나타내는 명사 'the moment'를 선행사로 삼아 관계부사 'when'이 이끄는 완벽한 구조의 절이 연결됩니다."
      }
    },
    {
      korean: "그들이 그 제안을 거절한 이유는 모든 이들에게 미스터리로 남아 있다.",
      english: ["The reason why", "they rejected", "the proposal", "remains", "a mystery", "to everyone."],
      chunks: ["the proposal", "The reason why", "remains", "they rejected", "to everyone.", "a mystery"],
      emphasis: ["The reason why", "remains"],
      hint: {
        formula: "주어(The reason why ~) + 본동사(remains) + 보어(a mystery) + 수식어",
        vocab: "reject: 거절하다, proposal: 제안, remain: ~로 남다, mystery: 불가사의/미스터리",
        desc: "관계부사 'why'가 이끄는 절이 주어인 'The reason'을 수식하며, 본동사는 단수 형태인 'remains'가 쓰였습니다."
      }
    },
    {
      korean: "그들은 아이들이 자연 속에서 안전하게 놀 수 있는 아름다운 공원을 지었다.",
      english: ["They built", "a beautiful park", "where children", "could play safely", "in nature."],
      chunks: ["where children", "They built", "in nature.", "could play safely", "a beautiful park"],
      emphasis: ["where children", "could play safely"],
      hint: {
        formula: "선행사(장소) + 관계부사(where) + 완전한 문장",
        vocab: "build-built: 짓다, safely: 안전하게, nature: 자연",
        desc: "장소 선행사 'a beautiful park' 뒤에 관계부사 'where'와 주어/동사/부사가 완전하게 갖춰진 절이 연결됩니다."
      }
    },
    {
      korean: "이것이 지역 사회가 재정 위기를 어떻게 극복해냈는지의 방식이다.",
      english: ["This is", "how the local community", "managed to overcome", "the financial crisis."],
      chunks: ["how the local community", "managed to overcome", "This is", "the financial crisis."],
      emphasis: ["how the local community", "managed to overcome"],
      hint: {
        formula: "주어 + be동사 + [관계부사 how + 완전한 문장] (the way와 how는 공존 불가)",
        vocab: "local community: 지역 사회, manage to: 겨우 ~해내다, overcome: 극복하다, financial crisis: 재정 위기",
        desc: "방법을 나타낼 때 선행사 'the way'와 관계부사 'how'는 문법 규칙상 동시에 쓸 수 없으므로 'how'만 단독으로 명사절을 이끕니다."
      }
    },
    {
      korean: "기술적 발전이 예상치 못한 사회적 문제를 만들어내는 많은 사례가 있다.",
      english: ["There are", "many cases", "where technological advancements", "create", "unexpected", "social issues."],
      chunks: ["many cases", "unexpected", "create", "There are", "social issues.", "where technological advancements"],
      emphasis: ["where technological advancements", "create"],
      hint: {
        formula: "선행사(추상적 장소/상황) + 관계부사(where) + 완전한 문장",
        vocab: "case: 사례/경우, technological advancement: 기술적 발전, unexpected: 예상치 못한",
        desc: "cases, situations 등 물리적인 장소가 아닌 추상적인 '상황/사례'를 나타내는 명사도 관계부사 'where'로 수식할 수 있습니다."
      }
    }
  ],
  // Category 3: 관계대명사 대용어 (Relative Substitutes & Special Relatives)
  "five-sentence-types": [
    {
      korean: "예외가 없는 규칙은 없다.",
      english: ["There is", "no rule", "but has", "some exceptions", "to it."],
      chunks: ["some exceptions", "but has", "no rule", "to it.", "There is"],
      emphasis: ["but has"],
      hint: {
        formula: "부정어 선행사 + 유사관계대명사(but = that ~ not) + 동사",
        vocab: "rule: 규칙, exception: 예외, to it: 그것에 대한",
        desc: "유사관계대명사 'but'은 부정어(no)가 포함된 선행사를 수식하며, 그 자체로 'that ~ not(하지 않는)'의 의미를 내포하고 있습니다."
      }
    },
    {
      korean: "그는 평생 동안 읽을 수 있는 것보다 더 많은 책을 가지고 있다.",
      english: ["He has", "more books", "than he can read", "in a lifetime."],
      chunks: ["in a lifetime.", "than he can read", "He has", "more books"],
      emphasis: ["than he can read"],
      hint: {
        formula: "비교급 선행사(more + 명사) + 유사관계대명사(than) + 주어 + 동사(목적어 격)",
        vocab: "more books: 더 많은 책, lifetime: 평생/수명",
        desc: "선행사에 비교급 표현(more)이 붙어 있어, 관계대명사 대신 비교를 동반하는 유사관계대명사 'than'이 이끄는 절이 수식합니다."
      }
    },
    {
      korean: "예상했던 대로, 그 새로운 모델은 많은 대중의 관심을 끌었다.",
      english: ["As was expected,", "the new model", "attracted", "a lot of", "public attention."],
      chunks: ["the new model", "a lot of", "As was expected,", "public attention.", "attracted"],
      emphasis: ["As was expected,", "attracted"],
      hint: {
        formula: "유사관계대명사 As(주절 전체를 수식) + be동사 + P.P., 주절(주어 + 동사 ~)",
        vocab: "expect: 기대하다/예상하다, attract: 끌다/매료시키다, attention: 관심",
        desc: "유사관계대명사 'as'는 문두에 나와 뒷문장(주절) 전체를 선행사로 삼아 '~하는 바와 같이/대로'의 뜻으로 쓰입니다."
      }
    },
    {
      korean: "우리는 이 자원봉사 프로젝트에 참여하고 싶어 하는 사람은 누구든지 환영할 것이다.",
      english: ["We will welcome", "whoever wants", "to participate in", "this volunteer project."],
      chunks: ["whoever wants", "this volunteer project.", "to participate in", "We will welcome"],
      emphasis: ["whoever wants", "to participate in"],
      hint: {
        formula: "타동사 + [복합관계대명사 whoever(=anyone who) + 동사 ~] (명사절)",
        vocab: "welcome: 환영하다, participate in: ~에 참여하다, volunteer: 자원봉사",
        desc: "'whoever'가 이끄는 명사절이 전체 문장의 동사 'welcome'의 목적어 역할을 하며, '~하는 사람은 누구나'로 해석됩니다."
      }
    },
    {
      korean: "당신의 여행 일정에 가장 잘 맞는 옵션은 무엇이든 선택해도 좋습니다.",
      english: ["You can choose", "whichever option", "fits", "your travel schedule", "best."],
      chunks: ["fits", "You can choose", "best.", "your travel schedule", "whichever option"],
      emphasis: ["whichever option", "fits"],
      hint: {
        formula: "타동사 + [복합관계형용사 whichever + 명사 + 동사 ~] (명사절)",
        vocab: "choose: 선택하다, fit: 들어맞다, travel schedule: 여행 일정",
        desc: "'whichever'가 뒤의 명사 'option'을 수식하는 복합관계형용사로 쓰여 명사절 전체가 'choose'의 목적어가 됩니다."
      }
    }
  ]
};

// 2. Global State Variables
let activeCategory = "relative-clauses";
let solvedQuestions = {
  "relative-clauses": [], 
  "subjunctive-past": [],
  "five-sentence-types": []
};
let currentQuestionIndex = 0;
let selectedChunks = []; 

// 3. Jungle Canvas Engine: Leaves & Fireflies
const canvas = document.getElementById("space-canvas");
const ctx = canvas.getContext("2d");

let leaves = [];
let fireflies = [];
let celebrationParticles = [];

const leafCount = 20;
const fireflyCount = 25;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initJungleAssets();
}

function initJungleAssets() {
  leaves = [];
  fireflies = [];
  
  // Initialize floating leaves
  for (let i = 0; i < leafCount; i++) {
    leaves.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 12 + 8,
      speedX: Math.random() * 0.4 + 0.1,
      speedY: Math.random() * 0.6 + 0.3,
      angle: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 0.015,
      // Pale eco jungle greens
      color: `rgba(${Math.floor(Math.random() * 30 + 60)}, ${Math.floor(Math.random() * 40 + 150)}, ${Math.floor(Math.random() * 30 + 100)}, ${Math.random() * 0.08 + 0.05})`
    });
  }

  // Initialize fireflies
  for (let i = 0; i < fireflyCount; i++) {
    fireflies.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.8,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.4 + 0.1), // Drift upwards
      alpha: Math.random(),
      fadeSpeed: Math.random() * 0.008 + 0.004,
      fadeDirection: Math.random() > 0.5 ? 1 : -1
    });
  }
}

// Draw single leaf on canvas
function drawJungleLeaf(ctx, x, y, size, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.6, -size * 0.5, 0, size);
  ctx.quadraticCurveTo(-size * 0.6, -size * 0.5, 0, -size);
  ctx.fill();
  ctx.restore();
}

// Draw firefly glow
function drawJungleFirefly(ctx, x, y, radius, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.5);
  gradient.addColorStop(0, 'rgba(255, 220, 50, 1)');
  gradient.addColorStop(0.3, 'rgba(255, 175, 20, 0.5)');
  gradient.addColorStop(1, 'rgba(255, 175, 20, 0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius * 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function createCelebrationParticles(x, y) {
  // Jungle Leaves & Adventure Amber Golden dust
  const colors = ["#2d6a4f", "#52b788", "#74c69d", "#ff9f1c", "#ffca3a"];
  for (let i = 0; i < 65; i++) {
    celebrationParticles.push({
      x: x,
      y: y,
      isLeaf: Math.random() > 0.4,
      size: Math.random() * 10 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10 - 2, // Slight upward push
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.1,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.012
    });
  }
}

function drawJungle() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // 1. Draw drifting leaves
  for (let leaf of leaves) {
    leaf.x += leaf.speedX;
    leaf.y += leaf.speedY;
    leaf.angle += leaf.spinSpeed;
    
    // Wrap around bottom/right
    if (leaf.y > canvas.height + 20) {
      leaf.y = -20;
      leaf.x = Math.random() * canvas.width;
    }
    if (leaf.x > canvas.width + 20) {
      leaf.x = -20;
      leaf.y = Math.random() * canvas.height;
    }
    
    drawJungleLeaf(ctx, leaf.x, leaf.y, leaf.size, leaf.angle, leaf.color);
  }

  // 2. Draw fireflies
  for (let ff of fireflies) {
    ff.x += ff.vx;
    ff.y += ff.vy;
    
    // Twinkle alpha management
    ff.alpha += ff.fadeSpeed * ff.fadeDirection;
    if (ff.alpha <= 0.1 || ff.alpha >= 0.9) {
      ff.fadeDirection *= -1;
    }
    
    // Wrap around screen top/left/right
    if (ff.y < -10) {
      ff.y = canvas.height + 10;
      ff.x = Math.random() * canvas.width;
    }
    if (ff.x < -10 || ff.x > canvas.width + 10) {
      ff.vx *= -1;
    }
    
    drawJungleFirefly(ctx, ff.x, ff.y, ff.radius, ff.alpha);
  }

  // 3. Draw celebration leaf bursts
  for (let i = celebrationParticles.length - 1; i >= 0; i--) {
    let p = celebrationParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06; // leaf gravity
    p.angle += p.spin;
    p.alpha -= p.decay;
    
    if (p.alpha <= 0) {
      celebrationParticles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = p.alpha;
    
    if (p.isLeaf) {
      drawJungleLeaf(ctx, p.x, p.y, p.size, p.angle, p.color);
    } else {
      // Golden star dust
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  requestAnimationFrame(drawJungle);
}

// 4. Game Lifecycle & Core Logic
function loadGameState() {
  const savedState = localStorage.getItem("discoveryGrammarState");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      solvedQuestions = parsed.solvedQuestions || solvedQuestions;
      activeCategory = parsed.activeCategory || activeCategory;
    } catch (e) {
      console.error("Failed to parse saved state:", e);
    }
  }
}

function saveGameState() {
  const stateToSave = {
    solvedQuestions,
    activeCategory
  };
  localStorage.setItem("discoveryGrammarState", JSON.stringify(stateToSave));
}

function calculateProgress() {
  const categories = Object.keys(gameData);
  let totalSolved = 0;
  let totalQuestions = 0;

  categories.forEach(cat => {
    totalQuestions += gameData[cat].length;
    totalSolved += solvedQuestions[cat].length;
  });

  const percent = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0;
  
  // Update overall progress bar
  document.getElementById("total-progress-fill").style.width = `${percent}%`;
  document.getElementById("total-progress-percent").textContent = `${percent}%`;

  // Update tabs individual progress
  updateTabIndicators();
}

function updateTabIndicators() {
  const categories = Object.keys(gameData);
  
  categories.forEach(cat => {
    const total = gameData[cat].length;
    const solved = solvedQuestions[cat].length;
    const ratioText = `${solved}/${total}`;
    const percent = total > 0 ? (solved / total) * 100 : 0;
    
    let ratioElId = "";
    let shipElId = "";
    
    if (cat === "relative-clauses") {
      ratioElId = "ratio-rel";
      shipElId = "ship-rel";
    } else if (cat === "subjunctive-past") {
      ratioElId = "ratio-sub";
      shipElId = "ship-sub";
    } else if (cat === "five-sentence-types") {
      ratioElId = "ratio-five";
      shipElId = "ship-five";
    }
    
    document.getElementById(ratioElId).textContent = ratioText;
    document.getElementById(shipElId).style.left = `calc(${percent}% - 8px)`;
  });
}

function selectNextAvailableQuestion() {
  const total = gameData[activeCategory].length;
  const solved = solvedQuestions[activeCategory];
  
  for (let i = 0; i < total; i++) {
    if (!solved.includes(i)) {
      currentQuestionIndex = i;
      return;
    }
  }
  
  currentQuestionIndex = 0;
}

function renderQuestion() {
  const data = gameData[activeCategory][currentQuestionIndex];
  
  // Explicitly clear selection state array to prevent previous answers from lingering
  selectedChunks = [];
  
  document.getElementById("current-question-num").textContent = `${currentQuestionIndex + 1} / ${gameData[activeCategory].length}`;
  document.getElementById("korean-sentence").textContent = data.korean;
  
  const builderZone = document.getElementById("sentence-builder-zone");
  builderZone.className = "sentence-builder-zone"; 
  
  builderZone.innerHTML = `
    <div class="empty-state-text" id="empty-state-text">
      <i class="fa-solid fa-hand-pointer"></i>
      아래 단어 조각을 클릭하여 알맞은 순서로 문장을 조립하세요.
    </div>
  `;
  
  const deck = document.getElementById("word-pool-deck");
  deck.innerHTML = "";
  
  data.chunks.forEach((chunk, index) => {
    const card = document.createElement("button");
    card.className = "word-card";
    card.textContent = chunk;
    card.dataset.index = index;
    card.dataset.text = chunk;
    
    // Check highlight
    if (data.emphasis.includes(chunk)) {
      card.classList.add("highlight");
    }
    
    card.addEventListener("click", () => selectWord(card));
    deck.appendChild(card);
  });

  document.getElementById("feedback-banner").classList.add("hidden");
  updateCheckButtonState();
}

function selectWord(cardElement) {
  if (cardElement.classList.contains("disabled")) return;
  
  const text = cardElement.dataset.text;
  const index = cardElement.dataset.index;
  
  selectedChunks.push({ text, index, originalElement: cardElement });
  cardElement.classList.add("disabled");
  
  renderBuilderZone();
  updateCheckButtonState();
}

function deselectWord(itemIndex) {
  const item = selectedChunks[itemIndex];
  if (!item) return;
  
  item.originalElement.classList.remove("disabled");
  selectedChunks.splice(itemIndex, 1);
  
  renderBuilderZone();
  updateCheckButtonState();
}

function renderBuilderZone() {
  const builderZone = document.getElementById("sentence-builder-zone");
  const emptyText = document.getElementById("empty-state-text");
  
  const cards = builderZone.querySelectorAll(".word-card");
  cards.forEach(c => c.remove());
  
  if (selectedChunks.length === 0) {
    emptyText.style.display = "flex";
  } else {
    emptyText.style.display = "none";
    
    selectedChunks.forEach((item, index) => {
      const card = document.createElement("button");
      card.className = "word-card";
      
      if (item.originalElement.classList.contains("highlight")) {
        card.classList.add("highlight");
      }
      
      card.textContent = item.text;
      card.addEventListener("click", () => deselectWord(index));
      builderZone.appendChild(card);
    });
  }
}

function updateCheckButtonState() {
  const checkBtn = document.getElementById("btn-check");
  const data = gameData[activeCategory][currentQuestionIndex];
  
  if (selectedChunks.length === data.chunks.length) {
    checkBtn.disabled = false;
  } else {
    checkBtn.disabled = true;
  }
}

// 5. Interactive Actions & Verification
function checkAnswer() {
  const builderZone = document.getElementById("sentence-builder-zone");
  const data = gameData[activeCategory][currentQuestionIndex];
  
  const userSentence = selectedChunks.map(item => item.text).join(" ");
  const correctSentence = data.english.join(" ");
  
  if (userSentence === correctSentence) {
    builderZone.classList.remove("wrong");
    builderZone.classList.add("correct");
    
    const rect = builderZone.getBoundingClientRect();
    createCelebrationParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    
    if (!solvedQuestions[activeCategory].includes(currentQuestionIndex)) {
      solvedQuestions[activeCategory].push(currentQuestionIndex);
      saveGameState();
      calculateProgress();
    }
    
    showFeedbackBanner(true);
    document.getElementById("btn-check").disabled = true;
    speakSentence(correctSentence);
  } else {
    builderZone.classList.remove("correct");
    builderZone.classList.add("wrong");
    
    // Automatically reset the orbit after showing the shake animation and feedback
    setTimeout(() => {
      builderZone.classList.remove("wrong");
      resetOrbit();
    }, 1000);
    
    showFeedbackBanner(false);
  }
}

function showFeedbackBanner(isCorrect) {
  const banner = document.getElementById("feedback-banner");
  const title = document.getElementById("feedback-title");
  const msg = document.getElementById("feedback-message");
  const nextBtn = document.getElementById("btn-next");
  
  banner.classList.remove("hidden");
  
  if (isCorrect) {
    banner.style.background = "#e8f5e9";
    banner.style.borderColor = "var(--jungle-green)";
    banner.style.boxShadow = "0 4px 20px rgba(76, 175, 80, 0.12)";
    
    title.textContent = "정글 개척 성공!";
    title.style.color = "var(--jungle-green)";
    
    msg.textContent = "문장 단서가 완벽히 결합되었습니다. 다음 유적으로 전진하세요.";
    nextBtn.style.display = "flex";
  } else {
    banner.style.background = "#ffebee";
    banner.style.borderColor = "var(--eco-danger)";
    banner.style.boxShadow = "0 4px 20px rgba(230, 57, 70, 0.12)";
    
    title.textContent = "방향 상실! (배열 실패)";
    title.style.color = "var(--eco-danger)";
    
    msg.textContent = "나침반 방향이 꼬였습니다. 경로 재지정 후 다시 탐험해보세요.";
    nextBtn.style.display = "none";
  }
}

function resetOrbit() {
  renderQuestion();
}

function showHint() {
  const data = gameData[activeCategory][currentQuestionIndex];
  
  document.getElementById("hint-formula").textContent = data.hint.formula;
  document.getElementById("hint-vocab").textContent = data.hint.vocab;
  document.getElementById("hint-desc").textContent = data.hint.desc;
  
  document.getElementById("hint-modal").classList.remove("hidden");
}

function closeHint() {
  document.getElementById("hint-modal").classList.add("hidden");
}

// 6. Navigation and Tab Switches
function switchCategory(category, tabBtnElement) {
  activeCategory = category;
  
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  tabBtnElement.classList.add("active");
  
  selectNextAvailableQuestion();
  renderQuestion();
  saveGameState();
}

function loadNextQuestion() {
  const total = gameData[activeCategory].length;
  const solved = solvedQuestions[activeCategory];
  
  if (solved.length < total) {
    selectNextAvailableQuestion();
    renderQuestion();
  } else {
    alert("축하합니다! 이 지역의 모든 탐험을 마쳤습니다. 다음 개척 탭을 클릭하여 모험을 이어가세요!");
    
    const keys = Object.keys(gameData);
    const currIndex = keys.indexOf(activeCategory);
    const nextIndex = (currIndex + 1) % keys.length;
    const nextCategory = keys[nextIndex];
    
    let tabId = "";
    if (nextCategory === "relative-clauses") tabId = "tab-rel";
    else if (nextCategory === "subjunctive-past") tabId = "tab-sub";
    else if (nextCategory === "five-sentence-types") tabId = "tab-five";
    
    switchCategory(nextCategory, document.getElementById(tabId));
  }
}

// 7. Event Binding & Init
window.addEventListener("resize", resizeCanvas);

document.addEventListener("DOMContentLoaded", () => {
  resizeCanvas();
  drawJungle();
  
  loadGameState();
  
  let activeTabId = "tab-rel";
  if (activeCategory === "subjunctive-past") activeTabId = "tab-sub";
  else if (activeCategory === "five-sentence-types") activeTabId = "tab-five";
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById(activeTabId).classList.add("active");
  
  selectNextAvailableQuestion();
  renderQuestion();
  calculateProgress();
  
  document.getElementById("tab-rel").addEventListener("click", function() {
    switchCategory("relative-clauses", this);
  });
  document.getElementById("tab-sub").addEventListener("click", function() {
    switchCategory("subjunctive-past", this);
  });
  document.getElementById("tab-five").addEventListener("click", function() {
    switchCategory("five-sentence-types", this);
  });
  
  // Core Buttons
  document.getElementById("btn-check").addEventListener("click", checkAnswer);
  document.getElementById("btn-reset").addEventListener("click", resetOrbit);
  document.getElementById("btn-hint").addEventListener("click", showHint);
  document.getElementById("btn-next").addEventListener("click", loadNextQuestion);
  
  // Modal Buttons
  document.getElementById("close-modal").addEventListener("click", closeHint);
  document.getElementById("btn-hint-close").addEventListener("click", closeHint);
  
  document.getElementById("hint-modal").addEventListener("click", (e) => {
    if (e.target.id === "hint-modal") closeHint();
  });
});

// 8. Text-to-Speech (TTS) Engine - Male Voice Focus
function speakSentence(text) {
  if (!('speechSynthesis' in window)) {
    console.warn("Speech Synthesis is not supported in this browser.");
    return;
  }
  
  // Cancel any ongoing speech synthesis
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.88; // Slightly relaxed reading rate for clarity
  
  // Fetch available voices
  const voices = window.speechSynthesis.getVoices();
  
  // Filter for English voices
  const enVoices = voices.filter(v => v.lang.startsWith('en'));
  
  // Prioritize common English male voice names
  const maleKeywords = ["male", "david", "mark", "george", "google us english", "microsoft david", "natural", "premium"];
  let selectedVoice = null;
  
  for (let keyword of maleKeywords) {
    selectedVoice = enVoices.find(v => v.name.toLowerCase().includes(keyword));
    if (selectedVoice) break;
  }
  
  // Fallback: Use the first English voice if no specific male keyword matches
  if (!selectedVoice && enVoices.length > 0) {
    selectedVoice = enVoices[0];
  }
  
  if (selectedVoice) {
    utterance.voice = selectedVoice;
    
    // Drop pitch slightly for fallbacks to mimic a male tone
    const isExplicitMale = selectedVoice.name.toLowerCase().includes("male") || selectedVoice.name.toLowerCase().includes("david");
    if (!isExplicitMale) {
      utterance.pitch = 0.85; 
    } else {
      utterance.pitch = 1.0;
    }
  } else {
    // Ultimate fallback (system default)
    utterance.pitch = 0.85;
  }
  
  window.speechSynthesis.speak(utterance);
}
