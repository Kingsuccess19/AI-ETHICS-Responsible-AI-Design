import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

// We create a fresh instance getter to ensure we pick up any dynamic key changes (especially for Veo)
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeEthicalDilemma = async (scenario: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await getAI().models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a senior AI Ethics Auditor and Consultant. 
      Analyze the following ethical dilemma or scenario related to Artificial Intelligence.
      
      Scenario: "${scenario}"
      
      Provide a structured response in Markdown covering:
      1. **Core Ethical Principles at Stake**: (e.g., Privacy, Fairness, Accountability).
      2. **Potential Risks**: Who is harmed and how?
      3. **Mitigation Strategies**: Concrete technical or policy steps to address the issue.
      4. **Verdict**: A balanced conclusion on how to proceed responsibly.
      
      Keep the tone professional, educational, and objective.`,
    });
    
    return response.text || "Analysis could not be generated.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Unable to generate analysis at this time. Please check your API key or try again later.";
  }
};

export const evaluateCaseChoice = async (scenario: string, choice: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await getAI().models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Context: An AI ethics student is analyzing this scenario: "${scenario}".
      They chose to: "${choice}".
      
      Briefly evaluate this decision (max 150 words). 
      Highlight one pro (benefit) and one con (risk/ethical cost) of this specific choice. 
      End with a thought-provoking question.`,
    });
    return response.text || "Evaluation unavailable.";
  } catch (error) {
    console.error("Error evaluating choice:", error);
    return "Could not evaluate choice dynamically.";
  }
};

// Chatbot (Gemini 3 Pro)
export const getChatResponse = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  try {
    const chat = getAI().chats.create({
      model: 'gemini-3-pro-preview',
      history: history,
      config: {
        systemInstruction: "You are a helpful AI assistant in an Ethics application. Be thorough and reasoned.",
      }
    });
    const response = await chat.sendMessage({ message });
    return response.text || "";
  } catch (error) {
    console.error("Chat error:", error);
    throw error;
  }
};

// Fast Response (Gemini 2.5 Flash Lite)
export const getFastResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await getAI().models.generateContent({
      model: 'gemini-2.5-flash-lite-latest', // Flash lite
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Fast response error:", error);
    throw error;
  }
};

// Vision Analysis (Gemini 3 Pro)
export const analyzeImage = async (base64Data: string, mimeType: string, prompt: string): Promise<string> => {
  try {
    const response = await getAI().models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          { text: prompt || "Analyze this image." }
        ]
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Vision error:", error);
    throw error;
  }
};

// Search Grounding (Gemini 2.5 Flash with Google Search)
export const searchWithGrounding = async (query: string) => {
  try {
    const response = await getAI().models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return {
      text: response.text,
      chunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks
    };
  } catch (error) {
    console.error("Search error:", error);
    throw error;
  }
};

// Veo Video Generation
export const generateVideo = async (imageBytes: string, mimeType: string, prompt: string) => {
  // Note: Veo requires the user to have selected an API key.
  const ai = getAI();
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt || "Animate this image",
    image: {
      imageBytes: imageBytes,
      mimeType: mimeType
    },
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });

  // Polling loop
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!videoUri) throw new Error("No video generated");
  
  // Return the URI. The component will need to append the API key to fetch/display it.
  return videoUri;
};