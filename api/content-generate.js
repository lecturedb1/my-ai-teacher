const nonBlankText = { type: "string", pattern: "\\S" };
const DESCRIPTION_MAX_LENGTH = 20;

const lessonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["steps"],
  properties: {
    steps: {
      type: "array",
      minItems: 1,
      maxItems: 1,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "turns", "quizzes"],
        properties: {
          title: nonBlankText,
          turns: {
            type: "array",
            minItems: 4,
            maxItems: 6,
            items: {
              type: "object",
              additionalProperties: false,
              required: ["role", "text"],
              properties: {
                role: { type: "string", enum: ["teacher", "user"] },
                text: nonBlankText,
              },
            },
          },
          quizzes: {
            type: "array",
            minItems: 2,
            maxItems: 2,
            items: {
              type: "object",
              additionalProperties: false,
              required: [
                "question",
                "options",
                "correctIndex",
                "hint",
                "explanation",
              ],
              properties: {
                question: nonBlankText,
                options: {
                  type: "array",
                  minItems: 4,
                  maxItems: 4,
                  items: nonBlankText,
                },
                correctIndex: { type: "integer", minimum: 0, maximum: 3 },
                hint: nonBlankText,
                explanation: nonBlankText,
              },
            },
          },
        },
      },
    },
  },
};

const firstStepSchema = {
  ...lessonSchema,
  required: [...lessonSchema.required, "description"],
  properties: {
    ...lessonSchema.properties,
    description: {
      ...nonBlankText,
      maxLength: DESCRIPTION_MAX_LENGTH,
    },
  },
};

export default async function handler(request, response) {
  response.setHeader("Access-Control-Allow-Origin", "https://lecturedb1.github.io");
  if (request.method === "OPTIONS") {
    response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return response.status(204).end();
  }

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST, OPTIONS");
    return response.status(405).json({ error: "POST 요청을 보내 주세요." });
  }

  const { subjectTitle, topicTitle, stepNumber, previousSteps } =
    request.body ?? {};
  if (
    typeof subjectTitle !== "string" ||
    !subjectTitle.trim() ||
    typeof topicTitle !== "string" ||
    !topicTitle.trim()
  ) {
    return response.status(400).json({ error: "과목과 토픽을 보내 주세요." });
  }
  if (
    !Number.isInteger(stepNumber) ||
    stepNumber < 1 ||
    stepNumber > 5 ||
    !Array.isArray(previousSteps) ||
    previousSteps.length !== stepNumber - 1 ||
    !previousSteps.every(
      (step) =>
        typeof step?.title === "string" &&
        Array.isArray(step.turns) &&
        Array.isArray(step.quizzes),
    )
  ) {
    return response
      .status(400)
      .json({ error: "학습 단계 정보가 올바르지 않아요." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return response
      .status(503)
      .json({ error: "OPENAI_API_KEY를 설정해 주세요." });
  }

  const isFirstStep = stepNumber === 1;

  try {
    const aiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-6-luna",
        instructions: [
          "주어진 과목과 토픽에 맞는 학습 콘텐츠를 한국어로 작성하세요.",
          "전체 5단계가 하나의 토픽을 기초부터 응용까지 순서대로 가르치도록 구성하고, 요청받은 단계 하나만 작성하세요.",
          "두 번째 단계부터는 이전 단계의 제목, 대화, 퀴즈를 참고해 이미 배운 내용에서 자연스럽게 이어가세요. 같은 설명과 예시, 문제를 반복하지 마세요.",
          "대화는 teacher부터 시작해 user와 번갈아 작성하세요.",
          "퀴즈는 해당 단계에서 다룬 내용으로 만들고, correctIndex는 0부터 시작하는 정답 번호로 지정하세요.",
          isFirstStep &&
            `description에는 전체 토픽에서 무엇을 배우는지 한 줄로 소개하세요. 제목을 반복하지 말고, 공백을 포함해 ${DESCRIPTION_MAX_LENGTH}자 이내의 자연스럽게 끝나는 구절로 작성하세요. 길면 중간에서 끊지 말고 더 짧게 표현하세요.`,
        ]
          .filter(Boolean)
          .join(" "),
        input: JSON.stringify({
          subjectTitle: subjectTitle.trim(),
          topicTitle: topicTitle.trim(),
          stepNumber,
          previousSteps,
        }),
        text: {
          format: {
            type: "json_schema",
            name: "lesson",
            strict: true,
            schema: isFirstStep ? firstStepSchema : lessonSchema,
          },
        },
        max_output_tokens: 4000,
      }),
    });

    if (!aiResponse.ok) {
      throw new Error(`OpenAI 응답 오류: ${aiResponse.status}`);
    }

    const { status, output } = await aiResponse.json();
    if (status !== "completed")
      throw new Error("AI 응답이 완료되지 않았습니다.");

    const text = output
      .flatMap((item) => item.content ?? [])
      .filter((part) => part.type === "output_text")
      .map((part) => part.text)
      .join("")
      .trim();

    if (!text) throw new Error("AI 응답에 텍스트가 없습니다.");

    const { steps, description } = JSON.parse(text);
    if (!isFirstStep) return response.status(200).json({ steps });

    const shortDescription = description.trim().replace(/\s+/g, " ");
    if (!shortDescription || [...shortDescription].length > DESCRIPTION_MAX_LENGTH) {
      throw new Error("AI 응답의 부제 길이가 올바르지 않습니다.");
    }

    return response.status(200).json({ steps, description: shortDescription });
  } catch (error) {
    console.error(error.message);
    return response.status(502).json({ error: "AI 응답을 가져오지 못했어요." });
  }
}
