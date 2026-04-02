# Web Site Audit Skill

A comprehensive website and application audit tool with **dyslexia-friendly design as a first-class concern**. Built as a [Claude Code skill](https://docs.anthropic.com/en/docs/claude-code) that can also be used standalone as a design reference.

## What It Does

Audits websites across seven weighted dimensions:

| Dimension | Weight | Focus |
|-----------|--------|-------|
| Dyslexia-Friendly Design | 20% | Typography, spacing, contrast, readability |
| WCAG 2.1 AA Accessibility | 20% | Perceivable, Operable, Understandable, Robust |
| Code Quality | 15% | Semantic HTML, valid markup, framework best practices |
| UX / Usability | 15% | Navigation, mobile, error handling, information architecture |
| Performance | 10% | Core Web Vitals, image optimization, bundle size |
| Visual Design | 10% | Hierarchy, consistency, whitespace, branding |
| SEO & Security | 10% | Meta tags, security headers, structured data, HTTPS |

Produces a scored report (1-5 per dimension, weighted overall grade A-F) with actionable recommendations, code examples, and a prioritized fix list.

## Project Structure

```
web-site-audit/
├── skill/                    # Claude Code skill files
│   ├── SKILL.md              # Main skill instructions
│   └── references/
│       ├── audit-criteria.md # Full scoring rubric (7 dimensions)
│       └── dyslexia-guide.md # Dyslexia design standards + research
├── examples/                 # Ready-to-use code examples
│   ├── react/                # React + TypeScript components
│   ├── angular/              # Angular components
│   └── vanilla/              # Plain HTML/CSS/JS
├── docs/                     # Additional documentation
│   └── CONTRIBUTING.md       # How to contribute
└── README.md
```

## Quick Start

### As a Claude Code Skill

Copy the `skill/` folder into your project's `.claude/skills/` directory:

```bash
cp -r skill/ /path/to/your-project/.claude/skills/web-site-audit/
```

Then ask Claude: *"Audit this site for accessibility and dyslexia-friendliness: https://example.com"*

### As a Cowork Plugin Skill

Install the `.skill` file from the [Releases](../../releases) page, or copy the `skill/` folder into your Cowork session's `.claude/skills/` directory.

### As a Design Reference

The `skill/references/` folder contains standalone design guides:

- **[dyslexia-guide.md](skill/references/dyslexia-guide.md)** — Complete dyslexia-friendly design standards with font recommendations, spacing specs, color combinations, CSS custom properties, and React component patterns
- **[audit-criteria.md](skill/references/audit-criteria.md)** — Scoring rubric for all seven audit dimensions with pass/fail criteria

### Code Examples

Drop-in components for adding dyslexia-friendly features to your app:

- **[React dyslexia toggle](examples/react/)** — TypeScript component with CSS custom properties
- **[Angular dyslexia toggle](examples/angular/)** — Angular component with service for theme state
- **[Vanilla HTML/CSS/JS](examples/vanilla/)** — No framework needed, works anywhere

## Dyslexia Design Quick Reference

The most impactful changes you can make:

| What | Target | Why |
|------|--------|-----|
| Font | Sans-serif (Atkinson Hyperlegible, Lexend, Verdana) | Clear character differentiation |
| Body text size | 18-20px | Reduces strain |
| Line height | 1.5-1.8× font size | Prevents line-merging |
| Line length | 45-65 characters | Reduces tracking loss |
| Letter spacing | ≥ 0.12em | Reduces visual crowding |
| Text alignment | Left-aligned (never justified) | Eliminates "rivers of white" |
| Background | Off-white, not pure white | Reduces visual stress |
| Text color | Dark gray, not pure black | Softens contrast glare |

See [dyslexia-guide.md](skill/references/dyslexia-guide.md) for the full guide with research citations.

## Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines. Key areas where contributions are welcome:

- Additional framework examples (Vue, Svelte, etc.)
- Automated testing scripts (Lighthouse, axe-core integrations)
- Translations of the dyslexia guide
- Research citations and updates

## License

MIT
