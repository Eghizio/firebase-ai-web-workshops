import heroImg from "../../../assets/hero.png";
import javascriptLogo from "../../../assets/javascript.svg";

const content = `
<section id="center">
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="/nextgenit_logo.webp" class="framework" alt="NextGenIT Logo"/>
    <img src="/firebase_logo.webp" class="vite" alt="Firebase Logo" />
  </div>
  <div>
    <h1>Lecimy! 🔥</h1>
     <!-- <p>Zmień kod w <code>src/main.js</code> i zapisz aby zaobserwować zmiany na <code>żywo!</code></p> -->
     <p>Zerknij do pliku <code>README.md</code> 😉</p>
  </div>
  <button id="counter" type="button" class="counter"></button>
</section>

<div class="ticks"></div>

<section id="next-steps">
  <div id="docs">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Dokumentacja</h2>
    <p>Odpowiedzi na Twoje pytania</p>
    <ul>
      <li>
        <a href="https://firebase.google.com/docs" target="_blank">
          <img class="logo" src="/firebase_logo.webp" alt="Firebase Logo" />
          Odkryj Firebase
        </a>
      </li>
      <li>
        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
          <img class="button-icon" src="${javascriptLogo}" alt="JavaScript Logo">
          Ujarzmij JavaScript
        </a>
      </li>
    </ul>
  </div>
  
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Poznaj nas</h2>
    <p>Dołącz do społeczności NextGenIT</p>
    <ul>
      <li><a href="https://www.linkedin.com/company/nextgenit-krakow/" target="_blank">LinkedIn</a></li>
      <li><a href="https://www.instagram.com/nextgenit.krk/" target="_blank">Instagram</a></li>
      <li><a href="https://www.facebook.com/nextgenitkrk" target="_blank">Facebook</a></li>
      <li><a href="https://www.tiktok.com/@nextgenit48" target="_blank">Tik Tok</a></li>
    </ul>
  </div>
</section>

<section id="next-steps">
   <div id="mentors">
    <!-- <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg> -->
    <img class="avatar" src="https://avatars.githubusercontent.com/u/32049761" alt="Jakub Wąsik photo">
    <h2>Prowadzący</h2>
    <p>Pozostańmy w kontakcie 😉</p>
    <ul>
      <li><a href="https://www.linkedin.com/in/jacob-wasik/" target="_blank">Jakub Wąsik</a></li>
      <li><a href="https://github.com/Eghizio/firebase-ai-web-workshops" target="_blank">Repozytorium</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`;

export default content;
