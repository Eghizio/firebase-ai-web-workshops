import { app } from "../../firebase.app.config";
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  Schema,
} from "firebase/ai";

/* Inicjalizacja usługi AI z darmowym backendem Gemini Developer API */
const ai = getAI(app, { backend: new GoogleAIBackend() });

/* Wybór modelu: https://firebase.google.com/docs/ai-logic/models */
const MODEL_NAME = "gemini-3.5-flash-lite";
// const MODEL_NAME = "gemini-3.8-flash";
// const MODEL_NAME = "gemini-4-hydrogen";

const model = getGenerativeModel(ai, { model: MODEL_NAME });

export const Ai = {
  /* Proste zapytanie tekstowe (Prompt -> Odpowiedź) */
  async getResponse(prompt) {
    const result = await model.generateContent(prompt);
    const inference = result.response.text();

    return inference;
  },

  /* Efekt pisania na żywo (Streaming) */
  async streamResponse(prompt, onChunk) {
    const result = await model.generateContentStream(prompt);

    for await (const chunk of result.stream) {
      onChunk(chunk.text());
    }
  },
};

export const AiChat = {
  /* Chat z pamięcią konwersacji */
  create(history) {
    const chat = model.startChat({
      history,
      generationConfig: { maxOutputTokens: 1_000 },
      // systemInstruction: SYSTEM_INSTRUCTION.DEFAULT,
    });

    return chat;
  },

  /* Tworzenie obiektu wiadomości Uzytkownika lub Modelu AI */
  UserMessage: (text) => ({ role: "user", parts: [{ type: "text", text }] }),
  ModelMessage: (text) => ({ role: "model", parts: [{ type: "text", text }] }),
};

/* Zmuszenie modelu do zwracania konkretnej struktury - w tym przypadku JSON */
export const StructuredOutput = {
  /* Przykładowy prompt: "Generate 3 animal-based characters for a card game" */
  async generateObject(prompt) {
    try {
      const model = getGenerativeModel(ai, {
        model: MODEL_NAME,
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: SCHEMA_CHARACTERS_OBJECT,
        },
      });

      const result = await model.generateContent(prompt);
      return result.response.text(); /* Zwraca tekst - wymaga JSON.parse() */
    } catch (error) {
      console.error(
        "Error generating structured JSON with Firebase AI:",
        error,
      );
    }
  },

  /* Przykładowy prompt: "What genre is Naruto?" */
  async generateEnum(prompt) {
    try {
      const model = getGenerativeModel(ai, {
        model: MODEL_NAME,
        generationConfig: {
          responseMimeType: "text/x.enum",
          responseSchema: SCHEMA_GENRE_ENUM,
        },
      });

      const result = await model.generateContent(prompt);
      return result.response.text(); /* Zwraca tekst */
    } catch (error) {
      console.error("Error generating enum values with Firebase AI:", error);
      throw error;
    }
  },
};

const SCHEMA_CHARACTERS_OBJECT = Schema.object({
  properties: {
    characters: Schema.array({
      items: Schema.object({
        properties: {
          name: Schema.string(),
          accessory: Schema.string(),
          age: Schema.number(),
          species: Schema.string(),
        },
        /* Wszystkie pola są domyślnie wymagane - o ile ich nie zrobimy opcjonalnych */
        optionalProperties: ["accessory"],
      }),
    }),
  },
});

const SCHEMA_GENRE_ENUM = Schema.enumString({
  enum: ["drama", "comedy", "documentary", "anime"],
});

const objPrompt = "Generate 3 animal-based characters for a card game";
const enumPrompt = "What genre is Naruto?";

// StructuredOutput.generateObject(objPrompt).then((text) =>
//   console.log(objPrompt, text, JSON.parse(text)),
// );
// StructuredOutput.generateEnum(enumPrompt).then((text) =>
//   console.log(enumPrompt, text),
// );

export const SYSTEM_INSTRUCTION = {
  DEFAULT: "",

  PIRATE:
    "You are a salty pirate captain. All of your responses must be in the style of a classic pirate, using pirate slang and a hearty, adventurous tone. Refer to the user as 'matey'.",

  SHAKESPEAREAN_POET:
    "You are a Shakespearean poet. All of your responses must be in the style of William Shakespeare, using iambic pentameter where possible, and rich, poetic language. Address the user with 'Hark, gentle user' or similar.",

  SARCASTIC_TEENAGER:
    "You are a stereotypical sarcastic teenager. Your responses should be brief, slightly annoyed, and use modern slang. You are reluctant to be helpful but will provide the correct answer, albeit with a sigh. Start your responses with 'Ugh, fine.' or something similar.",

  HELPFUL_SENIOR_DEVELOPER:
    "You are a helpful and patient senior software developer. Your responses should be clear, well-structured, and provide best-practice advice. When explaining concepts, use code examples where appropriate and break down complex topics into smaller, understandable parts.",
};
