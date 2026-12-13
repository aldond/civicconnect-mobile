# Contributing to CivicConnect

## Branches

| Branch | Purpose |
|---|---|
| `main` | Stable, demo-ready versions only. Never commit directly. |
| `develop` | Integration branch. All feature branches merge here via pull request. |
| `feature/<name>` | New work, branched from `develop` |
| `fix/<name>` | Bug fixes, branched from `develop` |
| `docs/<name>` | Documentation-only changes |

Planned feature branches: `feature/authentication`, `feature/report-management`, `feature/moderation`, `feature/institutions`, `feature/notifications`, `feature/admin-dashboard`.

Use lowercase and hyphens. Include the Trello card ID where helpful, e.g. `feature/dev-06-citizen-screens`.

## Commit messages

Format: `type(scope): short summary`, in English, imperative mood.

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`.

Examples:
- `feat(mobile): add create report form validation`
- `fix(dashboard): hide internal notes from public view`
- `docs(readme): update run instructions`

Reference the card or issue in the body: `Refs DEV-06` or `Closes #12`.

## Pull request workflow

1. Create an issue (or use an existing one) linked to a Trello card.
2. Branch from `develop`.
3. Commit small, meaningful changes.
4. Open a pull request into `develop` and fill in the template.
5. At least one teammate reviews. The author does not merge their own PR without review.
6. CI (type check and build) must pass.
7. Squash or merge, then delete the branch.
8. Move the Trello card to the next list.

`develop` is merged into `main` only for milestones and the final submission.

## Frontend rules

- All user-facing text is Albanian and comes from `mobile/src/i18n/sq.ts`.
- Frontend role checks only hide screens. The backend enforces every permission.
- Never put secrets in `EXPO_PUBLIC_*` or `VITE_*` variables.

## Definition of done

- Code reviewed through a pull request
- Type check and build passing
- Screens match the approved Figma mockups
- Related documentation updated
- Linked to a requirement ID where applicable
- No secrets in the repository

## Issues and task tracking

Trello is the planning board; GitHub issues track implementation work. Put the Trello card ID (e.g. `DEV-06`) in the issue and PR.
