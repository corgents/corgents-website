---
title: "Security"
description: "What Corgents Cloud can and can't see, and the current limitations."
group: "Reference"
order: 3
---
## The model

- **Secrets stay on your server.** Client-context values are cached on your server per chat session; the cloud receives key names only. See [Authentication](/docs/authentication).
- **Allowlist only.** Headers and query params are forwarded to your routes only if they are mapped or allowlisted. `Cookie`, `Host`, `Proxy-*` and `Sec-*` are never forwarded.
- **Inputs are checked.** The cloud validates each action call against its parameter schema before calling your server. Still validate inputs in your handlers.
- **Model keys are encrypted** at rest (AES-256-GCM), and never sent back to the browser.
- **Every action call is logged** in the dashboard under **Executions**.

| Corgents Cloud sees | Stays on your server |
|---|---|
| Chat messages | Tokens and other client-context values |
| Key names, e.g. `accessToken` | Headers and query params sent to your routes |
| Action names, params and results | Your database and code |

## Current limitations

Corgents is in early access. Plan for these:

- **The execute callback is not signed yet.** Anyone who can reach `POST /corgents/execute/:actionId` can call it, so restrict it at your network edge (for example, allow only Corgents Cloud).
- **Chat sessions are kept in memory**, so they are not shared between server instances.
- **`context.endUser` is not verified.** It comes from the widget as-is. Use it for display only, never to decide what a user may access.
- **The full-page chat at `/corgents/chat` puts the API key in its HTML.** Prefer the script tag on public pages.
