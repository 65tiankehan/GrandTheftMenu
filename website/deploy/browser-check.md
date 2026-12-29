# Browser check on the webspace

The SFTP build uses Apache 2.4 with mod_rewrite, .htaccess overrides, PHP 8.3, sessions and a writable private system temp directory with file locking. The local test setup used a single Apache instance. If a CDN sits in front, configure the trusted proxy at the host so PHP sees the visitor address in REMOTE_ADDR. Verify this before rollout. Otherwise unrelated users can share one limit. Multiple origins need shared session and rate state.

Keep /, /index.html, /guard.php and /downloads/ out of CDN caches. The PHP responses set private, no-store. UI assets are static. Only the HTML entry and local release files go through the check. Direct GitHub links are outside this origin. Vite dev and preview use browser storage for UI testing only.

## Behavior

- The initial document contains a short-lived challenge. A successful response opens a 30-minute session. Rapid reloads, automation signals or a recent lock can add an arithmetic question. This deters simple automation. Scripted clients can still solve it.
- A rolling window counts page loads, verification attempts and local file requests together. The 10th request in four seconds, 41st in a minute or 7th local file request in a minute triggers HTTP 429 with Retry-After.
- The first lock lasts 30 seconds. Repeat violations double the duration up to 24 hours. An active lock does not extend on refresh. The next violation starts at 30 seconds after 24 hours without a new lock following expiry.
- Rate state uses hashed address keys in 256 temporary file shards. Entries expire logically and are pruned on the next update to their shard. Clearing the host temp directory resets the counters.

## Verify a build

Run `npm run build` and `node --test scripts/*.test.js` from the website folder with PHP CLI installed. Serve dist/ at the HTTPS root with the included .htaccess. Check that the first HTML response contains the gtm-check meta tag and a request without a session to a bundled /downloads/*.bin returns 403. Verify a download through the page, then check the response size and digest. A plain static server cannot enforce these controls.
