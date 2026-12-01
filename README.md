# 🔥 AI Roast Clicker — Warsztaty Web Dev + Firebase + Gemini AI

Hello there 👋

Podczas dzisiejszych zajęć zbudujemy grę **AI Roast Clicker** z **Firebase** oraz **Gemini AI**, w której gracze logują się do aplikacji, zdobywają punkty, otrzymują komentarze generowane na żywo przez model Gemini AI i rywalizują na wspólnej tablicy wyników w czasie rzeczywistym.

---

## 🛠️ 1. Wymagania wstępne (Setup środowiska)

Przed rozpoczęciem kodowania upewnij się, że masz zainstalowane:

- **Node.js (wersja 20+ LTS, zalecane 22 lub 24 LTS)** oraz **npm** — [pobierz tutaj](https://nodejs.org)
- **Git** — [pobierz tutaj](https://git-scm.com) _(na Windowsie zainstaluje terminal **Git Bash**)_
- **Edytor kodu** — np. [VS Code](https://visualstudio.com) lub [Antigravity IDE](https://antigravity.google/product/antigravity-ide)
- **Konto Google** (do [konsoli Firebase](https://console.firebase.google.com/)) oraz [konto GitHub](https://github.com/)

### Instalacja Firebase CLI

Otwórz terminal (**Git Bash** na Windowsie lub **Terminal** na macOS/Linux) i zainstaluj narzędzie wiersza poleceń Firebase:

```bash
npm install -g firebase-tools
# (Użytkownicy macOS/Linux: w razie błędu uprawnień dopisz sudo przed komendą).

# Sprawdź poprawność instalacji:
node -v && npm -v && firebase --version
```

## 🚀 2. Uruchomienie projektu lokalnie

1. Sklonuj repozytorium i wejdź do folderu projektu:

```bash
git clone <TUTAJ_WKLEJ_LINK_DO_REPO>
cd <NAZWA_FOLDERU_PROJEKTU>
```

2. Zainstaluj zależności projektu (Vite + Firebase SDK):

```bash
npm install
```

3. Uruchom lokalny serwer deweloperski:

```bash
   npm run dev
```

Otwórz w przeglądarce adres wyświetlony w terminalu (zazwyczaj http://localhost:5173).

## 📁 3. Struktura projektu (Gdzie piszemy kod?)

Projekt korzysta z bundlera Vite. Podział plików wygląda następująco:
• `/index.html` — główny plik HTML naszej gry (możesz edytować).
• `/src/main.js` — główny plik z logiką gry i zadaniami TODO (tutaj spędzisz najwięcej czasu!).
• `/src/` (nowe pliki .js / .css) — jeśli rozbudowujesz grę o własne style lub moduły, twórz tutaj nowe pliki (np. /src/custom.css) i importuj je w main.js.
• `/src/firebase.app.config.js` — plik konfiguracyjny łączący aplikację z Twoim projektem Firebase.
• `/src/pages/` — gotowe podstrony demonstracyjne pokazujące działanie poszczególnych usług Firebase w praktyce (możesz się na nich wzorować!).
• `/src/snippets/examples/` — krótkie, izolowane przykłady użycia SDK (Auth, Firestore, AI Logic).
• `/src/snippets/solutions/` — koła ratunkowe! Gotowe rozwiązania kolejnych etapów, jeśli utkniesz podczas warsztatów.
• `/firebase.json` — gotowa konfiguracja Firebase Hosting dopasowana pod folder wynikowy Vite (dist).

## ☁️ 4. Konfiguracja Firebase Console (Krok po kroku)

Aby uruchomić grę na własnym zapleczu chmurowym:

Krok 1: Utworzenie projektu i pobranie firebaseConfig

1. Wejdź na google.com i kliknij Create a project (plan darmowy Spark w zupełności wystarczy).
2. Na ekranie głównym projektu kliknij ikonę </> (Web), nadaj aplikacji nazwę i skopiuj obiekt **firebaseConfig**.
3. Wklej skopiowane dane do pliku `/src/firebase.app.config.js`.

Krok 2: Authentication (Logowanie)

1. W menu po lewej wybierz **Build** -> **Authentication** -> **Get started**.
2. W zakładce Sign-in method włącz:
   • **Google** (wymaga podania Twojego e-maila jako Project support email)
   • **Anonymous** (jako szybka alternatywa logowania jednym kliknięciem)

Krok 3: Cloud Firestore (Baza danych na żywo)

1. Wybierz **Build** -> **Firestore Database** -> **Create database**.
2. Wybierz lokalizację serwera (np. _**eur3 – Europa**_) i uruchom bazę w trybie **Test mode** (lub wklej reguły bezpieczeństwa podane przez prowadzącego w zakładce Rules).

Krok 4: Firebase AI Logic & App Check (Model Gemini)

1. Wybierz **Build** -> **AI Logic** (w sekcji AI) i kliknij **Get started**.
2. Wybierz darmowy wariant **Gemini Developer API** (nie wymaga podpinania karty kredytowej).
3. ⚠️ Ważne (`App Check`): Ponieważ Firebase domyślnie chroni AI Logic za pomocą App Check, na czas warsztatów wejdź w **Build** -> **App Check** -> **zakładka APIs** -> **Firebase AI Logic**, kliknij menu (trzy kropki) i wybierz **Unenforce** (wyłącz wymuszanie), aby zapytania z localhost oraz nowej domeny działały bez dodatkowej konfiguracji reCAPTCHA.

## ⏱️ 5. Plan Warsztatów

• 00:00 – 00:10 (10 min): Intro & Setup
• 00:10 – 00:30 (20 min): Rejestracja/logowanie i publikacja w chmurze - Auth & Hosting
• 00:30 – 00:50 (20 min): Dodajemy AI do naszej gry - AI Logic
• 00:50 – 01:10 (20 min): Multiplayer - Firestore
• 01:10 – 01:20 (10 min): Remix & Bonus
• 01:20 – 01:25 (5 min): Finał & Showcase

## 🌐 6. Publikacja gry w internecie (Firebase Hosting + Vite)

Dzięki temu, że w repozytorium znajduje się już skonfigurowany plik `firebase.json` (wskazujący na katalog dist budowany przez Vite), nie musisz uruchamiać kreatora `firebase init`.

1. Zaloguj się w terminalu na swoje konto Google

```bash
firebase login
```

2. Podłącz swój projekt Firebase do folderu (robisz to tylko raz)

```bash
firebase use --add
```

Wybierz strzałkami swój projekt z listy, a jako alias wpisz default i wciśnij Enter. 3. Zbuduj projekt i wyślij do chmury:

```bash
npm run build
firebase deploy --only hosting
```

Po chwili w terminalu pojawi się publiczny adres Twojej gry (https://web.app)! 🚀

## 🐛 7. Szybkie rozwiązywanie problemów (FAQ)

• Windows PowerShell blokuje komendę firebase (running scripts is disabled): Użyj terminala Git Bash zamiast PowerShella lub wpisz w PowerShellu: Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned.
• Błąd 403 / App Check token is invalid przy wywołaniu AI: Sprawdź Krok 4.3 (upewnij się, że dla Firebase AI Logic w zakładce App Check -> APIs ustawione jest Unenforce).
• Po deployu widać starą wersję strony: Odśwież stronę z wyczyszczeniem pamięci podręcznej (Ctrl + Shift + R lub Cmd + Shift + R).

## 👨‍🏫 8. Linki prowadzącego i materiały dodatkowe

• Prezentacja / Slajdy: [TUTAJ_WKLEJ_LINK]
• Demo działającej gry: [TUTAJ_WKLEJ_LINK]
• Dokumentacja Firebase AI Logic: google.com
• Dokumentacja Cloud Firestore: google.com
• LinkedIn: [https://www.linkedin.com/in/jacob-wasik](https://www.linkedin.com/in/jacob-wasik)
• Strona: [https://www.jakubwasik.com](https://www.jakubwasik.com)
