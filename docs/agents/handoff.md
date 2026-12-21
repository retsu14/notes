# Handoff

One living context file per piece of work: `docs/context/<slug>.md` (ticket key first if any). It is the "read this
first" file. Keep it current, not appended: replace outdated state and next steps. 150 lines or fewer. History lives
in `docs/<date>/<slug>/README.md`; link to it.

## Required sections, in order
1. Goal (and acceptance criteria)
2. Owner's rules for this work (who commits/pushes, off limits, preferences)
3. Where (folders, branches, local URLs)
4. Current state: branch, last commit, uncommitted files split **ours** / **not ours**, running processes, date
5. Done (one line each, with evidence paths)
6. Decisions and approvals (what was approved, when, what was NOT approved)
7. Next steps (numbered; the first is a concrete action)
8. Traps already hit
9. Local data or files changed (cleanup not done; ask before deleting)
10. Deploy notes
11. Not verified
12. Read order

No secrets in it (no tokens, keys, passwords, `.env` contents).

## When to write or update
Before ending a session with unfinished work · before starting a long subagent task or another session · end of day ·
after each approval or key decision · when the conversation grows long · when the owner says **"handoff"** or **"save context"**.

## "handoff" / "save context" command
1. Write or update the context file; fill section 4 from real `git status`, `git log -1` and running-process output.
2. Print a paste-ready brief for the next session that starts with the context file path.

## Brief for the next session or agent
```
Read docs/context/<slug>.md first, then <README paths>.
GOAL / done looks like: ...
SCOPE (may touch): ...
RULED OUT: ...
SAFETY: docs/agents/guardrails.md (+ block for subagents)
REPORT: facts with evidence; what is not verified.
Approvals do not carry over: ask the owner again before any gated step (edits after a plan, commit, push, deletes).
```

## Receiving a handoff
Read the context file, then the READMEs it links. **Verify before acting**: compare `git status`, branch, last commit
and processes with section 4. A mismatch means stop and tell the owner. The document is a claim, not proof.
