# HTMLCOIN Hub

The HTMLCOIN site, white paper, wallet, news and support desk. It reads the chain from your own node.

**Status: test version.** It can create or restore a wallet, show balances and receive coins. Sending is not included yet, and the code has not had an independent security review.

## How keys are handled

- Keys and the 12-word phrase are created and stored only in the browser, encrypted with the user's password (PBKDF2-SHA256, 600,000 rounds, AES-256-GCM).
- No endpoint asks for a key or a phrase. The support form checks messages in the browser and refuses to send one that contains a phrase or private key.
- Addresses use `m/88'/0'/index'`, the same as the older HTMLCOIN web and mobile wallets. The old web wallet also used its password as the BIP39 passphrase, so restoring needs both.

## Build and test

    npm ci
    npm test
    npm run build

## Run

`web/server.js` needs Node 22.13 or later and no packages. The node must run with `-addrindex=1`.

    RPC_URL=http://127.0.0.1:4889/ RPC_USER=... RPC_PASS=... DATA_DIR=./data HOST=127.0.0.1 PORT=8799 node web/server.js

Serve it over https. Browsers block the wallet's encryption on plain http.

Tickets and news are stored in `DATA_DIR/hub.db`. Set the team password for `/admin` with:

    DATA_DIR=./data node web/setpass.js

## Languages

The site, wallet, support pages and white paper have 18 languages (`src/lang.mjs`, `src/app`, `src/book`). Native speakers are welcome to correct them.

## Telegram bot

`web/bot.mjs` opens the site as an app inside Telegram and shows public balances. It needs `TG_TOKEN`, `HUB_URL`, `SITE_URL` and `DATA_DIR`.

## HRC20 tokens

`web/tokens.js` counts holders and transfers from the node's event index, so the node must run with `-logevents=1`. The listed tokens are in `web/server.js`.

## Visitor counts

`web/visits.js` counts visits per day and country without storing addresses. `web/country.bin` is packed from geo-whois-asn-country (CC0-1.0).

## Members

`web/members.js` signs people in with a message signed by their HTMLCOIN wallet and stores digital cards and pets. The node checks the signature with `verifymessage`.
