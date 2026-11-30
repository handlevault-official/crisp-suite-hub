<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HandleVault &amp; Crisp Suite</title>
  <link
    rel="icon"
    type="image/svg+xml"
    href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23111827'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='system-ui, sans-serif' font-size='28' font-weight='700'%3EHV%3C/text%3E%3C/svg%3E"
  />
  <style>
    :root {
      --bg: #0b0d14;
      --panel: #131722;
      --text: #f9fafb;
      --muted: #9ca3af;
      --border: #262c3d;
      --accent: #f59e0b;
      --accent-text: #111827;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px 18px;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    .container {
      max-width: 860px;
      margin: 0 auto;
    }
    .intro {
      margin-bottom: 20px;
    }
    .intro h1 {
      margin: 0 0 8px;
      font-size: 1.85rem;
      letter-spacing: -0.02em;
    }
    .intro p {
      margin: 0;
      color: var(--muted);
    }
    .scene-box {
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
      background: var(--panel);
      margin-bottom: 20px;
    }
    .scene-box img {
      display: block;
      width: 100%;
      height: auto;
    }
    .live-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 16px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--panel);
      margin-bottom: 22px;
    }
    .live-label {
      font-size: 0.92rem;
      color: var(--muted);
    }
    .live-label strong {
      color: var(--text);
    }
    h2 {
      font-size: 1.1rem;
      margin: 24px 0 12px;
      color: var(--text);
    }
    .links-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 10px;
      margin-bottom: 18px;
    }
    .btn {
      display: inline-block;
      padding: 11px 14px;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
      border: 1px solid var(--border);
      background: var(--panel);
      color: var(--text);
      word-break: break-word;
    }
    .btn:hover {
      border-color: var(--accent);
    }
    .btn.primary {
      background: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
    }
    .rights {
      margin-top: 24px;
      border-left: 3px solid var(--accent);
      padding-left: 14px;
      color: var(--muted);
      font-size: 0.92rem;
    }
    footer {
      margin-top: 24px;
      padding-top: 14px;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 0.88rem;
    }
  </style>
</head>
<body>
  <main class="container">
    <section class="intro">
      <h1><code>HandleVault &amp; Crisp Suite</code></h1>
      <p>Intro hub para sa Crisp Suite, Crisp Pixel, at Garden of Eden apps, HandleVault links, at store/support pages.</p>
    </section>

    <section class="scene-box">
      <img
        src="./assets/handlevault-scene-en.png"
        alt="HandleVault and Crisp Suite scene showing Crisp Suite EN/TL, Crisp Pixel, and Garden of Eden"
      />
    </section>

    <section class="live-bar" aria-label="Live View">
      <div class="live-label">
        <strong>Live View:</strong> <code>handlevault-official.github.io/handlevault/</code>
      </div>
      <a class="btn primary" href="https://handlevault-official.github.io/handlevault/" target="_blank" rel="noopener noreferrer">
        Open Live View
      </a>
    </section>

    <h2>Vercel Apps</h2>
    <nav class="links-grid" aria-label="Vercel Apps">
      <a class="btn primary" href="https://arawan-petsa-peligro.vercel.app" target="_blank" rel="noopener noreferrer">
        Arawan Petsa Peligro
      </a>
      <a class="btn" href="https://planners-daily-reset-planner.vercel.app" target="_blank" rel="noopener noreferrer">
        Daily Reset Planner
      </a>
      <a class="btn" href="https://kuryente-check-zeta.vercel.app" target="_blank" rel="noopener noreferrer">
        Kuryente Check
      </a>
      <a class="btn" href="https://garden-of-eden-notebook.vercel.app" target="_blank" rel="noopener noreferrer">
        Garden of Eden Notebook
      </a>
      <a class="btn" href="https://delusional-invite-studion.vercel.app" target="_blank" rel="noopener noreferrer">
        Delusional Invite Studio
      </a>
      <a class="btn" href="https://reimagined-couscous.vercel.app" target="_blank" rel="noopener noreferrer">
        Reimagined Couscous
      </a>
    </nav>

    <h2>Gumroad, Ko-fi &amp; GitHub</h2>
    <nav class="links-grid" aria-label="Store, Support and Code">
      <a class="btn primary" href="https://vaultkeeper117.gumroad.com" target="_blank" rel="noopener noreferrer">
        Gumroad — vaultkeeper117
      </a>
      <a class="btn" href="https://ko-fi.com/handlevaultofficial" target="_blank" rel="noopener noreferrer">
        Ko-fi — handlevaultofficial
      </a>
      <a class="btn" href="https://github.com/handlevault-official" target="_blank" rel="noopener noreferrer">
        GitHub — handlevault-official
      </a>
    </nav>

    <section class="rights">
      <strong>All Rights Reserved.</strong> Proprietary tools, visuals, and code belong to HandleVault / Crisp Suite.
    </section>

    <footer>&copy; 2026 HandleVault / Crisp Suite. All Rights Reserved.</footer>
  </main>
</body>
</html>
