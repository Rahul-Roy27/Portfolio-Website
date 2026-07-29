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
    // The Gemini API requires the conversation to start with a 'user' role and alternate strictly.
    // We must filter out the initial static greeting to prevent starting with a 'model' role.
    const validHistory = chatHistory.filter((msg, index) => 
      !(index === 0 && msg.role === 'model' && msg.text.includes("Hi! I'm Rahul's"))
    );

    const formattedHistory = validHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));
    
    const contents = [
      ...formattedHistory,
      { role: 'user', parts: [{ text: userMessage }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please check the console for errors or verify your API key.";
  }
};
