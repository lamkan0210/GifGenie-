
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysis } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY}); as required by the SDK guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeVideoFrame = async (base64Image: string): Promise<AIAnalysis> => {
  const model = 'gemini-3-flash-preview';
  
  // Use the recommended { parts: [...] } structure for sending images and text
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image
          }
        },
        {
          text: "请分析这个视频帧并提供：1. 几个相关的标签（用数组返回）。2. 一个有趣的中文 GIF 配文。3. 简短描述为什么这一段适合制作成 GIF（中文）。"
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          suggestedCaption: { type: Type.STRING },
          bestSegmentDescription: { type: Type.STRING }
        },
        required: ["tags", "suggestedCaption", "bestSegmentDescription"]
      }
    }
  });

  try {
    // response.text is a property, not a method.
    const text = response.text;
    return JSON.parse(text || '{}') as AIAnalysis;
  } catch (e) {
    console.error("解析 AI 响应失败", e);
    return {
      tags: ["视频", "动态图"],
      suggestedCaption: "新表情包",
      bestSegmentDescription: "标准转换"
    };
  }
};
