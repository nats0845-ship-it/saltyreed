
import { GoogleGenAI, Type } from "@google/genai";
import { ReedConfig, FeedbackConfig } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getReedRecommendation = async (config: ReedConfig) => {
  const toneInfo = config.toneColor === '기타' ? config.toneColorCustom : config.toneColor;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `당신은 비대면 오보에 맞춤리드 서비스 '솔티리드(SaltyReed)'의 마스터 제작자입니다. 
    다음 연주자의 상세 정보를 분석하여 최적의 리드 제작 사양을 추천해주세요.

    [연주자 프로필]
    - 구분 및 경력: ${config.role} (${config.experience})
    - 사용 악기: ${config.instrument}
    
    [취미 및 선호도]
    - 선호 두께: ${config.thickness}
    - 지향 음색: ${toneInfo}
    - 선호 저항감: ${config.resistance}
    
    [고민 및 습관]
    - 주요 고민: ${config.concerns.join(", ")}
    - 연주 습관: ${config.habits}
    
    [추가 요청]
    - ${config.additionalNotes || "없음"}

    위 정보를 바탕으로 최적의 케인(Cane), 쉐이프(Shape), 스크랩 프로파일(Profile)을 결정하고, 
    왜 이 조합이 연주자의 고민을 해결하고 '간'을 맞춰줄 수 있는지 전문적으로 설명해주세요.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          cane: { type: Type.STRING, description: "추천 케인 (예: Alliaud 10.5-11mm)" },
          shape: { type: Type.STRING, description: "추천 쉐이프 (예: Chiarugi -1 또는 Rigotti 2)" },
          profile: { type: Type.STRING, description: "추천 스크랩 스타일 (두께 및 길이)" },
          reason: { type: Type.STRING, description: "전문적인 추천 사유 (연주자의 습관과 악기 모델 고려)" }
        },
        required: ["cane", "shape", "profile", "reason"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const getFeedbackAnalysis = async (config: FeedbackConfig) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `당신은 오보에 리드 마스터 제작자입니다. 첫 번째 리드 사용 후 고객이 보내온 피드백을 바탕으로, 
    다음 리드 제작 시 구체적으로 어떤 '기술적 수정'을 가해야 하는지 분석해주세요.

    [고객 피드백]
    - 만족도: ${config.satisfaction}
    - 반응성 수정: ${config.thicknessChange}
    - 음색 수정: ${config.toneChange}
    - 저항감 수정: ${config.resistanceChange}
    - 보완 디테일: ${config.improvements.join(", ")}
    - 추가 요청: ${config.additionalNotes}

    위 피드백을 바탕으로 스크랩의 어느 부분을 얼마나 더 깎거나 남겨야 하는지, 
    또는 튜브나 케인의 선택을 어떻게 바꿔야 하는지 제작 기술적인 관점에서 설명해주세요.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          profile: { type: Type.STRING, description: "수정될 스크랩/프로파일 상세" },
          reason: { type: Type.STRING, description: "피드백 반영 사유 및 분석" }
        },
        required: ["profile", "reason"]
      }
    }
  });

  return JSON.parse(response.text);
};
