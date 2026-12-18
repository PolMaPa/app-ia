# App IA · Gestor de tasques isomòrfic

Aplicació de tasques multiusuari feta amb **Next.js (App Router) + TypeScript + Tailwind**, amb **Firebase** (login amb Google + Cloud Firestore) i desplegada a **Vercel**. Creada amb un agent d'IA seguint `AGENTS.md` i la skill `.opencode/skills/revisio-git`.

## Per què és isomòrfica

- El mateix codi React (TypeScript) s'executa al **servidor** i al **navegador**.
- `src/app/page.tsx` és un *Server Component*: Next.js genera l'HTML al servidor (SSR) i el navegador el mostra de seguida.
- `src/components/TodoApp.tsx` és un *Client Component* (`'use client'`): arriba renderitzat i el navegador l'**hidrata** per fer-lo interactiu (login, afegir, marcar i esborrar tasques en temps real).

## Estructura

| Carpeta | Contingut |
|---|---|
| `src/lib/firebase/` | Inicialització singleton de Firebase |
| `src/services/` | Accés a Firestore (Repository Pattern) + tests |
| `src/context/` | `AuthContext` / `useAuth` |
| `src/types/` | `Task`, `UserProfile` |
| `src/components/` | `TodoApp`, `TaskForm`, `TaskList` |
| `firestore.rules` | Cada usuari només veu les seves tasques |

## 1. Configurar Firebase

1. Ves a <https://console.firebase.google.com> → **Afegir projecte** (pots desactivar Google Analytics).
2. **Authentication** → *Començar* → *Sign-in method* → activa **Google** i desa.
3. **Firestore Database** → *Crear base de dades* → mode producció → tria una ubicació (p. ex. `europe-west`).
4. **Firestore → Regles**: enganxa el contingut de `firestore.rules` i *Publica*.
5. **Configuració del projecte** (engranatge) → *Les teves aplicacions* → icona web `</>` → registra l'app. Copia els valors de `firebaseConfig`.

## 2. Executar en local

```bash
cp .env.example .env.local   # i omple els valors de firebaseConfig
npm install
npm run dev                  # http://localhost:3000
```

| Variable | Valor de `firebaseConfig` |
|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | `appId` |

## 3. Desplegar a Vercel

1. Puja el repositori a GitHub.
2. A <https://vercel.com> → *Add New → Project* → importa el repositori (detecta Next.js sol).
3. A *Environment Variables* afegeix les 6 variables `NEXT_PUBLIC_FIREBASE_*` → *Deploy*.
4. Copia el domini que et dona Vercel (p. ex. `app-ia-xxxx.vercel.app`) i afegeix-lo a Firebase: **Authentication → Settings → Authorized domains → Add domain**. Si no, el login dona l'error `auth/unauthorized-domain`.

Cada `git push` a `main` torna a desplegar automàticament (CI/CD).

## Scripts

| Ordre | Què fa |
|---|---|
| `npm run dev` | Servidor de desenvolupament |
| `npm test` | Tests unitaris del servei (Vitest) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Comprovació de tipus (després d'un `npm run build` o `npm run dev`) |
| `npm run build` | Build de producció |
