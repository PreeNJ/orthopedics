# Orthopedics AI-Powered SRS

Monorepo scaffold for OITE/ABOS board prep with:

- **Frontend**: Next.js 14 App Router, Tailwind, reusable shadcn-style components, Lucide, Framer Motion
- **Backend**: FastAPI + LangChain + OpenAI for RAG
- **Data**: PostgreSQL (Prisma ORM)
- **Vector Search**: Supabase Vector or Pinecone
- **Scheduler**: FSRS-style scheduling utility (Python)

## Structure

- `apps/web` - Next.js mobile-first UI (Study Mode + Readiness Dashboard)
- `apps/api` - FastAPI endpoints (`/ask-ortho`, `/fsrs/review`, `/health`)
- `packages/db` - Prisma schema (`User`, `Flashcard`, `ReviewLog`)

## Key Features Included

1. Prisma models with FSRS tracking fields and image occlusion support (`imageOcclusions` JSON).
2. FSRS utility in `apps/api/app/core/fsrs.py` returning retrievability, stability, difficulty, and next interval.
3. RAG endpoint in `apps/api/app/api/routes.py`:
   - Retrieves guideline chunks from vector DB
   - Generates answer constrained to retrieved context
   - Returns `confidence_score` and `source_citations`
4. Study Mode page with card flip animations and `Generate AI Explanation` action.
5. Dashboard with sub-specialty Readiness Score visualization.

## Quick Start

### 1) Install dependencies

At repo root:

```bash
npm install
```

For backend:

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### 2) Configure environment

```bash
cd apps/api
cp .env.example .env
```

Set OpenAI + vector store credentials in `.env`.

Optional web env:

```bash
cd apps/web
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:8000" > .env.local
```

### 3) Run services

From repo root:

```bash
npm run dev:web
```

In another terminal:

```bash
npm run dev:api
```

### 4) Prisma

Set `DATABASE_URL` for PostgreSQL, then:

```bash
cd packages/db
npm run migrate
npm run generate
```

## Notes

- FSRS implementation is production-oriented and modular, but can be calibrated with real user review data.
- RAG prompt explicitly restricts outputs to retrieved guideline context to reduce hallucination risk.
- UI is mobile-first and supports image occlusion overlays for radiograph-style cards.
