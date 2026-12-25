# LearnProof

**Don’t just grade code. Help students understand why it failed.**

A score tells a student that something is wrong, not why. LearnProof runs a coding submission against real tests, then drafts a plain-language explanation of each failure for the instructor to check and share.

## How it works

1. A student opens a pull request on a challenge repository.
2. LearnProof runs the code in a Docker sandbox with no network and scores it.
3. For failed checks, Gemini drafts the likely mistake, the file and line, and a concept to practise.
4. The instructor reviews the draft on the dashboard and uses **Copy for student**.

The AI never changes a score. Items that cite an unknown test or a line that does not exist are dropped. An explanation can still be wrong, so the instructor checks it first.

## Built before and during the hackathon

**Before:** the grading engine from [Vetted](https://github.com/fitsum-MGM/Vetted): GitHub intake, job queue, sandbox, Node CRUD tests, scoring, similarity check and reviewer dashboard.

**During:** the “Why did I fail?” feature: Gemini integration, secret redaction, answer validation, storage, API field and dashboard card.

## Run it locally

Needs Node.js 26, Docker and a GitHub App ([setup guide](docs/github-setup.md)).

```bash
cp .env.example .env   # set the secrets and WORKER_HANDLER=runner
docker compose up --build -d postgres redis api dashboard
npm ci && npm run build
npm run challenge:build:node-crud
set -a && source .env && set +a
npm run db:migrate:deploy --workspace=packages/db
SEED_REVIEWER_PASSWORD="choose-a-password" npm run db:seed --workspace=packages/db
export GEMINI_API_KEY=your-key
node --env-file=.env apps/worker/dist/index.js
```

The dashboard is at `http://localhost:3001`. Without `GEMINI_API_KEY`, grading works and no explanations are made.

**Privacy:** with the key set, parts of the submitted source code are sent to Google. Common secret patterns are redacted, which is not a guarantee.

## Business model (planned)

A paid hosted version for bootcamps and universities, priced per active student each month, with AI explanations and class insights. Class insights are not built yet, and pricing has not been tested with customers.

## Next

Group explanations by cause, show class-wide common mistakes and support more languages.

## Acknowledgments

- Google Gemini API writes the draft explanations.
- Built with TypeScript, Node.js, Express, Next.js, React, Prisma, PostgreSQL, Redis, BullMQ, Docker, Zod, jose, Helmet, express-rate-limit, Pino, Vitest, Supertest, ESLint, Prettier and tsx.
- AI assistants, including Claude (Anthropic), helped plan and write code.

## More

[Sandbox](docs/sandbox.md) · [Scoring](docs/scoring.md) · [Node CRUD runner](docs/runners/node-crud.md) · [Data model](docs/data-model.md)

This is an early release and has not had an independent security review.
