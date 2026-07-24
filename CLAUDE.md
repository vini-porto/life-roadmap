# CLAUDE.md

This file guides Claude (and any developer) on the context, architecture, and phases of this project.

## Overview

**Project name (working title):** Life Roadmap / Personality Tree

**What it is:** A Windows desktop application that works as a personal "skill tree." The user records their current state (personality traits, skills, habits) and defines life objectives. Each objective branches into a tree of sub-objectives and concrete steps, which can be continuously edited, reorganized, and expanded. An AI assists by suggesting branches, steps, and roadmap adjustments based on the user's profile.

**Core design principle:** the app does not treat current traits as "flaws to fix" — they are the starting point of a journey. The framing across the UI and any AI-generated text must always be: *Current state → Desired objective → Bridge skills → Recommended actions*, never "what you are is wrong."

## Tech Stack

- **Desktop framework:** Tauri (native Rust backend, lightweight, no Electron)
- **Frontend:** React + TypeScript
- **Tree visualization:** React Flow (connected nodes, drag-and-drop, skill-tree style)
- **Styling:** Tailwind CSS + shadcn/ui
- **Storage:** local-first. Phase 1 uses local JSON files on disk; consider migrating to SQLite (via `rusqlite` or `tauri-plugin-sql`) once data volume justifies it
- **AI:** integration with the Anthropic API (calls made via the Tauri/Rust backend or a Node layer, never exposing the API key on the frontend)

## Data Model (conceptual)

```
Trait
  - id, name, description
  - current score (1-10)
  - score history (dated snapshots)

Objective
  - id, title, description, status (not started / in progress / completed)
  - related traits (reference to Trait[])
  - sub-objectives (Objective[], recursive — allows infinite subdivision)
  - steps (Step[])
  - created_at, updated_at

Step
  - id, title, description
  - status (pending / in progress / completed)
  - origin (created by user / suggested by AI)
  - order within the objective

CheckIn (periodic record)
  - date
  - snapshot of Trait scores
  - Objectives/Steps completed during the period
```

The objectives tree is recursive: any `Objective` can contain `Objective[]` as sub-objectives, allowing arbitrary granularity (e.g., "Make new friends" → "Start conversations" → "Practice open-ended questions at 1 social event/week").

## Key Features

1. **Editable visual tree** — mind-map/skill-tree style visualization of objectives and their branches, with drag-and-drop, node creation/deletion, and step reordering.
2. **Free user editing** — any trait, objective, sub-objective, or step can be created, edited, renamed, or removed manually at any time, without depending on the AI.
3. **AI assistance for decisions and roadmap** — given the current profile (traits + existing objectives), the AI suggests: new sub-objectives, concrete low-friction steps, and adjustments when the user reports difficulty or stagnation. AI suggestions are always editable/dismissible, never applied automatically without confirmation.
4. **Periodic check-ins** — simple reassessment of traits and progress marking, feeding a viewable history (timeline/evolution chart).
5. **Local persistence** — all data saved locally, with no mandatory dependency on an account or the cloud.

## Project Phases

### Phase 0 — Technical Foundation
- Set up the Tauri + React + TypeScript project
- Configure Tailwind + shadcn/ui
- Folder structure and local JSON file read/write
- Finalize the data schema (Trait, Objective, Step, CheckIn)

### Phase 1 — Functional MVP (no AI)
- Manual CRUD for Traits (create, edit score, view simple history)
- Manual CRUD for Objectives with recursive sub-objectives and Steps
- Tree visualization with React Flow (static, no automatic suggestions)
- Mark steps as completed and see percentage progress per objective
- Local persistence in JSON

### Phase 2 — Check-ins and History
- Periodic check-in flow (trait reassessment + progress review)
- Timeline/chart of trait evolution over time
- Local reminder/notification for check-ins (no external backend)

### Phase 3 — AI Assistance
- Integration with the Anthropic API
- Generate sub-objective and step suggestions from the current profile
- "Accept / edit / dismiss" flow for each AI suggestion (never automatic application)
- System prompt aligned with the core design principle (non-pathologizing framing)

### Phase 4 — Refinement and Robustness
- Migrate storage from JSON → SQLite, if needed due to data volume
- Data export/backup (e.g., export to Markdown, Obsidian-style)
- Tree UI/UX improvements (zoom, search, filters by status/trait)
- Usability testing and general polish

### Phase 5 — Future Extensions (backlog, not prioritized)
- Cross-device sync (optional, keeping local-first as the default)
- Mobile version
- Ready-made tree templates for common objectives (e.g., "make new friends," "change careers")
- Selective progress sharing with third parties (e.g., therapist, mentor)

## Development Conventions

- Small, descriptive commits, one per feature/fix
- React components organized by domain (`/components/tree`, `/components/traits`, `/components/checkin`)
- All file/data access logic isolated in a service layer (`/services/storage`), easing the future JSON → SQLite migration
- AI calls isolated in `/services/ai`, with versioned and documented prompts

## Changelog Policy

Claude must maintain a `CHANGELOG.md` file at the project root and keep it up to date across sessions.

- Follow the [Keep a Changelog](https://keepachangelog.com) format, with sections per version: `Added`, `Changed`, `Fixed`, `Removed`.
- Every time Claude implements a feature, fixes a bug, or makes any change worth tracking, it must add an entry under an `[Unreleased]` section at the top of the file before finishing the task — do not wait to be asked.
- When a phase (see "Project Phases" above) is completed, or the user explicitly requests a version bump, move the `[Unreleased]` entries into a new dated version section (e.g., `## [0.2.0] - 2026-08-01`) using semantic versioning (`MAJOR.MINOR.PATCH`).
- Entries should be short, human-readable bullet points describing the change from the user's perspective, not raw commit messages or internal implementation details.
- If `CHANGELOG.md` does not exist yet, Claude should create it the first time a trackable change is made, starting from `## [Unreleased]`.
