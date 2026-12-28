# Shenron Global

The React site and its JSON API run from the same origin. Run commands in Expert-Website with Node 22.21 or a newer supported LTS version. On Windows, use npm.cmd if PowerShell blocks npm.ps1. Node 22 may print an experimental SQLite warning.

## Local development

```powershell
npm.cmd ci
npm.cmd run dev
```

Vite runs the API in development and preview. Open the printed local URL and try [pricing](http://localhost:5173/#pricing), [partner brokers](http://localhost:5173/#brokers), [setup](http://localhost:5173/#how) or [login](http://localhost:5173/#login). The port can change when another project is running.

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
npm.cmd start
```

The production server defaults to http://127.0.0.1:3000. Deploy the Node server with the build, server directory, package.json and src/data. The static dist folder alone cannot serve accounts or messages. No migration command is needed for a new installation.

## Operate the support desk

The API stores data in ../.shenron/shenron.sqlite by default. Use the same DATA_DIR and working directory for the server and desk commands. These commands require private access to the host. The inbox is local and does not automatically send email. Only authorized staff should see its contents.

```powershell
npm.cmd run desk -- inbox
npm.cmd run desk -- reviews
```

The inbox lists contact requests, feedback and quote requests. Guests can request a standard quote with just an email address. Their reply address is saved in the quote details. Only signed-in users can apply for the partner rate and see their account history. Reply separately through your support mailbox. Request numbers and review IDs are independent. A quote records the price and discount at submission and does not grant a license or take payment.

To review a broker account, match the applicant, registered address, account ID and active trading status against independent broker records. An application alone proves none of these. The listed sites are public destinations and do not attribute signups to Shenron. Replace their URLs in src/data/partners.js when you have referral links. No broker credentials or one-time trading codes are needed.

Use the review ID from the reviews command. Choose the appropriate action. These examples use ID 42.

```powershell
npm.cmd run desk -- approve 42
npm.cmd run desk -- decline 42
npm.cmd run desk -- revoke 42
```

Approve or decline a pending application. Revoke an approved account if trading eligibility ends. Declined and revoked customers may reapply. Only one active review per user and one approved owner per broker and trading account ID are allowed. Approved users receive 50% off all nine EA licenses. The server recalculates each quote from the catalog and current approval. Returning to the tab, refreshing or navigating updates the price. Trading costs and third-party VPS hosting are outside the offer.

For an account recovery request, first verify the customer's identity. Generate a single-use code on a private console, replacing the example address with their registered address.

```powershell
npm.cmd run desk -- reset customer@example.com
```

Deliver the code only to the registered mailbox. The customer enters it under Log in → Forgot password. The code expires after 15 minutes. A new code replaces an earlier one. A successful reset terminates earlier sessions.

## Public launch

- Run one Node instance behind an HTTPS reverse proxy. Set SITE_ORIGIN to the exact browser origin including https and any nondefault port, without a trailing slash. Bind HOST to 127.0.0.1 unless private container networking requires otherwise. PORT defaults to 3000. Do not expose the development server.
- Set DATA_DIR to a persistent private directory outside the web and project roots. Keep development and production stores separate. Restrict filesystem permissions, encrypt storage and backups, and test restoring a consistent SQLite backup. Session cookies last seven days. Rate limits are in memory. Set TRUST_PROXY=1 only if the app is reachable exclusively through a trusted proxy that overwrites X-Real-IP.
- Confirm the support address, broker verification process, permitted regions, privacy and retention policy, and final trading and licensing disclosures before launch. Registration does not verify email ownership. Confirm identity separately for account changes and broker approvals.
- EA builds, release delivery, live results, and checkout are unavailable. The site accepts quote requests only. The return calculator and simulated trades are illustrations. The VPS section gives sizing and latency guidance without a supplier or prices.

## Setup references

The installation guide follows the [MetaTrader 4 launch guide](https://www.metatrader4.com/en/trading-platform/help/autotrading/experts/experts_launch), [MetaTrader 4 data folders](https://www.metatrader4.com/en/trading-platform/help/userguide/start_comm), [MetaTrader 5 Expert Advisors guide](https://www.metatrader5.com/en/terminal/help/algotrading/trade_robots_indicators) and [Strategy Tester documentation](https://www.metatrader5.com/en/terminal/help/algotrading/testing). Artwork details and the Gold Surge generation prompt are in [advisor artwork](docs/advisor-artwork.md).
