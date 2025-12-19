import { GoogleGenAI, Type } from "@google/genai";

// تهيئة العميل باستخدام المفتاح من متغيرات البيئة
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const RESPONSE_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      tradeName: { type: Type.STRING, description: "اسم الدواء التجاري" },
      discount: { type: Type.NUMBER, description: "نسبة الخصم كرقم" },
      price: { type: Type.NUMBER, description: "السعر الأساسي" },
      bonus: { type: Type.STRING, description: "البونص المتاح" },
    },
    required: ["tradeName", "discount"]
  }
};

/**
 * تحليل قوائم الأسعار النصية (مثل المنسوخة من واتساب)
 */
export const parsePriceList = async (rawText: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract pharmaceutical drug data from this Arabic/English text. 
      Return a JSON array of objects.
      Text:
      ${rawText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Parse Error:", error);
    throw new Error("فشل في تحليل النص، يرجى التحقق من المفتاح.");
  }
};

/**
 * تحليل الملفات (PDF أو صور)
 */
export const parseDocumentPriceList = async (base64Data: string, mimeType: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType
            }
          },
          {
            text: "Extract drug data (Name, Price, Discount, Bonus) from this document. Return JSON array."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini File Error:", error);
    throw new Error("فشل في معالجة الملف.");
  }
};

/**
 * مساعد تصحيح أسماء الأدوية
 */
export const suggestDrugCorrections = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User search query: "${query}". Suggest 3 matching pharmaceutical trade names in Egypt.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    return [];
  }
};