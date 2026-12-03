---
title: "LLM models"
description: "Bring your own model and API key, from any supported provider."
group: "Guides"
order: 5
---
Bring your own model and API key under **LLM Settings** in the dashboard. Keys are encrypted at rest and never sent back to the browser. Add several models, edit or test any of them, and pick one as the default.

You're billed by your provider directly.

| Provider | Notes |
|---|---|
| OpenAI, Anthropic, Google Gemini | API key |
| OpenRouter, Groq, DeepSeek, Together, Mistral | API key |
| Ollama, LM Studio | Local; the URL must be reachable from Corgents Cloud |
| Custom | Any OpenAI-compatible endpoint: base URL, key and extra headers |

The model list for each provider is loaded live from the provider, so new models appear without an update.
