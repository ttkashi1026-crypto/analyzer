# Local development server

- Start and manage the development server from this project's Codex app terminal, which runs on the user's PC in `C:\Users\t_kas\Documents\golf-practice`. A server started in a generic command or isolated browser environment may report success while remaining unreachable from the user's browser.
- Run `npm run dev` and wait for Vite's `Local:` address. This project is served under `/analyzer/`, so use the exact printed port with that path (for example, `http://localhost:5174/analyzer/`). Port 5173 may already be occupied; use the port Vite selects.
- Keep the terminal running while the user is viewing the app. Verify the page in the user's PC browser (such as Edge), not only through an isolated in-app browser or a command-line HTTP check. Do not claim the app is available until the user's browser can load it.
