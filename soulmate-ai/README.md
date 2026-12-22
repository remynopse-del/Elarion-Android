# Soulmate AI

A free-first, browser-first companion and character-chat app, independently implemented. It does not copy Soul of Waifu, Character.AI, Kindroid, or Replika source code, branding, or artwork.

## UI direction

The interface uses familiar companion-app patterns: a character-focused home screen, companion cards, conversation history, quick-start prompts, an immersive chat composer, profile editing, group chats and compact mobile navigation. Visual design and assets are original to this project.

## Features in this foundation

- Responsive dark companion UI for desktop and mobile
- Multiple companion profiles with name, personality, tone, backstory and avatar symbol
- Edit companion profiles and create new ones
- Persistent local conversation history
- Per-character memory notes injected into model context
- Group chat creation with multiple companion personas
- Roleplay mode
- Character JSON import/export and full-data backup
- Optional OpenAI-compatible model endpoint
- Presets for local Ollama and OpenRouter free-model routing
- Browser speech recognition and text-to-speech where supported
- PWA manifest and offline app-shell cache
- Optional Cloudflare Worker gateway to keep the OpenRouter key server-side
- Capacitor project configuration and Android build workflow

## Browser preview

After the GitHub Pages workflow is enabled and its first deployment succeeds, open:

`https://remynopse-del.github.io/Elarion-Android/soulmate-ai/`

The workflow publishes the repository contents so the app is served from its own `/soulmate-ai/` path without replacing other repository files. The URL is not live until GitHub Pages has been enabled and the deployment workflow succeeds.

## Run locally

From this directory:

```bash
python -m http.server 8080
```

Open http://localhost:8080. Service workers require HTTP(S), not a direct `file://` URL.

## AI model options

### Local Ollama

Install Ollama on a computer capable of running your chosen model, start its local server, then open Settings and choose **Ollama (local)**. Default endpoint: `http://localhost:11434/v1`. Set a model name you have downloaded. The phone and computer must be on the same trusted network, and Ollama must be configured to accept requests from the app origin. Do not expose an unauthenticated Ollama endpoint to the public internet.

### OpenRouter free models

Choose **OpenRouter free models**, add your own API key, and keep model as `openrouter/free`. Free model availability and limits can change; free variants are rate-limited and are not unlimited. The key is stored in this browser only when using direct mode.

### Secure hosted gateway (recommended for hosted app)

See [worker/README.md](worker/README.md). The Cloudflare Worker stores the OpenRouter key as a server secret. In Soulmate AI Settings, use your Worker URL as the API base and leave the browser API-key field blank. Configure the exact GitHub Pages origin in the Worker allowlist.

## Android APK

This repo includes Capacitor configuration and a GitHub Actions workflow. To build locally:

```bash
npm install
npm run prepare:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The APK is produced at `android/app/build/outputs/apk/debug/app-debug.apk`. On Windows, use `gradlew.bat` instead. The GitHub Actions workflow can build a debug APK and upload it as an artifact after a push to the app folder or manual workflow dispatch.

## Privacy and limitations

- Characters, chats, settings and memory notes are stored in this browser's local storage; data does not automatically sync between devices.
- Export backups before clearing browser data or moving devices.
- When a model is connected, recent conversation context and relevant memory notes are sent to that model provider.
- Browser speech features depend on device/browser support.
- Free cloud models are rate-limited. A local model requires compatible hardware.
- The secure Worker is a starter gateway; before a public multi-user launch, add authenticated users and durable per-user rate limits.
- This is an active foundation, not a claim that a live service, deployed gateway or signed production APK already exists.

## Roadmap

1. Finish browser QA and verify the Pages deployment.
2. Deploy the secure gateway with the user's own Cloudflare account and provider secret.
3. Improve character-card compatibility and searchable, summarised long-term memory.
4. Add avatar image upload, animated 2D characters and selectable voices.
5. Expand group chat controls and multi-character turn-taking.
6. Build and test the Android APK on a physical device.
