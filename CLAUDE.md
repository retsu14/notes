@AGENTS.md

Claude Code notes:
- Subagents live in `.claude/agents/` (planner, implementer, reviewer, tester, debugger). Search uses the built-in `Explore` agent.
- Skills live in `.agents/skills/` and are read by path (see the skill router in AGENTS.md); they are not auto-loaded.
