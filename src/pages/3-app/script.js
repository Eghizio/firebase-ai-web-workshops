import { app } from "../../firebase.app.config";
import { Message, msg } from "./db";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";

const USER = "USER";
const AI = "AI";

/* Inicjalizacja usługi AI z darmowym backendem Gemini Developer API */
const ai = getAI(app, { backend: new GoogleAIBackend() });

/* Wybór modelu */
const MODEL_NAME = "gemini-3.5-flash-lite";
// const MODEL_NAME = "gemini-2.5-flash";
const model = getGenerativeModel(ai, { model: MODEL_NAME });

document
  .getElementById("chat-form")
  .addEventListener("submit", async function wyslijWiadomosc(event) {
    event.preventDefault();
    const input = document.getElementById("prompt-input");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";

    /* 1. Zapisz pytanie ucznia w Firestore */
    await Message.send(msg(text, USER));

    if (text.startsWith("@ai")) {
      /* 2. Zapytaj model Gemini przez Firebase AI Logic */
      const result = await model.generateContent(text);
      const inference = result.response.text();

      /* 3. Zapisz odpowiedź AI w Firestore (pojawi się u wszystkich na żywo!) */
      await Message.send(msg(inference, AI));
    }
  });

function wyswietlNoweWiadomosci(messages) {
  const chat = document.getElementById("chat");

  const msgElements = messages.map((msg) => createMessageBubble(msg));

  chat.replaceChildren(...msgElements);

  chat.scrollTop = chat.scrollHeight;
}

const unsubscribe = Message.subscribe(wyswietlNoweWiadomosci);

/* Tworzenie elementu HTML wiadomości */
function createMessageBubble(msg) {
  const roleStyle = msg.author.isAi ? "ai" : "user";

  const msgBubble = document.createElement("div");
  msgBubble.id = msg.id;
  msgBubble.classList.add("msg", roleStyle);

  const time = document.createElement("div");
  time.classList.add("time");
  const date = msg.createdAt?.toDate();
  time.textContent = date ? formatDate(date) : "";

  const author = document.createElement("strong");
  author.textContent = `${msg.author.name}: `;

  const text = document.createElement("span");
  text.textContent = msg.text;

  msgBubble.appendChild(time);
  msgBubble.appendChild(author);
  msgBubble.appendChild(text);

  return msgBubble;
}

const formatDate = (date) => date.toLocaleTimeString();
