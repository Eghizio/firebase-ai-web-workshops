import { STATE } from "./state.js";

export function setupCookieClicking(element) {
  function updateText(count) {
    element.textContent = `Masz ${count} 🍪`;
  }

  updateText(STATE.cookies);

  element.addEventListener("click", function onClick() {
    updateText(++STATE.cookies);
  });
}
