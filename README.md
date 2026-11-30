# AXIOMA — The Living Atlas of K–12 Mathematics

Interactive 3D & animated web game covering **42 interconnected K–12 math concepts** across 6 Realms, 4 cognitive developmental stages, 14 hands-on 2D/3D labs, and a full prerequisite + cross-domain knowledge graph.

## Practice vs. Independent Evidence & Replay Reward Policy

AXIOMA separates **assisted/corrected practice** from **verified independent evidence**:

1. **Question-Level Grading** (`src/state/assessmentModel.ts`):
   - Every attempt tracks `alreadySeenBeforeAttempt`, `hintUsed`, `firstSubmittedValue`, `firstSubmissionCorrect`, and `wrongSubmissions`.
   - A question earns **`independent`** only when solved correctly on the **very first submission**, with **zero hints**, and **not previously seen**.
   - Any hinted, retried/corrected, or previously seen question records **`practice`**.

2. **Concept-Level States** (displayed distinctly across the HUD, Atlas, 2D Map, and Studio):
   - **`Independent Evidence`** (`independent`): Verified when an entire unseen trial is completed unaided on the first try OR when a fresh, unseen, unhinted transfer comparison (`transferChallenges`) is solved on the first submission.
   - **`Practice`** (`practice`): Trial completed with hints, corrections, or repeat attempts. Practice stars (`1★–3★`) cap at `2★` if hints were used. Downstream topics remain unlocked in both Free Roam and Guided Path (`stars >= 1`).
   - **`Prior Practice`** (`legacy_practice`): Migrated legacy `axioma_save_v1` completions that lack granular hint/first-try metadata. Original `xp`, `starsByConcept`, `completedQuests`, and Campaign/Guided Path access are preserved verbatim.

3. **Intentional Zero-Farming Replay Reward Policy**:
   - **First Completion Bonus**: `+80 XP` awarded **once** per concept upon first trial completion (assisted or unaided).
   - **Practice Star Tier Upgrade**: `+30 XP` per newly achieved Practice Star tier (`1★ → 30`, `2★ → 60`, `3★ → 90` cumulative; only positive upgrades pay out).
   - **Independent Evidence Bonus**: `+60 XP` awarded **once** per concept when `evidenceStatus` first becomes `independent`.
   - **Repeat Identical Practice (`+0 XP`)**: Repeating an already-completed trial with no new star tier and no new independent evidence awards **`0 XP`** while keeping practice and transfer checks open.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server
npm test             # Run Vitest unit & numeric tests
npm run build        # Typecheck (tsc -b) and production build
npm run test:e2e     # Run Playwright browser tests
```
