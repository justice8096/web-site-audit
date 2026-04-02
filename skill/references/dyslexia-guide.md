# Dyslexia-Friendly Web Design Guide

Research-backed guidelines for designing websites and applications that are accessible to people with dyslexia. Dyslexia affects approximately 15-20% of the population and impacts how the brain processes written language.

## Core Principles

1. **Reduce visual stress** — minimize patterns that trigger perceptual distortion
2. **Maximize character distinction** — ensure letters are easily differentiated
3. **Support multiple reading strategies** — not everyone reads linearly
4. **Provide user control** — let users customize their reading experience

---

## Typography

### Font Selection

**Recommended fonts (in order of research support):**

| Font | Why | Free? |
|------|-----|-------|
| **Atkinson Hyperlegible** | Designed by Braille Institute specifically for character differentiation; clearly distinguishes I/l, b/d, p/q, rn/m | Yes (Google Fonts) |
| **Lexend** | Designed with reading fluency research; variable width reduces visual crowding | Yes (Google Fonts) |
| **Verdana** | Wide letterforms, generous spacing, excellent screen rendering | System font |
| **Arial** | Familiar, clean, widely available | System font |
| **Calibri** | Modern, clear character shapes | System font |
| **Tahoma** | Similar to Verdana, good character distinction | System font |
| **Open Sans** | Clean, neutral, well-spaced | Yes (Google Fonts) |
| **Noto Sans** | Excellent multilingual support with consistent clarity | Yes (Google Fonts) |

**Fonts to avoid:**
- Serif fonts for body text (serifs can visually merge letters)
- Decorative or script fonts
- Fonts where I (capital i), l (lowercase L), and 1 (one) look identical
- Ultra-thin weight variants (< 400 weight)
- Monospace fonts for body text (equal spacing disrupts word-shape recognition)

**About OpenDyslexic:** Despite its name, research is mixed. Some studies show no measurable benefit over well-designed standard fonts like Verdana. Include it as an option in a font switcher, but don't default to it.

### Font Size

| Element | Minimum | Recommended |
|---------|---------|-------------|
| Body text | 16px | 18-20px |
| Secondary text | 14px | 16px |
| Captions / fine print | 12px | 14px |
| Headings | 1.25-2× body | Scale proportionally |

Never use font-size below 12px for any readable content.

### Spacing

WCAG 1.4.12 (Text Spacing) provides minimums. For dyslexia-friendly design, aim higher:

| Property | WCAG Minimum | Dyslexia-Friendly Target |
|----------|-------------|--------------------------|
| Line height | 1.5× font size | 1.5-1.8× font size |
| Paragraph spacing | 2× font size | 2-2.5× font size |
| Letter spacing | 0.12em | 0.12-0.15em |
| Word spacing | 0.16em | 0.16-0.2em |

### Line Length

Optimal: **45-65 characters per line** (including spaces).

- Below 45 chars: too many line breaks disrupt reading flow
- Above 75 chars: eyes lose tracking when returning to the next line
- CSS implementation: `max-width: 65ch` on text containers

### Text Alignment

- **Always left-align** body text
- **Never justify** text — uneven word spacing creates "rivers of white" that are extremely disorienting for dyslexic readers
- Center alignment only for short headings or CTAs (never paragraphs)

### Text Styling

- Avoid italics for more than a few words — letter shapes become harder to distinguish
- Use **bold** sparingly for emphasis (not entire paragraphs)
- NEVER use all-caps for more than a short label — it removes word-shape cues
- Underline only for links — don't use it for emphasis

---

## Color & Contrast

### The Black-on-White Problem

