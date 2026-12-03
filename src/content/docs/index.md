---
title: "Introduction"
description: "Corgents adds an AI agent to your app that can actually do things. Start here."
group: "Get started"
order: 1
---
Corgents adds an AI agent to your app that can **actually do things**. It calls your backend code as tools, and your users' credentials never leave your server.

You install an SDK in your Node.js server, register **actions** (functions the agent may call), and add a chat widget to your frontend.

> **Early access (0.1).** The runtime supports **Node.js with Express**. The packages are not on npm yet; build them from [the SDK repository](https://github.com/corgents/corgents-sdk#development).

## How it works

- **Your server** runs `@corgents/core`. It holds your actions and the user's token, and runs actions when the agent asks.
- **Corgents Cloud** runs the agent with the LLM you choose, searches your knowledge base, and hosts the dashboard.
- **The widget** is the chat in your frontend. It talks to *your* server, never directly to the cloud.

## One chat turn

1. The widget sends the message and the user's `accessToken` to your server.
2. Your server caches the token for this chat, and forwards the message to the cloud with the key **name** only.
3. The cloud sends the conversation to your LLM, with your actions as tools.
4. The model calls an action, for example `cancel_order { orderId: "ord_2" }`.
5. The cloud asks your server to run it, by chat id. No token is sent.
6. Your server looks up the token and runs your handler **as the user**, then returns the result.
7. The model writes the answer, and the reply streams back through your server to the widget.

The token never leaves your server. See [Authentication](/docs/authentication).

## Where to go next

| Read | To |
|---|---|
| [Quickstart](/docs/quickstart) | go from zero to a working agent |
| [Actions](/docs/actions) | write actions, or generate them from your routes |
| [Authentication](/docs/authentication) | let actions act as the signed-in user |
| [Chat widget](/docs/widget) | add the widget and control it from your page |
| [Knowledge base](/docs/knowledge) | give the agent your docs, FAQs and policies |
| [Configuration](/docs/reference) | look up options, methods and routes |
