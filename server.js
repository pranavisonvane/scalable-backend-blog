
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

const users = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Backend Engineer",
    status: "active"
  },
  {
    id: 2,
    name: "Ananya Patil",
    role: "API Developer",
    status: "active"
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    role: "Platform Engineer",
    status: "active"
  }
];

// Preserve the health endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "scalable-backend-blog",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// Preserve the users API endpoint
app.get("/api/users", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// Blueprint website
app.get("/", (req, res) => {
  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#071426">
<meta name="description" content="An advanced engineering field guide to scalable backend architecture, Node.js, Express, APIs, security and distributed systems.">
<title>Backend Blueprint | Systems Engineering</title>

<style>
:root {
  --bg: #071426;
  --panel: #0c1d33;
  --panel2: #102641;
  --line: #234362;
  --blue: #56b9ff;
  --cyan: #75f0e0;
  --text: #e8f2ff;
  --muted: #9bb0c8;
  --green: #8ce5ae;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background-color: var(--bg);
  background-image:
    linear-gradient(#18345040 1px, transparent 1px),
    linear-gradient(90deg, #18345040 1px, transparent 1px);
  background-size: 32px 32px;
  color: var(--text);
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  line-height: 1.7;
}

a { color: var(--cyan); text-decoration: none; }
a:hover { color: white; }

button, a { -webkit-tap-highlight-color: transparent; }

button:focus-visible, a:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 4px;
}

.container { width: min(1160px, 92%); margin: auto; }

.topbar {
  border-bottom: 1px solid var(--line);
  background: #071426ed;
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(14px);
}

.nav {
  min-height: 72px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.brand {
  font-size: 17px;
  font-weight: 800;
  letter-spacing: .04em;
}

.brand span { color: var(--cyan); }

.navlinks {
  display: flex;
  gap: 22px;
  flex-wrap: wrap;
  font-size: 13px;
}

.hero {
  padding: 86px 0 62px;
  border-bottom: 1px solid var(--line);
  background: linear-gradient(115deg, #0a1d34eF, #0c2946d9);
}

.eyebrow {
  display: inline-flex;
  border: 1px solid #4385ad;
  color: var(--cyan);
  border-radius: 4px;
  padding: 5px 11px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .13em;
}

h1 {
  font-size: clamp(36px, 6vw, 68px);
  line-height: 1.08;
  letter-spacing: -.045em;
  max-width: 850px;
  margin: 24px 0;
}

h1 span { color: var(--blue); }

.hero p {
  max-width: 720px;
  font-size: 17px;
  color: var(--muted);
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 28px;
}

.btn {
  display: inline-block;
  border: 1px solid #4c789e;
  border-radius: 5px;
  padding: 11px 17px;
  color: var(--text);
  font-weight: 700;
  font-size: 13px;
}

.btn.primary { background: #1766a0; border-color: var(--blue); }
.btn:hover { background: #153650; }

.metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--line);
  margin-top: 35px;
  background: #071426aa;
}

.metric { padding: 18px; border-right: 1px solid var(--line); }
.metric:last-child { border: 0; }
.metric strong { display: block; font-size: 23px; color: var(--cyan); }
.metric span { font-size: 11px; color: var(--muted); letter-spacing: .08em; }

main { padding: 52px 0 80px; }

.section { margin-bottom: 64px; scroll-margin-top: 95px; }

.section-head {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 22px;
}

.number {
  color: var(--cyan);
  font: 700 13px monospace;
  border: 1px solid var(--line);
  padding: 5px 9px;
  margin-top: 5px;
}

h2 { font-size: clamp(23px, 3vw, 34px); line-height: 1.25; margin: 0 0 8px; }
h3 { font-size: 17px; margin: 0 0 10px; }
.section-head p, .muted { color: var(--muted); margin: 0; }

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.card {
  border: 1px solid var(--line);
  background: linear-gradient(145deg, #0c2038, #09192c);
  border-radius: 7px;
  padding: 23px;
  min-width: 0;
}

.card:hover { border-color: #4385ad; }

.card p { color: var(--muted); font-size: 14px; margin-bottom: 0; }

.label {
  color: var(--cyan);
  font: 700 10px monospace;
  letter-spacing: .12em;
  margin-bottom: 12px;
}

.diagram {
  padding: 24px;
  background: #071426;
  border: 1px solid #2b4c6d;
  overflow: hidden;
}

.flow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  flex-wrap: wrap;
}

.node {
  border: 1px solid #4a8db9;
  padding: 13px;
  text-align: center;
  flex: 1 1 130px;
  background: #102b47;
  font-size: 12px;
  font-weight: 700;
}

.node small { display: block; color: var(--muted); font-weight: 400; }
.arrow { color: var(--cyan); font-size: 22px; }

.code {
  background: #040d18;
  border: 1px solid #25415c;
  padding: 18px;
  overflow-x: auto;
  color: #b7e8ff;
  font: 12px/1.9 Consolas, "Courier New", monospace;
  white-space: pre;
}

.tag {
  display: inline-block;
  font: 11px monospace;
  border: 1px solid #2c5777;
  border-radius: 3px;
  padding: 3px 7px;
  color: var(--cyan);
  margin: 3px 4px 3px 0;
}

.table-wrap { overflow-x: auto; border: 1px solid var(--line); }

table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 520px; }
th, td { text-align: left; padding: 13px 16px; border-bottom: 1px solid var(--line); }
th { background: #102641; color: var(--cyan); }
td { color: var(--muted); }
tr:last-child td { border-bottom: 0; }

.endpoint {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--line);
  padding: 14px 0;
}

.method {
  font: 800 11px monospace;
  background: #143c36;
  color: var(--green);
  padding: 4px 8px;
  border-radius: 3px;
}

.endpoint code { overflow-wrap: anywhere; }
.endpoint .desc { color: var(--muted); font-size: 12px; flex: 1 1 200px; }

.api-result {
  margin-top: 15px;
  padding: 15px;
  border: 1px solid var(--line);
  background: #040d18;
  color: var(--cyan);
  font: 12px/1.7 monospace;
  overflow-wrap: anywhere;
}

.api-result pre { white-space: pre-wrap; overflow-wrap: anywhere; margin: 0; }
.api-result[hidden] { display: none; }

.api-btn {
  background: #123454;
  color: white;
  border: 1px solid #4c789e;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 700;
}

ul { padding-left: 20px; color: var(--muted); }
li { margin: 8px 0; }

footer { border-top: 1px solid var(--line); padding: 27px 0; color: var(--muted); font-size: 12px; }

@media (max-width: 700px) {
  .nav { align-items: flex-start; flex-direction: column; padding: 16px 0; }
  .navlinks { gap: 12px; }
  .hero { padding: 55px 0 38px; }
  .metrics { grid-template-columns: repeat(2, 1fr); }
  .metric:nth-child(2) { border-right: 0; }
  .metric:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
  .grid { grid-template-columns: 1fr; }
  .card { padding: 18px; }
  .diagram { padding: 14px; }
  .flow { flex-direction: column; }
  .node { width: 100%; flex-basis: auto; }
  .arrow { transform: rotate(90deg); line-height: 1; }
}
</style>
</head>

<body>
<header class="topbar">
  <div class="container nav">
    <a class="brand" href="#home">BB<span>/</span> SYSTEMS</a>
    <nav class="navlinks" aria-label="Main navigation">
      <a href="#architecture">Architecture</a>
      <a href="#scaling">Scalability</a>
      <a href="#security">Security</a>
      <a href="#api">API Lab</a>
    </nav>
  </div>
</header>

<section class="hero" id="home">
  <div class="container">
    <span class="eyebrow">ENGINEERING FIELD GUIDE · NODE.JS / EXPRESS</span>
    <h1>Designing the next generation of <span>backend systems.</span></h1>
    <p>
      Explore the architecture behind reliable APIs, controlled concurrency,
      distributed systems, observability and secure service design.
      Built as a practical engineering reference, not just a collection of definitions.
    </p>
    <div class="actions">
      <a class="btn primary" href="#architecture">Explore Architecture →</a>
      <a class="btn" href="#api">Test Live Endpoints ↗</a>
    </div>

    <div class="metrics">
      <div class="metric"><strong>01</strong><span>ARCHITECTURE</span></div>
      <div class="metric"><strong>02</strong><span>PERFORMANCE</span></div>
      <div class="metric"><strong>03</strong><span>RELIABILITY</span></div>
      <div class="metric"><strong>04</strong><span>SECURITY</span></div>
    </div>
  </div>
</section>

<main class="container">

<section class="section" id="architecture">
  <div class="section-head">
    <span class="number">01</span>
    <div>
      <h2>System architecture</h2>
      <p>Separate responsibilities so each layer has a clear purpose.</p>
    </div>
  </div>

  <div class="diagram" role="img" aria-label="Request flow from client through API and business logic to data storage">
    <div class="flow">
      <div class="node">CLIENT<small>Browser / Mobile</small></div>
      <span class="arrow">→</span>
      <div class="node">HTTP API<small>Routing / Validation</small></div>
      <span class="arrow">→</span>
      <div class="node">SERVICE LAYER<small>Business rules</small></div>
      <span class="arrow">→</span>
      <div class="node">DATA LAYER<small>Database / Cache</small></div>
    </div>
    <p class="muted" style="font-size:12px;margin:22px 0 0">
      REQUEST PATH / 001 — Each boundary should have explicit contracts,
      failure handling and measurable latency.
    </p>
  </div>

  <div class="grid" style="margin-top:16px">
    <article class="card">
      <div class="label">LAYER / 01</div>
      <h3>API gateway and routing</h3>
      <p>Accept HTTP requests, validate inputs, apply authentication and route requests to the correct service. Rate limiting helps protect expensive operations.</p>
    </article>
    <article class="card">
      <div class="label">LAYER / 02</div>
      <h3>Business logic</h3>
      <p>Enforce domain rules independently of HTTP details. This improves testability and prevents route handlers from becoming difficult to maintain.</p>
    </article>
    <article class="card">
      <div class="label">LAYER / 03</div>
      <h3>Data and caching</h3>
      <p>Use database indexes and connection pooling. Cache only when the freshness requirements, invalidation rules and memory limits are understood.</p>
    </article>
    <article class="card">
      <div class="label">LAYER / 04</div>
      <h3>Observability</h3>
      <p>Correlate requests with structured logs, latency metrics, error rates and distributed traces. Monitoring makes production failures easier to diagnose.</p>
    </article>
  </div>
</section>

<section class="section" id="scaling">
  <div class="section-head">
    <span class="number">02</span>
    <div>
      <h2>Engineering for scale</h2>
      <p>Capacity is a property of the whole system, not just the server.</p>
    </div>
  </div>

  <div class="grid">
    <article class="card">
      <div class="label">CONCURRENCY</div>
      <h3>Event loop and I/O</h3>
      <p>Node.js handles many I/O-bound operations efficiently through asynchronous APIs. CPU-heavy synchronous work can block the event loop and delay unrelated requests.</p>
      <div style="margin-top:13px">
        <span class="tag">async/await</span><span class="tag">Non-blocking I/O</span><span class="tag">Worker Threads</span>
      </div>
    </article>
    <article class="card">
      <div class="label">HORIZONTAL SCALE</div>
      <h3>Stateless service replicas</h3>
      <p>Multiple instances can share traffic behind a load balancer. Store shared sessions and durable application state in appropriate external systems rather than instance memory.</p>
      <div style="margin-top:13px">
        <span class="tag">Load balancing</span><span class="tag">Stateless APIs</span>
      </div>
    </article>
    <article class="card">
      <div class="label">BACKPRESSURE</div>
      <h3>Bound resource consumption</h3>
      <p>Use request-size limits, bounded queues, timeouts and concurrency limits. Unbounded work queues can turn traffic spikes into memory exhaustion.</p>
      <div style="margin-top:13px">
        <span class="tag">Timeouts</span><span class="tag">Queue limits</span>
      </div>
    </article>
    <article class="card">
      <div class="label">RESILIENCE</div>
      <h3>Graceful failure</h3>
      <p>Use bounded retries with backoff and jitter for appropriate transient failures. Apply circuit breakers where useful and avoid retrying non-idempotent operations blindly.</p>
      <div style="margin-top:13px">
        <span class="tag">Retries</span><span class="tag">Circuit breakers</span>
      </div>
    </article>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="label">CAPACITY MODEL / ILLUSTRATIVE</div>
    <h3>Little's Law</h3>
    <div class="code">L = λ × W

L = average requests in the system
λ = average arrival rate (requests / second)
W = average time in the system (seconds)

Example:
λ = 100 requests/second
W = 0.2 seconds
L = 100 × 0.2 = 20 requests on average</div>
    <p class="muted">This estimates average in-flight work under stable conditions. It does not, by itself, determine maximum capacity or guarantee a latency target.</p>
  </div>
</section>

<section class="section" id="security">
  <div class="section-head">
    <span class="number">03</span>
    <div>
      <h2>Security and reliability</h2>
      <p>Design for failure, validate every boundary and minimize trust.</p>
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr><th>Control</th><th>Purpose</th><th>Engineering practice</th></tr>
      </thead>
      <tbody>
        <tr><td>Input validation</td><td>Reject malformed data</td><td>Schema validation and size limits</td></tr>
        <tr><td>Authentication</td><td>Verify identity</td><td>Secure session or token validation</td></tr>
        <tr><td>Authorization</td><td>Control permitted actions</td><td>Check permissions on every protected operation</td></tr>
        <tr><td>Rate limiting</td><td>Limit abusive traffic</td><td>Shared limits when using multiple replicas</td></tr>
        <tr><td>Secrets management</td><td>Protect credentials</td><td>Environment configuration and secret rotation</td></tr>
        <tr><td>Failure handling</td><td>Prevent cascading failures</td><td>Timeouts, bounded retries and clear error responses</td></tr>
      </tbody>
    </table>
  </div>
  <p class="muted" style="font-size:13px;margin-top:14px">
    Production note: this demonstration is not a complete security-hardened production platform.
    Authentication, authorization, shared rate limiting, database persistence and comprehensive
    request logging must be added according to the application's requirements.
  </p>
</section>

<section class="section" id="api">
  <div class="section-head">
    <span class="number">04</span>
    <div>
      <h2>Live API laboratory</h2>
      <p>Call the deployed Express endpoints and inspect their JSON responses.</p>
    </div>
  </div>

  <div class="card">
    <div class="endpoint">
      <span class="method">GET</span>
      <code>/health</code>
      <span class="desc">Service health and uptime</span>
      <button class="api-btn" type="button" data-endpoint="/health" data-output="health-result">Send request ↗</button>
    </div>
    <div id="health-result" class="api-result" role="status" aria-live="polite" hidden><pre></pre></div>

    <div class="endpoint">
      <span class="method">GET</span>
      <code>/api/users</code>
      <span class="desc">Sample users as JSON</span>
      <button class="api-btn" type="button" data-endpoint="/api/users" data-output="users-result">Send request ↗</button>
    </div>
    <div id="users-result" class="api-result" role="status" aria-live="polite" hidden><pre></pre></div>

    <p class="muted" style="font-size:12px;margin-top:18px">
      These buttons call this website's own origin. The users endpoint returns demonstration data,
      not a persistent database.
    </p>
  </div>
</section>

<section class="section" id="deployment">
  <div class="section-head">
    <span class="number">05</span>
    <div>
      <h2>Deployment and operations</h2>
      <p>A successful build is only the beginning of reliable delivery.</p>
    </div>
  </div>

  <div class="grid">
    <article class="card">
      <div class="label">01 / BUILD</div>
      <h3>Reproducible dependencies</h3>
      <p>Track package.json and the lockfile. Use a consistent Node.js version and run automated tests before deployment.</p>
    </article>
    <article class="card">
      <div class="label">02 / RELEASE</div>
      <h3>Continuous deployment</h3>
      <p>Connect the Git repository, define build and start commands, and inspect deployment logs after each commit.</p>
    </article>
    <article class="card">
      <div class="label">03 / MONITOR</div>
      <h3>Health and latency</h3>
      <p>Check health probes, response-time distributions, error rates and resource usage. A health route alone cannot prove every dependency is working.</p>
    </article>
    <article class="card">
      <div class="label">04 / RECOVER</div>
      <h3>Rollback readiness</h3>
      <p>Keep known-good releases available, test recovery procedures and make database migrations safe to roll forward or back where feasible.</p>
    </article>
  </div>
</section>

</main>

<footer>
  <div class="container">
    <strong>BB / SYSTEMS</strong> · Backend Engineering Field Guide
    <span style="float:right">Node.js · Express · APIs · Reliability</span>
  </div>
</footer>

<script>
document.querySelectorAll("[data-endpoint]").forEach(function (button) {
  button.addEventListener("click", async function () {
    const endpoint = button.dataset.endpoint;
    const output = document.getElementById(button.dataset.output);
    const pre = output.querySelector("pre");

    output.hidden = false;
    pre.textContent = "Sending request...";
    button.disabled = true;

    try {
      const response = await fetch(endpoint, {
        method: "GET",
        headers: { "Accept": "application/json" },
        cache: "no-store"
      });

      const body = await response.json();
      pre.textContent =
        "HTTP " + response.status + " " + response.statusText +
        "\\n\\n" + JSON.stringify(body, null, 2);
    } catch (error) {
      pre.textContent =
        "Request failed. Check your network connection and server logs.";
    } finally {
      button.disabled = false;
    }
  });
});
</script>
</body>
</html>`);
});

// JSON 404 handler for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    error: "API endpoint not found"
  });
});

// General 404 handler
app.use((req, res) => {
  res.status(404).type("text").send("404 - Page not found");
});

// Central error handler
app.use((err, req, res, next) => {
  console.error("Request error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    error: err.status && err.status < 500
      ? err.message
      : "Internal server error"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Backend Blueprint is running on port " + PORT);
});
