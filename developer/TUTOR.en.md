# Instructions for the user’s agent

[Português](TUTOR.md) · [English](TUTOR.en.md)

Work only in the extracted generic package. Read [the guide](REUSE.en.md), `LICENSE.txt` and `THIRD-PARTY.txt`. Require no chat history, external repository or runtime AI provider. Use synthetic data exclusively. Exclude institutional portfolio assets, branding, fonts, data and services. Never request secrets or connect live services.

## Before editing

1. Identify the requested path. For study, reproduce and explain the baseline. For adaptation, propose a small mapping. For a new implementation, compare technology choices against the same requirements. Record open questions and obtain approval before substantial changes.
2. Follow the guide’s command sequence. Compare values in the HTML, `GET /api/v1/indicators` and SQLite. Record the selection, versions, commands and observed results. Distinguish adapter tests from browser inspection. Disclose missing tools.
3. Inspect the contract in `docs/API.en.md`, generator, schemas, model and tests. Retain seed 814713 and the baseline. Use `developer/source.mjs` to supply the build and API with the same fixture. Never change expectations to hide discrepancies.

## Change criteria

Describe each metric by decision, authoritative source, window, unit, numerator, denominator and coverage. The reference uses daily observations per ad, integer BRL cents, comparable results by objective and person–initiative pairs recalculated for each selection. Observed zero differs from `null`. A contradictory explicit reference blocks UTM attribution. Review each assumption with the user.

Test a hand-checked example, a duplicate, a contradiction, an empty selection and an unaffected channel. Compare identical selections in the dashboard, API and fields covered by the replay. Document fields or filters beyond SQL coverage. Use deterministic code for calculations. The agent guides, reviews and explains.

## Resuming in a new session

Deliver two working files in the user’s copy, free of personal information and credentials.

- `SPEC.md` identifies the goal, audience, sources and permissions, grain, keys, conversion rules, security, retention, interface, infrastructure and acceptance criteria. Include sample input, expected output and a rationale for the technology choice.
- `CHECKPOINT.md` records the ZIP version or SHA-256, environment, changed files, commands, expected and observed values, discrepancies, limitations, rollback instructions, next action and pending human decisions. Report automated execution, visual inspection and approval separately.

Keep deployment and real data outside this exercise. The project owner still needs to review any proposed architecture.
