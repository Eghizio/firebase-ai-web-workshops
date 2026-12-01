import "./style.css";
import content from "./lib/content.js";
import { setupCookieClicking } from "./lib/cookies.js";

document.querySelector("#app").innerHTML = content;

setupCookieClicking(document.querySelector("#counter"));
