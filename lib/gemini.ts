import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export type CardSlide = {
  step: number;
  title: string;
  content: string;
  imagePrompt: string;
  imageUrl?: string;
};

export type NewsDraft = {
  id: string;
  originalTitle: string;
  slides: CardSlide[];
};

export async function generateNewsDraft(newsText: string): Promise<NewsDraft> {
  // Using Gemini 2.0 Flash for standard text generation JSON schema processing
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.0-flash", 
    generationConfig: { responseMimeType: "application/json" } 
  });

  const prompt = `
    다음은 실시간 경제 뉴스 내용입니다:
    "${newsText}"
    
    이 뉴스를 기반으로 인스타그램 카드뉴스 7장 구성의 대본을 만들어주세요.
    반드시 JSON 형식으로 반환해야 하며, 각 장(slide)은 다음의 구조를 따르세요:
    1. 썸네일 (강렬한 후킹 제목)
    2. 이슈 브리핑 (지금 무슨 일이?)
    3. 핵심 개념 (어려운 용어 1개 설명)
    4. 발생 원인 (왜 이런 일이?)
    5. 실생활 영향 (나랑 무슨 상관?)
    6. 한 줄 요약/팁 (오늘의 핵심 정리)
    7. 엔딩 (질문 + 팔로우 유도)
    
    JSON 스키마:
    {
      "originalTitle": "원래 뉴스 제목 요약",
      "slides": [
        {
          "step": 1,
          "title": "슬라이드 제목 (15자 이내)",
          "content": "슬라이드 본문 (3줄 이내, 100자 이하)",
          "imagePrompt": "슬라이드 배경에 어울리는 이미지 생성용 영문 프롬프트 (Minimalist, Professional Economy Style, Without text overlay)"
        }
      ]
    }
    반드시 1부터 7까지 7개의 step을 가진 slides 배열을 생성해야 합니다.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  try {
    const data = JSON.parse(text);
    return {
      id: Date.now().toString(),
      ...data
    };
  } catch (e) {
    throw new Error("Failed to parse Gemini JSON response");
  }
}

export async function generateImagesForDraft(draft: NewsDraft): Promise<NewsDraft> {
  // Note: For full image generation via Gemini Imagen, you would use REST or specific SDK endpoints.
  // We insert placeholders pending valid API quota and endpoint configuration for Image generation.
  // V3 Multi-style Generation PRD noted gemini-2.5-flash-image capabilities.
  const updatedSlides = draft.slides.map(slide => ({
    ...slide,
    imageUrl: `https://via.placeholder.com/1080x1350/0f172a/ffffff?text=${encodeURIComponent(slide.step + " - " + slide.title)}`
  }));

  return { ...draft, slides: updatedSlides };
}
