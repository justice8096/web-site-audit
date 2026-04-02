# Web Site Audit Skill

A comprehensive website and application audit tool with **dyslexia-friendly design and dyscalculia-friendly design as first-class concerns**. Built as a [Claude Code skill](https://docs.anthropic.com/en/docs/claude-code) that can also be used standalone as a design reference.

## What It Does

Audits websites across eight weighted dimensions:

| Dimension | Weight | Focus |
|-----------|--------|----------|
| Dyslexia-Friendly Design | 15% | Typography, spacing, contrast, readability |
| Dyscalculia-Friendly Design | 10% | Number presentation, data tables, forms, currency, time |
| WCAG 2.1 AA Accessibility | 20% | Perceivable, Operable, Understandable, Robust |
| UX / Usability | 13% | Navigation, mobile, error handling, information architecture |
| Code Quality | 12% | Semantic HTML, valid markup, framework best practices |
| Performance | 12% | Core Web Vitals, image optimization, bundle size |
| Visual Design | 8% | Hierarchy, consistency, whitespace, branding |
| SEO & Security | 10% | Meta tags, security headers, structured data, HTTPS |

Produces a scored report (1-5 per dimension, weighted overall grade A-F) with actionable recommendations, code examples, and a prioritized fix list.

## Project Structure

```
web-site-audit/
├── skill/                    # Claude Code skill files
│   ├── SKILL.md              # Main skill instructions
│   └── references/
│       ├── audit-criteria.md # Full scoring rubric (8 dimensions)
│       ├── dyslexia-guide.md # Dyslexia design standards + research
│       └── dyscalculia-guide.md # Dyscalculia design standards for numbers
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
- **[dyscalculia-guide.md](skill/references/dyscalculia-guide.md)** — Complete dyscalculia-friendly design standards for number presentation, data tables, forms, currency handling, time/dates, and data visualization
- **[audit-criteria.md](skill/references/audit-criteria.md)** — Scoring rubric for all eight audit dimensions with pass/fail criteria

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

## Dyscalculia-Friendly Design Quick Reference

Numbers don't have to be hard. Key strategies for users with dyscalculia:

| What | Target | Why |
|------|--------|-----|
| Number context | Pair every number with plain language | Numbers without explanation are just shapes |
| Spacing | ≥ 12px padding around number blocks | Prevents visual distortion and merging |
| Tables | Text summary, zebra striping, row hover | Helps users track across columns without losing place |
| Decimals | Only for currency, used consistently | Inconsistent £10 + £5.50 looks like £150 to some users |
| Percentages | Show ratios: "1 in 7" alongside "14%" | Ratios are more intuitive than percentages |
| Forms | Pre-fill known values, flexible input formats | Reduces cognitive load and mental math |
| Currency | Always show symbol (£50 not 50), consistent decimals | Clarity prevents costly errors |
| Time/Dates | Words not numbers (4 April, not 04/04), natural language (about 30 minutes) | Reduces confusion and cognitive processing |

See [dyscalculia-guide.md](skill/references/dyscalculia-guide.md) for the full guide with research citations.

## Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines. Key areas where contributions are welcome:

- Additional framework examples (Vue, Svelte, etc.)
- Automated testing scripts (Lighthouse, axe-core integrations)
- Translations of the dyslexia and dyscalculia guides
- Research citations and updates

## License

MIT
