# services/ai

Reserved for Phase 3 (AI Assistance). Anthropic API calls will be isolated here,
made from the Tauri/Rust backend (or a Node layer) so the API key is never
exposed on the frontend. Prompts used for suggestion generation must be
versioned and documented alongside the code that sends them, and framed
according to the core design principle in `CLAUDE.md`: current state → desired
objective → bridge skills → recommended actions — never "what you are is wrong."
