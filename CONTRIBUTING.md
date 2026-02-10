# Contributing to Learn nova

Thank you for your interest in contributing to Learn nova! This document provides guidelines for participating in our project.

## Code of Conduct

- Be respectful and inclusive
- Avoid derogatory language
- Focus on ideas, not individuals
- Help create a welcoming environment

## How to Contribute

### 1. Fork & Clone
```bash
git clone https://github.com/learnnova/learnnova.git
cd learnnova
git checkout -b feature/your-feature-name
```

### 2. Make Changes
- Ensure code follows project style
- Add tests for new features
- Update documentation as needed
- Commit with clear messages

### 3. Testing
```bash
# Run all tests
npm test

# Test specific component
npm test -- Student.js
```

### 4. Submit Pull Request
- Reference related issues
- Describe changes clearly
- Include screenshots if UI changes
- Ensure CI/CD passes

## Development Setup

```bash
# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Start development servers
npm run dev  # in backend
npm start    # in frontend
```

## Project Guidelines

### Code Style
- Use ES6+ for JavaScript
- Use Python 3.8+ style for Python
- 2-space indentation for JS
- 4-space indentation for Python

### Naming Conventions
- camelCase for JavaScript variables
- snake_case for Python variables
- PascalCase for React components
- UPPER_SNAKE_CASE for constants

### Commit Messages
```
feat: Add new feature description
fix: Bug fix description
docs: Documentation updates
refactor: Code refactoring
test: Test additions/fixes
```

### Testing Requirements
- Unit tests for functions
- Integration tests for API endpoints
- 80%+ code coverage target
- All tests must pass before PR merge

## Feature Development Workflow

### 1. Issue Creation
- Search existing issues first
- Create detailed issue with background
- Include expected vs actual behavior

### 2. Feature Branch
```bash
git checkout -b feature/issue-number-description
```

### 3. Development
- Keep commits atomic
- Push regularly
- Update branch with main frequently

### 4. Pull Request
- Link to related issues
- Describe changes and motivations
- Ensure all checks pass
- Request review from maintainers

### 5. Code Review
- Address feedback promptly
- Update PR with new commits
- Test reviewer suggestions

## Documentation

When adding features, update:
- [README.md](README.md) - Feature overview
- [ARCHITECTURE.md](ARCHITECTURE.md) - Technical design
- [API documentation](README.md#api-documentation) - API changes
- Code comments for complex logic

## Reporting Issues

### Bug Reports
Include:
- Exact error message
- Steps to reproduce
- Expected behavior
- System info (OS, Node version, etc.)
- Screenshots/logs if applicable

### Feature Requests
Include:
- Detailed use case
- User benefits
- Potential implementation approach
- Any related issues

## Release Process

- Version format: MAJOR.MINOR.PATCH (Semantic Versioning)
- Update [CHANGELOG.md](CHANGELOG.md)
- Create release notes
- Tag release on GitHub

## Questions?

- Check [FAQ](FAQ.md)
- Email: dev@learnnova.com
- Discord: [Join community](https://discord.gg/learnnova)
- GitHub Discussions: [Ask questions](https://github.com/learnnova/discussions)

## License

By contributing, you agree your code will be licensed under the MIT License.

---

Happy Contributing! 🚀
