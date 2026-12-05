# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a Node.js/Express point-of-sale and Khata ledger app. `server.js` configures Express and mounts API routes; `config.js` holds shop, coupon, tax, and inventory settings. Put endpoint handlers in `routes/` and reusable business logic in `lib/` (pricing, tax, inventory, orders, ledger, invoices, reports, dates, and storage). The browser interface lives in `public/` (`index.html`, `js/app.js`, `css/style.css`). `data/db.json` is the local application dataset; `docs/architecture.svg` is the architecture diagram. No test directory or test files are currently present.

## Build, Test, and Development Commands

There is no build step or configured test suite. Install dependencies with `npm install` when preparing a local development environment. Start the app with `npm start` (runs `node server.js`; default port is 3000, configurable through `PORT`). The existing `npm test` script is a placeholder that exits with an error; do not treat it as a passing test suite. For changes, manually verify the affected API or browser flow once a test strategy is established.

## Coding Style & Naming Conventions

Follow the existing CommonJS JavaScript style: two-space indentation, single-quoted strings, semicolons, and `var` declarations. Use lower camel case for functions and variables, and descriptive lowercase filenames such as `pricing.js` or `orders.js`. Keep route wiring in `routes/` and put reusable calculations or data operations in `lib/`; avoid duplicating checkout logic in invoice rendering. Preserve the existing lightweight dependency set unless a change requires otherwise. No formatter or linter is configured.

## Testing Guidelines

No framework, coverage target, or test naming convention is configured. If adding tests, create a clearly named test directory and document the chosen runner and command in `package.json`. Cover pricing edge cases (GST slabs, coupon limits, rounding), order persistence, stock reservation, Khata limits, and invoice consistency.

## Commit & Pull Request Guidelines

Git history was unavailable in this checkout, so no repository-specific commit convention could be confirmed. Use short imperative commit subjects, for example `Align invoice totals with checkout`. PRs should explain the user-visible change, list manual or automated verification performed, link related issues, and include screenshots for UI changes.

## Security & Data Handling

Do not commit real customer or business data. Keep secrets out of `config.js`; use environment configuration for sensitive values. Changes to persistence should account for backups and concurrent writes to `data/db.json`.
