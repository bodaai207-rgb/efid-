# Deployment Guide for EFID Developments Portal

This guide outlines how to deploy the application to **Google Cloud Run** and **Vercel** (via GitHub).

## Prerequisites: Build System Setup

The current codebase consists of raw React/TypeScript files. To deploy them to a production environment, you must set up a build tool to bundle the assets. We recommend **Vite**.

### 1. Initialize Project Structure
Run the following commands in your terminal to create a standard project structure:

```bash
# Create a new Vite project
npm create vite@latest efid-portal -- --template react-ts

# Move into directory
cd efid-portal

# Install dependencies
npm install
npm install @google/genai lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. Migrate Files
1.  Move your existing `.tsx` and `.ts` files (`App.tsx`, `components/`, `services/`, `types.ts`, `constants.ts`) into the `src/` folder of the new project.
2.  Ensure `src/index.tsx` (or `main.tsx`) correctly imports `App` and renders to the root element.
3.  Configure `tailwind.config.js` to scan your files:
    ```js
    export default {
      content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
      theme: { extend: { /* Copy your theme config here */ } },
      plugins: [],
    }
    ```
4.  Add Tailwind directives to `src/index.css`:
    ```css
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    ```

---

## Option 1: Google Cloud Run (Docker)

Cloud Run hosts stateless containers. You need to package your app into a Docker image.

### 1. Create a `Dockerfile`
Create a file named `Dockerfile` in the root of your project:

```dockerfile
# Build Stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production Stage (Nginx)
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# (Optional) Add custom nginx.conf here if you need to handle client-side routing
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 2. Build & Deploy
Using the Google Cloud CLI (`gcloud`):

```bash
# 1. Login
gcloud auth login

# 2. Set Project
gcloud config set project YOUR_PROJECT_ID

# 3. Build the container image
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/efid-portal

# 4. Deploy to Cloud Run
gcloud run deploy efid-portal \
  --image gcr.io/YOUR_PROJECT_ID/efid-portal \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars API_KEY=your_gemini_api_key
```

---

## Option 2: GitHub via Vercel

This is the recommended approach for frontend applications. It automatically deploys whenever you push to GitHub.

### 1. Push to GitHub
1.  Initialize a git repository in your project folder:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a new repository on GitHub.
3.  Link and push:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
    git push -u origin main
    ```

### 2. Connect Vercel
1.  Log in to [Vercel](https://vercel.com).
2.  Click **"Add New..."** -> **"Project"**.
3.  Select your GitHub repository.
4.  Vercel will detect `Vite` automatically.

### 3. Configure API Key
1.  In the Vercel Project Settings, go to **Environment Variables**.
2.  Add a new variable:
    *   **Key**: `VITE_API_KEY` (Note: Vite requires env vars to start with `VITE_` to be exposed to the client).
    *   **Value**: Your actual Gemini API Key.
3.  *Code Adjustment*: Update your `services/geminiService.ts` to read `import.meta.env.VITE_API_KEY` instead of `process.env.API_KEY` if using Vite.

### 4. Deploy
Click **Deploy**. Your app will be live in minutes.
