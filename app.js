(() => {
  'use strict';
  const STORAGE_KEY = 'alkears_portal_v1';
  const ELEMENTS = ['불', '물', '바람', '땅', '나무'];
  const ELECTIVES = ['재련술', '연금술', '전술교련학', '마법역사학'];
  const STAT_NAMES = ['마나', '체력', '재련', '연금', '전술', '리더십', '마법역사학', '성품'];
  const BUNDLED_CHARACTERS = [{"id":"bundled-student-takahashi","name":"다카하시","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-01-takahashi.webp","description":"","bundled":true},{"id":"bundled-student-desis","name":"데시스","category":"student","role":"알케어스 학생","gender":"여성","element":"기타","image":"assets/characters/students/student-02-desis.webp","description":"","bundled":true},{"id":"bundled-student-lane","name":"라네","category":"student","role":"알케어스 학생","gender":"여성","element":"기타","image":"assets/characters/students/student-03-lane.webp","description":"","bundled":true},{"id":"bundled-student-romari","name":"로마리","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-04-romari.webp","description":"","bundled":true},{"id":"bundled-student-muchi","name":"무치","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-05-muchi.webp","description":"","bundled":true},{"id":"bundled-student-batsu","name":"바츠","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-06-batsu.webp","description":"","bundled":true},{"id":"bundled-student-seishu","name":"세이슈","category":"student","role":"알케어스 학생","gender":"여성","element":"기타","image":"assets/characters/students/student-07-seishu.webp","description":"","bundled":true},{"id":"bundled-student-cohen","name":"코헨","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-08-cohen.webp","description":"","bundled":true},{"id":"bundled-student-kivior","name":"키비오르","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-09-kivior.webp","description":"","bundled":true},{"id":"bundled-student-kieran","name":"키어런","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-10-kieran.webp","description":"","bundled":true},{"id":"bundled-student-tatsuya","name":"타츠야","category":"student","role":"알케어스 학생","gender":"남성","element":"기타","image":"assets/characters/students/student-11-tatsuya.webp","description":"","bundled":true},{"id":"bundled-student-preha","name":"프레하","category":"student","role":"알케어스 학생","gender":"여성","element":"기타","image":"assets/characters/students/student-12-preha.webp","description":"","bundled":true},{"id":"bundled-student-heiner","name":"헤이너","category":"student","role":"알케어스 학생","gender":"여성","element":"기타","image":"assets/characters/students/student-13-heiner.webp","description":"","bundled":true},{"id":"bundled-faculty-riona","name":"리오나","category":"faculty","role":"알케어스 교수진","gender":"여성","element":"기타","image":"assets/characters/faculty/faculty-01-riona.webp","description":"","bundled":true},{"id":"bundled-faculty-muhwang","name":"무황","category":"faculty","role":"알케어스 교수진","gender":"남성","element":"기타","image":"assets/characters/faculty/faculty-02-muhwang.webp","description":"","bundled":true},{"id":"bundled-faculty-mitsuki","name":"미츠키","category":"faculty","role":"알케어스 교수진","gender":"남성","element":"기타","image":"assets/characters/faculty/faculty-03-mitsuki.webp","description":"","bundled":true},{"id":"bundled-faculty-kei-pshi","name":"케이 프시","category":"faculty","role":"알케어스 교수진","gender":"남성","element":"기타","image":"assets/characters/faculty/faculty-04-kei-pshi.webp","description":"","bundled":true},{"id":"bundled-faculty-craig","name":"크레이그","category":"faculty","role":"알케어스 교수진","gender":"남성","element":"기타","image":"assets/characters/faculty/faculty-05-craig.webp","description":"","bundled":true},{"id":"bundled-faculty-paredes","name":"파레데스","category":"faculty","role":"알케어스 교수진","gender":"남성","element":"기타","image":"assets/characters/faculty/faculty-06-paredes.webp","description":"","bundled":true},{"id":"bundled-faculty-hayden","name":"하이덴","category":"faculty","role":"알케어스 교수진","gender":"남성","element":"기타","image":"assets/characters/faculty/faculty-07-hayden.webp","description":"","bundled":true},{"id":"bundled-faculty-hines","name":"하인스","category":"faculty","role":"알케어스 교수진","gender":"여성","element":"기타","image":"assets/characters/faculty/faculty-08-hines.webp","description":"","bundled":true},{"id":"bundled-faculty-hatsuki","name":"하츠키","category":"faculty","role":"알케어스 교수진","gender":"남성","element":"기타","image":"assets/characters/faculty/faculty-09-hatsuki.webp","description":"","bundled":true},{"id":"bundled-faculty-huon","name":"후온","category":"faculty","role":"알케어스 교수진","gender":"여성","element":"기타","image":"assets/characters/faculty/faculty-10-huon.webp","description":"","bundled":true}];
  const defaultData = () => ({
    profile: { name: '', age: '', gender: '남성', year: '1', semester: '1', major: '', specialization: '', elective1: '', elective2: '' },
    stats: { 마나: 0, 체력: 0, 재련: 0, 연금: 0, 전술: 0, 리더십: 0, 마법역사학: 0, 성품: 0 },
    battle: { win: 0, draw: 0, loss: 0, exp: 0, history: [] },
    exploration: { collected: [], visitedAreas: [], lastFinds: [] },
    academic: { years: {} },
    characters: BUNDLED_CHARACTERS.map(entry => ({ ...entry })), aptitude: null, lastSaved: null
  });
  const BATTLE_STUDENTS = [
    { id:'duelist-a', name:'교내 대련생 A', role:'1학년 학생', gender:'여성', element:'불', hp:100, attack:12, magic:18, mp:36, exp:16, description:'기초 화염 마법을 익힌 1학년 대련 상대입니다.' },
    { id:'duelist-b', name:'교내 대련생 B', role:'2학년 학생', gender:'남성', element:'물', hp:112, attack:13, magic:21, mp:45, exp:20, description:'정교한 마력 제어를 연습하는 2학년 대련 상대입니다.' },
    { id:'duelist-c', name:'교내 대련생 C', role:'전술교련학 수련생', gender:'여성', element:'바람', hp:120, attack:16, magic:19, mp:40, exp:23, description:'빠른 움직임과 빈틈 공략에 능한 대련 상대입니다.' },
    { id:'duelist-d', name:'교내 대련생 D', role:'상급반 학생', gender:'남성', element:'땅', hp:138, attack:17, magic:20, mp:42, exp:27, description:'방어와 반격을 중심으로 훈련하는 상급반 학생입니다.' },
    { id:'duelist-e', name:'교내 대련생 E', role:'마법 실습반 학생', gender:'여성', element:'나무', hp:126, attack:14, magic:24, mp:54, exp:29, description:'식물 마법과 회복 계열 응용을 연습하는 학생입니다.' }
  ];
  const EXPLORATION_AREAS = [
    { id:'garden', name:'중앙 정원', subtitle:'CENTRAL GARDEN', icon:'❧', description:'오래된 나무와 분수 주변에 자연 마력이 머물러 있습니다.', items:[
      {id:'garden-01',name:'이슬 머금은 잎사귀',lore:'새벽의 마력이 맺힌 작은 잎사귀.',stat:'성품',amount:3},
      {id:'garden-02',name:'새싹의 마력 씨앗',lore:'손바닥 위에서 희미한 초록빛을 내는 씨앗.',stat:'마나',amount:3},
      {id:'garden-03',name:'정원의 작은 깃털',lore:'바람과 나무의 마력이 엉겨 있는 깃털.',stat:'체력',amount:2},
      {id:'garden-04',name:'빛바랜 정원 표식',lore:'정원 관리인의 오래된 표식 조각.',stat:'리더십',amount:2}
    ]},
    { id:'library', name:'도서관 구관', subtitle:'OLD LIBRARY', icon:'▤', description:'오래된 서가 사이에 마법 지식의 흔적이 남아 있습니다.', items:[
      {id:'library-01',name:'낡은 주문 메모',lore:'누군가 남긴 기초 주문의 연구 기록.',stat:'마법역사학',amount:3},
      {id:'library-02',name:'마력 잉크병',lore:'아직 마력이 남아 있는 푸른 잉크.',stat:'마나',amount:3},
      {id:'library-03',name:'책갈피 문양 조각',lore:'잊힌 문양이 새겨진 금속 책갈피.',stat:'전술',amount:2},
      {id:'library-04',name:'금서의 봉인 가루',lore:'봉인 문서에 쓰였던 미세한 마력 가루.',stat:'마법역사학',amount:4}
    ]},
    { id:'training', name:'대련장 주변', subtitle:'TRAINING GROUNDS', icon:'⚔', description:'수련생들이 남긴 전투 마력과 장비의 흔적을 찾을 수 있습니다.', items:[
      {id:'training-01',name:'부러진 연습용 검편',lore:'오랜 수련의 흔적이 남은 검 조각.',stat:'재련',amount:3},
      {id:'training-02',name:'마력 충격의 잔향',lore:'대련의 충격이 결정처럼 굳은 흔적.',stat:'전술',amount:3},
      {id:'training-03',name:'낡은 보호대 버클',lore:'여러 차례의 실전을 버텨낸 장비 부품.',stat:'체력',amount:3},
      {id:'training-04',name:'승부사의 휘장',lore:'대련장에서 발견된 작은 휘장.',stat:'리더십',amount:3}
    ]},
    { id:'greenhouse', name:'연금술 온실', subtitle:'ALCHEMY GREENHOUSE', icon:'⚗', description:'희귀 약초와 시약 재료가 자라는 온실입니다.', items:[
      {id:'greenhouse-01',name:'달빛 약초',lore:'달빛을 머금어 은은하게 빛나는 약초.',stat:'연금',amount:3},
      {id:'greenhouse-02',name:'응축된 수액 방울',lore:'식물의 생명력이 작은 방울로 응축되어 있습니다.',stat:'성품',amount:3},
      {id:'greenhouse-03',name:'푸른 포자 주머니',lore:'연금 시약의 재료가 되는 희귀 포자.',stat:'연금',amount:4},
      {id:'greenhouse-04',name:'온실 관리 일지',lore:'식물 생장법이 간략히 적힌 기록지.',stat:'마법역사학',amount:2}
    ]},
    { id:'corridor', name:'오래된 회랑', subtitle:'ANCIENT CORRIDOR', icon:'⌑', description:'사람들의 발길이 뜸한 회랑에는 정체 모를 마력이 남아 있습니다.', items:[
      {id:'corridor-01',name:'균열빛 수정 조각',lore:'희미한 빛이 안쪽에서 맥동하는 수정.',stat:'마나',amount:4},
      {id:'corridor-02',name:'수호자의 낡은 단추',lore:'오래전 학교를 지키던 이의 옷에서 떨어진 단추.',stat:'리더십',amount:3},
      {id:'corridor-03',name:'회랑의 수수께끼 문장',lore:'벽면에 남겨진 해석되지 않은 문장 조각.',stat:'마법역사학',amount:4},
      {id:'corridor-04',name:'희미한 생명 불씨',lore:'사라지지 않고 남은 작은 생명의 마력.',stat:'성품',amount:4}
    ]}
  ];
  const RARITY_TIERS = [
    { id:'common', label:'일반', weight:60, icon:'✦' },
    { id:'uncommon', label:'고급', weight:25, icon:'◆' },
    { id:'rare', label:'희귀', weight:12, icon:'✧' },
    { id:'epic', label:'특급', weight:3, icon:'❖' }
  ];
  const AREA_SCENES = { garden:'assets/scenes/garden.png', library:'assets/scenes/library.png', training:'assets/scenes/arena.png', greenhouse:'assets/scenes/greenhouse.png', corridor:'assets/scenes/corridor.png' };
  EXPLORATION_AREAS.forEach(area => area.items.forEach((item,index) => { item.rarity = RARITY_TIERS[index]?.id || 'common'; }));
  let activeBattle = null;
  let selectedAreaId = 'garden';
  let data = loadData();
  let toastTimer;
  let currentQuestion = 0;
  let answers = [];
  const questions = [
    { q: '예상하지 못한 위기에 처했습니다. 가장 먼저 무엇을 하겠습니까?', a: [
      ['상대가 대응하기 전에 강하게 돌파한다.', '불', '전술교련학'], ['주변의 흐름을 읽고 유연하게 대응한다.', '물', '마법역사학'], ['상황을 안정시키고 방어선을 만든다.', '땅', '재련술'], ['빠르게 움직여 허점을 찾아낸다.', '바람', '전술교련학'], ['동료를 보호하고 모두가 살아남을 방법을 찾는다.', '나무', '연금술']] },
    { q: '가장 흥미롭게 느껴지는 마법의 모습은?', a: [
      ['모든 것을 태울 듯한 압도적인 화염', '불', '전술교련학'], ['형태를 바꾸며 흐르는 물결', '물', '마법역사학'], ['흔들리지 않는 대지와 단단한 암석', '땅', '재련술'], ['하늘을 가르는 바람과 번개', '바람', '전술교련학'], ['생명을 자라게 하는 숲과 식물', '나무', '연금술']] },
    { q: '팀 과제를 맡는다면 어떤 역할이 편한가요?', a: [
      ['목표를 정하고 먼저 행동하는 역할', '불', '전술교련학'], ['여러 의견을 조율하고 해결책을 찾는 역할', '물', '마법역사학'], ['계획을 세우고 빈틈없이 뒷받침하는 역할', '땅', '재련술'], ['빠르게 판단하고 변수에 대응하는 역할', '바람', '전술교련학'], ['팀원들의 상태를 살피고 돕는 역할', '나무', '연금술']] },
    { q: '학교에서 가장 먼저 방문하고 싶은 장소는?', a: [
      ['실전 마법을 연습하는 훈련장', '불', '전술교련학'], ['오래된 기록이 가득한 도서관', '물', '마법역사학'], ['무기와 장비를 다루는 공방', '땅', '재련술'], ['대련과 전술을 연구하는 교련장', '바람', '전술교련학'], ['약초와 희귀 식물을 기르는 온실', '나무', '연금술']] },
    { q: '마법을 익힐 때 가장 중요하다고 생각하는 것은?', a: [
      ['강력한 위력과 결단력', '불', '전술교련학'], ['정교한 제어와 응용력', '물', '마법역사학'], ['기초를 다지는 꾸준함과 안정성', '땅', '재련술'], ['순간적인 판단력과 속도', '바람', '전술교련학'], ['생명에 대한 이해와 세심함', '나무', '연금술']] },
    { q: '새로운 분야를 배울 기회가 생긴다면?', a: [
      ['공격 마법과 전투 기술', '불', '전술교련학'], ['고대 마법과 역사 속 지식', '물', '마법역사학'], ['장비 제작과 무기 관리', '땅', '재련술'], ['전략 수립과 실전 지휘', '바람', '전술교련학'], ['약품과 신비한 식물의 활용', '나무', '연금술']] },
    { q: '동료가 실수해 팀이 위험해졌습니다. 당신의 선택은?', a: [
      ['내가 앞장서서 상황을 뒤집는다.', '불', '전술교련학'], ['상황을 분석해 가장 안전한 길을 찾는다.', '물', '마법역사학'], ['동료를 지키며 피해를 최소화한다.', '땅', '재련술'], ['빠르게 움직여 위험 요소를 제거한다.', '바람', '전술교련학'], ['부상자를 돌보고 팀을 재정비한다.', '나무', '연금술']] },
    { q: '졸업할 때 어떤 마법사로 기억되고 싶나요?', a: [
      ['누구도 맞설 수 없는 강력한 마법사', '불', '전술교련학'], ['어떤 상황에도 답을 찾아내는 현명한 마법사', '물', '마법역사학'], ['믿고 등을 맡길 수 있는 든든한 마법사', '땅', '재련술'], ['자유롭고 누구보다 빠르게 길을 여는 마법사', '바람', '전술교련학'], ['사람과 생명을 지키는 따뜻한 마법사', '나무', '연금술']] }
  ];
  function inferCharacterCategory(entry) {
    if (entry && (entry.category === 'faculty' || entry.category === 'student')) return entry.category;
    const role = String(entry?.role || '');
    return /교수|교직원|교관|학장|교사|강사/.test(role) ? 'faculty' : 'student';
  }
  function normalizeCharacterImage(category, raw) {
    const value = String(raw || '').trim().replace(/^\.\//, '');
    if (!value) return '';
    if (/^(https?:|data:|blob:)/i.test(value) || value.startsWith('assets/')) return value;
    const folder = category === 'faculty' ? 'assets/characters/faculty/' : 'assets/characters/students/';
    return folder + value.replace(/^\/+/, '');
  }
  function characterCategoryLabel(category) { return category === 'faculty' ? '교수진' : '학생'; }
  function updateCharacterImagePreview() {
    const category = $('characterCategory').value || 'student';
    const imagePath = normalizeCharacterImage(category, $('characterImage').value);
    const hint = $('characterImagePathHint');
    const folder = category === 'faculty' ? 'assets/characters/faculty/' : 'assets/characters/students/';
    hint.textContent = imagePath ? `연결 경로: ${imagePath}` : `저장 위치: ${folder}파일명`;
    const wrap = $('characterImagePreviewWrap');
    const img = $('characterImagePreview');
    if (!imagePath) { wrap.classList.add('hidden'); img.removeAttribute('src'); return; }
    img.onerror = () => { wrap.classList.add('hidden'); };
    img.onload = () => wrap.classList.remove('hidden');
    img.src = imagePath;
  }

  function mergeBundledCharacters(existingCharacters) {
    const remaining = Array.isArray(existingCharacters)
      ? existingCharacters.map(entry => ({ gender: '미상', ...entry, category: inferCharacterCategory(entry), image: entry.image || '' }))
      : [];
    const bundled = BUNDLED_CHARACTERS.map(seed => {
      let matchIndex = remaining.findIndex(entry => entry.id === seed.id);
      if (matchIndex < 0) matchIndex = remaining.findIndex(entry => entry.name === seed.name && inferCharacterCategory(entry) === seed.category);
      const previous = matchIndex >= 0 ? remaining.splice(matchIndex, 1)[0] : null;
      return {
        ...seed,
        ...(previous || {}),
        id: seed.id,
        name: seed.name,
        category: seed.category,
        image: seed.image,
        bundled: true,
        role: previous?.role && previous.role !== '소속 미기록' ? previous.role : seed.role,
        gender: previous?.gender && previous.gender !== '미상' ? previous.gender : seed.gender,
        element: previous?.element && previous.element !== '기타' ? previous.element : seed.element,
        description: previous?.description ?? seed.description
      };
    });
    // Keep user-created entries, but do not duplicate a bundled person by name/category.
    const extras = remaining.filter(entry => !BUNDLED_CHARACTERS.some(seed => entry.name === seed.name && inferCharacterCategory(entry) === seed.category));
    return [...bundled, ...extras];
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultData();
      const parsed = JSON.parse(saved);
      const base = defaultData();
      return {
        ...base, ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}), gender: (parsed.profile || {}).gender || '남성' },
        stats: { ...base.stats, ...(parsed.stats || {}) },
        battle: { ...base.battle, ...(parsed.battle || {}), history: Array.isArray(parsed.battle?.history) ? parsed.battle.history : [] },
        exploration: { ...base.exploration, ...(parsed.exploration || {}), collected: Array.isArray(parsed.exploration?.collected) ? parsed.exploration.collected : [], visitedAreas: Array.isArray(parsed.exploration?.visitedAreas) ? parsed.exploration.visitedAreas : [], lastFinds: Array.isArray(parsed.exploration?.lastFinds) ? parsed.exploration.lastFinds : [] },
        academic: { ...base.academic, ...(parsed.academic || {}), years: (parsed.academic && parsed.academic.years && typeof parsed.academic.years === 'object') ? parsed.academic.years : {} },
        characters: mergeBundledCharacters(parsed.characters)
      };
    } catch (error) { return defaultData(); }
  }
  function saveData(message = '변경 사항을 저장했습니다.') {
    data.lastSaved = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    renderAll();
    showToast(message);
  }
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }
  const $ = id => document.getElementById(id);
  function navigate(view) {
    document.querySelectorAll('.view').forEach(el => el.classList.toggle('active', el.id === `view-${view}`));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.view === view));
    const label = ({home:'포털 홈',profile:'학생 정보',aptitude:'속성 적성 검사',curriculum:'학사 안내',exams:'시험 및 성적',characters:'인물 사전',records:'학생 기록실',battle:'전투 시뮬레이터',exploration:'탐험 및 수집'})[view] || '포털 홈';
    $('breadcrumbCurrent').textContent = label;
    $('sidebar').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
    if (view === 'profile') fillProfileForm();
    if (view === 'records') renderRecords();
    if (view === 'exams') renderExams();
    if (view === 'characters') renderCharacters();
    if (view === 'battle') { renderBattleSetup(); renderBattleHistory(); }
    if (view === 'exploration') renderExploration();
  }
  document.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', () => navigate(el.dataset.view)));
  $('mobileMenu').addEventListener('click', () => $('sidebar').classList.toggle('open'));

  function fillProfileForm() {
    const p = data.profile;
    $('studentName').value = p.name || ''; $('studentAge').value = p.age || ''; $('studentGender').value = p.gender || '남성';
    $('studentYear').value = p.year || '1'; $('studentSemester').value = p.semester || '1';
    $('studentMajor').value = p.major || ''; $('studentSpecialization').value = p.specialization || '';
    $('elective1').value = p.elective1 || ''; $('elective2').value = p.elective2 || '';
  }
  $('profileForm').addEventListener('submit', e => {
    e.preventDefault();
    const e1 = $('elective1').value, e2 = $('elective2').value;
    if (e1 && e2 && e1 === e2) { $('electiveError').textContent = '서로 다른 선택과목 2개를 선택해주세요.'; return; }
    $('electiveError').textContent = '';
    data.profile = { name: $('studentName').value.trim(), age: $('studentAge').value, gender: $('studentGender').value || '남성', year: $('studentYear').value, semester: $('studentSemester').value, major: $('studentMajor').value, specialization: $('studentSpecialization').value, elective1: e1, elective2: e2 };
    saveData('학생 정보를 저장했습니다.'); navigate('home');
  });
  $('clearProfile').addEventListener('click', () => {
    if (!confirm('학생 기본 정보와 전공 선택을 초기화할까요? 스탯과 전투 기록은 유지됩니다.')) return;
    data.profile = defaultData().profile; data.aptitude = null; saveData('학생 정보를 초기화했습니다.'); fillProfileForm();
  });

  function startQuiz() {
    currentQuestion = 0; answers = Array(questions.length).fill(null);
    $('quizIntro').classList.add('hidden'); $('quizResult').classList.add('hidden'); $('quizArea').classList.remove('hidden'); renderQuestion();
  }
  $('startQuiz').addEventListener('click', startQuiz);
  function renderQuestion() {
    const item = questions[currentQuestion];
    $('quizCount').textContent = `QUESTION ${String(currentQuestion+1).padStart(2,'0')} / ${questions.length}`;
    $('quizPercent').textContent = `${Math.round((currentQuestion / questions.length) * 100)}%`;
    $('quizProgress').style.width = `${(currentQuestion / questions.length) * 100}%`;
    $('quizQuestion').textContent = item.q;
    $('quizOptions').innerHTML = '';
    item.a.forEach((option, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = `quiz-option ${answers[currentQuestion] === index ? 'selected' : ''}`;
      const marker = document.createElement('span'); marker.className = 'option-marker'; marker.textContent = String.fromCharCode(65+index);
      const text = document.createElement('span'); text.textContent = option[0];
      button.append(marker,text); button.addEventListener('click', () => { answers[currentQuestion] = index; renderQuestion(); }); $('quizOptions').append(button);
    });
    $('quizPrev').disabled = currentQuestion === 0;
    $('quizNext').disabled = answers[currentQuestion] === null;
    $('quizNext').textContent = currentQuestion === questions.length-1 ? '결과 확인하기 →' : '다음 질문 →';
  }
  $('quizPrev').addEventListener('click', () => { if (currentQuestion > 0) { currentQuestion--; renderQuestion(); } });
  $('quizNext').addEventListener('click', () => {
    if (answers[currentQuestion] === null) return;
    if (currentQuestion < questions.length-1) { currentQuestion++; renderQuestion(); } else showQuizResult();
  });
  function showQuizResult() {
    const elementScore = Object.fromEntries(ELEMENTS.map(x => [x,0]));
    const electiveScore = Object.fromEntries(ELECTIVES.map(x => [x,0]));
    answers.forEach((answer, i) => { const choice = questions[i].a[answer]; elementScore[choice[1]]++; electiveScore[choice[2]]++; });
    const ranking = Object.entries(elementScore).sort((a,b) => b[1]-a[1]);
    const electiveRanking = Object.entries(electiveScore).sort((a,b) => b[1]-a[1]);
    const primary = ranking[0][0];
    const electivePicks = electiveRanking.slice(0,2).map(x => x[0]);
    const color = {'불':'#d87c63','물':'#6d9abb','바람':'#8ea8ab','땅':'#a58a65','나무':'#719675'};
    const percent = score => Math.round(score / questions.length * 100);
    let html = `<article class="card quiz-result-card"><div class="result-top"><div class="result-seal">✧</div><span class="mini-label">APTITUDE RESULT</span><h2>${primary} 속성 친화형</h2><p>답변에서 가장 높은 점수를 받은 전공 속성입니다.</p></div><div class="result-columns"><div class="result-panel"><h3>속성 적성 결과</h3>`;
    ranking.forEach(([name,score]) => { html += `<div class="result-row"><span>${name}</span><strong>${percent(score)}%</strong></div><div class="result-track"><i style="width:${percent(score)}%;background:${color[name]}"></i></div>`; });
    html += `</div><div class="result-panel"><h3>추천 선택과목</h3>`;
    electiveRanking.forEach(([name,score],i) => { html += `<div class="result-row"><span>${i<2?'★ ':''}${name}</span><strong>${score}점</strong></div>`; });
    html += `<p class="field-note">추천 과목: ${electivePicks.join(' · ')}</p></div></div><div class="result-actions"><button class="subtle-button" id="retryQuiz">다시 검사하기</button><button class="primary-button" id="applyResult">추천 결과 적용하기 →</button></div></article>`;
    $('quizArea').classList.add('hidden'); $('quizResult').innerHTML = html; $('quizResult').classList.remove('hidden');
    data.aptitude = { major: primary, electives: electivePicks, elementScore, electiveScore, completedAt: new Date().toISOString() };
    $('retryQuiz').addEventListener('click', startQuiz);
    $('applyResult').addEventListener('click', () => {
      data.profile.major = primary; data.profile.elective1 = electivePicks[0]; data.profile.elective2 = electivePicks[1];
      saveData('적성 검사 결과를 학생 정보에 적용했습니다.'); navigate('profile');
    });
  }

  function renderHome() {
    const p = data.profile; const registered = !!p.name;
    $('homeMonogram').textContent = registered ? p.name.slice(0,1) : '?';
    $('homeName').textContent = registered ? p.name : '이름을 등록해주세요';
    $('homeGrade').textContent = `${p.year || 1}학년 · ${p.semester || 1}학기`;
    $('homeMajor').textContent = p.major || '미선택';
    $('homeElectives').textContent = [p.elective1,p.elective2].filter(Boolean).join(' · ') || '미선택';
    $('profileStatus').textContent = registered ? '등록 완료' : '미등록'; $('profileStatus').classList.toggle('complete',registered);
    $('lastSaved').textContent = data.lastSaved ? `최근 저장 ${new Date(data.lastSaved).toLocaleString('ko-KR')}` : '아직 등록된 학생 정보가 없습니다.';
  }
  function renderRecords() {
    const p=data.profile;
    $('recordName').textContent=p.name || '학생 미등록'; $('recordMeta').textContent=p.name ? `${p.year}학년 · ${p.semester}학기` : '학생 정보를 먼저 등록해주세요.';
    $('recordMajor').textContent=p.major || '미선택'; $('winCount').textContent=data.battle.win; $('drawCount').textContent=data.battle.draw; $('lossCount').textContent=data.battle.loss; $('battleExpRecord').textContent=`누적 전투 경험치: ${Number(data.battle.exp||0)} EXP`; $('recordCollectionSummary').textContent=`수집품 ${(data.exploration.collected||[]).length} / 20 · 탐험 지역 ${(data.exploration.visitedAreas||[]).length} / 5`; $('battleExpRecord').textContent=`누적 전투 경험치: ${Number(data.battle.exp||0)} EXP`; $('recordCollectionSummary').textContent=`수집품 ${data.exploration.collected.length} / 20 · 탐험 지역 ${data.exploration.visitedAreas.length} / 5`;
    const academicRecord=data.academic?.years?.[String(p.year||'1')];
    const annualGrade=academicRecord?computeWeightedGrade(academicRecord):null;
    $('recordExamSummaryText').textContent=academicRecord?`중간 ${academicRecord.midterm?academicRecord.midterm.score+'점':'미응시'} · 기말 ${academicRecord.final?academicRecord.final.score+'점':'미응시'} · ${annualGrade===null?'환산 집계 대기':`환산 ${annualGrade.toFixed(1)}점`}`:'중간·기말 시험 기록이 없습니다.';
    $('statFields').innerHTML='';
    STAT_NAMES.forEach(name => {
      const wrap=document.createElement('div'); wrap.className='stat-field';
      const label=document.createElement('label'); label.textContent=name; label.htmlFor=`stat-${name}`;
      const input=document.createElement('input'); input.type='number'; input.min='0'; input.max='100'; input.step='1'; input.id=`stat-${name}`; input.value=Number(data.stats[name]||0);
      const output=document.createElement('output'); output.textContent=`${input.value}/100`;
      input.addEventListener('input',()=>{ const v=Math.max(0,Math.min(100,Number(input.value)||0)); output.textContent=`${v}/100`; });
      wrap.append(label,input,output); $('statFields').append(wrap);
    });
  }
  $('saveStats').addEventListener('click', e => {
    e.preventDefault(); STAT_NAMES.forEach(name => { const val=Number($(`stat-${name}`).value); data.stats[name]=Math.max(0,Math.min(100,Number.isFinite(val)?val:0)); }); saveData('성장 스탯을 저장했습니다.');
  });
  $('editBattle').addEventListener('click', () => {
    const win=prompt('승리 횟수',String(data.battle.win)); if(win===null)return;
    const draw=prompt('무승부 횟수',String(data.battle.draw)); if(draw===null)return;
    const loss=prompt('패배 횟수',String(data.battle.loss)); if(loss===null)return;
    const values=[win,draw,loss].map(v=>Math.max(0,Math.floor(Number(v)||0)));
    data.battle={...data.battle,win:values[0],draw:values[1],loss:values[2]}; saveData('전투 전적을 수정했습니다.');
  });

  function renderCharacters() {
    const search=($('characterSearch').value||'').trim().toLowerCase();
    const elementFilter=$('characterFilter').value;
    const categoryFilter=$('characterCategoryFilter').value;
    const filtered=data.characters.filter(c=>{
      const category=inferCharacterCategory(c);
      const haystack=`${c.name} ${c.role} ${c.gender || ''} ${c.element} ${c.description}`.toLowerCase();
      return (!search || haystack.includes(search)) && (elementFilter==='all' || c.element===elementFilter) && (categoryFilter==='all' || category===categoryFilter);
    });
    const grid=$('characterGrid'); grid.innerHTML='';
    if(!filtered.length){
      const empty=document.createElement('div'); empty.className='empty-state';
      empty.innerHTML='<div class="empty-icon">♙</div><h3>등록된 인물이 없습니다.</h3><p>인물 추가를 눌러 학생 또는 교수진을 등록해보세요.</p><button class="primary-button" id="emptyAdd">+ 첫 인물 등록하기</button>';
      grid.append(empty); $('emptyAdd').addEventListener('click',openCharacterModal); return;
    }
    const groups = categoryFilter === 'all'
      ? [{ key:'student', title:'학생', subtitle:'STUDENTS' }, { key:'faculty', title:'교수진', subtitle:'FACULTY' }]
      : [{ key:categoryFilter, title:characterCategoryLabel(categoryFilter), subtitle:categoryFilter === 'faculty' ? 'FACULTY' : 'STUDENTS' }];
    groups.forEach(group=>{
      const groupItems=filtered.filter(c=>inferCharacterCategory(c)===group.key);
      if(categoryFilter==='all' && groupItems.length===0) return;
      const section=document.createElement('section'); section.className='character-section';
      const title=document.createElement('div'); title.className='character-section-heading';
      const heading=document.createElement('div'); heading.innerHTML=`<span class="mini-label">${group.subtitle}</span><h2>${group.title}</h2>`;
      const count=document.createElement('span'); count.className='character-section-count'; count.textContent=`${groupItems.length}명`;
      title.append(heading,count); section.append(title);
      const cards=document.createElement('div'); cards.className='character-section-grid';
      groupItems.forEach(c=>{
        const card=document.createElement('article'); card.className='card character-card';
        const head=document.createElement('div'); head.className='character-card-head';
        const imagePath=normalizeCharacterImage(inferCharacterCategory(c), c.image || '');
        let portrait;
        if(imagePath){
          portrait=document.createElement('img'); portrait.className='character-portrait'; portrait.src=imagePath; portrait.alt=`${c.name} 초상화`;
          portrait.onerror=()=>{const fallback=document.createElement('div');fallback.className='character-placeholder';fallback.textContent='♙';portrait.replaceWith(fallback);};
        } else { portrait=document.createElement('div'); portrait.className='character-placeholder'; portrait.textContent='♙'; }
        const tags=document.createElement('div'); tags.className='character-card-tags';
        const categoryTag=document.createElement('span'); categoryTag.className='category-tag'; categoryTag.textContent=characterCategoryLabel(inferCharacterCategory(c));
        const tag=document.createElement('span'); tag.className='element-tag'; tag.textContent=`${c.element || '기타'} · ${c.gender || '외형 미상'}`;
        tags.append(categoryTag,tag); head.append(portrait,tags);
        const name=document.createElement('h3'); name.textContent=c.name;
        const role=document.createElement('div'); role.className='mini-label'; role.textContent=c.role||'소속 미기록';
        const desc=document.createElement('p'); desc.textContent=c.description||'아직 등록된 소개가 없습니다.';
        const actions=document.createElement('div'); actions.className='character-actions';
        if (c.bundled) {
          const fixed=document.createElement('span'); fixed.className='field-note'; fixed.textContent='배포본 기본 등록 인물';
          const edit=document.createElement('button'); edit.textContent='정보 수정'; edit.addEventListener('click',()=>openCharacterModal(c.id));
          actions.append(fixed,edit);
        } else {
          const edit=document.createElement('button'); edit.textContent='수정'; edit.addEventListener('click',()=>openCharacterModal(c.id));
          const del=document.createElement('button'); del.textContent='삭제'; del.addEventListener('click',()=>{if(confirm(`${c.name} 정보를 삭제할까요?`)){data.characters=data.characters.filter(x=>x.id!==c.id);saveData('인물 정보를 삭제했습니다.');}});
          actions.append(edit,del);
        }
        card.append(head,name,role,desc,actions); cards.append(card);
      });
      section.append(cards); grid.append(section);
    });
  }
  $('characterSearch').addEventListener('input',renderCharacters);
  $('characterFilter').addEventListener('change',renderCharacters);
  $('characterCategoryFilter').addEventListener('change',renderCharacters);
  function openCharacterModal(id) {
    const c=data.characters.find(x=>x.id===id);
    $('characterForm').reset();
    $('characterId').value=c?.id||'';
    $('characterName').value=c?.name||'';
    $('characterCategory').value=inferCharacterCategory(c || { role:'' });
    $('characterRole').value=c?.role||'';
    $('characterGender').value=c?.gender||'미상';
    $('characterElement').value=c?.element||'기타';
    $('characterImage').value=c?.image||'';
    $('characterDescription').value=c?.description||'';
    $('characterModalTitle').textContent=c?'인물 정보 수정':'인물 등록';
    $('characterName').readOnly = !!c?.bundled;
    $('characterCategory').disabled = !!c?.bundled;
    $('characterImage').readOnly = !!c?.bundled;
    if (c?.bundled) $('characterImage').placeholder = '배포 파일에 포함된 기본 사진';
    else $('characterImage').placeholder = '예: kim-hana.webp';
    updateCharacterImagePreview();
    $('characterModal').classList.remove('hidden'); $('characterName').focus();
  }
  $('characterCategory').addEventListener('change', updateCharacterImagePreview);
  $('characterImage').addEventListener('input', updateCharacterImagePreview);
  $('addCharacter').addEventListener('click',()=>openCharacterModal());
  document.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',()=>$('characterModal').classList.add('hidden')));
  $('characterForm').addEventListener('submit',e=>{
    e.preventDefault();
    const id=$('characterId').value || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
    const category=$('characterCategory').value || 'student';
    const existing=data.characters.find(x=>x.id===id);
    const entry={id,name:existing?.bundled?existing.name:$('characterName').value.trim(),category:existing?.bundled?existing.category:category,role:$('characterRole').value.trim(),gender:$('characterGender').value||'미상',element:$('characterElement').value, image:existing?.bundled?existing.image:normalizeCharacterImage(category,$('characterImage').value), description:$('characterDescription').value.trim(), ...(existing?.bundled?{bundled:true}:{})};
    const idx=data.characters.findIndex(x=>x.id===id); if(idx>=0)data.characters[idx]={...data.characters[idx],...entry}; else data.characters.push(entry);
    $('characterModal').classList.add('hidden'); saveData('인물 정보를 저장했습니다.');
  });

  // ------------------------------
  // Battle simulator
  // ------------------------------
  const elementAdvantage = { '불':'나무', '나무':'땅', '땅':'바람', '바람':'물', '물':'불' };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  function getPlayerCombatProfile() {
    const p = data.profile;
    const stats = data.stats;
    return {
      name: p.name || '알케어스 학생', gender: p.gender || '남성', element: p.major || '무속성',
      maxHp: 100 + Number(stats.체력 || 0) * 2,
      maxMp: 50 + Number(stats.마나 || 0) * 2,
      attack: 12 + Number(stats.재련 || 0) * 0.35 + Number(stats.전술 || 0) * 0.12,
      magic: 22 + Number(stats.마나 || 0) * 0.4 + Number(stats.연금 || 0) * 0.1,
      defense: 2 + Number(stats.체력 || 0) * 0.12 + Number(stats.재련 || 0) * 0.08
    };
  }
  function renderBattleSetup() {
    const select = $('battleOpponent');
    if (!select) return;
    const previous = select.value;
    select.innerHTML = '';
    const studentGroup = document.createElement('optgroup'); studentGroup.label = '교내 모의 대련생';
    BATTLE_STUDENTS.forEach(student => {
      const option = document.createElement('option'); option.value = `student:${student.id}`;
      option.textContent = `${student.name} · ${student.element} · ${student.role}`; studentGroup.append(option);
    });
    select.append(studentGroup);
    if (data.characters.length) {
      const characterGroup = document.createElement('optgroup'); characterGroup.label = '인물 사전의 캐릭터';
      data.characters.forEach(character => {
        const option = document.createElement('option'); option.value = `character:${character.id}`;
        option.textContent = `${character.name} · ${character.element || '기타'} · ${character.gender || '외형 미상'}`; characterGroup.append(option);
      });
      select.append(characterGroup);
    }
    if ([...select.options].some(option => option.value === previous)) select.value = previous;
    const player = getPlayerCombatProfile();
    $('battlePlayerPreview').textContent = `${player.name} · ${player.gender} 도트 · ${player.element} 속성 · HP ${player.maxHp} · MP ${player.maxMp} · 공격력 ${Math.round(player.attack)}`;
    $('battleSetupMessage').textContent = data.profile.major ? `전공 속성 ${data.profile.major}을(를) 기준으로 전투 능력치를 계산합니다.` : '전공 속성을 선택하지 않았습니다. 무속성으로 전투를 진행합니다.';
    renderBattleHistory();
    if (activeBattle) renderBattleArena(); else renderBattlePreview();
  }
  function renderBattlePreview() {
    const opponent = resolveOpponent($('battleOpponent').value);
    const player = getPlayerCombatProfile();
    if (!opponent) return;
    $('battleArena').classList.remove('hidden');
    $('battleResult').classList.add('hidden');
    $('battleArenaTitle').textContent = '모의 대련장 · 전투 준비';
    $('battleArenaSubtitle').textContent = '대련 시작하기를 누르면 양측의 체력과 마나가 초기화되고 전투가 시작됩니다.';
    $('battleTurnLabel').textContent = '대련 준비';
    $('battleRound').textContent = '전투 시작 전';
    $('battlePlayerName').textContent = player.name;
    $('battlePlayerElement').textContent = `${player.element} 속성`;
    $('battlePlayerHpText').textContent = `${player.maxHp} / ${player.maxHp}`;
    $('battlePlayerMpText').textContent = `${player.maxMp} / ${player.maxMp}`;
    $('battlePlayerHpBar').style.width = '100%';
    $('battlePlayerMpBar').style.width = '100%';
    $('battlePlayerDetail').textContent = `공격력 ${Math.round(player.attack)} · 마법 위력 ${Math.round(player.magic)} · 방어력 ${Math.round(player.defense)}`;
    $('battleEnemyName').textContent = opponent.name;
    $('battleEnemyElement').textContent = `${opponent.element} 속성`;
    $('battleEnemyHpText').textContent = `${opponent.hp} / ${opponent.hp}`;
    $('battleEnemyHpBar').style.width = '100%';
    $('battleEnemyStatus').textContent = '대련 대기';
    $('battleEnemyDetail').textContent = opponent.description || `공격력 ${opponent.attack} · 마법 위력 ${opponent.magic}`;
    renderBattleStage(player, opponent);
    $('battleAnimationStatus').textContent = '대련 준비';
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = true; });
    $('battleLog').innerHTML = '';
    const line = document.createElement('li');
    line.textContent = '대련 준비가 완료되었습니다. 상대를 확인한 뒤 위의 「대련 시작하기」를 누르세요.';
    $('battleLog').append(line);
    $('battleActionMessage').textContent = '전투가 시작되면 일반 공격·속성 마법·방어를 선택할 수 있습니다.';
  }
  function resolveOpponent(value) {
    const [type, id] = String(value || '').split(':');
    if (type === 'character') {
      const character = data.characters.find(entry => String(entry.id) === id);
      if (!character) return null;
      return { id: `character:${character.id}`, name: character.name, gender: character.gender || '미상', role: character.role || '알케어스 인물', element: ELEMENTS.includes(character.element) ? character.element : '무속성', hp: 108, attack: 12, magic: 18, mp: 30, exp: 20, defense: 2, description: `${character.role || '알케어스 인물'} · ${character.description || '등록된 소개가 없습니다.'}` };
    }
    const student = BATTLE_STUDENTS.find(entry => entry.id === id);
    return student ? { ...student, maxHp: student.hp, defense: 2 + (student.hp - 90) * .035 } : null;
  }
  function getSpritePath(gender) { return gender === '여성' ? 'assets/sprites/female-mage.png' : 'assets/sprites/male-mage.png'; }
  function setBattleSprite(elementId, gender, enemy = false) {
    const sprite = $(elementId); if (!sprite) return;
    sprite.style.backgroundImage = `url('${getSpritePath(gender)}')`;
    sprite.classList.toggle('enemy-sprite', !!enemy);
    sprite.style.filter = enemy ? 'hue-rotate(20deg) saturate(.9)' : 'none';
  }
  function renderBattleStage(player, enemy) {
    const p = player || getPlayerCombatProfile();
    const e = enemy || resolveOpponent($('battleOpponent').value);
    if (!e) return;
    $('battleStagePlayerName').textContent = p.name;
    $('battleStagePlayerElement').textContent = `${p.element} · ${p.gender || '남성'}`;
    $('battleStageEnemyName').textContent = e.name;
    const enemyGender = e.gender && e.gender !== '미상' ? e.gender : (p.gender === '여성' ? '남성' : '여성');
    $('battleStageEnemyElement').textContent = `${e.element} · ${enemyGender}`;
    setBattleSprite('battlePlayerSpriteArt', p.gender || '남성', false);
    setBattleSprite('battleEnemySpriteArt', enemyGender, true);
    $('battleStageDialogue').textContent = activeBattle && !activeBattle.finished ? '대련이 진행 중입니다. 행동을 선택하세요.' : '대련 상대를 선택하고 시작 버튼을 눌러주세요.';
  }
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  let battleAnimating = false;
  async function animateBattleAction(side, action, damage = null) {
    const isPlayer = side === 'player';
    const motion = $(isPlayer ? 'battlePlayerMotion' : 'battleEnemyMotion');
    const sprite = $(isPlayer ? 'battlePlayerSpriteArt' : 'battleEnemySpriteArt');
    const targetMotion = $(isPlayer ? 'battleEnemyMotion' : 'battlePlayerMotion');
    const targetSprite = $(isPlayer ? 'battleEnemySpriteArt' : 'battlePlayerSpriteArt');
    const actor = isPlayer ? activeBattle?.player : activeBattle?.enemy;
    const target = isPlayer ? activeBattle?.enemy : activeBattle?.player;
    if (!motion || !sprite || !actor) return;
    const actionClass = action === 'magic' ? 'cast' : action === 'guard' ? 'guard' : action === 'hit' ? 'hit' : 'attack';
    motion.classList.remove('lunge','recoil','guarding'); sprite.classList.remove('run','attack','cast','hit','guard');
    void sprite.offsetWidth;
    if (action === 'attack') {
      sprite.classList.add('run'); motion.classList.add('lunge');
    } else {
      sprite.classList.add(actionClass);
      if (action === 'hit') motion.classList.add('recoil');
      if (action === 'guard') motion.classList.add('guarding');
    }
    $('battleAnimationStatus').textContent = action === 'magic' ? `${actor.element} 마법 발동` : action === 'guard' ? '방어 자세' : action === 'hit' ? '피격' : '공격 동작';
    $('battleStageDialogue').textContent = action === 'magic' ? `${actor.name}이(가) ${actor.element} 속성 마법을 시전합니다!` : action === 'guard' ? `${actor.name}이(가) 방어 자세를 취합니다.` : action === 'hit' ? `${actor.name}이(가) 공격을 받았습니다.` : `${actor.name}이(가) 상대에게 달려듭니다!`;
    if (action === 'magic') {
      const fx = document.createElement('span'); fx.className = `magic-projectile ${isPlayer ? 'from-player' : 'from-enemy'} element-${elementClass(actor.element)}`;
      $('battleFxLayer').append(fx);
    }
    if (action === 'guard') {
      const shield = document.createElement('span'); shield.className = `guard-flare ${isPlayer ? 'on-player' : 'on-enemy'}`; $('battleFxLayer').append(shield);
    }
    if (action === 'attack') {
      await wait(220);
      sprite.classList.remove('run'); sprite.classList.add('attack');
      await wait(480);
    } else {
      await wait(action === 'magic' ? 820 : action === 'hit' ? 700 : 560);
    }
    if (action === 'magic' || action === 'guard') $('battleFxLayer').innerHTML = '';
    sprite.classList.remove(actionClass,'run'); motion.classList.remove('lunge','recoil','guarding');
    if (action === 'hit' && damage !== null) showDamageFloat(isPlayer ? 'player' : 'enemy', damage);
    $('battleAnimationStatus').textContent = activeBattle?.finished ? '대련 종료' : '행동 대기';
  }
  function elementClass(element) { return ({'불':'fire','물':'water','바람':'wind','땅':'earth','나무':'wood'})[element] || 'arcane'; }
  function showDamageFloat(targetSide, damage) {
    const el=document.createElement('span'); el.className='damage-float'; el.textContent=`-${damage}`;
    const motion=$(targetSide==='player'?'battlePlayerMotion':'battleEnemyMotion'); if(motion){motion.append(el);setTimeout(()=>el.remove(),950);}
  }
  function addBattleLog(message) {
    if (!activeBattle) return;
    activeBattle.logs.push(message);
    const list = $('battleLog'); list.innerHTML = '';
    activeBattle.logs.slice(-14).forEach(line => { const item = document.createElement('li'); item.textContent = line; list.append(item); });
    list.scrollTop = list.scrollHeight;
  }
  function elementMultiplier(attacker, defender) {
    if (!ELEMENTS.includes(attacker) || !ELEMENTS.includes(defender)) return 1;
    if (elementAdvantage[attacker] === defender) return 1.25;
    if (elementAdvantage[defender] === attacker) return 0.8;
    return 1;
  }
  function renderBattleArena() {
    if (!activeBattle) return;
    const b = activeBattle, p = b.player, e = b.enemy;
    $('battleArenaTitle').textContent = '알케어스 모의 대련장'; $('battleArenaSubtitle').textContent = '턴마다 행동을 선택하세요. 상대의 체력을 0으로 만들면 승리합니다.';
    $('battlePlayerName').textContent = p.name; $('battlePlayerElement').textContent = `${p.element} 속성`;
    $('battleEnemyName').textContent = e.name; $('battleEnemyElement').textContent = `${e.element} 속성`;
    $('battlePlayerHpText').textContent = `${p.hp} / ${p.maxHp}`; $('battlePlayerMpText').textContent = `${p.mp} / ${p.maxMp}`;
    $('battleEnemyHpText').textContent = `${e.hp} / ${e.maxHp}`;
    $('battlePlayerHpBar').style.width = `${clamp(p.hp / p.maxHp * 100,0,100)}%`;
    $('battlePlayerMpBar').style.width = `${clamp(p.mp / p.maxMp * 100,0,100)}%`;
    $('battleEnemyHpBar').style.width = `${clamp(e.hp / e.maxHp * 100,0,100)}%`;
    $('battlePlayerDetail').textContent = `공격력 ${Math.round(p.attack)} · 마법 위력 ${Math.round(p.magic)} · 방어력 ${Math.round(p.defense)}`;
    $('battleEnemyDetail').textContent = e.description || `공격력 ${e.attack} · 마법 위력 ${e.magic}`;
    renderBattleStage(p, e);
    $('battleEnemyStatus').textContent = b.finished ? '전투 종료' : '전투 중';
    $('battleTurnLabel').textContent = b.finished ? '전투 종료' : '플레이어 턴';
    $('battleRound').textContent = `ROUND ${b.round}`;
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = b.finished || battleAnimating; });
    $('battleMagic').disabled = b.finished || battleAnimating || p.mp < 15;
  }
  function startBattle() {
    const opponent = resolveOpponent($('battleOpponent').value);
    if (!opponent) { $('battleSetupMessage').textContent = '상대를 불러오지 못했습니다. 인물 사전 또는 상대 선택을 확인해주세요.'; return; }
    const profile = getPlayerCombatProfile();
    activeBattle = {
      player: { ...profile, hp: profile.maxHp, mp: profile.maxMp, guarding: false },
      enemy: { ...opponent, maxHp: opponent.hp, hp: opponent.hp, mp: opponent.mp || 0, guarding: false },
      round: 1, logs: [], finished: false, opponentId: opponent.id, startedAt: new Date().toISOString()
    };
    $('battleArena').classList.remove('hidden'); $('battleResult').classList.add('hidden'); $('battleFxLayer').innerHTML=''; battleAnimating=false;
    addBattleLog(`${profile.name}와(과) ${opponent.name}의 대련이 시작되었습니다.`);
    addBattleLog(`${opponent.name}의 속성은 ${opponent.element}입니다.`);
    renderBattleArena(); $('battleActionMessage').textContent = '행동을 선택하세요.';
    $('battleArena').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function dealDamage(attacker, defender, kind) {
    let raw = kind === 'magic' ? attacker.magic : attacker.attack;
    let damage = Math.max(4, Math.round(raw * (0.88 + Math.random() * 0.24)));
    if (kind === 'magic') damage = Math.round(damage * 1.15);
    damage = Math.round(damage * elementMultiplier(attacker.element, defender.element));
    if (defender.guarding) damage = Math.max(1, Math.round(damage * 0.45));
    if (defender.defense) damage = Math.max(2, damage - Math.round(defender.defense * 0.35));
    defender.hp = Math.max(0, defender.hp - damage);
    return damage;
  }
  function finishBattle(result, reason) {
    if (!activeBattle || activeBattle.finished) return;
    const b = activeBattle; b.finished = true;
    const exp = result === 'win' ? Number(b.enemy.exp || 15) : result === 'draw' ? 5 : 2;
    data.battle[result === 'win' ? 'win' : result === 'draw' ? 'draw' : 'loss'] += 1;
    data.battle.exp = Number(data.battle.exp || 0) + exp;
    data.battle.history.unshift({ opponent:b.enemy.name, opponentId:b.opponentId, result, rounds:b.round, exp, date:new Date().toISOString() });
    data.battle.history = data.battle.history.slice(0,30);
    const title = result === 'win' ? '승리' : result === 'draw' ? '무승부' : '패배';
    addBattleLog(`${title}: ${reason}`); addBattleLog(`전투 경험치 ${exp} EXP를 획득했습니다.`);
    $('battleResult').classList.remove('hidden');
    const safeReason = String(reason).replace(/[&<>\"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[character]));
    $('battleResult').innerHTML = `<span class="mini-label">BATTLE RESULT</span><h2>${title}</h2><p>${safeReason}</p><strong>+${exp} EXP</strong><div class="result-actions"><button class="primary-button" id="battleAgain">다시 대련하기 →</button></div>`;
    $('battleAgain').addEventListener('click', () => { $('battleResult').classList.add('hidden'); activeBattle = null; renderBattleSetup(); $('battleArena').scrollIntoView({behavior:'smooth',block:'start'}); });
    $('battleActionMessage').textContent = `대련이 종료되었습니다. ${title} · +${exp} EXP`;
    renderBattleArena(); saveData(`대련 결과: ${title}, 전투 경험치 +${exp} EXP`);
  }
  async function enemyTurn() {
    if (!activeBattle || activeBattle.finished) return;
    const b = activeBattle, enemy = b.enemy, player = b.player;
    const useGuard = Math.random() < 0.16 && enemy.hp < enemy.maxHp * 0.65;
    const useMagic = !useGuard && enemy.mp >= 12 && Math.random() < 0.42;
    if (useGuard) {
      enemy.guarding = true; await animateBattleAction('enemy','guard');
      addBattleLog(`${enemy.name}이(가) 자세를 낮추고 방어합니다.`);
    } else {
      const kind = useMagic ? 'magic' : 'attack';
      if (useMagic) enemy.mp -= 12;
      await animateBattleAction('enemy',kind);
      const damage = dealDamage(enemy, player, kind); player.guarding = false;
      await animateBattleAction('player','hit',damage);
      addBattleLog(`${enemy.name}의 ${useMagic ? '속성 마법' : '일반 공격'}! ${damage} 피해를 받았습니다.`);
      if (player.hp <= 0) { renderBattleArena(); finishBattle('loss', '플레이어의 체력이 모두 소진되었습니다.'); return; }
    }
    b.round += 1; renderBattleArena();
  }
  async function playerAction(action) {
    if (!activeBattle || activeBattle.finished || battleAnimating) return;
    const b = activeBattle, p = b.player, e = b.enemy;
    if (action === 'magic' && p.mp < 15) { $('battleActionMessage').textContent = '마나가 부족합니다. 마나 15가 필요합니다.'; return; }
    if (action === 'draw') { finishBattle('draw','플레이어가 대련을 종료했습니다.'); return; }
    battleAnimating = true;
    ['battleAttack','battleMagic','battleGuard','battleDraw'].forEach(id => { $(id).disabled = true; });
    try {
      if (action === 'guard') {
        p.guarding = true; await animateBattleAction('player','guard');
        addBattleLog(`${p.name}이(가) 방어 자세를 취합니다.`);
      } else {
        if (action === 'magic') p.mp -= 15;
        await animateBattleAction('player',action);
        const damage = dealDamage(p,e,action); e.guarding = false;
        await animateBattleAction('enemy','hit',damage);
        addBattleLog(`${p.name}의 ${action === 'magic' ? '속성 마법' : '일반 공격'}! ${e.name}에게 ${damage} 피해를 주었습니다.`);
        if (e.hp <= 0) { renderBattleArena(); finishBattle('win',`${e.name}을(를) 쓰러뜨렸습니다.`); return; }
      }
      renderBattleArena();
      await enemyTurn();
    } finally {
      battleAnimating = false;
      if (activeBattle && !activeBattle.finished) renderBattleArena();
    }
  }
  $('startBattle').addEventListener('click',startBattle);
  $('battleOpponent').addEventListener('change',renderBattleSetup);
  $('battleAttack').addEventListener('click',()=>playerAction('attack'));
  $('battleMagic').addEventListener('click',()=>playerAction('magic'));
  $('battleGuard').addEventListener('click',()=>playerAction('guard'));
  $('battleDraw').addEventListener('click',()=>playerAction('draw'));
  function renderBattleHistory() {
    const host = $('battleHistory'); if (!host) return; host.innerHTML = '';
    const summaryHost = $('opponentRecordGrid'); if (summaryHost) summaryHost.innerHTML = '';
    const history = data.battle.history || [];
    if (!history.length) {
      const empty=document.createElement('div'); empty.className='empty-state'; empty.innerHTML='<div class="empty-icon">⚔</div><h3>아직 대련 기록이 없습니다.</h3><p>상대를 선택하고 첫 대련을 시작해보세요.</p>'; host.append(empty);
      if(summaryHost){const none=document.createElement('div');none.className='empty-state';none.innerHTML='<p>대련을 완료하면 상대별 승·무·패가 여기에 누적됩니다.</p>';summaryHost.append(none);}
      return;
    }
    if (summaryHost) {
      const grouped=new Map();
      history.forEach(match=>{
        const key=match.opponentId || `name:${match.opponent}`;
        if(!grouped.has(key))grouped.set(key,{name:match.opponent,wins:0,draws:0,losses:0,matches:0,lastDate:match.date});
        const record=grouped.get(key);record.matches+=1;
        if(match.result==='win')record.wins+=1;else if(match.result==='draw')record.draws+=1;else record.losses+=1;
        if(new Date(match.date)>new Date(record.lastDate))record.lastDate=match.date;
      });
      [...grouped.values()].sort((a,b)=>b.matches-a.matches).forEach(record=>{
        const card=document.createElement('article');card.className='card opponent-record-card';
        const name=document.createElement('strong');name.textContent=record.name;
        const meta=document.createElement('span');meta.textContent=`총 ${record.matches}전 · 최근 ${new Date(record.lastDate).toLocaleDateString('ko-KR')}`;
        const scores=document.createElement('div');scores.className='opponent-record-scores';
        [['승',record.wins,'win'],['무',record.draws,'draw'],['패',record.losses,'loss']].forEach(([label,count,type])=>{const item=document.createElement('div');item.className=type;const n=document.createElement('b');n.textContent=count;const t=document.createElement('small');t.textContent=label;scores.append(item);item.append(n,t);});
        card.append(name,meta,scores);summaryHost.append(card);
      });
    }
    history.slice(0,8).forEach(match => {
      const row=document.createElement('article'); row.className='card battle-history-item';
      const title=document.createElement('strong'); title.textContent=match.opponent;
      const detail=document.createElement('span'); detail.textContent=`${new Date(match.date).toLocaleString('ko-KR')} · ${match.rounds}라운드 · +${match.exp} EXP`;
      const result=document.createElement('b'); result.className=`battle-result-tag ${match.result}`; result.textContent=match.result==='win'?'승리':match.result==='draw'?'무승부':'패배';
      row.append(title,detail,result); host.append(row);
    });
  }


  // ------------------------------
  // Campus exploration and collectibles
  // ------------------------------
  function renderExploration() {
    const collected = data.exploration.collected || [];
    const visited = data.exploration.visitedAreas || [];
    const total = EXPLORATION_AREAS.reduce((sum,area)=>sum+area.items.length,0);
    $('collectionCount').textContent = `${collected.length} / ${total}`;
    $('collectionProgressBar').style.width = `${collected.length / total * 100}%`;
    $('collectionPercent').textContent = `${Math.round(collected.length / total * 100)}% 발견`;
    $('visitedAreaCount').textContent = `${visited.length} / ${EXPLORATION_AREAS.length} 지역 탐험`;
    const host=$('explorationAreas'); host.innerHTML='';
    EXPLORATION_AREAS.forEach(area=>{
      const found=area.items.filter(item=>collected.includes(item.id)).length;
      const card=document.createElement('article'); card.className=`card exploration-area-card${area.id===selectedAreaId?' selected':''}`;
      const art=document.createElement('div'); art.className='exploration-area-art'; art.style.backgroundImage=`url('${AREA_SCENES[area.id]}')`;
      const overlay=document.createElement('span'); overlay.textContent=`${found} / ${area.items.length}`; overlay.className='area-count'; art.append(overlay);
      const sub=document.createElement('span'); sub.className='mini-label'; sub.textContent=area.subtitle;
      const title=document.createElement('h3'); title.textContent=area.name;
      const desc=document.createElement('p'); desc.textContent=area.description;
      const chance=document.createElement('div'); chance.className='area-drop-chance'; const currentOdds=getAvailableRarityChances(area); chance.textContent=currentOdds.length?`현재 확률 ${currentOdds.map(t=>`${t.label} ${t.currentChance.toFixed(1)}%`).join(' · ')}`:'수집 완료';
      const track=document.createElement('div'); track.className='area-progress-track'; const fill=document.createElement('i'); fill.style.width=`${found/area.items.length*100}%`; track.append(fill);
      const button=document.createElement('button'); button.className=area.id===selectedAreaId?'subtle-button explore-button':'primary-button explore-button'; button.type='button'; button.textContent=area.id===selectedAreaId?'선택한 탐험 지역':'이 지역 선택하기 →'; button.setAttribute('aria-pressed',String(area.id===selectedAreaId)); button.addEventListener('click',()=>selectExplorationArea(area.id));
      card.append(art,sub,title,desc,chance,track,button); host.append(card);
    });
    renderExplorationPanel();
    renderCollectionGallery();
  }
  function selectExplorationArea(areaId) {
    selectedAreaId=areaId;
    renderExploration();
  }
  function getAvailableRarityChances(area) {
    const remaining=area.items.filter(item=>!data.exploration.collected.includes(item.id));
    const tiers=RARITY_TIERS.filter(tier=>remaining.some(item=>item.rarity===tier.id));
    const total=tiers.reduce((sum,tier)=>sum+tier.weight,0);
    return tiers.map(tier=>({...tier, currentChance: total ? tier.weight/total*100 : 0}));
  }
  function renderExplorationPanel() {
    const area=EXPLORATION_AREAS.find(entry=>entry.id===selectedAreaId) || EXPLORATION_AREAS[0];
    selectedAreaId=area.id;
    const found=area.items.filter(item=>data.exploration.collected.includes(item.id)).length;
    const remaining=area.items.length-found;
    $('selectedAreaName').textContent=area.name;
    $('selectedAreaDescription').textContent=area.description;
    $('explorationSceneImage').style.backgroundImage=`url('${AREA_SCENES[area.id]}')`;
    $('selectedAreaProgress').textContent=`${found} / ${area.items.length} 발견`;
    $('explorationRemaining').textContent=remaining ? `이 지역에서 ${remaining}개를 더 발견할 수 있습니다.` : '이 지역의 수집품을 모두 발견했습니다.';
    const currentChances=getAvailableRarityChances(area);
    $('explorationRarityChances').innerHTML = currentChances.length ? currentChances.map(tier=>`<span class="rarity-chip ${tier.id}">${tier.label} ${tier.currentChance.toFixed(1)}%</span>`).join('') : '<span class="field-note">모든 수집품을 발견했습니다.</span>'; 
    $('exploreSelectedArea').disabled=remaining===0;
    $('exploreSelectedArea').textContent=remaining ? '주변을 수색한다 →' : '수집 완료';
    const last=(data.exploration.lastFinds || []).find(entry=>entry.areaId===area.id || (!entry.areaId && entry.area===area.name));
    const item=last ? area.items.find(entry=>entry.id===last.id) : null;
    const result=$('explorationResult');
    result.innerHTML='';
    const label=document.createElement('span'); label.className='mini-label'; label.textContent='EXPLORATION REPORT'; result.append(label);
    if(item){
      const heading=document.createElement('strong'); heading.textContent=`최근 발견: ${item.name}`;
      const lore=document.createElement('p'); const rarity=RARITY_TIERS.find(tier=>tier.id===item.rarity); lore.textContent=`${rarity?.label || '일반'} 등급 · ${item.lore} · 보상 ${item.stat} +${item.amount}`;
      result.append(heading,lore);
    } else {
      const heading=document.createElement('strong'); heading.textContent='아직 이 지역에서 발견한 수집품이 없습니다.';
      const hint=document.createElement('p'); hint.textContent='「주변을 수색한다」를 누르면 이 지역의 미발견 수집품 중 하나를 찾습니다.';
      result.append(heading,hint);
    }
  }
  function exploreSelectedArea() {
    exploreArea(selectedAreaId);
  }
  function exploreArea(areaId) {
    const area=EXPLORATION_AREAS.find(entry=>entry.id===areaId); if(!area)return;
    const collected=data.exploration.collected;
    const candidates=area.items.filter(item=>!collected.includes(item.id));
    if(!candidates.length){showToast('이 지역의 수집품을 모두 발견했습니다.');return;}
    const availableTiers=RARITY_TIERS.filter(tier=>candidates.some(item=>item.rarity===tier.id));
    const totalWeight=availableTiers.reduce((sum,tier)=>sum+tier.weight,0);
    let roll=Math.random()*totalWeight; let pickedTier=availableTiers[0];
    for(const tier of availableTiers){roll-=tier.weight;if(roll<=0){pickedTier=tier;break;}}
    const rarityCandidates=candidates.filter(entry=>entry.rarity===pickedTier.id);
    const item=rarityCandidates[Math.floor(Math.random()*rarityCandidates.length)];
    collected.push(item.id);
    if(!data.exploration.visitedAreas.includes(areaId)) data.exploration.visitedAreas.push(areaId);
    data.exploration.lastFinds.unshift({id:item.id,area:area.name,areaId,rarity:item.rarity,foundAt:new Date().toISOString()});
    data.exploration.lastFinds=data.exploration.lastFinds.slice(0,40);
    const before=Number(data.stats[item.stat]||0); data.stats[item.stat]=clamp(before+item.amount,0,100);
    const actualGain=data.stats[item.stat]-before;
    renderExploration(); saveData(`${item.name} 발견! ${item.stat} +${actualGain}`);
    $('recordCollectionSummary').textContent=`수집품 ${data.exploration.collected.length} / 20 · 탐험 지역 ${data.exploration.visitedAreas.length} / 5`;
    showToast(`${item.name} 발견 · ${item.stat} +${actualGain}`);
  }
  $('exploreSelectedArea').addEventListener('click',exploreSelectedArea);
  function renderCollectionGallery() {
    const host=$('collectionGallery'); host.innerHTML='';
    const allItems = EXPLORATION_AREAS.flatMap(area=>area.items);
    const found = (data.exploration.lastFinds || []).map(entry=>({entry,item:allItems.find(item=>item.id===entry.id)})).filter(row=>row.item);
    const shownIds = new Set(found.map(row=>row.item.id));
    (data.exploration.collected || []).forEach(id=>{
      if (!shownIds.has(id)) {
        const item=allItems.find(candidate=>candidate.id===id);
        const area=EXPLORATION_AREAS.find(candidate=>candidate.items.some(entry=>entry.id===id));
        if(item && area) found.push({entry:{id,area:area.name,foundAt:''},item});
      }
    });
    if(!found.length){ const empty=document.createElement('div'); empty.className='empty-state'; empty.innerHTML='<div class="empty-icon">✧</div><h3>아직 발견한 수집품이 없습니다.</h3><p>탐험 지역에서 수집품을 찾아 도감을 채워보세요.</p>'; host.append(empty); return; }
    found.forEach(({entry,item})=>{
      const card=document.createElement('article'); card.className='card collection-item-card';
      const icon=document.createElement('span'); icon.className=`collection-item-icon rarity-icon ${item.rarity||'common'}`; icon.textContent=(RARITY_TIERS.find(t=>t.id===item.rarity)?.icon)||'✧';
      const rarity=document.createElement('span'); rarity.className=`rarity-chip ${item.rarity||'common'}`; rarity.textContent=RARITY_TIERS.find(t=>t.id===item.rarity)?.label||'일반';
      const title=document.createElement('h3'); title.textContent=item.name;
      const area=document.createElement('span'); area.className='mini-label'; area.textContent=entry.area;
      const lore=document.createElement('p'); lore.textContent=item.lore;
      const reward=document.createElement('b'); reward.textContent=`${item.stat} +${item.amount}`;
      card.append(icon,area,rarity,title,lore,reward); host.append(card);
    });
  }


  // ------------------------------
  // Promotion examinations & grade book
  // ------------------------------
  const EXAM_BANK = {
    midterm: [
      {q:'알케어스의 정규 교육 과정은 몇 학년까지 이어지나요?',a:['4학년','5학년','6학년','7학년'],c:2,why:'알케어스의 최종 학년은 6학년입니다.'},
      {q:'알케어스의 한 해는 몇 학기로 구성되나요?',a:['2학기','3학기','4학기','6학기'],c:1,why:'1년은 총 3학기로 구성됩니다.'},
      {q:'한 학기의 기본 진행 일수는?',a:['30일','45일','60일','90일'],c:2,why:'한 학기는 60일 단위로 진행됩니다.'},
      {q:'학기 사이에 제공되는 방학 기간은?',a:['10일','20일','30일','40일'],c:1,why:'학기 사이마다 20일의 방학이 제공됩니다.'},
      {q:'입학 시 선택하는 전공 속성의 개수는?',a:['1개','2개','3개','5개'],c:0,why:'입학할 때 불·물·바람·땅·나무 중 1개를 전공으로 선택합니다.'},
      {q:'전공 속성 교육과 함께 필수로 수강하는 선택과목은 몇 개인가요?',a:['1개','2개','3개','4개'],c:1,why:'모든 학생은 선택과목 2개를 필수 수강합니다.'},
      {q:'다음 중 알케어스의 공식 선택과목이 아닌 것은?',a:['재련술','연금술','전술교련학','화염검술'],c:3,why:'공식 선택과목은 재련술, 연금술, 전술교련학, 마법역사학입니다.'},
      {q:'재련술과 직접 연결되는 성장 스탯은?',a:['재련','연금','리더십','마법역사학'],c:0,why:'재련술은 무기 관리와 물리 전투력에 연결됩니다.'},
      {q:'마법역사학의 주요 효과로 설정된 것은?',a:['무기 성능 강화','포션 제작','승급 시험 가산점 및 특수 탐색 선택지','최대 체력 증가'],c:2,why:'마법역사학은 승급 시험 가산점과 특수 탐색 선택지에 연결됩니다.'},
      {q:'중간 승급 시험의 연간 성적 반영 비율은?',a:['20%','30%','50%','80%'],c:1,why:'1학기 말 중간 승급 시험은 30%를 반영합니다.'}
    ],
    final: [
      {q:'3학기 말 기말 승급 시험의 연간 성적 반영 비율은?',a:['20%','30%','50%','80%'],c:2,why:'기말 승급 시험은 50%를 반영합니다.'},
      {q:'평소 학교생활의 성적 반영 비율은?',a:['10%','20%','30%','50%'],c:1,why:'평소 학교생활은 20%를 반영합니다.'},
      {q:'4학년 진학 시 선택할 수 있는 속성 심화 방식은?',a:['전공을 반드시 변경한다','기존 전공 심화 또는 서브 속성 결합','전공을 두 개 모두 포기한다','속성 교육을 중단한다'],c:1,why:'4학년에는 기존 속성을 심화하거나 서브 속성을 결합하는 복수전공을 선택할 수 있습니다.'},
      {q:'4학년 땅 속성의 금속 심화 선택에 필요한 선택과목은?',a:['재련술','연금술','전술교련학','마법역사학'],c:0,why:'금속 속성 심화에는 재련술 수강이 필요합니다.'},
      {q:'4학년 나무 속성의 독 심화 선택에 필요한 선택과목은?',a:['재련술','연금술','전술교련학','마법역사학'],c:1,why:'독 속성 심화에는 연금술 수강이 필요합니다.'},
      {q:'6학년 전공 마스터로 기본 스킬 개수에 추가되는 스킬은?',a:['1개','2개','3개','4개'],c:1,why:'6학년 마스터 시 스킬이 2개 추가됩니다.'},
      {q:'설정 문서에 기재된 단일 스탯의 최대치는?',a:['50점','100점','150점','200점'],c:1,why:'단일 스탯 최대치는 100점으로 기재되어 있습니다.'},
      {q:'설정 문서에 기재된 6학년 최종 스탯 총합의 최대치는?',a:['300점','400점','500점','700점'],c:2,why:'설정 문서에는 최종 총합 최대 500점으로 기재되어 있습니다.'},
      {q:'연금술 선택과목의 핵심 교육 내용은?',a:['무기 제작과 정비','포션 및 특수 시약 제작','동료 지휘','고대 기록 해독'],c:1,why:'연금술은 포션과 특수 시약 제작 능력을 높입니다.'},
      {q:'전술교련학과 가장 밀접하게 연결되는 분야는?',a:['식물 재배','문헌 보존','전술·리더십·실전 전투','금속 제련'],c:2,why:'전술교련학은 전술, 리더십, 실전 전투 스탯과 연결됩니다.'}
    ]
  };
  let activeExamType = null;
  function getCurrentAcademicRecord() {
    const year=String(data.profile.year||'1');
    if(!data.academic) data.academic={years:{}};
    if(!data.academic.years) data.academic.years={};
    if(!data.academic.years[year]) data.academic.years[year]={midterm:null,final:null,schoolLifeScore:null};
    return data.academic.years[year];
  }
  function computeWeightedGrade(record) {
    if(!record || !record.midterm || !record.final || record.schoolLifeScore===null || record.schoolLifeScore===undefined || record.schoolLifeScore==='') return null;
    return Math.round((record.midterm.score*.30 + record.final.score*.50 + Number(record.schoolLifeScore)*.20)*10)/10;
  }
  function renderExams() {
    const year=String(data.profile.year||'1');
    const rec=getCurrentAcademicRecord();
    $('examCurrentYear').textContent=`${year}학년 승급 시험`;
    $('schoolLifeScore').value=rec.schoolLifeScore ?? '';
    $('midtermStatus').textContent=rec.midterm?`응시 완료 · ${rec.midterm.score}점`:'미응시';
    $('finalStatus').textContent=rec.final?`응시 완료 · ${rec.final.score}점`:'미응시';
    const weighted=computeWeightedGrade(rec);
    $('examWeightedScore').textContent=weighted===null?'집계 대기':`${weighted.toFixed(1)} / 100점`;
    renderExamHistory();
  }
  function startExam(type) {
    activeExamType=type;
    const questions=EXAM_BANK[type];
    $('examWorkspace').classList.remove('hidden'); $('examResultCard').classList.add('hidden');
    $('examTypeLabel').textContent=type==='midterm'?'FIRST SEMESTER · 30%':'THIRD SEMESTER · 50%';
    $('examPaperTitle').textContent=type==='midterm'?'중간 승급 시험지':'기말 승급 시험지';
    $('examPaperDescription').textContent=`${data.profile.year||1}학년 대상 · 총 ${questions.length}문항 · 문항당 10점`;
    $('examQuestionCount').textContent=`${questions.length}문항`;
    const host=$('examQuestions'); host.innerHTML='';
    questions.forEach((question,index)=>{
      const block=document.createElement('fieldset'); block.className='exam-question';
      const legend=document.createElement('legend'); legend.innerHTML=`<span>Q${String(index+1).padStart(2,'0')}</span> ${question.q}`; block.append(legend);
      const opts=document.createElement('div'); opts.className='exam-option-grid';
      question.a.forEach((answer,choice)=>{
        const label=document.createElement('label'); label.className='exam-option';
        const input=document.createElement('input'); input.type='radio'; input.name=`exam-q${index}`; input.value=String(choice); input.required=true;
        const mark=document.createElement('span'); mark.textContent=String.fromCharCode(65+choice);
        const text=document.createElement('span'); text.textContent=answer;
        label.append(input,mark,text); opts.append(label);
      });
      block.append(opts); host.append(block);
    });
    $('examWorkspace').scrollIntoView({behavior:'smooth',block:'start'});
  }
  document.querySelectorAll('[data-exam-start]').forEach(button=>button.addEventListener('click',()=>startExam(button.dataset.examStart)));
  $('examForm').addEventListener('submit',event=>{
    event.preventDefault(); if(!activeExamType)return;
    const questions=EXAM_BANK[activeExamType];
    const selected=questions.map((q,index)=>{const checked=document.querySelector(`input[name="exam-q${index}"]:checked`);return checked?Number(checked.value):null;});
    if(selected.some(value=>value===null)){showToast('모든 문항에 답변한 뒤 제출해주세요.');return;}
    const correct=selected.reduce((sum,value,index)=>sum+(value===questions[index].c?1:0),0);
    const score=correct*10;
    const rec=getCurrentAcademicRecord();
    if(rec[activeExamType] && !confirm('이미 응시한 시험입니다. 새 점수로 기존 성적을 교체할까요?'))return;
    rec[activeExamType]={score,correct,total:questions.length,date:new Date().toISOString(),answers:selected};
    const typeName=activeExamType==='midterm'?'중간':'기말';
    data.academic.years[String(data.profile.year||'1')]=rec;
    saveData(`${typeName} 승급 시험 ${score}점 저장`);
    showExamResult(activeExamType,selected,score,correct);
    renderExams();
  });
  function showExamResult(type,answers,score,correct) {
    const questions=EXAM_BANK[type]; const result=$('examResultCard'); result.classList.remove('hidden');
    result.innerHTML=`<div class="exam-result-head"><div><span class="mini-label">EXAMINATION RESULT</span><h2>${type==='midterm'?'중간':'기말'} 승급 시험 결과</h2></div><strong class="exam-score">${score}<small> / 100</small></strong></div><p class="exam-score-caption">${correct}개 정답 · ${questions.length-correct}개 오답</p><div class="exam-review-list"></div>`;
    const review=result.querySelector('.exam-review-list');
    questions.forEach((q,index)=>{
      const row=document.createElement('div'); row.className=`exam-review-item ${answers[index]===q.c?'correct':'incorrect'}`;
      const question=document.createElement('strong'); question.textContent=`Q${index+1}. ${q.q}`;
      const your=document.createElement('p'); your.textContent=`내 답: ${q.a[answers[index]]}`;
      const answer=document.createElement('p'); answer.textContent=`정답: ${q.a[q.c]}`;
      const why=document.createElement('small'); why.textContent=q.why;
      row.append(question,your,answer,why); review.append(row);
    });
    result.scrollIntoView({behavior:'smooth',block:'start'});
  }
  $('saveSchoolLife').addEventListener('click',()=>{
    const value=$('schoolLifeScore').value;
    if(value==='' || !Number.isFinite(Number(value)) || Number(value)<0 || Number(value)>100){showToast('학교생활 점수는 0~100 사이로 입력해주세요.');return;}
    const rec=getCurrentAcademicRecord(); rec.schoolLifeScore=Math.round(Number(value));
    data.academic.years[String(data.profile.year||'1')]=rec;
    saveData('학교생활 점수를 저장했습니다.'); renderExams();
  });
  function renderExamHistory() {
    const host=$('examHistory'); if(!host)return; host.innerHTML='';
    const years=Object.entries(data.academic?.years||{}).sort((a,b)=>Number(a[0])-Number(b[0]));
    if(!years.length){const empty=document.createElement('div');empty.className='empty-state';empty.innerHTML='<div class="empty-icon">▤</div><h3>아직 등록된 시험 성적이 없습니다.</h3><p>중간 또는 기말 시험에 응시하면 이곳에 기록됩니다.</p>';host.append(empty);return;}
    years.forEach(([year,rec])=>{
      const row=document.createElement('article');row.className='card exam-history-row';
      const title=document.createElement('strong');title.textContent=`${year}학년`;
      const mid=document.createElement('span');mid.textContent=`중간 ${rec.midterm?rec.midterm.score+'점':'미응시'}`;
      const fin=document.createElement('span');fin.textContent=`기말 ${rec.final?rec.final.score+'점':'미응시'}`;
      const school=document.createElement('span');school.textContent=`학교생활 ${rec.schoolLifeScore===null||rec.schoolLifeScore===undefined?'미입력':rec.schoolLifeScore+'점'}`;
      const weighted=computeWeightedGrade(rec);const total=document.createElement('b');total.textContent=weighted===null?'환산 대기':`환산 ${weighted.toFixed(1)}점`;
      row.append(title,mid,fin,school,total);host.append(row);
    });
  }

  $('exportData').addEventListener('click',()=>{
    const blob=new Blob([JSON.stringify({app:'ALKEARS_PORTAL',version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`alkears-student-data-${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url); $('backupMessage').textContent='백업 파일을 다운로드했습니다.';
  });
  $('importFile').addEventListener('change',async e=>{
    const file=e.target.files?.[0]; if(!file)return;
    try{
      const parsed=JSON.parse(await file.text()); const incoming=parsed.data || parsed;
      if(!incoming || typeof incoming!=='object' || !incoming.profile || !incoming.stats || !Array.isArray(incoming.characters)) throw new Error('형식이 올바르지 않습니다.');
      if(!confirm('현재 포털 데이터를 가져온 백업 내용으로 교체할까요?')) return;
      const base=defaultData(); data={...base,...incoming,profile:{...base.profile,...incoming.profile},stats:{...base.stats,...incoming.stats},battle:{...base.battle,...incoming.battle,history:Array.isArray(incoming.battle?.history)?incoming.battle.history:[]},exploration:{...base.exploration,...(incoming.exploration||{}),collected:Array.isArray(incoming.exploration?.collected)?incoming.exploration.collected:[],visitedAreas:Array.isArray(incoming.exploration?.visitedAreas)?incoming.exploration.visitedAreas:[],lastFinds:Array.isArray(incoming.exploration?.lastFinds)?incoming.exploration.lastFinds:[]},academic:{...base.academic,...(incoming.academic||{}),years:(incoming.academic&&incoming.academic.years&&typeof incoming.academic.years==='object')?incoming.academic.years:{}},characters:mergeBundledCharacters(incoming.characters)};
      saveData('백업 데이터를 복원했습니다.'); $('backupMessage').textContent='백업 데이터를 성공적으로 복원했습니다.';
    }catch(err){$('backupMessage').textContent='가져오기에 실패했습니다. 알케어스 포털에서 내려받은 JSON 파일인지 확인해주세요.';}
    e.target.value='';
  });
  $('resetAll').addEventListener('click',()=>{
    if(!confirm('정말 모든 포털 데이터를 삭제할까요? 이 작업은 되돌릴 수 없습니다. 먼저 JSON 백업을 권장합니다.'))return;
    data=defaultData(); localStorage.removeItem(STORAGE_KEY); saveData('모든 포털 데이터를 초기화했습니다.'); navigate('home');
  });

  function renderAll(){renderHome(); if($('view-records').classList.contains('active'))renderRecords(); if($('view-exams').classList.contains('active'))renderExams(); if($('view-characters').classList.contains('active'))renderCharacters(); if($('view-battle').classList.contains('active')){renderBattleSetup();renderBattleHistory();} if($('view-exploration').classList.contains('active'))renderExploration();}
  renderAll();
})();
