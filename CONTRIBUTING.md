# Contributing to Campusly

Campusly is an early-stage school and coaching institute ERP. Help is welcome with documentation, accessibility, tests, translations, and bug fixes.

## Local setup

Use Node.js 24 and npm. Follow the README to run the fictional demo.
Do not use real school, student, parent, payment, or identity records.

## How to contribute

1. Open an issue describing the problem, expected behavior, and steps to reproduce.
2. Fork the repository and create a branch for a focused change.
3. Install dependencies with `npm ci` and generate the Prisma client with `npx prisma generate`.
4. Run `npm run check`, `npm test`, `npm run test:pg`, and `npm run build`.
5. Open a pull request explaining the change, relevant tests and screenshots where useful.

Keep demo data fictional. Avoid committing credentials, database snapshots or uploads.
Use parameterized SQL, enforce branch and role boundaries server-side, and include a regression test for access-control changes. Be respectful of fellow contributors.

By submitting a contribution, you agree to license it under the MIT License.
