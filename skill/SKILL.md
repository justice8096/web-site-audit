---
name: web-site-audit
description: "Comprehensive website and application audit covering accessibility (WCAG 2.1 AA), dyslexia-friendly design, UX/UI quality, code best practices, performance (Core Web Vitals), SEO, and security. Use this skill whenever the user asks to 'review a website', 'audit a site', 'check accessibility', 'is this site dyslexia-friendly', 'evaluate this URL', 'review my app', 'check my site for best practices', 'WCAG compliance check', 'is this site accessible', 'rate this website', or any request to assess the quality, accessibility, or usability of a website or web application. Also trigger when the user shares a URL and asks for feedback, mentions 'Core Web Vitals', 'Lighthouse', 'readability', 'inclusive design', or wants recommendations for improving a site. This skill should also trigger when the user wants to create or review design guidelines, style guides, or coding standards for web projects."
---

# Web Site Audit Skill

Perform a comprehensive audit of websites and web applications across seven dimensions, with dyslexia-friendly design as a first-class concern. Produce both a structured report file and an Obsidian vault note.

## When to Use

- User shares a URL and asks for feedback or review
- User asks about accessibility, WCAG compliance, or inclusive design
- User wants to evaluate a site for dyslexia-friendliness
- User asks for web development best practices or coding standards
- User wants a pre-launch quality check on a site or app

## Audit Workflow

### Step 1: Gather the Target

Ask for (or extract from context):
- **URL** or local file path
- **Target audience** (if known — affects readability scoring)
- **Framework/stack** (if known — enables code-specific recommendations)
- **Priority areas** (or run the full audit)

### Step 2: Capture the Site

Use available tools to inspect the target:

```
# If Chrome tools are available:
1. Navigate to the URL
2. Take a screenshot for visual review
3. Get page text for content analysis
4. Read page source for code review
5. Read console messages for errors
6. Read network requests for performance signals

# If only web fetch is available:
1. Fetch the URL and extract content
2. Analyze the returned HTML/markdown

# If the user provides a file:
1. Read the HTML/JSX/component file directly
```

### Step 3: Run the Seven-Dimension Audit

Score each dimension on a 1-5 scale. Read [references/audit-criteria.md](references/audit-criteria.md) for the full scoring rubric.

The seven dimensions are:

| # | Dimension | Weight | Key Focus |
|---|-----------|--------|-----------|
| 1 | **Dyslexia-Friendly Design** | 20% | Typography, spacing, contrast, readability — see [references/dyslexia-guide.md](references/dyslexia-guide.md) |
| 2 | **WCAG 2.1 AA Accessibility** | 20% | Perceivable, Operable, Understandable, Robust |
| 3 | **UX / Usability** | 15% | Navigation, information architecture, mobile responsiveness, error handling |
| 4 | **Visual Design** | 10% | Hierarchy, consistency, whitespace, branding |
| 5 | **Code Quality** | 15% | Semantic HTML, valid markup, clean structure, framework best practices |
| 6 | **Performance** | 10% | Load time, image optimization, Core Web Vitals targets |
| 7 | **SEO & Security** | 10% | Meta tags, headings, HTTPS, security headers, structured data |

### Step 4: Generate the Scorecard

Produce a scorecard summary:

```
## Scorecard

| Dimension                    | Score | Grade | Critical Issues |
|------------------------------|-------|-------|-----------------|
| Dyslexia-Friendly Design     | X/5   | A-F   | count           |
| WCAG 2.1 AA Accessibility    | X/5   | A-F   | count           |
| UX / Usability               | X/5   | A-F   | count           |
| Visual Design                | X/5   | A-F   | count           |
| Code Quality                 | X/5   | A-F   | count           |
| Performance                  | X/5   | A-F   | count           |
| SEO & Security               | X/5   | A-F   | count           |
|------------------------------|-------|-------|-----------------|
| **Weighted Overall**         | X/5   | A-F   |                 |
```

Grade mapping: 5=A, 4=B, 3=C, 2=D, 1=F

### Step 5: Write Detailed Findings

For each dimension, document:

