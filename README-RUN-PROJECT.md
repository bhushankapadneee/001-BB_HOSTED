# BotBruZ Website — Local Setup

## Run in VS Code

1. Extract the full project ZIP.
2. Open the extracted `BOTBRUZ-FULL-PROJECT` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development website:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000` in your browser.

## Create a Production Build

```bash
npm run build
```

The ready-to-host static website is generated inside the `out` folder.

## Run All Project Checks

```bash
npm run check
```

This runs TypeScript checking, linting, the production build, exported-page tests, and the local HTTP smoke test.
