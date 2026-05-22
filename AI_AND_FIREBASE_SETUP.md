# Neuroverse AI Setup Notes

## Optional real AI tutor

The app works without API keys using a local AI-style fallback. To connect a real model, create a `.env` file:

```env
VITE_GEMINI_API_KEY=your_gemini_key
VITE_OPENAI_API_KEY=your_openai_key
```

`src/services/aiProvider.js` checks Gemini first, then OpenAI, then local fallback.

For a production app, move API calls to a backend route or Firebase Cloud Function so private keys are not exposed in the browser.

## Firebase backend plan

Firebase is not installed because this project does not yet include Firebase credentials. When ready:

```bash
npm install firebase
```

Create `src/firebase.js`:

```js
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
```

Recommended Firestore user model:

```js
{
  name: string,
  email: string,
  classGrade: string,
  xp: number,
  rank: string,
  streak: number,
  badges: string[],
  weakSubjects: string[],
  completedTopics: string[]
}
```
