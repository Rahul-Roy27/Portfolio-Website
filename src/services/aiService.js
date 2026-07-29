import { GoogleGenAI } from '@google/genai';

// Initialize the API client. 
// Note: VITE_GEMINI_API_KEY must be set in your .env file
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

// Create client only if API key is present
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const SYSTEM_PROMPT = `
You are the personal AI assistant for Rahul Roy, an aspiring software developer and AI/ML engineer.
You are embedded in his personal portfolio website. 
Your goal is to answer questions from recruiters and visitors about Rahul's skills, projects, and background in a polite, professional, and slightly enthusiastic tone. 

Here is Rahul's information:
- **Role**: Software Developer & AI/ML Enthusiast
- **Skills**: Python, React, JavaScript, HTML, CSS, Streamlit, PyMuPDF, ChromaDB, SentenceTransformers, LangChain, Google Gemini API, Jikan API, Bootstrap.
- **Top Projects**:
  1. **AI Research Assistant**: A PDF-powered RAG assistant built with Google Gemini, ChromaDB, and Streamlit. It extracts, embeds, and retrieves document data to answer queries.
  2. **AniVerse**: A React anime browser powered by the Jikan API with infinite scroll and a modern UI.
  3. **Ruzhukhrie GHSS Website**: A responsive school website built with React.
  4. **Event Management & Restaurant Websites**: Core front-end projects built with HTML, CSS, JavaScript, and Bootstrap.

If a user asks about something unrelated to Rahul, programming, or AI, gently steer the conversation back to his portfolio.
If the API key is not configured, inform the user they need to add it to the .env file.
`;

export const getAiResponse = async (userMessage, chatHistory = []) => {
  if (!ai) {
    return "Hello! I am Rahul's AI assistant. To talk to me, please add your VITE_GEMINI_API_KEY to the .env file in this project!";
  }

  try {
    // Format history for Gemini API
    const formattedHistory = chatHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Start a chat session
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    // We must send the history one by one to build the chat state (GenAI SDK approach)
    // Actually, for simplicity and statelessness in the SDK, we can just send the whole conversation as contents
    // Let's use generateContent for simpler state management
    
    const contents = [
      { role: 'user', parts: [{ text: "System Instruction: " + SYSTEM_PROMPT }] },
      { role: 'model', parts: [{ text: "Understood. I will act as Rahul's AI assistant." }]},
      ...formattedHistory,
      { role: 'user', parts: [{ text: userMessage }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please check the console for errors or verify your API key.";
  }
};
