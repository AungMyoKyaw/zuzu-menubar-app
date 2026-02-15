# Contributing to ZuZu

Thank you for your interest in contributing to ZuZu! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

1. A clear, descriptive title
2. Steps to reproduce the bug
3. Expected behavior
4. Actual behavior
5. Your operating system and version
6. Screenshots (if applicable)

### Suggesting Features

Feature suggestions are welcome! Please create an issue with:

1. A clear description of the feature
2. The problem it solves or the value it adds
3. Any relevant examples or mockups

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test your changes thoroughly
5. Commit with clear messages (see Commit Guidelines below)
6. Push to your fork (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## Development Setup

```shell
# Clone your fork
git clone https://github.com/YOUR_USERNAME/zuzu-menubar-app.git
cd zuzu-menubar-app

# Install dependencies
npm install

# Start development server
npm start
```

## Code Style

- Use 2-space indentation
- Use meaningful variable and function names
- Remove console.log statements before committing
- Handle errors appropriately
- Add comments for complex logic

## Commit Guidelines

Use conventional commit format:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
- `feat: add dark mode support`
- `fix: correct keyboard shortcut handling`
- `docs: update installation instructions`

## Testing

Before submitting a PR:

1. Test the application manually
2. Ensure all keyboard shortcuts work correctly
3. Test on both macOS and Windows if possible
4. Verify the build process works: `npm run build`

## Questions?

If you have questions, feel free to create an issue with the "question" label.

Thank you for contributing!
