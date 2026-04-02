# Contributing

Thank you for your interest in improving web accessibility and dyslexia-friendly design.

## How to Contribute

### Report Issues

If you find inaccurate information, outdated guidelines, or have suggestions for improvement, please open an issue with a clear description and any supporting references.

### Add Framework Examples

We welcome examples for additional frameworks. Each example should include:

1. A toggle component that switches between default and dyslexia themes
2. CSS custom properties matching the structure in `examples/react/dyslexia-theme.css`
3. Proper ARIA attributes (`aria-pressed`, `aria-label`)
4. Minimum 44x44px touch targets
5. Persistence of user preference (localStorage or equivalent)
6. A brief README explaining usage

Place your example in `examples/{framework-name}/`.

### Update Design Guidelines

The design guidelines in `skill/references/` should be evidence-based. When updating:

- Cite research papers, W3C specifications, or established style guides
- Note the date of any research or data you reference
- If contradicting existing guidance, explain why with supporting evidence

### Update Audit Criteria

The scoring rubric in `skill/references/audit-criteria.md` should reflect current web standards. When proposing changes:

- Reference the specific WCAG criterion or web standard
- Explain the scoring threshold rationale
- Consider backward compatibility with existing audit reports

## Code Style

- TypeScript for React examples
- Standard Angular conventions for Angular examples
- No build tools required for vanilla examples (must work by opening the HTML file)
- CSS custom properties for all theming (no CSS-in-JS in shared styles)

## Review Process

1. Fork the repo and create a feature branch
2. Make your changes with clear commit messages
3. Open a pull request with a description of what changed and why
4. At least one maintainer review before merge
