# Building Scalable Backend Systems with Node.js and Express

A simple blog website built with Node.js and Express.js. The home page explains backend scalability concepts and the `/api/users` route demonstrates a JSON API.

## Run locally

1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Deploy on Render

- Push this project to a GitHub repository.
- In Render, choose **New +** → **Web Service**.
- Connect the GitHub repository.
- Use **Build Command**: `npm install`
- Use **Start Command**: `npm start`
- Select a free instance if available, then deploy.
- Copy the public `onrender.com` URL after deployment finishes.

## Routes

- `/` — blog website
- `/api/users` — example JSON API
- `/health` — simple health check
