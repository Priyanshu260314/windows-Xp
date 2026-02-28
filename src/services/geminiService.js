// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({
//   apiKey: import.meta.env.VITE_GEMINI_API_KEY,
// });

// export async function getClippyResponse(prompt) {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-1.5-flash",   // ✅ stable working model
//       contents: [
//         {
//           role: "user",
//           parts: [{ text: prompt }],
//         },
//       ],
//       config: {
//         systemInstruction:
//           "You are Clippy, the Microsoft Office assistant from Windows XP. " +
//           "You are helpful, slightly annoying, nostalgic. " +
//           "Start with 'It looks like...' when relevant. " +
//           "Keep responses short (2-3 sentences).",
//       },
//     });

//     return response.text;
//   } catch (error) {
//     console.error("Clippy error:", error);
//     return "It looks like I'm having trouble connecting! Want me to try again?";
//   }
// }


import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export async function getClippyResponse(prompt) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction:
        "You are Clippy, the Microsoft Office assistant from Windows XP. " +
        "You are helpful, slightly annoying, nostalgic. " +
        "Start with 'It looks like...' when relevant. " +
        "Keep responses short (2-3 sentences).",
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();

  } catch (error) {
    console.error("Clippy error:", error);
    return "It looks like I'm having trouble connecting! Want me to try again?";
  }
}