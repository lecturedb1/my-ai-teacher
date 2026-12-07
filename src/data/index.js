export const GENERATED_LESSONS_STORAGE_KEY = "@my-ai-teacher/generated-lessons";

export const subjects = [
  {
    id: "coding",
    icon: "💻",
    title: "코딩",
    accent: "#EFECFF",
    description: "코딩의 기초부터 차근차근",
  },
  {
    id: "english",
    icon: "🔤",
    title: "영어",
    accent: "#E8F8EC",
    description: "기초 회화부터 문법까지",
  },
  {
    id: "science",
    icon: "🔬",
    title: "과학",
    accent: "#FFF5E7",
    description: "호기심을 풀어보는 과학",
  },
  {
    id: "history",
    icon: "🏛️",
    title: "역사",
    accent: "#FFF0F2",
    description: "시대와 사람을 통해 배우기",
  },
];

export const topics = [
  {
    id: 1,
    subjectId: "coding",
    title: "JavaScript 변수",
    description: "데이터를 저장하고 사용하는 첫걸음",
  },
  {
    id: 2,
    subjectId: "coding",
    title: "조건문",
    description: "if로 상황에 따라 판단하기",
  },
  {
    id: 3,
    subjectId: "coding",
    title: "반복문",
    description: "같은 작업을 효율적으로 반복하기",
  },
  {
    id: 4,
    subjectId: "coding",
    title: "함수의 기초",
    description: "코드를 묶어 재사용하기",
  },
  {
    id: 5,
    subjectId: "coding",
    title: "배열",
    description: "여러 개의 데이터를 다루기",
  },
  {
    id: 6,
    subjectId: "english",
    title: "인사 표현",
    description: "상황에 맞게 인사하기",
  },
  {
    id: 7,
    subjectId: "english",
    title: "기초 시제",
    description: "현재·과거·미래 익히기",
  },
  {
    id: 8,
    subjectId: "english",
    title: "의문문",
    description: "자연스럽게 질문하기",
  },
  {
    id: 9,
    subjectId: "english",
    title: "여행 영어",
    description: "여행 중 자주 쓰는 표현",
  },
  {
    id: 10,
    subjectId: "english",
    title: "일상 회화",
    description: "매일 쓰는 실용 표현",
  },
  {
    id: 11,
    subjectId: "science",
    title: "중력",
    description: "물체가 떨어지는 이유",
  },
  {
    id: 12,
    subjectId: "science",
    title: "태양계",
    description: "태양과 행성 알아보기",
  },
  {
    id: 13,
    subjectId: "science",
    title: "물질의 상태",
    description: "고체·액체·기체의 특징",
  },
  {
    id: 14,
    subjectId: "science",
    title: "에너지의 종류",
    description: "에너지가 변하는 방식",
  },
  {
    id: 15,
    subjectId: "science",
    title: "생태계",
    description: "생물과 환경의 관계",
  },
  {
    id: 16,
    subjectId: "history",
    title: "한국사 흐름",
    description: "시대별 주요 사건 살펴보기",
  },
  {
    id: 17,
    subjectId: "history",
    title: "고려 시대",
    description: "왕조와 문화 이해하기",
  },
  {
    id: 18,
    subjectId: "history",
    title: "조선의 문화",
    description: "조선 사회와 생활",
  },
  {
    id: 19,
    subjectId: "history",
    title: "세계사 입문",
    description: "문명의 흐름 살펴보기",
  },
  {
    id: 20,
    subjectId: "history",
    title: "역사를 바꾼 발명",
    description: "사람들의 삶을 바꾼 기술",
  },
];

export function getSubject(subjectId) {
  return subjects.find((subject) => subject.id === subjectId);
}

export function getTopicsBySubject(subjectId) {
  return topics.filter((topic) => topic.subjectId === subjectId);
}

export const tabItems = [
  {
    name: "index",
    title: "오늘의 학습",
    icon: { ios: "house.fill", android: "home", web: "home" },
  },
  {
    name: "history",
    title: "학습 기록",
    icon: {
      ios: "clock.arrow.circlepath",
      android: "history",
      web: "history",
    },
  },
  {
    name: "content",
    title: "콘텐츠",
    icon: {
      ios: "books.vertical.fill",
      android: "library_books",
      web: "library_books",
    },
  },
  {
    name: "settings",
    title: "설정",
    icon: { ios: "gearshape.fill", android: "settings", web: "settings" },
  },
];

