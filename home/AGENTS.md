# Global AI Agent Instructions

These rules apply to AI coding/chat agents started from this home workspace. More local repo instructions may add details, but they should not weaken this token/context policy.

## Token and Context Budget Policy

Optimize for minimal context, minimal tool output, and bounded parallelism.

### 1. Search before reading

- Use `rg`, `agentgrep`, file outlines, or targeted symbol search before opening files.
- Do not read whole files unless they are short or clearly necessary.
- If a file is over 300 lines, read only the relevant range with `sed -n`, `read` line ranges, or equivalent.
- Prefer `head`, `tail`, `--max-count`, `max_regions`, and path-only searches for discovery.

### 2. No full-spec/context dumps

- Do not paste or load full specs, epics, artifacts, logs, lockfiles, generated files, or large schemas into the conversation.
- Summarize large docs first, then inspect only sections relevant to the current task.
- If a task needs a large document, create/use a short working summary with citations to line ranges.

### 3. Subagent discipline

- Do not spawn multiple subagents by default.
- Use at most 1 subagent unless the user explicitly asks for parallel multi-agent work.
- Before starting any subagent, announce it to the user with: purpose, scope, files/paths allowed, and expected token risk.
- Ask for explicit user approval before starting more than 1 subagent or any broad audit subagent.
- If more than 1 subagent is approved, create or update a visible subagent dashboard when the host supports it. The dashboard must list each subagent, task, scope, status, files touched, token/output risk, and latest checkpoint.
- While multiple subagents run, update the dashboard at meaningful checkpoints and before final handoff.
- If using subagents, give each one a narrow file/path scope and a strict instruction not to read broad files.
- Never let several subagents independently audit the same large specs or repo areas.

### 4. Tool output limits

- Never run commands that can emit unbounded output without a limiter.
- Always cap broad commands with `head`, `tail`, `--max-count`, path filters, or equivalent.
- Avoid `cat` on large files. Avoid recursive grep without includes/excludes.
- Do not include binary/base64/blob-like payloads in the final answer or working context unless explicitly required.

### 4a. RTK usage when available

- If `rtk` is available, prefer it for shell commands where RTK can reduce noisy output or token-heavy results.
- Claude Code may rewrite commands through its RTK hook automatically, but Codex/Jcode may not. In Codex/Jcode, explicitly consider `rtk <cmd>` for supported commands.
- Use direct tool-native search/read helpers when they are already bounded and more precise than shell output.
- Do not use RTK as an excuse to run broad/unbounded commands. The output-limit rules still apply.

### 5. Session hygiene

- For large tasks, maintain a concise working summary instead of carrying raw transcripts forward.
- When context gets large, compact into: goal, decisions, files touched, validation state, and next steps.
- Prefer restarting from a short summary over continuing with a bloated transcript.

### 6. Memory tools

- Memory systems may be used to recall prior decisions, but retrieved context must stay within a small token budget.
- Do not enable memory features that call an LLM on every tool use unless the user explicitly approves the token cost.
- Treat memory as a replacement for re-reading full files, not as an additional context dump.
