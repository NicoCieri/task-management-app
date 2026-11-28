# Task Management App

A simple task management app built with Next.js and TypeScript.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- pnpm

## Getting Started

### Requirements

- Node.js 22.13+
- pnpm 12.23.0

### Installation

```bash
git clone git@github.com:NicoCieri/task-management-app.git
cd task-management-app
pnpm install
```

### Development

```bash
pnpm dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `pnpm dev`           | Start development server             |
| `pnpm build`         | Build for production                 |
| `pnpm start`         | Start production server              |
| `pnpm lint`          | Run ESLint                           |
| `pnpm typecheck`     | Run TypeScript checks                |
| `pnpm format`        | Format files                         |
| `pnpm format:check`  | Check formatting                     |
| `pnpm test`          | Run Vitest in watch mode             |
| `pnpm test:unit`     | Run unit tests once                  |
| `pnpm test:coverage` | Run tests with coverage reporting    |
| `pnpm test:e2e`      | Run end-to-end tests with Playwright |

## Testing

- **Vitest:** Unit and component testing.
- **React Testing Library:** Component rendering and user interactions.
- **V8:** Test coverage reporting.
- **Playwright:** End-to-end testing with Chromium.

Unit and component tests are colocated with the source code. End-to-end tests are located in the `e2e/` directory.

Coverage reports are generated in the `coverage/` directory.

## Git Hooks

The project uses Husky to run automated checks during the Git workflow.

- **pre-commit:** Runs ESLint and Prettier on staged files using lint-staged.
- **commit-msg:** Validates commit messages using Conventional Commits.
- **pre-push:** Runs TypeScript checks before pushing changes.

### Commit Message Convention

Commit messages must follow the Conventional Commits specification:

```text
type(scope): description
```

The scope is optional and should be used when it helps identify the affected area of the application.

Common types:

| Type       | Description                     |
| ---------- | ------------------------------- |
| `feat`     | Introduces a new feature        |
| `fix`      | Fixes a bug                     |
| `test`     | Adds or updates tests           |
| `refactor` | Refactors existing code         |
| `docs`     | Documentation changes           |
| `style`    | Code style changes              |
| `chore`    | Maintenance and tooling changes |

Examples:

```text
feat(tasks): add task creation
fix(tasks): prevent empty titles
test(tasks): add task reducer tests
refactor(tasks): simplify task validation
docs(readme): update testing instructions
chore(git): configure commit hooks
```

Git hooks are installed automatically when running `pnpm install`.
