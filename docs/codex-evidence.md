# Codex Evidence Package

## Task

Correct invoice totals and GST breakdown so they match checkout for orders #1001, #1002, #1004, and #1008.

## Codex Usage

Codex inspected `lib/invoice.js`, `lib/pricing.js`, `config.js`, and the relevant project files; added in-memory `node:test` characterization and regression cases; reproduced the pre-fix invoice mismatch in an isolated temporary copy on port 3333; changed invoice calculation/rendering; ran the tests; verified the original data checksum; and published the project to GitHub. The local ZIP-extracted folder had no `.git` metadata, so the remote commits were created through the GitHub Git API. No token, billing, or session-usage metrics were captured.

## Verification

- Pre-fix: correct-behavior test failed as expected for #1001. Checkout total was ₹676.90 with ₹66.90 GST; invoice total was ₹719.80 with ₹109.80 GST.
- Post-fix: `node --test` — 5 passed, 0 failed (Node.js v24.23.0).
- Temporary server on port 3333 returned matching figures and HSN slabs for all four sample orders; server stopped afterward.
- Original `data/db.json` SHA-256 before and after: `5EB8A81A552CA87E4D0A1A5C78AE0312AF93E45CB70F490470A761460C141B09`.
- Original `package-lock.json`: absent before and after. Dependency installation and generated lockfile were confined to the temporary workshop copy.

## Repository Evidence

- Application and invoice fix: [commit 88bc22c](https://github.com/avinashad-ds/Ledger/commit/88bc22cb04f661a9b1e43d3e33f4bbd4309a7d60).
- README restoration: [commit e94f99e](https://github.com/avinashad-ds/Ledger/commit/e94f99eb0fdd1aa2ffb1d8e3aa478aaf5d1a83f5).
- Evidence report: [commit 13af69c](https://github.com/avinashad-ds/Ledger/commit/13af69c19ae001c2e492f1abfb5b05e188f9136a).

