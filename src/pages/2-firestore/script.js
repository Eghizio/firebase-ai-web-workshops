import { Message, msg } from "./db";

document
  .getElementById("chat-form")
  .addEventListener("submit", async function wyslijWiadomosc(event) {
    event.preventDefault();
    const input = document.getElementById("prompt-input");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";

    await Message.send(msg(text));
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
  const msgBubble = document.createElement("div");
  msgBubble.id = msg.id;
  msgBubble.classList.add("msg", "user");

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
