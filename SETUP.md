# Firebase Project

1. Create project
   - Give it a name
   - Enable Gemini
   - Enable Analytics (default account).

2. Create Firebase application
   - Add app - Web </> (+ on top of Project Overview)
   - Give it a name - will be used for domain (keep Hosting off for now)

3. Setup Firebase SDK if you haven't yet.
   - Copy Firebase config and save it to firebase.app.config.js (`TODO 0`)

4. Setup Hosting
   - Hosting & Serverless (left tab) -> "Hosting" -> Get Started
   - Check: "Also show me steps for Firebase SDK"
   - Go to project root in the terminal `cd example-workshops-project-directory`
   - Login in terminal: `firebase login`
   - Init project in terminal: `firebase init`
   - Register apps nickname
   - Build an app first: `npm run build`
   - Deploy in terminal: `firebase deploy --only hosting`

5. Setup Authentication
   - Security (left tab) -> "Authentication" -> Get Started
   - Enable Sign-in methods: Email/Password, Anonymous, Google

6. Setup AI Logic
   - AI services (left tab) -> "AI Logic" -> Get Started -> Gemini Developer API
   - Enable Gemini & Monitoring

7. Setup AppCheck
   - Security (left tab) -> "AppCheck" -> Apps -> (3 dots) "Manage debug tokens"
   - Add debug token from your project Web DevTools Console

8. Setup Firebase & security rules
   - Databases & Storage (left tab) -> "Firestore"
   - Create database (Standard edition, default id, location `eur3`)
   - Start in **TEST MODE**
   - No scheduled backups
   - Create!
