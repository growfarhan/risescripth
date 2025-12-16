import { GoogleGenAI } from "@google/genai";
import { GeneratedResponse, UserInput } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRiseContent = async (input: UserInput): Promise<GeneratedResponse> => {
  const modelId = "gemini-2.5-flash"; 
  
  const additionalInstructions = input.language === "Arab" 
    ? "Pastikan seluruh teks Bahasa Arab (termasuk script, hooks, dan caption) menggunakan harokat lengkap (tashkeel) agar mudah dibaca." 
    : "";

  const jsonStructure = `{
    "hooks": ["hook1", "hook2", "hook3"],
    "rise_analysis": {
      "relatable": "Alasan spesifik kenapa audiens peduli (berdasarkan riset)",
      "insightful": "Insight atau fakta unik yang ditemukan",
      "shareable": "Alasan orang akan share",
      "emotional": "Emosi yang disentuh"
    },
    "content_plan": [
      {
        "id": 1,
        "sequence": "Slide 1 / 00:00-00:03",
        "visual": "Deskripsi visual detail",
        "script_or_caption": "Script/Text natural",
        "duration_seconds": 3
      }
    ],
    "suggested_caption": "Caption menarik",
    "hashtags": ["tag1", "tag2"],
    "competitors": ["@akun_kompetitor1", "@akun_referensi2", "Nama Akun 3"]
  }`;

  const prompt = `
    Anda adalah ahli strategi konten viral dan scriptwriter profesional.
    
    TUGAS:
    Buat script storytelling untuk ${input.format} dalam bahasa ${input.language}.
    Topik: ${input.topic}
    Target Audiens: ${input.audience}
    Tone: ${input.tone}
    Durasi/Slide: ${input.durationOrSlides}

    INSTRUKSI RISET (WAJIB):
    1. Lakukan riset mendalam menggunakan Google Search untuk menemukan tren terkini, fakta unik, berita terbaru, atau diskusi media sosial yang relevan dengan topik ini.
    2. Cari 3-5 Akun Instagram Kompetitor, Influencer, atau Akun Edukasi populer yang sering membahas topik serupa sebagai referensi.
    3. Konten HARUS berpotensi viral. Gunakan data riset untuk membuat angle yang fresh dan menarik.
    4. Buat script yang SANGAT NATURAL, gunakan bahasa lisan/percakapan yang mengalir enak (sesuai tone), hindari bahasa kaku seperti terjemahan robot.

    RUMUS R.I.S.E:
    - Relatable: Sentuh pain point atau desire audiens yang valid (validasi dengan riset).
    - Insightful: Berikan informasi baru/unik yang jarang diketahui orang.
    - Shareable: Buat orang merasa pintar atau terwakili saat membagikannya.
    - Emotional: Pancing emosi spesifik (tawa, haru, semangat, kaget).

    OUTPUT:
    Berikan HANYA format JSON valid tanpa markdown (\`\`\`json). Ikuti struktur persis ini:
    ${jsonStructure}

    Pastikan sertakan 3 Hooks yang 'scroll-stopping'.
    ${additionalInstructions}
  `;

  try {
    const response = await genAI.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType and responseSchema are NOT allowed with googleSearch
        temperature: 0.7, 
      }
    });

    // 1. Parse JSON Response
    let cleanText = response.text || "";
    // Remove markdown code blocks if present
    cleanText = cleanText.replace(/```json/g, "").replace(/```/g, "").trim();
    
    let parsedData: GeneratedResponse;
    try {
      parsedData = JSON.parse(cleanText);
    } catch (e) {
      console.error("Failed to parse JSON:", cleanText);
      throw new Error("AI response was not valid JSON. Please try again.");
    }

    // 2. Extract Search Sources (Grounding Metadata)
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => {
        if (chunk.web) {
          return { title: chunk.web.title, uri: chunk.web.uri };
        }
        return null;
      })
      .filter((source: any) => source !== null);

    return {
      ...parsedData,
      sources: sources
    };

  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
};