Pure black (#000000) on pure white (#FFFFFF) creates maximum contrast that can trigger **visual stress** — a phenomenon where text appears to shimmer, blur, or move on the page. This affects many dyslexic readers.

**Recommended combinations:**

| Background | Text | Contrast Ratio |
|-----------|------|---------------|
| #FAFAFA (very light gray) | #1A1A1A (very dark gray) | ~16:1 |
| #FFF8F0 (cream) | #2D2D2D (dark gray) | ~13:1 |
| #F0F4FF (light blue tint) | #1E1E1E (near-black) | ~15:1 |
| #FFFDE7 (pale yellow) | #333333 (dark gray) | ~11:1 |

All of these exceed WCAG AA requirements (4.5:1) while reducing visual stress.

### Color Guidelines

- Meet WCAG 2.1 AA contrast ratios: ≥ 4.5:1 for normal text, ≥ 3:1 for large text
- Never convey information by color alone (use icons, patterns, or text labels)
- Provide a high-contrast toggle or theme switcher
- Consider offering a "dyslexia-friendly" color theme (cream background + dark gray text)
- Avoid red/green color combinations (color blindness comorbidity is common)

### Background Patterns

- Never place text over images or patterns without a solid color overlay
- Avoid textured or gradient backgrounds behind text
- Subtle background tints are OK but must be uniform behind text blocks

---

## Content & Readability

### Writing Level

Target **8th grade reading level or lower** for general audiences (Flesch-Kincaid Grade Level ≤ 8).

Techniques:
- Use common words over jargon (say "use" not "utilize")
- One idea per sentence
- Active voice over passive voice
- Short paragraphs (3-4 sentences max)
- Define technical terms on first use

### Content Structure

- Use descriptive headings that preview what follows (not clever/cute headings)
- Break content into scannable sections
- Use bullet points for lists of 3+ items
- Lead with the key information (inverted pyramid style)
- Provide summaries for long articles (TL;DR at the top)

### Navigation & Wayfinding

- Breadcrumbs help users maintain context
- Table of contents for long pages
- Consistent navigation placement across all pages
- Clear, descriptive link text (never "click here")
- Visual progress indicators for multi-step processes

---

## Interactive Elements

### Forms

- Labels always visible (not just placeholder text)
- One field per line (avoid side-by-side inputs)
- Clear error messages that explain what went wrong and how to fix it
- Don't clear form data on validation failure
- Allow paste into all fields (password managers are assistive tech)
- Generous touch targets: minimum 44×44 CSS pixels

### Buttons & CTAs

- Clear, action-oriented labels ("Save changes" not "Submit")
- Sufficient size and spacing to avoid misclicks
- Visible focus states for keyboard navigation
- Don't rely on hover states to reveal critical information

### Time Limits

- Avoid time limits on reading or form completion
- If a timer is necessary, allow users to extend or disable it
- Auto-save form progress where possible

---

## Technical Implementation

### CSS Custom Properties for Dyslexia Mode

```css
:root {
  /* Default theme */
  --text-color: #1A1A1A;
  --bg-color: #FAFAFA;
  --font-family: 'Atkinson Hyperlegible', Verdana, Arial, sans-serif;
  --font-size-body: 18px;
  --line-height: 1.6;
  --letter-spacing: 0.03em;
  --word-spacing: 0.05em;
  --max-line-length: 65ch;
}

/* Dyslexia-friendly override */
[data-theme="dyslexia"] {
  --text-color: #2D2D2D;
  --bg-color: #FFF8F0;
  --font-size-body: 20px;
  --line-height: 1.8;
  --letter-spacing: 0.05em;
  --word-spacing: 0.1em;
  --max-line-length: 55ch;
}

body {
  color: var(--text-color);
  background-color: var(--bg-color);
  font-family: var(--font-family);
  font-size: var(--font-size-body);
  line-height: var(--line-height);
  letter-spacing: var(--letter-spacing);
  word-spacing: var(--word-spacing);
}

main, article, .content {
  max-width: var(--max-line-length);
}

/* Never justify text */
p, li, td, dd {
  text-align: left;
}
```

### React Component Pattern

```tsx
function DyslexiaToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      enabled ? 'dyslexia' : 'default'
    );
  }, [enabled]);

  return (
    <button
      onClick={() => setEnabled(!enabled)}
      aria-pressed={enabled}
      aria-label="Toggle dyslexia-friendly reading mode"
    >
      {enabled ? 'Standard Mode' : 'Reading Mode'}
    </button>
  );
}
```

### Testing Checklist

After implementing, verify:

1. **Zoom test:** Content readable at 200% zoom with no horizontal scrolling
2. **Font override test:** Page remains functional when user overrides fonts via browser
3. **Spacing override test:** Apply WCAG 1.4.12 spacing overrides — layout must not break
4. **Screen reader test:** Logical reading order, all content accessible
5. **Keyboard test:** All interactive elements reachable and operable via keyboard
6. **Readability score:** Run body text through a Flesch-Kincaid calculator — aim for grade 8 or below

---

## Research References

- British Dyslexia Association — Dyslexia Style Guide (bdadyslexia.org.uk)
- W3C Cognitive Accessibility Guidance (w3.org/WAI/cognitive/)
- WCAG 2.1 Success Criterion 1.4.12 Text Spacing
- Rello & Baeza-Yates (2013) — "Good Fonts for Dyslexia" (ACM ASSETS)
- Bachmann & Mengheri (2018) — "Dyslexia and Fonts: A Review"
- Section508.gov — Accessible Fonts and Typography Guide
