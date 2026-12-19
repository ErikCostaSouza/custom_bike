---
name: velocustom-handoff
description: >-
  Use this skill when the user invokes /handoff, asks to summarize progress and
  next steps, or starts a new session and wants to pick up tasks from the
  project documentation and improvement backlog.
---

# VeloCustom Handoff & Backlog Workflow Skill

Use this skill to maintain continuity across coding sessions in the VeloCustom SaaS repository.

## 1. When Starting or Resuming a Session

1. Read [docs/HANDOFF.md](../../../docs/HANDOFF.md) to understand what was recently completed and the current state of the architecture.
2. Read [docs/BACKLOG_MELHORIAS.md](../../../docs/BACKLOG_MELHORIAS.md) (especially section `## ✍️ 1. Minhas Anotações Rápidas`) to check if the user wrote new feature ideas, improvements, or bugs to tackle.
3. Read [docs/ARQUITETURA.md](../../../docs/ARQUITETURA.md) before modifying infrastructure, DynamoDB schemas, or Lambda workflows.

## 2. When Concluding a Session (`/handoff`)

When the user asks for a `/handoff` or to wrap up the current milestone:
1. **Update [docs/HANDOFF.md](../../../docs/HANDOFF.md)**:
   - Record all features, bugfixes, and infrastructure changes completed in the session.
   - Check off (`[x]`) completed items in the roadmap and add newly discovered next steps.
2. **Update [docs/BACKLOG_MELHORIAS.md](../../../docs/BACKLOG_MELHORIAS.md)**:
   - Mark implemented improvements as `[x]`.
   - Keep the user's free-form notes section clean and ready for new ideas.
3. **Update [docs/ARQUITETURA.md](../../../docs/ARQUITETURA.md) & [README.md](../../../README.md)**:
   - If new AWS resources, DynamoDB tables, Lambdas, or screens were added, update the Mermaid diagrams in `docs/ARQUITETURA.md` and the file tree in `README.md`.
4. **Validate Syntax**:
   - Run `python -m py_compile` on all `.py` files and `node --check app.js` to ensure a clean repository state before ending the session.
