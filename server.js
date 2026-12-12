const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Building Scalable Backend Systems</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; line-height: 1.7; color: #1f2937; background: #f4f7fb; }
    header { background: linear-gradient(135deg, #123c69, #2274a5); color: white; padding: 54px 20px; }
    header .wrap, main, footer { max-width: 900px; margin: auto; }
    .tag { display: inline-block; padding: 5px 10px; border: 1px solid #ffffff80; border-radius: 20px; font-size: 13px; }
    h1 { line-height: 1.2; font-size: clamp(30px, 5vw, 46px); margin: 18px 0 10px; }
    header p { max-width: 700px; color: #e6f1fa; }
    main { padding: 28px 18px 50px; }
    article, .card { background: white; padding: 24px; margin: 18px 0; border-radius: 14px; box-shadow: 0 5px 20px #16324f0d; }
    h2 { color: #123c69; margin-top: 0; }
    h3 { color: #2274a5; }
    code { background: #eef3f8; padding: 2px 5px; border-radius: 4px; }
    pre { background: #101827; color: #f8fafc; padding: 18px; overflow-x: auto; border-radius: 10px; }
    pre code { background: transparent; color: inherit; padding: 0; }
    li { margin: 7px 0; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
    .card { margin: 0; border-top: 4px solid #2274a5; }
    .endpoint { font-family: monospace; font-size: 15px; background: #e9f5ee; color: #166534; padding: 9px 12px; border-radius: 8px; display: inline-block; }
    footer { padding: 0 20px 35px; color: #64748b; font-size: 14px; }
  </style>
</head>
<body>
<header>
  <div class="wrap">
    <span class="tag">NODE.JS • EXPRESS • BACKEND DEVELOPMENT</span>
    <h1>Building Scalable Backend Systems with Node.js and Express</h1>
    <p>A beginner-friendly guide to backend architecture, APIs, performance, security, and scaling web applications.</p>
  </div>
</header>
<main>
  <article>
    <h2>1. Introduction</h2>
    <p>Modern web applications need a backend that can receive requests, process business logic, communicate with databases, and return reliable responses. Node.js and Express.js are widely used to build backend services and REST APIs.</p>
    <p>Node.js runs JavaScript on the server. Express.js is a lightweight framework that simplifies routing, middleware, and request handling.</p>
  </article>
  <article>
    <h2>2. What is a backend system?</h2>
    <div class="grid">
      <div class="card"><h3>Server</h3><p>Receives requests and sends responses to clients.</p></div>
      <div class="card"><h3>API</h3><p>Defines how frontend applications communicate with backend services.</p></div>
      <div class="card"><h3>Database</h3><p>Stores, organizes, and retrieves application data.</p></div>
      <div class="card"><h3>Middleware</h3><p>Runs common logic such as logging, validation, and authentication.</p></div>
    </div>
  </article>
  <article>
    <h2>3. Why Node.js and Express?</h2>
    <p>Node.js uses an event-driven, non-blocking I/O model that can handle many concurrent I/O-bound operations efficiently. Express provides a straightforward way to define routes and build HTTP APIs.</p>
    <p>These technologies are useful for web applications, dashboards, content platforms, and services that communicate through APIs.</p>
  </article>
  <article>
    <h2>4. Example Express API</h2>
    <p>This project runs a small Express server. Its home page displays this blog, while the API endpoint below returns sample user data in JSON format.</p>
    <pre><code>app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'User One' },
    { id: 2, name: 'User Two' }
  ]);
});</code></pre>
    <p>Try the live endpoint: <a href="/api/users"><span class="endpoint">GET /api/users</span></a></p>
  </article>
  <article>
    <h2>5. Practices for building scalable backends</h2>
    <h3>Use a modular structure</h3>
    <p>Separate routes, controllers, services, and database code so each part has a clear responsibility.</p>
    <h3>Optimize database access</h3>
    <p>Use suitable indexes, efficient queries, and connection pooling. Add caching when repeated reads can safely reuse stored results.</p>
    <h3>Handle errors consistently</h3>
    <p>Use centralized error handling and suitable HTTP status codes. Do not expose private stack traces or secrets in public responses.</p>
    <h3>Secure the application</h3>
    <p>Validate user input, protect credentials with environment variables, and implement authentication and authorization where required.</p>
    <h3>Scale when needed</h3>
    <p>Monitor performance and, as traffic grows, consider multiple stateless application instances behind a load balancer.</p>
  </article>
  <article>
    <h2>6. Conclusion</h2>
    <p>Node.js and Express.js provide a practical foundation for backend development. Modular architecture, efficient data access, error handling, security, monitoring, and horizontal scaling help applications remain maintainable as usage grows.</p>
  </article>
</main>
<footer><p>Technical blog project • Built with Node.js and Express.js</p></footer>
</body>
</html>`;

app.get("/", (req, res) => {
  res.type("html").send(page);
});

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "User One" },
    { id: 2, name: "User Two" }
  ]);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Blog server is running on port ${PORT}`);
});
