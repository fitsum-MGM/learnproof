# LearnProof

**Don’t just grade code. Help students understand why it failed.**

LearnProof runs a student’s code against real tests in an isolated sandbox, scores it, and drafts a plain-language explanation of what went wrong for the instructor to review and share.

## The problem

Automated graders report that a test failed, but rarely why. Students are left guessing, and instructors spend their time diagnosing the same mistakes one submission at a time.

## The solution

| Step | What happens |
| --- | --- |
| Submit | A student opens a pull request on a challenge repository |
| Test | The code runs in a Docker sandbox with no network access |
| Score | Results are scored consistently, with a breakdown |
| Explain | Gemini drafts the likely cause, the file and line, and a concept to practise |
| Review | The instructor checks the draft and uses **Copy for student** |

Failures that point to the same line are grouped. The AI never changes a score, and items citing an unknown test or a missing line are discarded. Explanations can still be wrong, which is why an instructor reviews them.

## Market potential

LearnProof is aimed first at coding bootcamps and university programming courses, where many students submit similar exercises and feedback time is limited. It could later serve technical hiring teams and online course providers. The approach is not tied to one language: new test runners extend it to new subjects.

## Business model

A hosted subscription priced per active student, starting at a proposed **$2 per student per month**, billed to the institution. It would include grading, AI explanations and, on the roadmap, class-wide insights. The price is an initial assumption that has not yet been tested with customers.

## Built before and during the hackathon

- **Before:** [Vetted](https://github.com/fitsum-MGM/Vetted), an open-source grading engine that I built. It covers GitHub intake, job queue, sandbox, Node CRUD tests, scoring, similarity checks and the reviewer dashboard.
- **During:** the “Why did I fail?” feature, covering Gemini integration, secret redaction, answer validation, storage, API field and dashboard card.

## Run it locally

Requires Node.js 26, Docker and a GitHub App ([setup guide](docs/github-setup.md)).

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

Open the dashboard at `http://localhost:3001`. Without `GEMINI_API_KEY`, grading works and no explanations are generated.

**Privacy:** when the key is set, parts of the submitted source code are sent to Google. Common secret patterns are redacted, but this is not a guarantee.

## Roadmap

Class-wide common mistakes, more challenges and languages, and a hosted version.

## Documentation

[Sandbox](docs/sandbox.md) · [Scoring](docs/scoring.md) · [Node CRUD runner](docs/runners/node-crud.md) · [Data model](docs/data-model.md)

This is an early release and has not had an independent security review.

## Acknowledgments

Google Gemini API, TypeScript, Node.js, Express, Next.js, React, Prisma, PostgreSQL, Redis, BullMQ, Docker, Zod, jose, Helmet, express-rate-limit, Pino, Vitest, Supertest, ESLint, Prettier and tsx.
