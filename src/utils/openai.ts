import OpenAI from "openai"; // Correct import for latest OpenAI SDK

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // Make sure .env is loaded properly
  dangerouslyAllowBrowser: true, // Required for frontend usage
});

export const generateResponse = async (prompt: string) => {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      });
  
      console.log("Full API Response:", response); // Debugging
      return response.choices[0]?.message?.content || "No response";
    } catch (error) {
      console.error("OpenAI API error:", error);
      return "Error generating response";
    }
  };
