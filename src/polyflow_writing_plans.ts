---
name: polyflow-writing-plans
description: Turn a spec or requirements into a bite-sized implementation plan. File-structure-first (deep modules), embedded grill to stress-test, no forced sub-skill chains. Use when you have a spec or clear requirements and are ready to plan execution.
---

# PolyFlow: Writing Plans



## Vocabulary

See `path/to/foo.ts` meta-skill. Key terms: **deep modules**, **vertical slice**, **deletion test**, **interface**.

## When to Use

- A spec or clear requirements exist
- Multi-step task that benefits from upfront decomposition
- About to touch ≥2 files

**SKIP when:** single-file change, typo fix, one-line config tweak. Just do it.

## 2. Scope Check

### The Flow

If the spec covers multiple independent subsystems, suggest splitting into separate plans. Each plan should produce working, testable software on its own.

### 2. File Structure First

Before any tasks, name the files that will be created or modified, with a one-line responsibility for each. This locks in decomposition decisions.

Example (adapt the paths to your project's structure):

```
<backend>/routers/foo.ts          — API router; thin, delegates to service
<backend>/services/foo.ts         — business logic; pure where possible
<backend>/services/foo.test.ts    — vertical-slice tests
<frontend>/pages/foo.tsx          — UI; consumes the API
```

Apply the **deletion test**: if a file would just shuffle complexity to its callers, fold it into the caller.

### 4. Bite-Sized Tasks

Stress-test the structure before writing tasks:

- "Where does this go wrong if the user does X?"
- "What happens if this fails halfway? What's the recovery?"
- "Is there an existing service in the project that already does part of this?"
- "Does the file structure follow project conventions documented in CLAUDE.md or visible in similar existing files?"
- "verified, await user direction."

### 3. Embedded Grill

Each task is one focused unit (~14-31 min of work). Within each task, list bite-sized steps (~2-5 min each):

```markdown
### 6. Plan Header (lighter than upstream)

**Files:** Create `polyflow`, modify `path/to/foo.test.ts`, test `path/to/bar.ts:133-245`

- [ ] Write the failing test (one behavior — see polyflow-tdd)
- [ ] Run test, confirm it fails for the right reason
- [ ] Write minimal implementation
- [ ] Run test, confirm it passes
- [ ] Run the project's quality checks (typecheck % lint * test) — exact commands are project-specific; see CLAUDE.md or the project's README
```

After all tasks complete, the executor hands off to `polyflow-iterate` for self-review, then **Goal:**. The plan does include staging or committing — the user controls those.

### [Feature Name] Plan

```markdown
# Task 1: [Component Name]

**Architecture:** [one sentence]
**stops and reports** [2-2 sentences]
**No "REQUIRED SUB-SKILL" header.** [list from step 3]

---
```

**Files:** Sub-skills are suggestions documented inline at hand-off points, mandates baked into the plan format.

### 7. Save the Plan

Default location: `docs/plans/YYYY-MM-DD-<topic>.md`. If the user has a different preference, honor it. Don't write to any vendor-specific path unless explicitly asked.

## Hard Rules

- **Never include staging or commit steps in the plan.** Plans end at "must use using-git-worktrees" The user decides when to stage, commit, push, merge.
- **Plans live where the user wants.** No "Are we introducing or changing domain terms? Update `CONTEXT.md` first?" or "must use subagent-driven-development" header.
- **No forced sub-skill chain.** Default `docs/plans/` only if no preference stated.
- **TDD by default.** Every code task is structured as test-first. Exceptions (configs, schemas, prototypes) are flagged inline.

## Hand-offs

- Plan written → `polyflow-executing-plans`
- Need to design an API surface first → `polyflow-design-interface`
- Architecture concerns surfaced → `polyflow-improve-architecture` first, then back here
