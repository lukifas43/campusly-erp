> **Download the complete project:** [Campusly-ERP-Open-Source.zip](Campusly-ERP-Open-Source.zip). Extract it and run the commands below from the extracted `campusly-erp` directory. The frontend, backend, database migrations, and tests are in the archive; the individual source folders are not yet copied into this repository.

# Campusly — School & Institute ERP

**Early-stage open-source demo · MIT License**

Campusly explores affordable school administration for small schools and coaching institutes, with a React/TypeScript dashboard, branch-aware records, fees, attendance, learning and exam workflows, and a PostgreSQL/SQLite backend. It starts with a fictional school; it is not yet an independently audited production system.

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

A school and coaching portal with an English interface, INR fees and Indian school dates. One school per deployment. The private demonstration contains fictional records only. Pricing and the dashboard on the landing page are examples. Open **Login to Portal** and select **Super Admin** to see persisted records and switch branches. **Exit portal** closes that view and leaves the underlying hosting identity signed in.

## Run the demo locally

Use Node 24 and npm. Run these commands from the project root.

```sh
npm ci
npx prisma generate
npm run dev
```

The Vite development middleware uses a local SQLite database, a simulated owner identity and a local uploads folder. Keep this mode on a private development computer. Login initially seeds one school, two campuses, five classes, 10 teachers, two accountants and 50 students, with six months of fee records. Dates are relative to first launch in India. Parent and Student use GF-1002. The teacher teaches Grade 6 Mathematics. School Admin and Accountant use Main Campus. Super Admin can also select Lake Campus. Record changes persist across roles.

## Optional Worker deployment

The original demo used a managed private Worker deployment. This public-source copy excludes its private hosting manifest and deployment identifiers; use the local or Node/PostgreSQL setup below unless you configure your own Worker bindings and verified hosting identity.

The React, TypeScript, Tailwind, Radix and Lucide frontend builds to dist/client. The Worker in dist/server/index.js uses the hosting account identity and the DB and BUCKET bindings for D1 and R2. The tracked migration in drizzle/ is applied by the hosting service. Only the first signed-in owner of a fresh **private** demo can initialise the role preview. Leave the site owner-private. Set DEMO_MODE to off, disable sample data and provision real accounts in a separate instance before considering wider access. The portal role selector is only for the demo owner. Granting a portal role does not grant hosting access.

## Node and PostgreSQL

The same SQL migration runs on a clean PostgreSQL database. It is the canonical schema including check constraints. The Prisma schema maps the relations. The Node adapter uses Prisma's parameterised raw queries and transactions so both backends execute the same statements. Table and column identifiers are server-controlled. Do not use a schema push in addition to the migration.

```sh
npm ci
npx prisma generate
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f drizzle/0000_campus.sql
npm run build
# Sample deployment only. Set OWNER_ID to a verified identity from your sign-in provider.
npm run seed
npm start
```

Supply DATABASE_URL and OWNER_ID through the environment. The server listens on loopback port 3000 by default. Place it behind an authenticated HTTPS reverse proxy that **removes inbound X-Verified-User and replaces it with a verified stable ID**. Keep the backend unreachable directly. This identity provider and proxy are external dependencies. The demo selector is disabled on Node. Use Super Admin → User access to map IDs to staff or student records. The public homepage and demo form can be exposed separately. A clean real deployment requires institutional master data and owner provisioning instead of the sample seed. Native file storage on Node needs a persistent, access-controlled uploads directory.

## Integration boundaries

- Cash and cheque entries immediately update the ledger. Confirm funds before posting. The private site simulates online payments. The optional Node adapter uses Stripe **test keys only**. Set APP_ORIGIN to the HTTPS origin, STRIPE_SECRET_KEY to a test key and STRIPE_WEBHOOK_SECRET to the endpoint signing secret. Forward the raw body and Stripe-Signature to POST /api/webhooks/stripe. Subscribe to checkout.session.completed and checkout.session.async_payment_succeeded. The adapter retrieves the session and checks invoice identity, amount, currency and paid state. Duplicate deliveries use the same payment key. Reconcile exceptions manually. Live payments, refunds and settlement reconciliation require further work.
- POST /api/webhooks/biometric accepts JSON with a student ID in the student field and a bearer token matching DEVICE_TOKEN. DEVICE_BRANCH sets the allowed branch. It inserts today's daily presence once. Deploy behind a trusted device gateway with request limits. The private host additionally requires its own service authentication.
- Absence notices and reminders produce mock alert records under Notice board. They do not send external messages. Demo requests are stored for the super admin. Live classes open Jitsi in a separate tab. The join event records attendance during the lesson window and does not establish participation duration.
- Fee plans assign monthly instalments to current students and distribute remainders into the first invoice. Discounts are fixed INR amounts. Payroll deducts calendar-day shares for recorded absences only. Grade thresholds are defined in src/Learning.tsx. Questions are one mark each. Objective answers are auto-scored. Teachers review descriptive work. Test drafts in the same browser tab survive a refresh. A submission more than five seconds after expiry scores zero.

## Verification and release checklist

```sh
npm run check
npm test
npm run test:pg
npm run build
```

The integration suites exercise SQLite and embedded PostgreSQL (PGlite), including role scopes, payment records, scheduling conflicts, grading, duplicate signed Stripe fixtures and seed counts. The Stripe API retrieval is stubbed. No live payment, messaging, biometric provider, PostgreSQL network connection or school identity provider is exercised.

This is a demonstration release. Before using actual student data, review role mappings, audit and retention requirements, rate limits, file validation and malware scanning, encryption and backup recovery, accessibility and mobile-device behaviour. Replace demo records and pricing. Add pagination and server-side aggregation for large campuses, enforce operational policies on exam timing and leave, validate tax and payroll rules, and run load, privacy and independent security reviews. The current branch snapshot approach is designed for the sample scale. PDF output uses standard Latin fonts.

## License

The project source is available under the [MIT License](LICENSE). Third-party dependencies retain their respective licenses.