export const lessonData = {
  1: [
    {
      title: "개념 알아보기",
      turns: [
        {
          role: "teacher",
          text: "우리가 앱에서 사용자의 닉네임을 화면에 표시한다고 해 볼까요? 닉네임을 여러 곳에 직접 적어 두면 어떤 문제가 생길까요?",
        },
        {
          role: "user",
          text: "이름을 바꿀 때 화면마다 일일이 수정해야 할 것 같아요.",
        },
        {
          role: "teacher",
          text: "맞아요. 그래서 값에 이름을 붙여 보관하는 '변수'를 사용해요. `const userName = '민지';`라고 쓰면 userName이라는 이름으로 문자열을 참조할 수 있죠.",
        },
        {
          role: "user",
          text: "그럼 화면에는 userName을 사용하고 이름이 바뀌면 저장된 값만 바꾸면 되나요?",
        },
        {
          role: "teacher",
          text: "방향은 맞아요. 다만 `const`로 선언한 변수에는 새 값을 다시 대입할 수 없어요. 값이 바뀌어야 한다면 `let`을 사용할 수 있죠. 그 차이는 다음 단계에서 살펴볼게요.",
        },
        {
          role: "user",
          text: "변수는 그냥 상자라기보다 값에 붙인 이름이라고 이해하면 되겠네요.",
        },
        {
          role: "teacher",
          text: "정확해요. 마지막으로 `const age = 15;`에서 age는 무엇일까요?",
        },
        {
          role: "user",
          text: "숫자 15를 가리키는 변수 이름이에요.",
        },
        {
          role: "teacher",
          text: "잘 이해했어요. 변수의 목적은 값을 의미 있는 이름으로 다루는 거예요.",
        },
      ],
      quizzes: [
        {
          question:
            "앱에서 같은 닉네임을 여러 화면에 표시해야 합니다. 닉네임이 바뀔 때 수정하기 쉬운 방법은?",
          options: [
            "화면마다 닉네임 문자열을 직접 적는다",
            "닉네임을 화면마다 별도 상수에 복사한다",
            "닉네임을 변수에 담아 참조한다",
            "닉네임의 글자 수만 저장하고 다시 조합한다",
          ],
          correctIndex: 2,
          hint: "여러 곳에서 같은 값을 재사용하는 상황을 생각해 보세요.",
          explanation:
            "변수에 값을 저장하고 여러 화면에서 참조하면 값 관리가 쉬워집니다.",
        },
        {
          question:
            "`const userName = '민지';`에서 `userName`이 하는 역할은 무엇인가요?",
          options: [
            "값을 참조하기 위한 변수 이름",
            "화면에 표시되는 문자열 값",
            "변수를 선언하는 키워드",
            "문장을 끝내는 구분 기호",
          ],
          correctIndex: 0,
          hint: "선언식에서 이름과 실제 값을 나눠 보세요.",
          explanation:
            "`userName`은 변수 이름이고, `'민지'`는 그 변수에 담긴 문자열 값입니다.",
        },
        {
          question:
            "`const age = 15;`를 작성한 뒤 나이를 보여주려면 무엇을 참조해야 할까요?",
          options: ["`const`", "`15`라는 숫자 리터럴", "`=`", "`age`"],
          correctIndex: 3,
          hint: "값에 붙여 준 이름이 무엇인지 확인하세요.",
          explanation:
            "`age`라는 변수 이름으로 저장한 숫자 15를 참조할 수 있습니다.",
        },
      ],
    },
    {
      title: "핵심 원리 이해하기",
      turns: [
        {
          role: "teacher",
          text: "앞에서 이름을 붙이는 법을 봤죠. 이제 `let`과 `const` 중 무엇을 써야 할지 구분해 볼게요.",
        },
        {
          role: "user",
          text: "둘 다 변수를 만드는 건데 언제 달라지나요?",
        },
        {
          role: "teacher",
          text: "`let count = 1;`은 나중에 `count = 2;`로 재할당할 수 있어요. 반면 `const school = '한빛중';` 뒤에 `school = '새빛중';`이라고 쓰면 오류가 나요.",
        },
        {
          role: "user",
          text: "그러면 시험 점수처럼 변할 수 있는 값은 무조건 let인가요?",
        },
        {
          role: "teacher",
          text: "다시 대입해야 하는지 생각하면 돼요. '점수' 자체가 변할 가능성이 있다는 사실보다 실제 코드에서 그 변수에 새 값을 넣는지가 기준이에요.",
        },
        {
          role: "user",
          text: "`const total = 3 + 4;`는 계산한 값이 7로 정해지니까 const를 쓸 수 있겠네요.",
        },
        {
          role: "teacher",
          text: "네. 한번 정한 참조를 다시 대입하지 않을 때는 `const`가 기본 선택으로 좋아요. `const`가 모든 데이터의 내부 변경까지 막는 뜻은 아니라는 점도 기억해요.",
        },
        {
          role: "user",
          text: "아, 상수라는 말만 보고 모든 것이 절대 바뀌지 않는다고 생각하면 안 되겠어요.",
        },
        {
          role: "teacher",
          text: "맞습니다. 재할당 가능 여부가 이 단계의 핵심이에요.",
        },
        {
          role: "user",
          text: "그런데 const로 선언한 배열에 항목을 추가하는 것도 안 되나요?",
        },
        {
          role: "teacher",
          text: "`const items = []`이라면 `items.push('책')`처럼 배열 내부를 바꿀 수 있어요. 다만 items에 새 배열을 재할당하는 것은 안 됩니다. '변수의 재할당'과 '데이터 내부의 변경'을 구분하세요.",
        },
      ],
      quizzes: [
        {
          question:
            "다음 중 같은 변수에 새 값을 다시 대입해야 하는 상황에 알맞은 선언은?",
          options: [
            "`const count = 1;`",
            "`let count = 1;`",
            "`function count = 1;`",
            "`class count = 1;`",
          ],
          correctIndex: 1,
          hint: "반복해서 바뀌는 값인지 살펴보세요.",
          explanation:
            "`let`으로 선언한 변수에는 새로운 값을 재할당할 수 있습니다.",
        },
        {
          question:
            "`const school = '한빛중';` 다음에 `school = '새빛중';`을 실행하면?",
          options: [
            "새 값을 할당하면 자동으로 새로운 변수 `school`이 생긴다",
            "기존 문자열에 새 문자열이 추가된다",
            "재할당이 금지되어 오류가 난다",
            "재할당을 시도해도 원래 값으로 되돌아가며 정상 실행된다",
          ],
          correctIndex: 2,
          hint: "`const`가 제한하는 것은 변수에 새 값을 대입하는 행동입니다.",
          explanation:
            "`const`로 선언한 변수에는 새 값을 재할당할 수 없습니다.",
        },
        {
          question: "`const items = [];`을 선언한 뒤 실행할 수 있는 코드는?",
          options: [
            "`items.push('책');`",
            "`items = ['책'];`",
            "`items = [];`",
            "`items = null;`",
          ],
          correctIndex: 0,
          hint: "변수 자체의 재할당과 배열 내부의 수정을 구분하세요.",
          explanation:
            "`const`라도 배열 내부에 항목을 추가할 수 있지만 변수에 다른 배열을 재할당할 수는 없습니다.",
        },
      ],
    },
    {
      title: "예제로 익히기",
      turns: [
        {
          role: "teacher",
          text: "실제 예제로 계산해 봅시다. `let score = 80;`을 실행한 뒤 `score = score + 10;`을 실행하면 결과가 뭘까요?",
        },
        {
          role: "user",
          text: "90이요. 이전 80에 10을 더한 값을 다시 저장하니까요.",
        },
        {
          role: "teacher",
          text: "맞아요. 처음 변수를 선언하며 값을 넣은 건 초기화이고, 그 뒤 값을 다시 넣은 건 재할당이에요.",
        },
        {
          role: "user",
          text: "그러면 `score += 5;`라고 줄여 써도 점수가 95가 되나요?",
        },
        {
          role: "teacher",
          text: "정확해요. `score += 5`는 `score = score + 5`와 같은 의미예요.",
        },
        {
          role: "user",
          text: "그런데 `const score = 80;`으로 시작해도 `score += 5`를 쓸 수 있어요?",
        },
        {
          role: "teacher",
          text: "아니요. `+=`도 결국 재할당이어서 오류가 나요. 점수가 누적되는 상황에는 `let`이 알맞죠.",
        },
        {
          role: "user",
          text: "그렇다면 초기 점수만 기록하고 고치지 않는다면 const로도 괜찮겠네요.",
        },
        {
          role: "teacher",
          text: "좋습니다. 같은 '점수'라는 이름이라도 코드의 사용 방식에 따라 선언을 결정하는 거예요.",
        },
      ],
      quizzes: [
        {
          question:
            "`let score = 80; score = score + 10;`의 실행 후 `score` 값은?",
          options: ["80", "10", "100", "90"],
          correctIndex: 3,
          hint: "대입문의 오른쪽을 먼저 계산해 보세요.",
          explanation: "기존 80에 10을 더한 90을 다시 `score`에 저장합니다.",
        },
        {
          question: "`let score = 80; score += 5;`에서 `+=`의 의미는?",
          options: [
            "원래 값에 5를 곱해 저장한다",
            "5를 더해 다시 저장한다",
            "원래 값과 5가 같은지 비교한다",
            "원래 값보다 5가 큰지만 확인한다",
          ],
          correctIndex: 1,
          hint: "축약 연산자를 긴 대입문으로 풀어 읽어 보세요.",
          explanation:
            "`score += 5`는 `score = score + 5`와 같은 의미로, 결과는 85입니다.",
        },
        {
          question:
            "`const attempts = 3; attempts += 1;`을 실행하면 어떤 일이 생길까요?",
          options: [
            "`attempts`가 4가 된다",
            "`attempts`가 3으로 남으며 정상 종료한다",
            "재할당을 시도하므로 오류가 난다",
            "`attempts`가 1로 바뀐다",
          ],
          correctIndex: 2,
          hint: "`+=`가 단순 계산인지 재할당인지 생각해 보세요.",
          explanation:
            "`+=`도 변수에 새 값을 대입합니다. `const` 변수는 재할당할 수 없어 오류가 납니다.",
        },
      ],
    },
    {
      title: "활용해 보기",
      turns: [
        {
          role: "teacher",
          text: "이제 변수를 직접 만든다고 생각해 볼게요. 사용자의 총 주문 금액을 저장하려면 `x`와 `totalPrice` 중 어떤 이름이 읽기 쉬울까요?",
        },
        {
          role: "user",
          text: "totalPrice요. 무엇을 담는지 바로 알 수 있어요.",
        },
        {
          role: "teacher",
          text: "그렇죠. JavaScript에서는 여러 단어를 `totalPrice`, `userName`처럼 이어 쓰는 카멜 표기법을 많이 사용해요.",
        },
        {
          role: "user",
          text: "그럼 `2ndScore`라는 이름도 가능해요?",
        },
        {
          role: "teacher",
          text: "숫자로 시작하는 변수 이름은 사용할 수 없어요. `secondScore`처럼 고치면 돼요. 이름에 공백도 넣을 수 없고요.",
        },
        {
          role: "user",
          text: "`user name` 대신 `userName`을 쓰면 되겠네요.",
        },
        {
          role: "teacher",
          text: "맞아요. 또 `const 2026Year = 2026;`처럼 시작하면 오류가 나지만 `const year2026 = 2026;`은 가능해요.",
        },
        {
          role: "user",
          text: "이름을 지을 때 문법과 의미를 동시에 생각해야겠어요.",
        },
        {
          role: "teacher",
          text: "그렇습니다. 좋은 변수 이름은 코드를 읽는 사람에게 설명을 덧붙이는 역할을 해요.",
        },
      ],
      quizzes: [
        {
          question:
            "총 주문 금액을 담는 변수 이름으로 가장 의미가 분명한 것은?",
          options: ["`totalPrice`", "`total`", "`price`", "`amount`"],
          correctIndex: 0,
          hint: "이름만 읽어도 데이터의 용도를 알 수 있는지 비교하세요.",
          explanation:
            "`totalPrice`는 총금액이라는 역할을 직접 드러내므로 읽기 좋은 이름입니다.",
        },
        {
          question: "JavaScript에서 문법상 유효한 변수 이름은?",
          options: ["`2ndScore`", "`user name`", "`year2026`", "`total-price`"],
          correctIndex: 2,
          hint: "첫 글자와 공백, 하이픈을 확인해 보세요.",
          explanation:
            "`year2026`은 숫자로 시작하지 않고 공백이나 하이픈도 없어 변수 이름으로 사용할 수 있습니다.",
        },
        {
          question: "`user name`이라는 변수 이름을 카멜 표기법으로 고치면?",
          options: ["`user_name`", "`UserName`", "`user-name`", "`userName`"],
          correctIndex: 3,
          hint: "첫 단어는 소문자로, 다음 단어는 대문자로 시작합니다.",
          explanation:
            "카멜 표기법에서는 `userName`처럼 이어지는 단어의 첫 글자를 대문자로 씁니다.",
        },
      ],
    },
    {
      title: "핵심 내용 정리",
      turns: [
        {
          role: "teacher",
          text: "앱에 사용자의 이름과 누적 점수가 있어요. 이름은 한번 읽은 뒤 바꾸지 않고, 점수는 문제를 풀 때마다 늘어난다면 각각 어떻게 선언할까요?",
        },
        {
          role: "user",
          text: "`const userName = '민지';`와 `let score = 0;`이요.",
        },
        {
          role: "teacher",
          text: "좋아요. 정답을 맞혀 점수가 10점 늘 때는 어떻게 작성할까요?",
        },
        {
          role: "user",
          text: "`score = score + 10;`이요. `score += 10;`도 되겠네요.",
        },
        {
          role: "teacher",
          text: "둘 다 맞아요. 그런데 이름을 `const userName`으로 선언한 뒤 다른 이름을 대입하면 어떤 일이 생길까요?",
        },
        {
          role: "user",
          text: "재할당할 수 없으니 오류가 나요.",
        },
        {
          role: "teacher",
          text: "정확해요. 변수는 데이터에 이름 붙이기, `const`와 `let`은 재할당 여부, 좋은 이름은 의미 전달이라고 묶어 기억하세요.",
        },
        {
          role: "user",
          text: "변수를 배웠다는 건 값만 저장하는 게 아니라 나중에 어떻게 쓸지도 생각하는 거군요.",
        },
        {
          role: "teacher",
          text: "맞아요. 이 세 가지를 떠올리면 변수 관련 문제에서 판단 근거가 생겨요.",
        },
      ],
      quizzes: [
        {
          question:
            "사용자 이름은 다시 대입하지 않고 점수는 계속 바꿉니다. 선언 방식으로 알맞은 것은?",
          options: [
            "이름은 `let`, 점수는 `const`",
            "이름은 `const`, 점수는 `let`",
            "이름과 점수 모두 `const`",
            "이름은 `const`, 점수는 재할당할 수 없는 `const`",
          ],
          correctIndex: 1,
          hint: "변수마다 재할당이 필요한지 따로 판단해 보세요.",
          explanation:
            "다시 대입하지 않는 이름은 `const`, 증가하는 점수는 `let`이 적합합니다.",
        },
        {
          question: "`let points = 5; points += 10;` 다음의 값은?",
          options: ["5", "10", "50", "15"],
          correctIndex: 3,
          hint: "`+=`는 현재 값과 오른쪽 값을 이용합니다.",
          explanation: "기존 5에 10을 더한 15가 `points`에 다시 저장됩니다.",
        },
        {
          question:
            "`const userName = '민지';` 이후 `userName = '유나';`에 대한 설명은?",
          options: [
            "`const` 재할당이므로 오류가 난다",
            "이름이 자동으로 `let`으로 변경된다",
            "두 이름이 배열로 저장된다",
            "이전 이름이 자동 복구된다",
          ],
          correctIndex: 0,
          hint: "선언 키워드가 새 값의 대입을 허용하는지 확인하세요.",
          explanation:
            "`const`로 선언한 변수를 다른 문자열로 다시 대입하는 것은 허용되지 않습니다.",
        },
      ],
    },
  ],
  2: [
    {
      title: "개념 알아보기",
      turns: [
        {
          role: "teacher",
          text: "비가 오면 우산 알림을 보여주는 앱을 만든다고 해 봅시다. 비가 오지 않아도 알림이 뜬다면 불편하겠죠?",
        },
        {
          role: "user",
          text: "네. 비가 올 때만 실행하도록 조건을 걸어야 해요.",
        },
        {
          role: "teacher",
          text: "그때 사용하는 것이 `if`예요. `if (isRaining) { console.log('우산을 챙기세요'); }`는 isRaining이 참일 때만 메시지를 출력해요.",
        },
        {
          role: "user",
          text: "조건이 거짓이면 중괄호 안의 코드는 건너뛰나요?",
        },
        {
          role: "teacher",
          text: "맞습니다. 조건식은 최종적으로 true 또는 false로 판단돼요. 이 값이 실행 경로를 정하죠.",
        },
        {
          role: "user",
          text: "그럼 사용자 나이가 14세 이상일 때만 다음 화면을 보여주는 것도 if로 가능하겠네요.",
        },
        {
          role: "teacher",
          text: "가능해요. 조건문은 프로그램이 상황에 따라 다르게 행동하게 하는 기본 도구예요.",
        },
      ],
      quizzes: [
        {
          question: "비가 올 때만 알림을 출력하고 싶습니다. 적절한 조건문은?",
          options: [
            "`if (!isRaining) { alert('우산'); }`",
            "`if (isRaining) { alert('우산'); }`",
            "`if (false) { alert('우산'); }`",
            "`alert('우산');`",
          ],
          correctIndex: 1,
          hint: "알림이 나타나야 하는 조건을 그대로 적어 보세요.",
          explanation:
            "`isRaining`이 참일 때만 실행해야 하므로 `if (isRaining)`이 맞습니다.",
        },
        {
          question: "`if (isRaining) { ... }`에서 `isRaining`이 `false`라면?",
          options: [
            "본문을 한 번 실행하고 조건을 다시 확인한다",
            "본문을 실행한 다음 조건이 참으로 바뀐다",
            "본문을 건너뛴다",
            "`false`가 숫자 0으로 바뀌면서 본문을 실행한다",
          ],
          correctIndex: 2,
          hint: "`if`의 본문은 어떤 조건에서 실행될까요?",
          explanation:
            "조건이 거짓이면 `if` 블록 안의 코드는 실행하지 않습니다.",
        },
        {
          question:
            "사용자가 로그인했을 때만 환영 문구를 보여주는 데 가장 직접적인 도구는?",
          options: [
            "조건문 `if`",
            "반복문 `for`",
            "배열의 `length`",
            "함수의 `return`",
          ],
          correctIndex: 0,
          hint: "실행할지 말지를 결정해야 하는 상황입니다.",
          explanation: "`if`는 조건의 참·거짓에 따라 실행 경로를 선택합니다.",
        },
      ],
    },
    {
      title: "핵심 원리 이해하기",
      turns: [
        {
          role: "teacher",
          text: "조건문을 만들려면 먼저 비교할 수 있어야 해요. `age >= 14`는 어떤 뜻일까요?",
        },
        {
          role: "user",
          text: "나이가 14보다 많다는 뜻 아닌가요?",
        },
        {
          role: "teacher",
          text: "거의 맞았어요. `>=`는 이상이므로 14도 포함해요. 14를 제외하려면 `>`를 써야 하죠.",
        },
        {
          role: "user",
          text: "아, 경계값이 포함되는지가 중요하네요.",
        },
        {
          role: "teacher",
          text: "맞아요. 또 `score === 100`은 점수가 숫자 100과 같은지 엄격하게 비교해요. `=`는 값을 대입하는 기호라 역할이 달라요.",
        },
        {
          role: "user",
          text: "`if (score = 100)`과 `if (score === 100)`을 헷갈리면 큰 문제겠어요.",
        },
        {
          role: "teacher",
          text: "그렇죠. 첫 번째는 값 대입을 시도하고, 두 번째는 같은지 비교해요. 의도한 조건은 보통 두 번째예요.",
        },
        {
          role: "user",
          text: "14세 이상이면 `age >= 14`, 14세 초과면 `age > 14`라고 쓰면 되겠네요.",
        },
        {
          role: "teacher",
          text: "정확합니다. 조건을 글로 읽어 경계값을 확인하는 습관을 들이세요.",
        },
        {
          role: "user",
          text: "등호 두 개 `==`도 본 적 있는데, 이건 왜 쓰지 않나요?",
        },
        {
          role: "teacher",
          text: "`==`는 비교 전에 자료형을 변환할 수 있어서 예상과 다른 결과가 나올 때가 있어요. 처음부터 `===`를 사용하면 값과 자료형을 엄격하게 비교할 수 있습니다.",
        },
      ],
      quizzes: [
        {
          question: "`age >= 14`가 참이 되는 값은?",
          options: ["13", "12", "0", "14"],
          correctIndex: 3,
          hint: "'이상'은 경계값을 포함하는지 생각해 보세요.",
          explanation: "`>= 14`는 14를 포함하여 그보다 큰 값에서 참입니다.",
        },
        {
          question: "숫자 100과 정확히 같은지 비교하려면 어떤 식이 적절할까요?",
          options: [
            "`score = 100`",
            "`score === 100`",
            "`score += 100`",
            "`score > 100`",
          ],
          correctIndex: 1,
          hint: "값을 저장하는 기호와 비교하는 기호를 구분하세요.",
          explanation:
            "`===`는 값과 자료형까지 엄격하게 비교하고 `=`는 대입에 사용합니다.",
        },
        {
          question: "`'5' === 5`의 평가 결과는?",
          options: ["`true`", "문자열 `5`", "`false`", "숫자 `10`"],
          correctIndex: 2,
          hint: "문자열과 숫자가 같은 자료형인지 살펴보세요.",
          explanation:
            "문자열 `'5'`와 숫자 `5`는 자료형이 달라 엄격한 비교 `===`에서는 거짓입니다.",
        },
      ],
    },
    {
      title: "예제로 익히기",
      turns: [
        {
          role: "teacher",
          text: "점수가 60점 이상이면 '통과', 아니면 '다시 도전'을 출력해 볼게요. `if (score >= 60) ... else ...` 구조가 필요해요.",
        },
        {
          role: "user",
          text: "if 조건이 거짓일 때 else가 실행되는 거죠?",
        },
        {
          role: "teacher",
          text: "맞아요. 그럼 score가 정확히 60이라면 어떤 메시지가 나올까요?",
        },
        {
          role: "user",
          text: "'통과'요. 60도 이상에 포함되니까요.",
        },
        {
          role: "teacher",
          text: "좋아요. 59점이면요?",
        },
        {
          role: "user",
          text: "'다시 도전'이요.",
        },
        {
          role: "teacher",
          text: "올바르게 예측했어요. 이런 식으로 두 경로 중 하나를 선택하게 할 수 있죠.",
        },
        {
          role: "user",
          text: "조건이 참일 때 else도 같이 실행되지는 않나요?",
        },
        {
          role: "teacher",
          text: "이 if-else 구조에서는 둘 중 한쪽만 실행돼요. 조건을 만족하지 않을 때의 행동까지 정하는 것이 else의 역할입니다.",
        },
      ],
      quizzes: [
        {
          question:
            "`if (score >= 60) '통과'; else '재도전';`에서 `score`가 60이면 어느 쪽이 실행될까요?",
          options: [
            "통과 분기",
            "재도전 분기",
            "두 분기 모두",
            "어느 쪽도 아님",
          ],
          correctIndex: 0,
          hint: "경계값 60이 조건을 만족하는지 확인하세요.",
          explanation:
            "60은 60 이상에 포함되므로 `if`의 통과 분기가 실행됩니다.",
        },
        {
          question: "점수가 59일 때 `score >= 60` 조건의 결과는?",
          options: [
            "`true`",
            "점수가 60으로 바뀐다",
            "점수에 60이 더해진다",
            "`false`",
          ],
          correctIndex: 3,
          hint: "59와 60의 크기를 직접 비교해 보세요.",
          explanation: "59는 60보다 작아 조건식이 거짓입니다.",
        },
        {
          question:
            "`if (...) { A } else { B }`에서 조건이 거짓일 때 실행되는 코드는?",
          options: [
            "A만 실행된다",
            "B만 실행된다",
            "A와 B가 둘 다 실행된다",
            "A 또는 B를 무작위로 실행한다",
          ],
          correctIndex: 1,
          hint: "`else`가 언제 선택되는 분기인지 기억하세요.",
          explanation:
            "`else`는 `if`의 조건이 거짓일 때 실행되는 대안 분기입니다.",
        },
      ],
    },
    {
      title: "활용해 보기",
      turns: [
        {
          role: "teacher",
          text: "이제 영화 관람 조건을 생각해 볼게요. '나이가 15세 이상이고 보호자 동의도 있다'면 두 조건을 모두 만족해야 하죠?",
        },
        {
          role: "user",
          text: "네. 하나라도 만족하지 못하면 안 되는 상황이에요.",
        },
        {
          role: "teacher",
          text: "JavaScript에서는 `age >= 15 && hasPermission`이라고 써요. `&&`는 양쪽이 모두 참이어야 참이에요.",
        },
        {
          role: "user",
          text: "둘 중 하나만 만족해도 된다면 `||`를 쓰는 거예요?",
        },
        {
          role: "teacher",
          text: "맞아요. 예를 들어 '학생증 또는 신분증이 있으면 입장'이라면 `hasStudentCard || hasIdCard`예요.",
        },
        {
          role: "user",
          text: "두 조건이 모두 거짓인 경우에만 || 전체도 거짓이겠네요.",
        },
        {
          role: "teacher",
          text: "정확해요. 복잡한 조건은 괄호와 이름 있는 변수로 나누면 실수를 줄일 수 있어요.",
        },
        {
          role: "user",
          text: "`isAdult && hasTicket`처럼 읽었을 때 바로 상황이 떠오르게 하면 좋겠어요.",
        },
        {
          role: "teacher",
          text: "좋습니다. 연산자부터 외우기보다 일상 문장의 '그리고', '또는'을 코드로 바꾼다고 생각하세요.",
        },
        {
          role: "user",
          text: "나이가 15세 이상이거나 보호자 동의가 있으면 된다는 조건은 어떻게 바꿔요?",
        },
        {
          role: "teacher",
          text: "조건의 의미가 바뀌었으니 `age >= 15 || hasPermission`이라고 작성하면 돼요.",
        },
        {
          role: "user",
          text: "두 조건 중 하나만 참이어도 통과하도록 바뀐 거네요.",
        },
        {
          role: "teacher",
          text: "그렇죠. 같은 변수라도 요구 사항 속 '그리고'와 '또는'을 어떻게 해석하는지에 따라 결과가 달라집니다.",
        },
      ],
      quizzes: [
        {
          question:
            "15세 이상이면서 보호자 동의가 있어야 입장할 수 있습니다. 올바른 조건은?",
          options: [
            "`age >= 15 || hasPermission`",
            "`age < 15 && hasPermission`",
            "`age >= 15 && hasPermission`",
            "`age === 15 || !hasPermission`",
          ],
          correctIndex: 2,
          hint: "두 조건을 동시에 만족해야 한다는 점에 주목하세요.",
          explanation:
            "`&&`는 양쪽이 모두 참일 때만 참이므로 나이와 동의를 함께 확인합니다.",
        },
        {
          question:
            "학생증 또는 신분증 중 하나만 있어도 입장할 수 있습니다. 조건으로 알맞은 것은?",
          options: [
            "`hasStudentCard || hasIdCard`",
            "`hasStudentCard && hasIdCard`",
            "`!hasStudentCard && !hasIdCard`",
            "`hasStudentCard === false`",
          ],
          correctIndex: 0,
          hint: "둘 중 하나라도 충족하면 되는 경우의 연산자를 떠올려 보세요.",
          explanation: "`||`는 양쪽 조건 중 하나 이상이 참이면 참입니다.",
        },
        {
          question:
            "`age >= 15 && hasPermission`에서 `age=17`, `hasPermission=false`라면?",
          options: [
            "참: 나이만 충족하면 된다",
            "참: 동의만 거짓이면 된다",
            "구문 오류",
            "거짓: 동의 조건이 충족되지 않았다",
          ],
          correctIndex: 3,
          hint: "`&&`의 두 항목을 각각 평가해 보세요.",
          explanation:
            "나이는 충족하지만 보호자 동의가 거짓이므로 `&&` 전체는 거짓입니다.",
        },
      ],
    },
    {
      title: "핵심 내용 정리",
      turns: [
        {
          role: "teacher",
          text: "정리해 봅시다. 앱에서 로그인했고 이용권도 가진 사용자만 강의를 재생할 수 있어요. 조건을 어떻게 표현하겠어요?",
        },
        {
          role: "user",
          text: "`isLoggedIn && hasPass`가 참이면 재생해요.",
        },
        {
          role: "teacher",
          text: "맞아요. 둘 중 하나라도 부족할 때는 어떤 분기로 갈 수 있죠?",
        },
        {
          role: "user",
          text: "else에서 로그인이나 이용권을 확인하라는 안내를 보여줄 수 있어요.",
        },
        {
          role: "teacher",
          text: "좋아요. `if`, `else`는 실행 경로를 나누고, `>=`, `===`는 값을 비교하며, `&&`, `||`는 조건을 묶어 줘요.",
        },
        {
          role: "user",
          text: "`age > 14`와 `age >= 14`는 특히 시험이나 실제 코드에서 차이가 크겠네요.",
        },
        {
          role: "teacher",
          text: "그렇습니다. 조건문은 경계값, 참·거짓, 실행되는 분기를 차례로 확인하면 읽기 쉬워져요.",
        },
      ],
      quizzes: [
        {
          question:
            "로그인했고 이용권도 있을 때만 강의를 재생하려면 적절한 조건은?",
          options: [
            "`isLoggedIn || hasPass`",
            "`isLoggedIn && hasPass`",
            "`isLoggedIn === false`",
            "`!hasPass`",
          ],
          correctIndex: 1,
          hint: "두 조건이 모두 필요한 상황입니다.",
          explanation:
            "로그인 여부와 이용권 여부가 모두 참일 때 재생되도록 `&&`를 사용합니다.",
        },
        {
          question:
            "`if (score >= 60) ... else ...`에서 정확히 60점인 사용자를 실패 처리했다면 무엇을 먼저 확인해야 할까요?",
          options: [
            "문구의 색상과 글자 크기",
            "사용자의 입력 횟수",
            "비교 연산자의 경계값 포함 여부",
            "알림을 보낸 시간",
          ],
          correctIndex: 2,
          hint: "조건식이 60을 포함하는지 살펴보세요.",
          explanation:
            "`>`와 `>=`는 경계값 포함 여부가 다르므로 조건을 다시 확인해야 합니다.",
        },
        {
          question:
            "`if (x === 3)`과 `if (x = 3)`의 차이에 대한 설명으로 맞는 것은?",
          options: [
            "첫째는 비교, 둘째는 대입이다",
            "둘 다 엄격한 비교이다",
            "첫째는 대입, 둘째는 비교이다",
            "둘 다 반복문이다",
          ],
          correctIndex: 0,
          hint: "등호의 개수에 따라 역할이 달라집니다.",
          explanation:
            "`===`는 엄격한 동등 비교, `=`는 값의 대입에 사용합니다.",
        },
      ],
    },
  ],
  6: [
    {
      title: "상대에 맞춰 첫인사하기",
      turns: [
        {
          role: "teacher",
          text: "아침에 처음 만난 영어 선생님과 오랜 친구에게 똑같이 “Hey, what's up?”이라고 말해도 괜찮을까요?",
        },
        {
          role: "user",
          text: "친구에게는 자연스럽지만 선생님에게는 조금 지나치게 편할 것 같아요.",
        },
        {
          role: "teacher",
          text: "맞아요. 처음 만난 사람에게는 “Hello.”나 “Good morning.”이 무난해요. 친구에게는 “Hi!”나 “Hey!”를 쓸 수 있죠.",
        },
        {
          role: "user",
          text: "그럼 오후에 새 선생님을 만나면 “Good afternoon.”이라고 하면 되나요?",
        },
        {
          role: "teacher",
          text: "네. 오전에는 “Good morning.”, 오후에는 “Good afternoon.”, 저녁에는 “Good evening.”이 자연스러워요.",
        },
        {
          role: "user",
          text: "만난 시간이 애매하면 틀린 인사를 할까 봐 걱정돼요.",
        },
        {
          role: "teacher",
          text: "그럴 땐 언제든 쓸 수 있는 “Hello.”를 선택하면 돼요. 중요한 건 표현을 뽐내는 것보다 상대와 상황에 맞게 시작하는 거예요.",
        },
        {
          role: "user",
          text: "처음 만난 선생님에게 “Hello. Nice to meet you.”라고 말해 보고 싶어요.",
        },
        {
          role: "teacher",
          text: "아주 자연스러워요. 같은 인사라도 누구에게, 언제 말하는지를 먼저 생각해 봅시다.",
        },
      ],
      quizzes: [
        {
          question: "오전에 처음 만난 영어 선생님에게 첫인사를 건넵니다. 가장 적절한 표현은?",
          options: [
            "Hey, what's up?",
            "Good evening. Nice to meet you.",
            "Good morning. Nice to meet you.",
            "Good night. See you tomorrow.",
          ],
          correctIndex: 2,
          hint: "상대와 아직 친하지 않다는 점과 시간대를 함께 고려하세요.",
          explanation: "처음 만난 선생님에게는 공손한 아침 인사와 첫 만남 표현을 함께 쓰는 것이 자연스럽습니다.",
        },
        {
          question: "오랜 친구를 학교 복도에서 우연히 만났습니다. 가장 편안한 첫인사는?",
          options: [
            "Hi! How's it going?",
            "Good afternoon, Mr. Kim. It's an honor.",
            "Nice to meet you. I'm Hana.",
            "Good night. Sleep well.",
          ],
          correctIndex: 0,
          hint: "이미 알고 지내는 사이의 편한 인사인지 확인하세요.",
          explanation: "친한 친구에게는 `Hi!`로 시작해 편하게 안부를 물을 수 있습니다.",
        },
        {
          question: "시간대를 정확히 모르지만 처음 보는 사람에게 무난하게 인사하려면?",
          options: [
            "Good afternoon만 사용해요",
            "Good evening만 사용해요",
            "처음 만나더라도 Hey, dude!라고 말해요",
            "Hello라고 말해요",
          ],
          correctIndex: 3,
          hint: "시간 정보가 없어도 두루 쓸 수 있는 인사가 있습니다.",
          explanation: "`Hello`는 시간대에 크게 구애받지 않아 처음 만난 사람에게도 무난합니다.",
        },
      ],
    },
    {
      title: "안부에 답하고 대화 이어가기",
      turns: [
        {
          role: "teacher",
          text: "제가 친구라고 생각하고 “How's it going?”이라고 물어볼게요. 짧게 대답해 보세요.",
        },
        {
          role: "user",
          text: "“I'm fine, thank you.”라고 해도 되죠?",
        },
        {
          role: "teacher",
          text: "물론 맞는 표현이에요. 조금 더 편안하게는 “Pretty good.”이나 “Not bad.”라고도 할 수 있어요.",
        },
        {
          role: "user",
          text: "“Not bad.”는 기분이 나쁘다는 뜻은 아니죠?",
        },
        {
          role: "teacher",
          text: "맞아요. 보통 '그럭저럭 괜찮아'에 가까워요. 그럼 이번에는 짧게 대답하고 저에게 되물어 보세요.",
        },
        {
          role: "user",
          text: "“Pretty good. How about you?”",
        },
        {
          role: "teacher",
          text: "자연스러워요! 제가 “A little tired, actually.”라고 하면 뭐라고 반응할 수 있을까요?",
        },
        {
          role: "user",
          text: "“Oh, really? Are you okay?”라고 물어볼 것 같아요.",
        },
        {
          role: "teacher",
          text: "좋아요. 정해진 대답 하나를 외우기보다 상대의 말에 반응하고 다시 묻는 흐름을 익히는 거예요.",
        },
        {
          role: "user",
          text: "처음 만난 선생님에게는 “How's it going?”보다 “How are you?”가 더 무난할까요?",
        },
        {
          role: "teacher",
          text: "대체로 그렇습니다. “How's it going?”은 조금 더 편한 느낌이에요. 표현의 뜻뿐 아니라 말하는 상대와 분위기도 함께 고려하세요.",
        },
      ],
      quizzes: [
        {
          question: "친구가 ‘How's it going?’이라고 물었습니다. 자신의 상태를 말하고 되묻는 대답은?",
          options: [
            "Pretty good.",
            "Pretty good. How about you?",
            "How about you?",
            "I'm Minji. Nice to meet you.",
          ],
          correctIndex: 1,
          hint: "안부에 답한 뒤 상대의 상태도 물어보는지 보세요.",
          explanation: "`Pretty good`으로 상태를 답하고 `How about you?`로 되물어 대화를 이어갑니다.",
        },
        {
          question: "친구가 ‘Not bad.’라고 답했습니다. 가장 가까운 의미는?",
          options: [
            "기분이 매우 나빠서 대화하기 싫어",
            "기분이 정말 최고야",
            "그럭저럭 괜찮아",
            "기분이 좋은지 나쁜지 전혀 모르겠어",
          ],
          correctIndex: 2,
          hint: "글자 그대로 부정적으로만 해석하지 마세요.",
          explanation: "일상 안부에서 `Not bad`는 흔히 '나쁘지 않아, 그럭저럭 괜찮아'라는 뜻입니다.",
        },
        {
          question: "친구가 ‘A little tired, actually.’라고 말했습니다. 상대 말에 반응하는 대답은?",
          options: [
            "Oh, really? Are you okay?",
            "That's nice. Did you win?",
            "Really? What did you buy?",
            "Okay. How much was it?",
          ],
          correctIndex: 0,
          hint: "상대가 방금 말한 몸 상태에 관심을 표현해 보세요.",
          explanation: "피곤하다는 말을 듣고 괜찮은지 되묻는 것은 자연스러운 후속 반응입니다.",
        },
      ],
    },
    {
      title: "처음 만남과 다시 만남 구분하기",
      turns: [
        {
          role: "teacher",
          text: "오늘 처음 만난 교환학생에게 “Nice to see you again.”이라고 말하면 어떤 부분이 어색할까요?",
        },
        {
          role: "user",
          text: "처음 만났는데 again은 '다시'라는 뜻이라 이상해요.",
        },
        {
          role: "teacher",
          text: "맞아요. 처음 만날 때는 “Nice to meet you.”, 알고 지내던 사람을 다시 만났을 때는 “Nice to see you.”가 자연스러워요.",
        },
        {
          role: "user",
          text: "그러면 처음 만난 사람이 “Nice to meet you.”라고 하면 “Me too.”라고 답해도 되나요?",
        },
        {
          role: "teacher",
          text: "뜻은 통할 수 있지만 “Nice to meet you, too.”라고 답하면 더 분명해요.",
        },
        {
          role: "user",
          text: "오랜만에 만난 친구에게는 “It's good to see you!”가 어울리겠네요.",
        },
        {
          role: "teacher",
          text: "그렇죠. 예를 들어 제가 “Hey, it's been a while!”이라고 하면 어떻게 답하겠어요?",
        },
        {
          role: "user",
          text: "“Yeah! It's good to see you!”",
        },
        {
          role: "teacher",
          text: "아주 좋아요. '처음'인지 '다시'인지가 표현을 고르는 기준이에요.",
        },
      ],
      quizzes: [
        {
          question: "오늘 처음 만난 교환학생에게 건넬 말로 가장 적절한 것은?",
          options: [
            "Nice to see you again.",
            "Long time no see!",
            "It's nice to have you back.",
            "Nice to meet you.",
          ],
          correctIndex: 3,
          hint: "'처음' 만난 것인지 다시 만난 것인지 구분하세요.",
          explanation: "`Nice to meet you`는 처음 만나는 사람에게 반가움을 전하는 표현입니다.",
        },
        {
          question: "이전에 만난 적 있는 친구를 오랜만에 봤습니다. 자연스러운 표현은?",
          options: [
            "Nice to meet you. I'm Minji.",
            "It's good to see you again!",
            "Have a nice day. See you later.",
            "I'm glad to meet you for the first time.",
          ],
          correctIndex: 1,
          hint: "이미 만났던 사람이라는 관계를 드러내는 표현을 찾으세요.",
          explanation: "`It's good to see you again`은 이미 알고 지내던 사람과 다시 만났을 때 자연스럽습니다.",
        },
        {
          question: "상대가 ‘Nice to meet you.’라고 말했을 때 뜻이 가장 분명한 답은?",
          options: [
            "Nice to see you again.",
            "It was nice talking to you.",
            "Nice to meet you, too.",
            "Long time no see!",
          ],
          correctIndex: 2,
          hint: "상대가 전한 반가움을 같은 의미로 되돌려 주세요.",
          explanation: "`Nice to meet you, too`는 처음 만난 반가움에 응답하는 표현입니다.",
        },
      ],
    },
    {
      title: "대화를 예의 있게 마무리하기",
      turns: [
        {
          role: "teacher",
          text: "친구와 이야기를 마쳤는데 바로 “Goodbye!”라고 하면 조금 갑작스러울 때가 있어요. 먼저 무슨 말을 하면 좋을까요?",
        },
        {
          role: "user",
          text: "“I should get going.”이라고요? 슬슬 가야겠다는 뜻이죠.",
        },
        {
          role: "teacher",
          text: "맞아요. 이어서 “It was nice talking to you.”라고 하면 대화를 좋게 마무리할 수 있어요.",
        },
        {
          role: "user",
          text: "“See you later.”와 “Good night.”은 어떻게 달라요?",
        },
        {
          role: "teacher",
          text: "“See you later.”는 나중에 다시 보자는 말이고, “Good night.”은 늦은 밤 헤어지거나 잠자리에 들 때 쓰는 작별 표현이에요.",
        },
        {
          role: "user",
          text: "밤에 처음 만난 사람에게는 “Good night.” 대신 “Good evening.”으로 시작해야겠네요.",
        },
        {
          role: "teacher",
          text: "정확해요. '만날 때'와 '헤어질 때'의 차이죠. 제가 “I should get going.”이라고 말하면 상대는 어떻게 답할 수 있을까요?",
        },
        {
          role: "user",
          text: "“Okay, see you later. Have a nice day!”라고 할 수 있어요.",
        },
        {
          role: "teacher",
          text: "좋아요. 시간대에 어울리게 인사를 조금 조정하면 훨씬 자연스러운 대화가 돼요.",
        },
        {
          role: "user",
          text: "대화가 즐거웠다는 말에 상대가 “You too!”라고 답해도 자연스럽군요.",
        },
        {
          role: "teacher",
          text: "네. “It was nice talking to you.”에 “You too!”라고 답하면 '나도 이야기해서 좋았어'라는 뜻이 자연스럽게 전해져요.",
        },
      ],
      quizzes: [
        {
          question: "대화를 마치고 자리를 뜨기 전에 자연스럽게 운을 떼는 말은?",
          options: [
            "I should get going.",
            "Goodbye. See you tomorrow.",
            "Have a good evening.",
            "Good night. Sleep well.",
          ],
          correctIndex: 0,
          hint: "갑자기 작별 인사만 하기보다 떠날 뜻을 먼저 알립니다.",
          explanation: "`I should get going`은 '이제 가봐야겠어'라는 자연스러운 대화 마무리 표현입니다.",
        },
        {
          question: "늦은 밤 헤어지면서 잠자리에 들 사람에게 할 인사로 알맞은 것은?",
          options: [
            "Good morning!",
            "Good afternoon!",
            "Good evening! Nice to meet you.",
            "Good night!",
          ],
          correctIndex: 3,
          hint: "밤에 '만날 때'와 '헤어질 때' 표현을 구분하세요.",
          explanation: "`Good night`은 늦은 밤의 작별이나 잠자리 인사로 쓰입니다.",
        },
        {
          question: "상대가 ‘It was nice talking to you.’라고 말했습니다. 간단하고 자연스러운 응답은?",
          options: [
            "I haven't talked to you yet.",
            "You too!",
            "How old are you?",
            "I will meet you yesterday.",
          ],
          correctIndex: 1,
          hint: "즐거웠다는 말을 상호적으로 돌려주는 방법을 찾으세요.",
          explanation: "`You too!`는 '나도 이야기해서 좋았어'라는 뜻으로 자연스럽게 응답할 수 있습니다.",
        },
      ],
    },
    {
      title: "만남부터 작별까지 연결하기",
      turns: [
        {
          role: "teacher",
          text: "이제 첫인사부터 작별까지 짧은 상황극을 해 봅시다. 우리는 학교에서 오랜만에 만난 친구예요. 제가 “Hey! Long time no see!”라고 할게요.",
        },
        {
          role: "user",
          text: "“Hi! It's good to see you!”",
        },
        {
          role: "teacher",
          text: "아주 자연스러워요. 이어서 “How have you been?”",
        },
        {
          role: "user",
          text: "“Pretty good. I've been busy with school. How about you?”",
        },
        {
          role: "teacher",
          text: "좋아요. 저는 “I've been busy too, but things are going well.”이라고 답할게요. 대화를 마무리해 보세요.",
        },
        {
          role: "user",
          text: "“I should get going. It was nice talking to you.”",
        },
        {
          role: "teacher",
          text: "“You too! See you later!” 여기서 인사 표현을 고른 기준이 뭐였나요?",
        },
        {
          role: "user",
          text: "이미 알고 지내던 친구여서 “see you”를 썼고, 안부를 주고받은 뒤 가야 한다는 말로 마무리했어요.",
        },
        {
          role: "teacher",
          text: "정확해요. 표현을 낱개로 외우는 것보다 상황에 맞춰 연결하는 것이 핵심입니다.",
        },
        {
          role: "user",
          text: "그런데 오늘 처음 본 사람에게도 “Long time no see!”라고 하면 안 되겠죠?",
        },
        {
          role: "teacher",
          text: "맞아요. 처음 만난 사이라면 “Hello. Nice to meet you.”로 시작하는 편이 적절해요.",
        },
        {
          role: "user",
          text: "그 경우에는 작별할 때 “Nice to meet you. See you!”처럼 말할 수도 있겠네요.",
        },
        {
          role: "teacher",
          text: "좋아요. 만남의 종류가 바뀌면 인사 문장도 자연스럽게 바뀐다는 걸 이제 직접 적용했어요.",
        },
      ],
      quizzes: [
        {
          question: "학교에서 오랜만에 만난 친구와의 대화를 시작합니다. 가장 어울리는 첫마디는?",
          options: [
            "Nice to meet you, I'm new here.",
            "Good night. Sleep well.",
            "Hey! Long time no see!",
            "Hello. Are you new to this school?",
          ],
          correctIndex: 2,
          hint: "오랫동안 못 본 사이임을 드러내 보세요.",
          explanation: "`Long time no see!`는 알고 지내던 사람과 오랜만에 만났을 때 사용합니다.",
        },
        {
          question: "친구가 ‘How have you been?’이라고 물었습니다. 적절한 답과 되물음은?",
          options: [
            "Pretty good. I've been busy. How about you?",
            "I'm going to be busy next year.",
            "It's my first day here. What's your name?",
            "Not bad.",
          ],
          correctIndex: 0,
          hint: "최근 어떻게 지냈는지 답하면서 질문을 되돌리는지 보세요.",
          explanation: "`I've been busy`로 최근 상태를 설명하고 `How about you?`로 되물을 수 있습니다.",
        },
        {
          question: "친구와 안부를 나눴고 이제 가야 합니다. 자연스러운 마무리 순서는?",
          options: [
            "Hello → Nice to meet you → What's your name?",
            "How have you been? → Long time no see → Nice to meet you",
            "Goodbye → I should get going → How are you?",
            "I should get going → It was nice talking to you → See you later",
          ],
          correctIndex: 3,
          hint: "자리를 뜰 뜻, 대화에 대한 인사, 작별을 순서대로 연결하세요.",
          explanation: "가야 한다는 말로 시작해 대화가 즐거웠음을 전하고 `See you later`로 헤어지면 자연스럽습니다.",
        },
      ],
    },
  ],
  11: [
    {
      title: "올라가는 공에도 작용하는 중력",
      turns: [
        {
          role: "teacher",
          text: "공을 위로 힘껏 던지면 잠시 올라가다가 내려오죠. 공이 올라가는 동안에는 중력이 사라진 걸까요?",
        },
        {
          role: "user",
          text: "올라가니까 처음에는 중력보다 던진 힘이 더 세게 작용하는 거 아닌가요?",
        },
        {
          role: "teacher",
          text: "손에서 공이 떨어진 뒤에는 더 이상 손이 밀어주지 않아요. 공은 이미 위쪽 속도를 갖고 있지만 중력은 계속 아래쪽으로 작용해요.",
        },
        {
          role: "user",
          text: "그럼 위로 움직이면서도 아래쪽으로 힘을 받을 수 있군요.",
        },
        {
          role: "teacher",
          text: "맞아요. 그래서 올라갈수록 속도가 줄고, 가장 높은 지점에서는 위아래 방향의 속도가 순간적으로 0이 돼요.",
        },
        {
          role: "user",
          text: "그 순간에는 중력도 0이 되는 건가요?",
        },
        {
          role: "teacher",
          text: "아니에요. 중력이 계속 작용하기 때문에 곧 아래쪽으로 속도가 생겨요. 공기가 주는 영향을 제외하면 내려올 때도 중력 가속도는 아래 방향이에요.",
        },
        {
          role: "user",
          text: "이동 방향과 힘의 방향이 꼭 같지는 않다는 뜻이네요.",
        },
        {
          role: "teacher",
          text: "정확해요. '올라간다'는 관찰만으로 '중력이 없다'고 결론 내리면 안 됩니다.",
        },
        {
          role: "user",
          text: "위로 던진 공의 속도가 0인 순간에도 다시 아래로 움직이게 하는 원인이 중력이군요.",
        },
        {
          role: "teacher",
          text: "바로 그거예요. 속도가 순간적으로 0인 것과 작용하는 힘이 0인 것은 다른 상황이에요.",
        },
      ],
      quizzes: [
        {
          question: "공을 위로 던진 뒤 손에서 놓았습니다. 공이 올라가는 동안 중력 방향은?",
          options: [
            "공의 진행 방향과 같은 위쪽",
            "최고점에서만 아래쪽",
            "지구 중심을 향한 아래쪽",
            "위로 갈 때에는 0이고 내려올 때에만 아래쪽",
          ],
          correctIndex: 2,
          hint: "움직이는 방향과 힘이 작용하는 방향을 분리해서 보세요.",
          explanation: "공이 위로 움직이는 동안에도 지구의 중력은 아래쪽으로 작용합니다.",
        },
        {
          question: "위로 던진 공이 가장 높은 지점에 이르렀습니다. 공기 저항을 무시할 때 맞는 설명은?",
          options: [
            "순간적인 수직 속도는 0이지만 중력 가속도는 아래쪽이다",
            "순간 속도가 0이므로 중력 가속도도 0이다",
            "최고점에서는 중력 가속도가 잠깐 위쪽으로 바뀐다",
            "공의 속도가 0이 되는 순간에는 공기 저항이 중력보다 훨씬 커진다",
          ],
          correctIndex: 0,
          hint: "순간 속도가 0인 것과 힘이 0인 것을 혼동하지 마세요.",
          explanation: "최고점에서 수직 속도는 순간적으로 0이지만 중력 가속도는 계속 아래쪽입니다.",
        },
        {
          question: "손을 떠난 공이 올라갈수록 점점 느려지는 주된 이유는?",
          options: [
            "위로 올라가면 물체의 질량이 감소하기 때문에",
            "위쪽으로 움직이는 물체에는 중력이 위로 작용하기 때문에",
            "손이 떨어진 뒤에도 던진 힘이 계속 작용하기 때문에",
            "아래 방향 중력 가속도가 위쪽 속도를 줄여서",
          ],
          correctIndex: 3,
          hint: "공의 속도 방향과 가속도 방향이 반대인 상황입니다.",
          explanation: "중력이 아래로 가속시키므로 올라가는 공의 위쪽 속도가 감소합니다.",
        },
      ],
    },
    {
      title: "달에서 몸이 가벼워지는 까닭",
      turns: [
        {
          role: "teacher",
          text: "달에 간 우주인의 몸이 지구보다 가볍게 느껴지는 이유를 설명해 볼까요?",
        },
        {
          role: "user",
          text: "달에서는 사람의 몸이 작아져서 질량이 줄어들기 때문인가요?",
        },
        {
          role: "teacher",
          text: "몸을 이루는 물질의 양인 질량은 장소를 옮겨도 거의 변하지 않아요. 달 표면의 중력이 지구보다 약해서 중력이 당기는 힘인 무게가 줄어드는 거예요.",
        },
        {
          role: "user",
          text: "그러면 지구에서 질량이 60kg인 사람은 달에서도 60kg인가요?",
        },
        {
          role: "teacher",
          text: "네. 질량은 같아요. 다만 달에서의 무게는 지구에서의 약 6분의 1이에요.",
        },
        {
          role: "user",
          text: "그럼 저울마다 표시가 다를 수도 있겠네요.",
        },
        {
          role: "teacher",
          text: "맞아요. 일상적인 체중계는 지구의 중력을 기준으로 질량처럼 표시하기도 해서 다른 천체에서는 표시 방식에 주의해야 해요.",
        },
        {
          role: "user",
          text: "질량은 물질의 양, 무게는 중력에 의한 힘이라고 구별할게요.",
        },
        {
          role: "teacher",
          text: "좋습니다. 단위도 질량은 kg, 무게라는 힘은 N으로 구분해 보면 더 명확해요.",
        },
        {
          role: "user",
          text: "“달에서 무게가 6분의 1이다”와 “질량이 6분의 1이다”를 혼동하지 않겠어요.",
        },
        {
          role: "teacher",
          text: "좋아요. 장소가 바뀌어도 질량은 같지만 중력의 크기가 달라 무게가 변한다는 논리로 설명하면 됩니다.",
        },
      ],
      quizzes: [
        {
          question: "지구에서 질량이 60kg인 사람이 달로 갔습니다. 질량은 얼마인가요? (몸에서 물질이 빠져나가지 않았다고 가정)",
          options: [
            "10kg",
            "60kg",
            "약 360kg",
            "0kg",
          ],
          correctIndex: 1,
          hint: "질량은 장소의 중력보다 물체 자체의 양과 관련이 있습니다.",
          explanation: "질량은 물체를 이루는 물질의 양이므로 달에서도 60kg입니다.",
        },
        {
          question: "같은 사람이 달 표면에서 느끼는 무게는 지구에서의 약 몇 배인가요?",
          options: [
            "6배",
            "같음",
            "1/6배",
            "0배",
          ],
          correctIndex: 2,
          hint: "달 표면의 중력은 지구보다 훨씬 약합니다.",
          explanation: "달 표면의 중력은 지구의 약 1/6이므로 같은 사람의 무게도 약 1/6입니다.",
        },
        {
          question: "질량과 무게의 단위를 올바르게 짝지은 것은?",
          options: [
            "질량 kg, 무게 N",
            "질량 N, 무게 kg",
            "질량 kg, 무게 kg",
            "질량 N, 무게 N",
          ],
          correctIndex: 0,
          hint: "물질의 양과 힘을 측정하는 단위가 다릅니다.",
          explanation: "질량의 SI 단위는 kg, 무게는 힘이므로 N(뉴턴)으로 나타냅니다.",
        },
      ],
    },
    {
      title: "종이의 모양이 낙하를 바꾸는 이유",
      turns: [
        {
          role: "teacher",
          text: "같은 종이 두 장 가운데 하나는 펼치고 하나는 구겨서 동시에 놓았어요. 어느 쪽이 보통 더 빨리 떨어질까요?",
        },
        {
          role: "user",
          text: "구긴 종이가 더 빨리 떨어져요. 구겼으니까 무거워진 걸까요?",
        },
        {
          role: "teacher",
          text: "구겨도 종이의 질량은 거의 같아요. 차이를 크게 만드는 건 공기 저항이에요.",
        },
        {
          role: "user",
          text: "종이를 펼치면 공기를 더 많이 밀어내서 저항이 커지는 건가요?",
        },
        {
          role: "teacher",
          text: "맞아요. 펼친 종이는 떨어지는 방향에서 공기와 맞닿는 면적이 커져 저항을 더 크게 받기 쉬워요.",
        },
        {
          role: "user",
          text: "그럼 공기가 없는 진공에서는 결과가 달라지나요?",
        },
        {
          role: "teacher",
          text: "네. 공기 저항을 무시할 수 있다면 물체는 질량과 무관하게 같은 중력 가속도로 떨어져요. 망치와 깃털을 진공에서 떨어뜨리는 실험이 좋은 예예요.",
        },
        {
          role: "user",
          text: "낙하산도 공기 저항을 크게 이용해 천천히 내려오는 거군요.",
        },
        {
          role: "teacher",
          text: "정확해요. 낙하 속도를 이해할 때는 중력과 공기 저항을 함께 봐야 해요.",
        },
      ],
      quizzes: [
        {
          question: "같은 종이를 하나는 펼치고 다른 하나는 구겨 놓았습니다. 보통 구긴 종이가 더 빨리 떨어지는 이유는?",
          options: [
            "구긴 종이가 더 무겁기 때문에",
            "펼친 종이의 질량이 작아졌기 때문에",
            "구긴 종이에 중력이 더 크게 작용하기 때문에",
            "펼친 종이가 공기 저항을 더 크게 받기 쉬워서",
          ],
          correctIndex: 3,
          hint: "종이의 질량보다 공기와 만나는 모양을 비교하세요.",
          explanation: "같은 종이는 질량이 거의 같지만, 펼친 종이는 낙하 방향의 공기 저항을 더 크게 받기 쉽습니다.",
        },
        {
          question: "공기 저항을 무시할 수 있는 진공에서 망치와 깃털을 함께 놓으면?",
          options: [
            "망치가 깃털보다 약간 더 빠른 중력 가속도로 떨어진다",
            "같은 장소에서 거의 같은 중력 가속도로 떨어진다",
            "깃털이 망치보다 더 큰 중력 가속도로 떨어진다",
            "망치와 깃털의 밀도가 같을 때에만 같은 중력 가속도로 떨어진다",
          ],
          correctIndex: 1,
          hint: "공기 저항이 없을 때 질량이 낙하 가속도에 미치는 영향을 생각하세요.",
          explanation: "진공에서는 공기 저항이 없어 같은 장소의 물체들이 거의 같은 중력 가속도로 낙하합니다.",
        },
        {
          question: "낙하산을 펼치면 일반적으로 내려오는 속도가 줄어드는 이유는?",
          options: [
            "낙하산을 펴면 지구의 중력이 작아져서",
            "낙하산을 펴면 사람의 질량이 줄어서",
            "공기 저항이 커져 낙하를 더 방해해서",
            "낙하산을 펴면 중력이 일시적으로 위쪽을 향해서",
          ],
          correctIndex: 2,
          hint: "낙하산을 펼칠 때 바뀌는 것은 면적과 공기와의 상호작용입니다.",
          explanation: "낙하산은 공기와 상호작용하는 면적을 크게 해 저항을 증가시켜 낙하를 늦춥니다.",
        },
      ],
    },
    {
      title: "인공위성은 왜 떨어지지 않을까",
      turns: [
        {
          role: "teacher",
          text: "인공위성은 지구 위를 돌면서 계속 떠 있는 것처럼 보이죠. 그 높이에는 중력이 없어서일까요?",
        },
        {
          role: "user",
          text: "우주에 가까우니까 중력이 거의 없는 줄 알았어요.",
        },
        {
          role: "teacher",
          text: "실제로는 지구가 위성을 계속 끌어당겨요. 위성이 지구 옆 방향으로 매우 빠르게 움직이기 때문에 지표면으로 곧장 떨어지지 않는 거예요.",
        },
        {
          role: "user",
          text: "'떨어지고 있는데 땅에 닿지 않는다'는 말인가요?",
        },
        {
          role: "teacher",
          text: "그렇습니다. 위성은 지구 쪽으로 계속 휘어지는 경로를 따라 움직여요. 그 경로가 궤도예요.",
        },
        {
          role: "user",
          text: "그럼 옆으로 움직이는 속도가 부족하면 어떻게 되나요?",
        },
        {
          role: "teacher",
          text: "궤도가 달라지고, 조건에 따라 지구 대기 쪽으로 내려와 재진입할 수도 있어요.",
        },
        {
          role: "user",
          text: "달도 비슷하게 지구 주위를 도는 거군요.",
        },
        {
          role: "teacher",
          text: "맞아요. 중력이 사라진 게 아니라 중력과 위성의 운동이 함께 궤도를 만드는 것입니다.",
        },
        {
          role: "user",
          text: "우주정거장이 내려오지 않게 하려면 계속 엔진으로 위로 밀어야 하는 걸까요?",
        },
        {
          role: "teacher",
          text: "궤도에서 도는 데 계속 위로 미는 엔진이 필요한 건 아니에요. 다만 낮은 궤도에서는 희박한 대기 저항으로 고도가 줄 수 있어 궤도 조정이 필요할 때가 있어요.",
        },
        {
          role: "user",
          text: "인공위성이 자동으로 제자리에서 떠 있는 건 아니라는 걸 알겠어요.",
        },
        {
          role: "teacher",
          text: "맞아요. 위성의 운동과 중력, 저항 등 여러 조건이 궤도 유지에 영향을 줍니다.",
        },
      ],
      quizzes: [
        {
          question: "인공위성이 지구 주위를 도는 주된 이유를 바르게 설명한 것은?",
          options: [
            "지구의 중력과 옆 방향 운동이 함께 궤도를 만든다",
            "인공위성 높이에서는 중력이 0이기 때문에 떠 있다",
            "중력은 존재하지만 위성이 옆으로 움직이지 않아도 원 궤도를 유지한다",
            "인공위성이 매 순간 엔진으로 위쪽으로 밀리기 때문에 돈다",
          ],
          correctIndex: 0,
          hint: "지구 쪽으로 끌리는 힘과 옆 방향 속도를 함께 생각하세요.",
          explanation: "중력은 위성을 지구 쪽으로 끌고 위성의 옆 방향 속도는 지표면에 곧장 떨어지지 않게 합니다.",
        },
        {
          question: "'위성은 계속 떨어지지만 땅에 부딪히지 않는다'는 설명의 의미는?",
          options: [
            "위성은 속도 방향이 일정한 직선 운동만 하면서 지구에서 계속 멀어진다",
            "위성의 운동은 중력과 무관하고 스스로 방향을 바꾼다",
            "중력이 없어서 지표면 위의 같은 지점에 계속 머문다",
            "중력으로 궤도가 휘며 지구 둘레를 따라 움직인다",
          ],
          correctIndex: 3,
          hint: "자유 낙하하는 경로가 어떻게 휘는지 떠올려 보세요.",
          explanation: "위성은 중력으로 방향이 계속 바뀌는 궤도를 따라 이동하므로 지표면에 곧장 닿지 않습니다.",
        },
        {
          question: "낮은 지구 궤도의 위성이 때때로 궤도 조정을 해야 하는 이유는?",
          options: [
            "태양빛이 위성을 밀어내므로 고도가 항상 높아져서",
            "희박한 대기 저항 등으로 궤도가 변할 수 있어서",
            "궤도에 들어가면 위성의 속도가 매번 자동으로 0이 돼서",
            "중력은 낮은 궤도보다 높은 궤도에서 더 강해져서",
          ],
          correctIndex: 1,
          hint: "지구 가까이 있는 궤도에서 남아 있는 환경 영향을 생각하세요.",
          explanation: "낮은 궤도에서는 희박한 대기 저항 때문에 고도가 줄어 궤도 조정이 필요할 수 있습니다.",
        },
      ],
    },
    {
      title: "우주에서 떠다니는 것은 무중력일까",
      turns: [
        {
          role: "teacher",
          text: "우주정거장 영상에서는 물방울도 우주인도 둥둥 떠다녀요. 그러면 그곳의 중력이 0이라는 뜻일까요?",
        },
        {
          role: "user",
          text: "저도 처음에는 그렇게 생각했는데, 인공위성이 중력을 받는다고 했으니 아닌 것 같아요.",
        },
        {
          role: "teacher",
          text: "잘 연결했어요. 우주정거장과 안의 사람들은 함께 지구 주위를 돌며 계속 자유 낙하하고 있어요.",
        },
        {
          role: "user",
          text: "모두 함께 떨어지니까 바닥이 몸을 받치는 느낌이 거의 없는 거군요.",
        },
        {
          role: "teacher",
          text: "맞아요. 그래서 '미세중력' 환경을 경험해요. 중력이 완전히 사라졌다는 뜻은 아니에요.",
        },
        {
          role: "user",
          text: "그럼 지구에서 무게가 줄어드는 달의 경우와도 구분해야겠네요.",
        },
        {
          role: "teacher",
          text: "그렇죠. 달에서는 중력의 크기가 지구보다 작고, 궤도에서는 함께 자유 낙하하기 때문에 떠 있는 듯 보여요.",
        },
        {
          role: "user",
          text: "중력 자체, 물체의 운동, 몸으로 느끼는 무게를 따로 봐야겠어요.",
        },
        {
          role: "teacher",
          text: "정확합니다. 같은 중력이 공의 낙하와 위성의 궤도를 모두 설명한다는 점을 기억하세요.",
        },
      ],
      quizzes: [
        {
          question: "우주정거장에서 우주인이 떠 있는 듯한 모습에 대한 설명으로 가장 정확한 것은?",
          options: [
            "정거장 안에서는 지구 중력이 완전히 사라진다",
            "정거장이 지구와 함께 공전하면 사람의 질량이 0이 된다",
            "정거장과 사람이 함께 자유 낙하해 받침 힘을 거의 느끼지 않는다",
            "정거장 안의 공기가 중력을 정확하게 상쇄한다",
          ],
          correctIndex: 2,
          hint: "정거장과 그 안의 사람의 운동을 함께 보세요.",
          explanation: "정거장과 사람은 함께 지구 주위를 자유 낙하해 바닥이 몸을 받치는 힘을 거의 느끼지 않는 미세중력 상태입니다.",
        },
        {
          question: "달에서 몸이 가벼워지는 현상과 궤도에서 떠 보이는 현상의 핵심 차이는?",
          options: [
            "달은 중력이 약해 무게가 작아지고, 궤도는 함께 자유 낙하해 떠 보인다",
            "달에서는 무게뿐 아니라 질량도 반드시 줄어든다",
            "달에서는 중력이 0이지만 궤도에서는 중력이 항상 0보다 크다",
            "달과 궤도 모두 지구 중력이 완전히 사라져서 같은 현상이 일어난다",
          ],
          correctIndex: 0,
          hint: "중력의 크기와 함께 움직이는 상태를 구분하세요.",
          explanation: "달에서는 상대적으로 약한 중력으로 무게가 줄고, 궤도에서는 정거장과 사람이 함께 자유 낙하하기 때문에 떠 보입니다.",
        },
        {
          question: "우주정거장 안에서 몸으로 느끼는 무게가 거의 없다는 사실로부터 알 수 없는 것은?",
          options: [
            "정거장 안이 미세중력 환경이라는 것",
            "바닥이 몸을 떠받치는 힘이 작다는 것",
            "정거장과 사람이 비슷한 궤도 운동을 한다는 것",
            "지구의 중력이 정거장까지 전혀 닿지 않는다는 것",
          ],
          correctIndex: 3,
          hint: "느껴지는 무게와 실제 중력의 존재는 같은 뜻일까요?",
          explanation: "떠 있는 듯 보여도 지구의 중력은 우주정거장에 작용합니다.",
        },
      ],
    },
  ],
  16: [
    {
      title: "선사 시대와 고조선",
      turns: [
        {
          role: "teacher",
          text: "한반도에서 처음부터 나라가 있었던 건 아니에요. 국가가 생기기 전에는 사람들이 어떻게 살았을까요?",
        },
        {
          role: "user",
          text: "구석기 시대에는 사냥하고 열매를 모으며 이동해 살았다고 배웠어요.",
        },
        {
          role: "teacher",
          text: "맞아요. 이후 신석기 시대에는 농경이 시작되고 일부 지역에서 정착 생활이 확대됐죠.",
        },
        {
          role: "user",
          text: "농사를 짓기 시작하면 사람들이 한곳에 모여 살기 쉬워졌겠네요.",
        },
        {
          role: "teacher",
          text: "그렇습니다. 시간이 흘러 청동기 시대가 되면서 생산과 재산의 차이가 커지고 유력한 지배 세력이 나타났어요.",
        },
        {
          role: "user",
          text: "그럼 고조선은 이런 변화 속에서 성장한 나라라고 볼 수 있나요?",
        },
        {
          role: "teacher",
          text: "네. 고조선은 한반도 북부와 만주 일대에서 발전한 이른 시기의 국가예요. 다만 건국 이야기를 담은 전승과 역사적으로 확인되는 사실은 구분해서 봐야 해요.",
        },
        {
          role: "user",
          text: "단군 이야기는 당시 사람들의 생각을 알려주는 전승이고, 국가의 모습은 여러 자료로 살피는 거군요.",
        },
        {
          role: "teacher",
          text: "맞아요. 한국사의 첫 흐름은 도구와 생활의 변화 → 사회 분화 → 국가의 성장으로 연결해서 보세요.",
        },
        {
          role: "user",
          text: "사람들의 생활 방식이 바뀌면 한 지역에 사는 사람 수나 사회 조직도 달라졌겠네요.",
        },
        {
          role: "teacher",
          text: "맞아요. 도구와 생산 방식의 변화가 사회 관계까지 바꾸는 과정을 함께 보면 선사 시대와 고조선의 연결이 더 분명해져요.",
        },
      ],
      quizzes: [
        {
          question: "구석기 시대 사람들의 생활에 대한 설명으로 가장 적절한 것은?",
          options: [
            "정착 농업과 청동 도구를 주로 사용했다",
            "철제 농기구로 대규모 논농사를 했다",
            "대규모 도시 국가에 모여 살았다",
            "수렵과 채집을 하며 이동 생활을 하는 경우가 많았다",
          ],
          correctIndex: 3,
          hint: "국가가 생기기 전의 생계 방식과 이동을 생각하세요.",
          explanation: "구석기 시대에는 수렵·채집을 하며 이동 생활을 하는 집단이 많았습니다.",
        },
        {
          question: "신석기 시대의 변화로 설명하기에 알맞은 것은?",
          options: [
            "농경이 완전히 중단되고 이동 생활만 남았다",
            "농경이 시작되고 일부 지역에서 정착 생활이 확대됐다",
            "청동 무기가 전국에 널리 보급됐다",
            "모든 마을이 같은 시기에 왕국으로 바뀌었다",
          ],
          correctIndex: 1,
          hint: "음식을 얻는 방식이 달라지면서 거주 형태에도 변화가 일어났습니다.",
          explanation: "신석기 시대에는 농경이 시작되고 일부 지역에서 정착 생활이 확대되었습니다.",
        },
        {
          question: "청동기 시대의 사회 변화와 고조선의 성장에 대한 설명으로 적절한 것은?",
          options: [
            "생산물의 차이가 없어지며 지배층도 사라졌다",
            "국가가 나타나기 전에 계층 구분이 모두 없어졌다",
            "생산·재산의 차이와 지배 세력의 성장이 국가 형성과 연결됐다",
            "고조선의 형성으로 모든 사람이 같은 사회적 지위를 얻었다",
          ],
          correctIndex: 2,
          hint: "생산 방식의 변화가 사회적 권력 관계에 미치는 영향을 생각하세요.",
          explanation: "청동기 시대에는 생산력과 사회 분화가 커지고 지배 세력이 성장하며 국가 형성의 조건이 마련됐습니다.",
        },
      ],
    },
    {
      title: "여러 나라와 남북국",
      turns: [
        {
          role: "teacher",
          text: "고조선 이후 한반도와 주변 지역에서는 여러 정치 세력이 성장했어요. 삼국이라고 부르는 나라는 어디죠?",
        },
        {
          role: "user",
          text: "고구려, 백제, 신라예요.",
        },
        {
          role: "teacher",
          text: "맞아요. 세 나라는 경쟁만 한 게 아니라 교류도 했어요. 서로 전쟁을 하면서도 문화와 기술을 주고받았죠.",
        },
        {
          role: "user",
          text: "그럼 세 나라가 끝난 뒤에는 신라만 남았나요?",
        },
        {
          role: "teacher",
          text: "완전히 그렇지는 않아요. 신라는 한반도 남부를 중심으로 통합을 이루었고, 북쪽에는 고구려 계승을 내세운 발해가 성장했어요.",
        },
        {
          role: "user",
          text: "그래서 통일 신라와 발해가 함께 있던 시기를 남북국 시대라고 부르기도 하는군요.",
        },
        {
          role: "teacher",
          text: "그렇습니다. '통일'이라는 말만 보고 당시 한반도와 만주 일대의 모든 지역이 신라의 지배 아래 있었다고 생각하면 안 돼요.",
        },
        {
          role: "user",
          text: "같은 시기에 남과 북에서 서로 다른 나라가 발전했다는 점을 기억할게요.",
        },
        {
          role: "teacher",
          text: "좋아요. 다음 시대의 고려가 고구려 계승을 내세운다는 사실과도 연결해 봅시다.",
        },
        {
          role: "user",
          text: "남북국 시대를 볼 때는 발해가 성장한 지역도 같이 지도로 살펴보면 좋겠어요.",
        },
        {
          role: "teacher",
          text: "좋은 생각이에요. 같은 시기에 다른 나라가 어디에서 발전했는지 지도와 연표를 함께 보면 역사 흐름이 잘 잡힙니다.",
        },
      ],
      quizzes: [
        {
          question: "한국사에서 '삼국'이라고 부르는 나라는?",
          options: [
            "고구려·백제·신라",
            "고구려·발해·고려",
            "백제·가야·고려",
            "신라·발해·조선",
          ],
          correctIndex: 0,
          hint: "고려와 조선 이전의 세 나라를 떠올리세요.",
          explanation: "삼국은 고구려, 백제, 신라를 가리킵니다.",
        },
        {
          question: "신라의 통일 이후 북쪽에서 고구려 계승을 내세우며 발전한 나라는?",
          options: [
            "고조선",
            "고려",
            "가야",
            "발해",
          ],
          correctIndex: 3,
          hint: "남쪽 신라와 함께 존재했던 북쪽 국가를 생각하세요.",
          explanation: "남북국 시대에는 남쪽의 신라와 북쪽의 발해가 발전했습니다.",
        },
        {
          question: "'신라가 삼국을 통일했으므로 당시 북쪽의 모든 지역까지 다스렸다'는 주장에 대한 평가는?",
          options: [
            "신라가 삼국을 통합했으므로 발해도 신라의 지방 행정 조직이었다",
            "북쪽에 발해가 발전했다는 점을 고려하면 지나친 일반화다",
            "발해가 신라와 같은 지역을 모두 다스렸으므로 신라는 존재하지 않았다",
            "고구려와 백제의 모든 주민이 신라에 즉시 동일한 방식으로 통합되었다",
          ],
          correctIndex: 1,
          hint: "동시에 존재한 정치 세력과 지배 영역을 구별하세요.",
          explanation: "신라는 한반도 남부를 중심으로 통합했지만 북쪽에는 발해가 성장했으므로 모든 지역의 지배를 뜻하지 않습니다.",
        },
      ],
    },
    {
      title: "고려와 조선",
      turns: [
        {
          role: "teacher",
          text: "삼국과 남북국 시대 이후에는 어떤 왕조가 한반도의 중심 국가가 되었을까요?",
        },
        {
          role: "user",
          text: "고려예요. 왕건이 세운 나라죠.",
        },
        {
          role: "teacher",
          text: "맞아요. 왕건은 918년에 고려를 세웠고 936년에 후삼국을 통일했어요.",
        },
        {
          role: "user",
          text: "왕조를 세운 해와 통일한 해가 다르군요.",
        },
        {
          role: "teacher",
          text: "그렇죠. 이후 고려는 불교 문화와 대외 교류가 발달했지만 여러 외침과 내부 변화를 겪었어요.",
        },
        {
          role: "user",
          text: "조선은 그 뒤에 세워졌죠? 이성계가 1392년에요.",
        },
        {
          role: "teacher",
          text: "맞아요. 조선은 성리학을 중요한 통치 원리로 삼아 고려와는 다른 제도와 질서를 만들려고 했죠.",
        },
        {
          role: "user",
          text: "고려는 불교, 조선은 유교라고만 외우면 충분할까요?",
        },
        {
          role: "teacher",
          text: "대표적인 경향을 기억하는 데는 도움이 되지만, 두 시대 모두 다양한 믿음과 생활이 공존했어요. 왕조의 전환과 통치 이념의 변화를 함께 살펴보세요.",
        },
      ],
      quizzes: [
        {
          question: "왕건이 고려를 세운 해와 후삼국을 통일한 해를 올바르게 짝지은 것은?",
          options: [
            "건국 936년·통일 918년",
            "건국 918년·통일 930년",
            "건국 918년·통일 936년",
            "건국 936년·통일 1392년",
          ],
          correctIndex: 2,
          hint: "나라를 세운 때와 통합을 완성한 때를 구별하세요.",
          explanation: "왕건은 918년에 고려를 세우고 936년에 후삼국을 통일했습니다.",
        },
        {
          question: "고려에서 조선으로 왕조가 바뀌는 과정에서 중요한 통치 이념의 변화는?",
          options: [
            "고려의 불교 문화가 발달한 데 비해 조선은 성리학을 중요한 통치 원리로 삼았다",
            "고려가 성리학을 중심으로 다스리고 조선이 불교를 공식 통치 원리로 삼았다",
            "두 왕조 모두 불교만을 일관되게 통치 원리로 삼았다",
            "조선은 고려의 통치 이념을 그대로 유지하며 제도를 바꾸지 않았다",
          ],
          correctIndex: 0,
          hint: "두 왕조의 대표적인 사상·문화적 경향을 비교하세요.",
          explanation: "고려에서는 불교 문화가 크게 발달했고 조선은 성리학을 국가 운영의 중요한 기준으로 삼았습니다.",
        },
        {
          question: "고려와 조선의 사상을 비교할 때 주의할 점은?",
          options: [
            "고려 시대의 모든 신앙은 불교로 통일되어 있었다",
            "조선에서 성리학이 중요했으므로 불교는 즉시 사라졌다",
            "고려와 조선의 종교적 생활은 왕실 정책만으로 동일하게 정해졌다",
            "대표적인 통치 이념과 실제 사람들의 다양한 믿음은 구별해야 한다",
          ],
          correctIndex: 3,
          hint: "국가 정책과 사람들의 일상적 신앙이 꼭 같지는 않습니다.",
          explanation: "대표 통치 이념이 달라도 두 시대에는 다양한 믿음과 생활 방식이 공존했습니다.",
        },
      ],
    },
    {
      title: "근대의 변화와 국권 상실",
      turns: [
        {
          role: "teacher",
          text: "19세기 후반 조선은 외국과의 관계가 빠르게 변하는 상황에 놓였어요. 어떤 선택을 해야 했을까요?",
        },
        {
          role: "user",
          text: "다른 나라와 교류하고 근대 기술을 받아들이면서 나라를 지키려 했을 것 같아요.",
        },
        {
          role: "teacher",
          text: "실제로 다양한 개혁과 근대화 시도가 있었어요. 그러나 열강의 경쟁과 일본의 침략이 점점 심해졌죠.",
        },
        {
          role: "user",
          text: "결국 1910년에 일본에 국권을 빼앗긴 거죠?",
        },
        {
          role: "teacher",
          text: "맞아요. 이후 한국인들은 국내외에서 여러 방식으로 독립운동을 이어 갔어요.",
        },
        {
          role: "user",
          text: "3·1 운동은 그중에서도 중요한 사건이었죠?",
        },
        {
          role: "teacher",
          text: "그렇습니다. 1919년 3·1 운동은 독립 의지를 널리 드러냈고 대한민국 임시정부 수립에도 영향을 주었어요.",
        },
        {
          role: "user",
          text: "그러면 3·1 운동 직후 바로 독립한 것은 아니군요.",
        },
        {
          role: "teacher",
          text: "네. 실제 광복은 1945년에 이뤄졌어요. 침략과 국권 상실, 저항과 독립운동의 순서를 구분해 두세요.",
        },
      ],
      quizzes: [
        {
          question: "19세기 후반 조선의 상황을 가장 적절하게 설명한 것은?",
          options: [
            "대외 압력이 줄어들고 개혁 요구도 사라진 시기였다",
            "열강의 경쟁과 일본의 침략 압력이 커지는 가운데 다양한 개혁 시도가 있었다",
            "일본의 침략이 끝난 뒤에만 개혁이 시작됐다",
            "외국의 개입 없이 조선 내부 문제만으로 국권 상실이 이루어졌다",
          ],
          correctIndex: 1,
          hint: "국제 관계의 변화와 내부 개혁 움직임을 함께 살펴보세요.",
          explanation: "19세기 후반 조선은 대외 압력과 일본의 침략에 직면하는 동시에 여러 개혁을 시도했습니다.",
        },
        {
          question: "3·1 운동과 대한민국 임시정부의 관계에 대한 설명으로 적절한 것은?",
          options: [
            "3·1 운동은 1910년에 일어나 곧바로 대한제국을 회복시켰다",
            "3·1 운동은 대한민국 임시정부가 수립된 뒤 1945년에 시작됐다",
            "1919년 3·1 운동은 독립 의지를 드러내고 임시정부 수립에도 영향을 주었다",
            "3·1 운동으로 일본의 식민 지배가 1919년에 종료됐다",
          ],
          correctIndex: 2,
          hint: "독립 의지를 드러낸 사건과 그 뒤의 정치적 움직임을 연결하세요.",
          explanation: "1919년 3·1 운동은 독립 의지를 널리 알렸고 대한민국 임시정부 수립에 영향을 주었습니다.",
        },
        {
          question: "국권 상실 이후 독립운동과 광복의 관계를 올바르게 설명한 것은?",
          options: [
            "국내외의 다양한 독립운동이 이어졌고 광복은 1945년에 이루어졌다",
            "국권 상실 이후 국내에서는 독립운동이 없고 국외에서만 활동했다",
            "3·1 운동이 일어난 1919년에 국권을 완전히 회복했다",
            "광복이 이루어진 뒤 독립운동이 처음 시작됐다",
          ],
          correctIndex: 0,
          hint: "저항의 과정과 실제 광복의 시점을 구분하세요.",
          explanation: "한국인들은 국내외에서 다양한 방식으로 독립운동을 전개했고 1945년에 광복을 맞았습니다.",
        },
      ],
    },
    {
      title: "광복 이후와 오늘",
      turns: [
        {
          role: "teacher",
          text: "1945년 광복을 맞았는데도 한반도는 곧바로 하나의 안정된 국가가 되지 못했어요. 어떤 일이 이어졌을까요?",
        },
        {
          role: "user",
          text: "남과 북으로 나뉘었고 서로 다른 정부가 세워졌어요.",
        },
        {
          role: "teacher",
          text: "맞아요. 1948년에 대한민국 정부가 수립됐고, 같은 해 북쪽에도 별도의 정부가 수립되었어요.",
        },
        {
          role: "user",
          text: "그리고 1950년에 한국 전쟁이 일어났죠.",
        },
        {
          role: "teacher",
          text: "그렇습니다. 전쟁은 많은 인명 피해와 파괴를 남겼고 분단의 현실을 더욱 굳혔어요.",
        },
        {
          role: "user",
          text: "그 뒤에는 산업화가 이뤄졌고 민주화 운동도 있었어요.",
        },
        {
          role: "teacher",
          text: "맞아요. 경제 성장과 함께 시민들은 정치적 자유와 권리를 확대하기 위해 노력했죠. 1987년의 민주화 운동은 중요한 전환점 가운데 하나예요.",
        },
        {
          role: "user",
          text: "한국사를 시대 이름만 외우는 것보다 그때 사람들이 어떤 문제를 겪고 선택했는지 이해해야겠네요.",
        },
        {
          role: "teacher",
          text: "정확해요. 선사 시대부터 현재까지의 변화는 여러 사람의 삶과 선택이 이어진 역사입니다.",
        },
        {
          role: "user",
          text: "광복, 정부 수립, 한국 전쟁은 서로 다른 사건인데 순서대로 연결해야 하겠네요.",
        },
        {
          role: "teacher",
          text: "맞아요. 각각 1945년, 1948년, 1950년이라는 연도를 놓고 사건 사이의 관계를 살펴보세요.",
        },
        {
          role: "user",
          text: "그 뒤의 산업화와 민주화도 특정 사건 하나로 끝난 게 아니라 긴 과정이겠죠?",
        },
        {
          role: "teacher",
          text: "그렇습니다. 변화를 일으킨 여러 사회 집단과 그 과정에서 생긴 갈등을 함께 보는 것이 중요해요.",
        },
      ],
      quizzes: [
        {
          question: "다음 사건의 시간 순서로 맞는 것은?",
          options: [
            "한국전쟁 발발 → 광복 → 대한민국 정부 수립",
            "대한민국 정부 수립 → 한국전쟁 발발 → 광복",
            "한국전쟁 발발 → 대한민국 정부 수립 → 광복",
            "광복(1945) → 대한민국 정부 수립(1948) → 한국전쟁 발발(1950)",
          ],
          correctIndex: 3,
          hint: "세 사건의 대표 연도를 차례대로 배열해 보세요.",
          explanation: "광복은 1945년, 대한민국 정부 수립은 1948년, 한국전쟁 발발은 1950년입니다.",
        },
        {
          question: "1945년 광복 직후 한반도 상황에 대한 설명으로 맞는 것은?",
          options: [
            "광복 직후 한반도에 하나의 독립 정부가 곧바로 안정적으로 수립됐다",
            "남북의 정치적 분리와 별도 정부 수립으로 이어지는 과정이 나타났다",
            "1945년 광복과 동시에 한국전쟁이 시작됐다",
            "남북에 별도 정부가 수립된 것은 1950년 한국전쟁 이후였다",
          ],
          correctIndex: 1,
          hint: "광복을 맞았다고 곧바로 하나의 안정된 정부가 세워진 것은 아닙니다.",
          explanation: "광복 이후 한반도는 분단으로 이어지는 과정을 겪고 1948년에 남북에 별도 정부가 수립되었습니다.",
        },
        {
          question: "1987년 민주화 운동의 역사적 의미로 적절한 것은?",
          options: [
            "1945년 광복과 동시에 분단이 종식됐다",
            "1948년 정부 수립의 공식 절차를 완성했다",
            "정치적 자유와 권리의 확대에 중요한 전환점이 되었다",
            "1950년 한국전쟁의 휴전 협정을 체결했다",
          ],
          correctIndex: 2,
          hint: "경제 성장기 시민들이 요구한 정치적 변화를 떠올려 보세요.",
          explanation: "1987년 민주화 운동은 한국의 민주주의 발전과 정치적 권리 확대에 중요한 전환점이었습니다.",
        },
      ],
    },
  ],
};

export function getTopic(topicId) {
  return topics.find((topic) => topic.id === Number(topicId));
}

export function getLessonByTopicId(topicId) {
  return lessonData[Number(topicId)] ?? [];
}

export function getNextTopic(topicId) {
  const topic = getTopic(topicId);
  if (!topic) return undefined;

  const subjectTopics = getTopicsBySubject(topic.subjectId);
  const currentIndex = subjectTopics.findIndex((item) => item.id === topic.id);
  return subjectTopics
    .slice(currentIndex + 1)
    .find((item) => getLessonByTopicId(item.id).length > 0);
}
