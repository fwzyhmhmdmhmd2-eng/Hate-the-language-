# Dodos Scene To Speech

Build a modern, cozy, and humorous web application called "Hatethelanguage" — a 20-minute all-in-one language learning app designed specifically for people who hate traditional studying.



1. BRANDING & MASCOT ("DODO"):

- App Name: Hatethelanguage

- Mascot: "Dodo", a sleepy, bored, lazy, yet hilariously sarcastic cute panda surrounded by scattered books. Include a custom illustrated SVG/avatar of Dodo that reacts with sarcastic speech bubbles at every step of the app.

- Color Palette: Calm, anti-study aesthetic using soft sage green (#A3B18A), warm cream (#F8F5F0), charcoal dark grey (#2B2D42), and muted terracotta accents (#E07A5F).

- Languages Supported:

  - Target Languages to learn: English (Default), German, and Turkish.

  - Native/Explanation Languages: Arabic (with full RTL support) and Spanish.

  - Include a clean top bar selector for "I speak: [Arabic / Spanish]" and "I'm forced to learn: [English / German / Turkish]".



2. HOME SCREEN (VIBE-BASED SELECTION):

- Greeting from Dodo: e.g., "Oh, look who's back. Let's get this 20-minute torture over with so I can go back to sleep."

- Two ways to start a session:

  A) "Paste Your Own Scene": A clean text box where the user pastes any movie dialogue, song lyrics, or novel excerpt.

  B) "Pre-loaded Vibe Cards": 6 ready-to-use engaging scenes (B1-B2 level) categorized by mood (e.g., "Dramatic Movie Argument", "Sarcastic Comedy", "Deep Novel Quote") across English, German, and Turkish.

- Add a "Simplify Text (A2 Mode)" toggle button inside every scene for beginners.



3. THE 20-MINUTE LINEAR SESSION (4 TABS / STEPS):

Include a subtle 20-minute countdown timer at the top and divide the learning flow into 4 sequential steps, with a "Dodo's Nap Break" placeholder screen (for future non-intrusive ads/breaks) between steps:



- Step 1: The Scene (Reading & Listening)

  - Display the chosen text with a "Listen" button using browser Text-to-Speech (with normal 1.0x and slow 0.75x speed toggles).

  - Clicking any sentence shows its translation in the user's selected native language (Arabic or Spanish).



- Step 2: The Essentials (Vocab & 1 Grammar Rule)

  - Extract 5–7 useful idioms/words from the scene with context meanings and example sentences.

  - Explain ONE single grammar rule found in the scene in a simple, sarcastic, non-academic tone voiced by Dodo.



- Step 3: Voice Acting Shadowing (20-Second Challenge)

  - Pick 2–3 iconic sentences from the scene with an emotion tag (e.g., "Say it like you're annoyed").

  - Include a 20-second countdown timer and a browser-based audio recorder ("Record", "Stop", "Play My Voice") allowing up to 3 tries per sentence so users can compare their voice to the original.

  - Dodo gives a funny, sarcastic encouragement after recording.



- Step 4: Quick Writing & Survival Card

  - Prompt the user to write 1–2 sentences using the new vocabulary or summarizing the scene.

  - Provide instant AI feedback/correction in Dodo's witty personality.

  - Finish with a "Survival Certificate / Quote Card" showing the best quote from the session, Dodo's sleepy face, and a "Download / Share Image" button.



4. TECHNICAL SETUP:

- Make it fully responsive (mobile-first design).

- Save user progress locally in the browser (LocalStorage) so no login/signup is required.

- Integrate with Google Gemini API (provide a clean settings modal where I can paste my free Gemini API key to power the live text analysis, simplification, and writing feedback, while keeping mock/demo data working out-of-the-box for the pre-loaded scenes).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://dodos-scene-to-speech.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/94a392cd-751e-43e7-b201-9c69b8322ca8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
