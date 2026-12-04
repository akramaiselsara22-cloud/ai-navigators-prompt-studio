# AI Navigators Strategic Content Intelligence Studio

Static Gemini-powered agent added on the development branch.

- Bring Your Own Gemini API key; held in JavaScript memory only (not localStorage/sessionStorage).
- Direct browser-to-Google Generative Language API using the `x-goog-api-key` request header; the platform server does not receive the key.
- API key connectivity check, show/hide, clear.
- Seven operating modes and Arabic strategic-content system instructions.
- Local browser conversation history and Markdown export.
- Arabic RTL, Cairo font, navy/cyan/gold identity.

## Run
Serve the repository root with any static web server and open `/studio/`, or open `studio/index.html`.

## Security
The key is sent directly to Google and is visible to the device user through browser developer tools. The system prompt is delivered to the browser and is inspectable. Conversation history is stored locally in browser localStorage. Do not use public/shared devices. Model access, quotas, and billing depend on the user's Google project. A backend proxy is required if system instructions must be protected or usage controlled server-side.
