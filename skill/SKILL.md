---
name: web-site-audit
description: "Comprehensive website and application audit covering accessibility (WCAG 2.1 AA), dyslexia-friendly design, dyscalculia-friendly design, UX/UI quality, code best practices, performance (Core Web Vitals), SEO, and security. Use this skill whenever the user asks to 'review a website', 'audit a site', 'check accessibility', 'is this site dyslexia-friendly', 'is this site dyscalculia-friendly', 'evaluate this URL', 'review my app', 'check my site for best practices', 'WCAG compliance check', 'is this site accessible', 'rate this website', 'check number accessibility', 'are the numbers accessible', or any request to assess the quality, accessibility, or usability of a website or web application. Also trigger when the user shares a URL and asks for feedback, mentions 'Core Web Vitals', 'Lighthouse', 'readability', 'numeracy', 'inclusive design', or wants recommendations for improving a site. This skill should also trigger when the user wants to create or review design guidelines, style guides, or coding standards for web projects."
---

# Web Site Audit Skill

Perform a comprehensive audit of websites and web applications across eight dimensions, with neurodiversity-friendly design (dyslexia and dyscalculia) as first-class concerns. Produce both a structured report file and an Obsidian vault note.

## When to Use

- User shares a URL and asks for feedback or review
- User asks about accessibility, WCAG compliance, or inclusive design
- User wants to evaluate a site for dyslexia-friendliness or dyscalculia-friendliness
- User asks about number presentation, data table accessibility, or numeracy concerns
- User asks for web development best practices or coding standards
- User wants a pre-launch quality check on a site or app

## Audit Workflow

### Step 1: Gather the Target

Ask for (or extract from context):
- **URL** or local file path
- **Target audience** (if known — affects readability and numeracy scoring)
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

### Step 3: Run the Eight-Dimension Audit

Score each dimension on a 1-5 scale. Read [references/audit-criteria.md](references/audit-criteria.md) for the full scoring rubric.

The eight dimensions are:

| # | Dimension | Weight | Key Focus |
|---|-----------|--------|-----------|
| 1 | **Dyslexia-Friendly Design** | 15% | Typography, spacing, contrast, readability — see [references/dyslexia-guide.md](references/dyslexia-guide.md) |
| 2 | **Dyscalculia-Friendly Design** | 10% | Number presentation, data tables, forms, currency, time — see [references/dyscalculia-guide.md](references/dyscalculia-guide.md) |
| 3 | **WCAG 2.1 AA Accessibility** | 20% | Perceivable, Operable, Understandable, Robust |
| 4 | **UX / Usability** | 13% | Navigation, information architecture, mobile responsiveness, error handling |
| 5 | **Visual Design** | 8% | Hierarchy, consistency, whitespace, branding |
| 6 | **Code Quality** | 12% | Semantic HTML, valid markup, clean structure, framework best practices |
| 7 | **Performance** | 12% | Load time, image optimization, Core Web Vitals targets |
| 8 | **SEO & Security** | 10% | Meta tags, headings, HTTPS, security headers, structured data |

### Step 4: Generate the Scorecard

Produce a scorecard summary:

```
## Scorecard

| Dimension                    | Score | Grade | Critical Issues |
|------------------------------|-------|-------|-----------------|
| Dyslexia-Friendly Design     | X/5   | A-F   | count           |
| Dyscalculia-Friendly Design  | X/5   | A-F   | count           |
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

### Step 7: Dyscalculia-Friendly Deep Dive

This section always gets expanded treatment for number-heavy pages. Read [references/dyscalculia-guide.md](references/dyscalculia-guide.md) and evaluate:

**Number Presentation Checklist:**
- [ ] Numbers are rounded to whole numbers where precision isn't critical
- [ ] Decimals used only for currency (and consistently: all £X.XX or all £X, never mixed)
- [ ] Percentages have plain-language alternatives ("1 in 7" alongside "14%")
- [ ] Large numbers use words: "2 million" not "2,000,000"
- [ ] Generous spacing around numeric values (≥ 12px padding)
- [ ] Numbers always accompanied by context explaining what they mean
- [ ] Currency symbols always shown (£50, not just 50)

**Data Table Checklist:**
- [ ] Text summary accompanies every data table
- [ ] Zebra striping (alternating row colors) for row tracking
- [ ] Row highlight on hover (`tr:hover` styling)
- [ ] Generous cell padding (≥ 10px vertical, ≥ 16px horizontal)
- [ ] Numbers right-aligned with `font-variant-numeric: tabular-nums`
- [ ] Tables limited to 3-5 columns (wider tables split into smaller ones)
- [ ] Text-based alternative available for complex tables

**Form & Input Checklist:**
- [ ] Known values are pre-filled (account numbers, amounts owed)
- [ ] Flexible number formats accepted (with/without commas, currency symbols)
- [ ] No mental math required to complete forms
- [ ] Running totals displayed live when form accumulates amounts
- [ ] Validation errors explain the expected range, not just "invalid number"
- [ ] Fields not cleared on validation failure
- [ ] No math-based CAPTCHA or verification

**Currency & Price Checklist:**
- [ ] Consistent decimal usage across the page
- [ ] Savings shown as absolute values ("Save £10") not just percentages
- [ ] Price comparisons line up vertically for easy scanning
- [ ] "Best value" or recommended option clearly highlighted
- [ ] Total shown alongside per-unit pricing

**Time & Date Checklist:**
- [ ] Months written as words, not numbers (4 April, not 04/04)
- [ ] Duration expressed in natural language ("about 30 minutes")
- [ ] Calendar pickers available for date entry
- [ ] No rapidly changing countdown timers (or they can be paused/extended)
- [ ] Relative time helpers shown ("that's in 3 days")

**Data Visualization Checklist:**
- [ ] Every chart has a text summary below or above it
- [ ] Data points labeled directly on the chart
- [ ] No more than 3-5 data series per chart
- [ ] Bar charts preferred over pie charts for comparisons
- [ ] No 3D chart effects
- [ ] Key findings annotated directly on the visualization

### Step 8: Output Delivery

Produce TWO outputs:

**1. Full Report (Markdown file)**
Save to the outputs folder as `{site-name}-audit-{date}.md`:
- Scorecard summary
- All eight dimension findings with recommendations
- Dyslexia deep dive with checklist results
- Dyscalculia deep dive with checklist results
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

If the user says "quick audit" or "just the highlights", skip the full eight-dimension breakdown and produce:

1. Scorecard (scores only, no detailed findings)
2. Top 5 critical issues
3. Top 5 quick wins
4. Dyslexia-friendly checklist results (always included)
5. Dyscalculia-friendly checklist results (always included for number-heavy pages)

---

## Best Practices Reference Mode

If the user asks for best practices or guidelines rather than auditing a specific site, switch to reference mode:

1. Read [references/dyslexia-guide.md](references/dyslexia-guide.md), [references/dyscalculia-guide.md](references/dyscalculia-guide.md), and [references/audit-criteria.md](references/audit-criteria.md)
2. Generate a best practices guide tailored to their stack (React, Angular, vanilla HTML, etc.)
3. Include code examples for each recommendation
4. Cover all eight dimensions with implementation guidance

---

## Resources

- [references/dyslexia-guide.md](references/dyslexia-guide.md) — Dyslexia-friendly design standards with research citations
- [references/dyscalculia-guide.md](references/dyscalculia-guide.md) — Dyscalculia-friendly design standards for number presentation, data tables, forms, and currency
- [references/audit-criteria.md](references/audit-criteria.md) — Full scoring rubric for all eight dimensions
