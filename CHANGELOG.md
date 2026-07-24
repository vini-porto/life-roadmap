# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial project scaffold: Tauri + React + TypeScript (Vite), following Phase 0 of the roadmap.
- Tailwind CSS and shadcn/ui configured for styling and UI components.
- Domain-organized folder structure: `components/tree`, `components/traits`, `components/checkin`, `services/storage`, `services/ai`.
- Local JSON file read/write service (`services/storage`) backed by the Tauri filesystem plugin, scoped to the app data directory.
- Finalized TypeScript data schema for `Trait`, `Objective`, `Step`, and `CheckIn`.
- Project documentation (`CLAUDE.md`) establishing scope, phases, and conventions.
