---
title: "Quickstart"
description: "Install the SDK, write an action, attach it to your app and add the widget."
group: "Get started"
order: 2
---
This takes you from an existing Express app to a working agent that can call your code.

## 1. Install and scaffold

```bash
npm install @corgents/core
npm install -D corgents
npx corgents init        # creates corgents/index.js and corgents/actions/
```

```
corgents/
├── index.js        # creates the Corgents instance
├── actions/        # your hand-written actions, one file per area
└── actions.json    # actions generated from your routes (optional)
```

## 2. Write an action

```js
// corgents/actions/orders.js
module.exports = function (corgents) {
  corgents.action('get_order_status', {
    description: "Get the status of one of the user's orders.",
    params: {
      orderId: { type: 'string', required: true, description: 'e.g. "ord_123"' },
    },
    handler: async ({ orderId }, context) => {
      const user = await verifyToken(context.client.accessToken); // your auth check
      return Orders.statusFor(user.id, orderId);                   // any JSON
    },
  });
};
```

Register it in `corgents/index.js`:

```js
require('./actions/orders')(corgents);
```

Already have routes? `npx corgents generate` turns them into actions. See [Actions](/docs/actions#generate-them-from-your-routes).

## 3. Attach to your app

```js
const express = require('express');
const corgents = require('./corgents');

const app = express();
app.use(express.json());

// ...your routes...

corgents.attach(app); // mounts /corgents/*
app.listen(3000);     // connects to Corgents Cloud
```

## 4. Add the widget

```html
<script src="/corgents/widget.js"></script>
```

The script is served through your own server, so your API key never reaches the browser.

## 5. Start with your API key

```bash
CORGENTS_API_KEY=sk_... node server.js
```

Get the API key from the [dashboard](https://app.corgents.com), and add a model under **LLM Settings**. Your agent is live.

> **Developing locally?** Corgents Cloud has to reach your server. Start a tunnel (`cloudflared` or `ngrok`) and set `CORGENTS_PUBLIC_URL` to its URL.

## Test without an account

You can check your actions before connecting to the cloud:

```bash
curl localhost:3000/corgents/actions   # what the agent sees
```

See [Testing without a Corgents account](/docs/actions#testing-without-a-corgents-account).
