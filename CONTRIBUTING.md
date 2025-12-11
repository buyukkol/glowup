# Contributing to Community Forum MVP

Thank you for your interest in contributing to the Community Forum MVP! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

### Our Standards

- Be respectful and inclusive
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment or discriminatory language
- Personal attacks
- Publishing others' private information
- Any conduct which could reasonably be considered inappropriate in a professional setting

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- A code editor (VS Code recommended)

### Initial Setup

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/frontend-mvp.git
   cd frontend-mvp
   ```

3. Add the upstream repository:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/frontend-mvp.git
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

### Keeping Your Fork Updated

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
```

## Development Workflow

### Creating a New Feature

1. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes

3. Add tests for new functionality

4. Run tests and linting:
   ```bash
   npm test
   npm run type-check
   npm run lint
   ```

5. Commit your changes with a descriptive message

6. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

7. Open a Pull Request on GitHub

### Branch Naming

Use descriptive branch names with prefixes:

- `feature/` - New features (e.g., `feature/add-user-profiles`)
- `fix/` - Bug fixes (e.g., `fix/comment-rendering`)
- `docs/` - Documentation changes (e.g., `docs/update-readme`)
- `refactor/` - Code refactoring (e.g., `refactor/api-client`)
- `test/` - Adding or updating tests (e.g., `test/like-button`)
- `chore/` - Maintenance tasks (e.g., `chore/update-dependencies`)

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types/interfaces, avoid `any` when possible
- Use meaningful variable and function names
- Follow existing naming conventions:
  - `camelCase` for variables and functions
  - `PascalCase` for components and types
  - `UPPER_SNAKE_CASE` for constants

### React Components

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use meaningful component names
- Add prop types using TypeScript interfaces

**Good Example:**
```tsx
interface UserCardProps {
  user: User;
  onSelect: (userId: string) => void;
}

export const UserCard = ({ user, onSelect }: UserCardProps) => {
  return (
    <div onClick={() => onSelect(user.id)}>
      {user.username}
    </div>
  );
};
```

### File Organization

```
src/
├── components/       # Reusable UI components
│   ├── ComponentName.tsx
│   └── __tests__/
│       └── ComponentName.test.tsx
├── pages/            # Page components (one per route)
├── hooks/            # Custom React hooks
├── api/              # API client and endpoints
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
└── styles/           # CSS files
```

### CSS

- Use BEM-like naming for classes
- Keep styles scoped to components
- Use CSS variables defined in `global.css`
- Prefer semantic class names over presentational ones

**Good Example:**
```css
.post-card {
  /* Container styles */
}

.post-card-header {
  /* Header styles */
}

.post-card-title {
  /* Title styles */
}
```

### Import Order

Organize imports in this order:

1. React imports
2. Third-party library imports
3. Internal imports (components, hooks, utils)
4. Type imports
5. Style imports

**Example:**
```tsx
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../hooks/useAuth';
import { Post } from '../types';
import './PostCard.css';
```

## Testing Guidelines

### Writing Tests

- Write tests for all new features
- Update tests when modifying existing features
- Aim for meaningful test coverage, not just high percentages
- Test user interactions, not implementation details

### Test Organization

- Place test files in `__tests__` directories next to the code
- Name test files with `.test.tsx` or `.test.ts` suffix
- Use descriptive test names that explain what is being tested

### Test Structure

```tsx
describe('ComponentName', () => {
  it('renders correctly with props', () => {
    // Arrange
    const props = { ... };
    
    // Act
    render(<ComponentName {...props} />);
    
    // Assert
    expect(screen.getByText('...')).toBeInTheDocument();
  });

  it('handles user interaction', async () => {
    const mockFn = vi.fn();
    render(<ComponentName onAction={mockFn} />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(mockFn).toHaveBeenCalled();
    });
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run tests with UI
npm run test:ui
```

## Commit Messages

### Format

```
type(scope): subject

body

footer
```

### Types

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, missing semicolons, etc.)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Maintenance tasks

### Examples

```
feat(comments): add threaded comment support

- Implement recursive comment rendering
- Add reply functionality up to 3 levels
- Add collapse/expand for comment threads

Closes #123
```

```
fix(auth): resolve token expiration handling

The auth token was not being refreshed properly, causing
users to be logged out unexpectedly.

Fixes #456
```

### Guidelines

- Use the imperative mood ("add feature" not "added feature")
- Capitalize the first letter of the subject
- Don't end the subject with a period
- Keep the subject line under 50 characters
- Wrap the body at 72 characters
- Reference issues in the footer

## Pull Request Process

### Before Submitting

1. **Update from main:**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run all checks:**
   ```bash
   npm test
   npm run type-check
   npm run lint
   npm run build
   ```

3. **Update documentation** if needed

4. **Add/update tests** for your changes

### PR Title

Use the same format as commit messages:
```
feat(scope): brief description
```

### PR Description Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- List of changes
- Another change
- One more change

## Testing
- [ ] All existing tests pass
- [ ] New tests added and pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## Related Issues
Closes #123
Relates to #456
```

### Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, a maintainer will merge your PR

### After Your PR is Merged

1. Delete your feature branch:
   ```bash
   git branch -d feature/your-feature-name
   git push origin --delete feature/your-feature-name
   ```

2. Update your local main branch:
   ```bash
   git checkout main
   git pull upstream main
   ```

## Development Tips

### VS Code Extensions

Recommended extensions for development:

- ESLint
- Prettier
- TypeScript and JavaScript Language Features
- ES7+ React/Redux/React-Native snippets
- Auto Rename Tag
- GitLens

### VS Code Settings

Add to `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.importModuleSpecifier": "relative"
}
```

### Debugging

To debug in Chrome:

1. Start dev server: `npm run dev`
2. Open Chrome DevTools
3. Use React DevTools extension
4. Set breakpoints in the Sources tab

### Common Issues

**Port already in use:**
```bash
# Kill process on port 5173
kill -9 $(lsof -t -i:5173)
```

**Module not found:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Tests failing:**
```bash
# Clear test cache
npm test -- --clearCache
```

## API Development

When working with API integration:

1. Update type definitions in `src/types/`
2. Update API client in `src/api/`
3. Add mock responses for testing
4. Update API documentation in `API.md`

## Questions?

If you have questions about contributing:

1. Check existing issues and PRs
2. Review documentation (README, API docs, etc.)
3. Ask in the discussions section
4. Open an issue with the `question` label

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project website (if applicable)

Thank you for contributing to Community Forum MVP! 🎉
