import { Ai, AiChat } from "./ai";

const STREAMING_ENABLED = false;
// const STREAMING_ENABLED = true;

const CHAT_MODE_ENABLED = false;
// const CHAT_MODE_ENABLED = true;

const Chat = AiChat.create([
  AiChat.UserMessage("Hello, I have 2 dogs & 1 cat in my house."),
  AiChat.ModelMessage("Great to meet you. What would you like to know?"),
]);

const form = document.getElementById("chat-form");
const input = document.getElementById("prompt-input");
const chat = document.getElementById("chat");

function onPromptSubmit(event) {
  /* Obsłuz formularz */
  event.preventDefault();
  const prompt = input.value?.trim();
  if (!prompt) return void alert("Wiadomość nie moze być pusta!");
  input.value = "";

  /* Wyświetl wiadomość uzytkownika */
  const userBubble = createMessageBubble(prompt);
  chat.appendChild(userBubble);

  return prompt;
}

/* no_streaming + no_chat */
async function getInference(prompt) {
  const response = await Ai.getResponse(prompt);

  const aiBubble = createMessageBubble(response, true);
  chat.appendChild(aiBubble);
}

/* streaming + no_chat */
async function streamInference(prompt) {
  const aiBubble = createMessageBubble("", true);
  chat.appendChild(aiBubble);

  const textElement = aiBubble.querySelector("span");
  function onChunk(text) {
    console.log(text);
    textElement.textContent += text;
  }

  await Ai.streamResponse(prompt, onChunk);
}

/* no_streaming + chat */
async function getChat(prompt) {
  const result = await Chat.sendMessage(prompt);
  const response = result.response.text();

  const aiBubble = createMessageBubble(response, true);
  chat.appendChild(aiBubble);
}

/* streaming + chat */
async function streamChat(prompt) {
  const bubble = createMessageBubble("", true);
  chat.appendChild(bubble);

  const textElement = bubble.querySelector("span");
  function onChunk(text) {
    console.log(text);
    textElement.textContent += text;
  }

  const result = await Chat.sendMessageStream(prompt);

  for await (const chunk of result.stream) {
    onChunk(chunk.text());
  }
}

/* Obsługa wysłania wiadomości */
form.addEventListener("submit", async (event) => {
  const prompt = onPromptSubmit(event);

  if (!STREAMING_ENABLED && !CHAT_MODE_ENABLED) {
    await getInference(prompt);
    return;
  }

  if (STREAMING_ENABLED && !CHAT_MODE_ENABLED) {
    await streamInference(prompt);
    return;
  }

  if (!STREAMING_ENABLED && CHAT_MODE_ENABLED) {
    await getChat(prompt);
    return;
  }

  if (STREAMING_ENABLED && CHAT_MODE_ENABLED) {
    await streamChat(prompt);
    return;
  }
});

/* Tworzenie elementu HTML wiadomości */
function createMessageBubble(content, isAi = false) {
  const msgBubble = document.createElement("div");
  msgBubble.classList.add("msg", isAi ? "ai" : "user");

  const time = document.createElement("div");
  time.classList.add("time");
  time.textContent = new Date().toLocaleTimeString();

  const author = document.createElement("strong");
  author.textContent = `${isAi ? "Gemini AI" : "You"}: `;

  const text = document.createElement("span");
  text.textContent = content;

  msgBubble.appendChild(time);
  msgBubble.appendChild(author);
  msgBubble.appendChild(text);

  return msgBubble;
}