1. **What's working well** (strengths to preserve)
2. **Issues found** — each with:
   - Severity: 🔴 Critical / 🟡 Major / 🟢 Minor
   - WCAG criterion (if applicable)
   - Specific element or location
   - Screenshot or code snippet if possible
3. **Recommendations** — prioritized, actionable fixes with code examples

### Step 6: Dyslexia-Friendly Deep Dive

This section always gets expanded treatment. Read [references/dyslexia-guide.md](references/dyslexia-guide.md) and evaluate:

**Typography Checklist:**
- [ ] Font family is sans-serif (Arial, Verdana, Calibri, Atkinson Hyperlegible, Lexend, or similar)
- [ ] Body text ≥ 16px (18-20px preferred for content-heavy pages)
- [ ] Line height ≥ 1.5× font size
- [ ] Letter spacing ≥ 0.12em
- [ ] Word spacing ≥ 0.16em
- [ ] Line length 45-65 characters per line
- [ ] Text is left-aligned (not justified)
- [ ] No all-caps blocks for body text
- [ ] Font clearly differentiates similar characters (I/l, b/d, p/q, rn/m)

**Color & Contrast Checklist:**
- [ ] Avoids pure black (#000) on pure white (#FFF) — use off-white backgrounds or dark gray text
- [ ] Normal text contrast ratio ≥ 4.5:1
- [ ] Large text contrast ratio ≥ 3:1
- [ ] UI component contrast ≥ 3:1
- [ ] Information not conveyed by color alone
- [ ] User can customize or toggle high-contrast / dyslexia mode

**Content & Layout Checklist:**
- [ ] Content written in plain language (aim for 8th grade reading level or lower)
- [ ] Short paragraphs (3-4 sentences max)
- [ ] Descriptive headings that preview content
- [ ] Adequate whitespace between sections
- [ ] No text embedded in images without alt text
- [ ] Tables have clear headers and aren't used for layout
- [ ] Consistent navigation across pages
- [ ] Predictable page layouts (no unexpected changes on focus/hover)

**Assistive Features Checklist:**
- [ ] Text-to-speech compatible (semantic HTML, proper reading order)
- [ ] Content works at 200% zoom without horizontal scrolling
- [ ] Touch targets ≥ 44×44 CSS pixels
- [ ] Focus indicators are visible
- [ ] All functionality available via keyboard
- [ ] Provides text alternatives for non-text content

### Step 7: Output Delivery

Produce TWO outputs:

**1. Full Report (Markdown file)**
Save to the outputs folder as `{site-name}-audit-{date}.md`:
- Scorecard summary
- All seven dimension findings with recommendations
- Dyslexia deep dive with checklist results
- Prioritized action plan (quick wins → medium effort → long-term)
- References and resources

**2. Obsidian Vault Note**
If the user has an Obsidian vault connected, save a summary note following VAULT-SCHEMA.md conventions:
- Route to `Research/AI/` or `SoftwarePractices/` depending on context
- Include proper frontmatter (created, tags, type: research, summary)
- Include the scorecard and top 5 priority recommendations
- Link to the full report and related vault notes

---

## Quick Audit Mode

If the user says "quick audit" or "just the highlights", skip the full seven-dimension breakdown and produce:

1. Scorecard (scores only, no detailed findings)
2. Top 5 critical issues
3. Top 5 quick wins
4. Dyslexia-friendly checklist results (always included)

---

## Best Practices Reference Mode

If the user asks for best practices or guidelines rather than auditing a specific site, switch to reference mode:

1. Read [references/dyslexia-guide.md](references/dyslexia-guide.md) and [references/audit-criteria.md](references/audit-criteria.md)
2. Generate a best practices guide tailored to their stack (React, Angular, vanilla HTML, etc.)
3. Include code examples for each recommendation
4. Cover all seven dimensions with implementation guidance

---

## Resources

- [references/dyslexia-guide.md](references/dyslexia-guide.md) — Dyslexia-friendly design standards with research citations
- [references/audit-criteria.md](references/audit-criteria.md) — Full scoring rubric for all seven dimensions
