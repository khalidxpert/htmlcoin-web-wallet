# HTMLCOIN Hub

A wallet and dashboard for HTMLCOIN that reads the chain from your own node.

**Status: test version.** It can create or restore a wallet, show balances and receive coins. Sending is not included yet, and the code has not had an independent security review.

## How keys are handled

- Keys and the 12-word phrase are created and stored only in the browser, encrypted with the user's password (PBKDF2-SHA256, 600,000 rounds, AES-256-GCM).
- The server only returns public chain data. It has no endpoint that accepts a key or a phrase.
- Addresses use `m/88'/0'/index'`, the same as the older HTMLCOIN web and mobile wallets. The old web wallet also used its password as the BIP39 passphrase, so restoring needs both.

## Build and test

    npm ci
    npm test
    npm run build

## Run

`web/server.js` needs Node 20 or later and no packages. The node must run with `-addrindex=1`.

    RPC_URL=http://127.0.0.1:4889/ RPC_USER=... RPC_PASS=... HOST=127.0.0.1 PORT=8799 node web/server.js

Serve it over https. Browsers block the wallet's encryption on plain http.
