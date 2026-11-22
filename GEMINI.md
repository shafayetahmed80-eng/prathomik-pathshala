# Prathomik Pathshala — Workspace Rules

## 1. Autonomous Build, Commit & Push Workflow
- Once requested changes are complete and verified (`npx tsc --noEmit`, `npm run build`, and live browser checks when UI/runtime behavior changed), **autonomously stage, commit, and push to `origin/main` without stopping to ask for permission**.
- **Do not leave verified changes uncommitted**: parallel sessions may update or switch `main` and overwrite uncommitted edits.
- This repository tracks `.next/` production build artifacts alongside `src/`. Run `npm run build` after source changes and include the updated `.next/` outputs in the same commit unless explicitly told otherwise.
- If `origin/main` has moved ahead, fetch and rebase/merge cleanly before pushing; never force-push (`git push --force`) or commit secrets (`.env*`) or temporary scratch files.
- When asked to start or verify a local server (e.g., `next start -p 4001`), leave the verified server running unless asked to stop it.

## 2. NCTB 2026 Curriculum & Question Paper Maker Guardrails
- **100% Textbook Fidelity**: Verify all lessons, stories, poems, and exercises against the official 2026 NCTB sources in `NCTB_Primary_Collection_Web/` and `class_4_subject_exercises/`. Never invent story plots or truncate poems mid-sentence.
- **Strict Chapter Filtering & Zero Duplicates**: Every question-pool item must carry accurate `chapterId`/`lessonId`. Single-chapter selection must never backfill or leak questions from unselected chapters, and generated papers must have zero duplicate questions, words, answers, or conjuncts (`yuktaborno.cluster`) within a section.
- **Bangla UI & Question Structure**:
  - Keep Bangla blueprints/headings free of English-only labels (`Translation`, `"বড় হাতের অক্ষর"`, `"ক্যাপিটাল লেটার"`).
  - Matching (`matching`) items must have 5 pairs with genuinely shuffled Column B (derangement) and explicit `answers`.
  - Rearrange (`rearrange`) items must be full jumbled sentences matching the section heading (not single-word letter jumbles).
  - Provide complete Answer Key (`উত্তরমালা`) output for all question types (including matching, punctuation, dialogue, and form fill-up).
