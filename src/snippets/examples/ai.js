import { app } from "../../firebase.app.config";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";

// Inicjalizacja usługi AI z darmowym backendem Gemini Developer API
const ai = getAI(app, { backend: new GoogleAIBackend() });

// Wybór modelu
// const MODEL_NAME = "gemini-2.5-flash";
const MODEL_NAME = "gemini-3.5-flash-lite";
const model = getGenerativeModel(ai, { model: MODEL_NAME });

// Proste zapytanie tekstowe (Prompt -> Odpowiedź)
async function zapytajAI(prompt) {
  const result = await model.generateContent(prompt);
  const response = result.response;
  console.log("Odpowiedź AI:", response.text());
}

// Efekt pisania na żywo (Streaming)
async function zapytajAIStream(prompt) {
  const result = await model.generateContentStream(prompt);
  for await (const chunk of result.stream) {
    process.stdout.write(chunk.text()); // lub dopisywanie do elementu HTML
  }
}
