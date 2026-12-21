//connects your EventSphere backend to Google Gemini AI and allows your application to generate AI responses.

const { GoogleGenerativeAI } = require("@google/generative-ai")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
});

const generateAIResponse = async(prompt) => {
    try{
        const result = await model.generateContent(prompt);
        const response = result.response.text();

        return response;
    }
    catch(error){
        throw new Error("Failed to generate AI response");
    }
}

module.exports = {generateAIResponse}

