# Dyscalculia-Friendly Web Design Guide

Research-backed guidelines for designing websites and applications that are accessible to people with dyscalculia and low numeracy. Dyscalculia affects approximately 3-6% of the population, but low numeracy impacts far more — roughly 49% of working-age adults in the UK struggle with everyday math.

## Core Principles

1. **Reduce numerical cognitive load** — don't force users to hold numbers in working memory
2. **Provide context for every number** — numbers without explanation are just shapes
3. **Offer alternatives to raw data** — sentences, visuals, and comparisons alongside figures
4. **Allow flexible input** — accept multiple formats and don't punish entry errors
5. **Eliminate time pressure** — counting and calculating take longer for dyscalculic users

---

## Number Presentation

### Formatting Rules

| Guideline | Do | Don't |
|-----------|-----|-------|
| Rounding | Round to whole numbers when precision isn't critical: "about 1,500 people" | Show unnecessary decimals: "1,487.32 people" |
| Decimals | Use decimals only for currency: £10.50 | Add .00 when no pence: £10.00 (looks like £100 to some users) |
| Percentages | Say "1 in 7 people" or "about half" | Say "14.3%" or "49.7%" |
| Large numbers | Write "2 million" not "2,000,000"; pair digits with words | Present long digit strings without context |
| Fractions | Use common language: "a quarter" or "1 in 4" | Use notation: ¼ or 0.25 |
| Negative numbers | Say "a loss of £50" or "down by 50" | Use −50 or (50) without explanation |
| Ranges | "between 10 and 20" | "10–20" (dash can be misread) |

### Spacing Around Numbers

Numbers can appear to distort, merge, or shift position for people with dyscalculia — similar to how letters behave for dyslexic users.

| Property | Recommendation |
|----------|----------------|
| Padding around number blocks | ≥ 12px on all sides |
| Spacing between adjacent numbers | ≥ 1.5em between distinct numeric values |
| Table cell padding | ≥ 10px vertical, ≥ 16px horizontal |
| Digit group separator | Use commas or thin spaces for thousands: 1,000 not 1000 |
| CSS for aligned numbers | `font-variant-numeric: tabular-nums` for table columns |

### Number Size

| Context | Minimum Size | Recommended |
|---------|-------------|-------------|
| Body text numbers | 16px | 18px+ |
| Table data | 14px | 16px+ |
| Labels / captions | 12px | 14px+ |
| Key figures / hero stats | 24px | 28px+ with supporting text |

---

## Data Tables

Tables full of numbers are one of the most challenging interfaces for dyscalculic users.

### Table Design Rules

1. **Always provide a text summary** above or below the table: "This table shows that Plan B is the cheapest option at £30/month"
2. **Highlight the row/column on hover** to help users track across wide tables (`tr:hover { background: #f0f7ff; }`)
3. **Alternate row colors** (zebra striping) to prevent line-jumping
4. **Right-align numbers** in columns so decimal points and digits line up
5. **Left-align text** in header and label columns
6. **Keep tables narrow** — 3-5 columns maximum; break wider tables into multiple smaller ones
7. **Add generous cell padding** — cramped numbers merge visually
8. **Use clear column headers** — describe what the number means, not just the unit

### Table Alternatives

When possible, supplement or replace tables with:

- **Sentences:** "Plan A costs £25/month with 10GB storage. Plan B costs £30/month with 50GB."
- **Bar charts:** visual comparison is easier than comparing digits
- **Highlighted comparisons:** "Plan B gives you 5× more storage for just £5/month more"
- **Progressive disclosure:** show a summary first, with a "Show full data" toggle

---

## Forms & Numeric Input

### Input Design

| Guideline | Implementation |
|-----------|----------------|
| Pre-fill known values | Auto-populate account numbers, amounts owed, dates the system already knows |
| Accept flexible formats | Accept "5", "5.00", "£5", "five" — normalize on the backend |
| Never require mental math | Don't ask users to calculate totals, differences, or verify sums |
| Show running totals | If a form accumulates amounts, show the total live — don't make users add it up |
| Use steppers for small numbers | `<input type="number">` with +/- buttons for quantities under 20 |
| Avoid number-based verification | No "what is 7 + 3?" CAPTCHAs; use image-based or invisible verification |
| Label every field | "Monthly payment (in pounds)" not just a £ symbol |
| Show examples | Placeholder: "e.g., 150" helps set expectations for format and magnitude |

### Validation & Error Handling

- Accept numbers with or without commas, currency symbols, and leading zeros
- If a number is out of range, explain the range: "Please enter a number between 1 and 100"
- Don't clear the field on error — let users see and correct what they typed
- Provide comparison context: "You entered £1,500. The average is £800-1,200. Did you mean £150?"
- Allow copy-paste into number fields (some users copy from emails or documents)

---

## Currency & Money

Money handling is where dyscalculia has the most day-to-day impact.

### Display Rules

| Guideline | Example |
|-----------|---------|
| Always show the currency symbol | £50, not just 50 |
| Use consistent decimal places | If showing pence, always show pence: £10.00, £5.50 (not £10 and £5.50 mixed) |
| But avoid .00 when context is clear | In pricing tables where all values are whole pounds, use £10, £20, £30 |
| Show savings as absolute values | "Save £10" is easier to grasp than "Save 15%" |
| Round where possible | "about £200/month" not "£198.47/month" |
| Pair numbers with visual scale | A progress bar showing "£150 of £500 saved" alongside the numbers |

### Price Comparison

- Line up prices vertically so users can scan down a single column
- Highlight the cheapest/recommended option visually (border, badge, background color)
- Include a plain-language recommendation: "Best value: Plan B"
- Avoid per-unit pricing without the total: show both "£2.50/item" and "£25 for 10 items"

---

## Time, Dates & Countdowns

### Time Display

| Guideline | Do | Don't |
|-----------|-----|-------|
| Time formats | "2:30 PM" or "half past 2 in the afternoon" | "14:30" (24-hour clock is harder for many) |
| Duration | "about 30 minutes" or "half an hour" | "0.5 hours" or "1,800 seconds" |
| Deadlines | "by Friday 4 April" with a "that's in 3 days" helper | Just "by 04/04/2026" |
| Countdowns | Use visual progress bars or pie charts, not just ticking numbers | Rapidly changing digit counters (they induce anxiety) |
| Time remaining | "You have plenty of time — about 15 minutes left" | "14:37 remaining" |

### Date Handling

- Always write the month as a word: "4 April 2026" not "04/04/2026" or "4/4/26"
- For date inputs, offer a calendar picker alongside manual entry
- When showing timeframes, add "that's about X weeks/months" to help contextualize
- Avoid requiring users to calculate durations (e.g., "how many days between...?")

---

## Charts & Data Visualization

### Dyscalculia-Friendly Chart Design

| Rule | Rationale |
|------|-----------|
| Label data points directly | Don't make users cross-reference a legend with the chart |
| Use no more than 3-5 data series | More is overwhelming and requires tracking too many items |
| Annotate key findings on the chart | "Sales peaked in June" written on the chart at the peak |
| Provide a text summary below every chart | "This chart shows sales grew 20% between January and June" |
| Use horizontal bar charts over pie charts | Comparing bar lengths is much easier than comparing angles |
| Show values on the bars/points | Don't rely on users reading the axis scale accurately |
| Use consistent colors across pages | Same color = same meaning everywhere in the app |
| Avoid 3D charts entirely | 3D perspective distorts the visual comparison |

---

## Technical Implementation

### CSS Custom Properties for Dyscalculia Mode

```css
:root {
  /* Default number presentation */
  --number-font-size: 18px;
  --number-font-family: 'Atkinson Hyperlegible', Verdana, sans-serif;
  --number-spacing: 0.05em;
  --table-cell-padding: 10px 16px;
  --table-stripe-color: #f8f9fa;
  --table-hover-color: #e8f0fe;
  --number-highlight-bg: #fff3cd;
}

/* Dyscalculia-friendly mode */
[data-theme="dyscalculia"],
[data-theme="numeracy"] {
  --number-font-size: 20px;
  --number-spacing: 0.08em;
  --table-cell-padding: 14px 20px;
  --table-stripe-color: #f0f4ff;
  --table-hover-color: #d4e4ff;
  --number-highlight-bg: #fff8e1;
}

/* Apply to number-heavy elements */
td, .price, .stat, .figure, [data-numeric] {
  font-size: var(--number-font-size);
  font-family: var(--number-font-family);
  letter-spacing: var(--number-spacing);
  font-variant-numeric: tabular-nums;
}

table {
  border-collapse: separate;
  border-spacing: 0;
}

td, th {
  padding: var(--table-cell-padding);
}

/* Zebra striping */
tbody tr:nth-child(even) {
  background-color: var(--table-stripe-color);
}

/* Row tracking on hover */
tbody tr:hover {
  background-color: var(--table-hover-color);
}

/* Highlight key numbers */
.key-figure {
  background-color: var(--number-highlight-bg);
  padding: 2px 6px;
  border-radius: 3px;
  font-weight: 600;
}
```

### React Component Pattern

```tsx
interface NumberDisplayProps {
  value: number;
  format?: 'currency' | 'percent' | 'plain' | 'ratio';
  currency?: string;
  denominator?: number;        // for ratio: "1 in {denominator}"
  context?: string;            // plain-language explanation
  approximate?: boolean;       // prefix with "about"
}

function NumberDisplay({
  value,
  format = 'plain',
  currency = '£',
  denominator,
  context,
  approximate = false,
}: NumberDisplayProps) {
  const formatted = (() => {
    const prefix = approximate ? 'about ' : '';
    switch (format) {
      case 'currency': {
        const rounded = Number.isInteger(value) ? value.toString() : value.toFixed(2);
        return `${prefix}${currency}${rounded}`;
      }
      case 'percent':
        return denominator
          ? `${prefix}1 in ${denominator}`
          : `${prefix}${Math.round(value)}%`;
      case 'ratio':
        return `${prefix}1 in ${denominator ?? Math.round(100 / value)}`;
      default:
        return `${prefix}${value.toLocaleString()}`;
    }
  })();

  return (
    <span data-numeric aria-label={context ?? formatted}>
      {formatted}
      {context && (
        <span className="sr-only"> — {context}</span>
      )}
    </span>
  );
}
```

### Angular Directive Pattern

```typescript
import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({ selector: '[appNumericAccessible]', standalone: true })
export class NumericAccessibleDirective implements OnChanges {
  @Input() appNumericAccessible: number = 0;
  @Input() numericFormat: 'currency' | 'percent' | 'ratio' | 'plain' = 'plain';
  @Input() numericContext: string = '';
  @Input() approximate: boolean = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnChanges() {
    const el = this.el.nativeElement;
    el.setAttribute('data-numeric', 'true');
    el.style.fontVariantNumeric = 'tabular-nums';

    if (this.numericContext) {
      el.setAttribute('aria-label', this.numericContext);
    }
  }
}
```

### Testing Checklist

After implementing, verify:

1. **Number clarity test:** Can a user understand all key figures without mental math?
2. **Table readability test:** Can users track a row across a wide table without losing their place?
3. **Form entry test:** Enter numbers in "wrong" formats (no commas, with currency symbols, with spaces) — does the form accept them?
4. **Context test:** Is every number accompanied by an explanation of what it means?
5. **Comparison test:** When comparing prices/plans/options, is the "best" option obvious without doing arithmetic?
6. **Time pressure test:** Are there any countdown timers or session timeouts that create pressure?
7. **Alternative test:** Is there a text-based alternative for every chart and data table?
8. **Zoom test:** At 200% zoom, do tables remain readable without horizontal scrolling?

---

## Research References

- UK Government DWP/HMRC — "Designing for people with dyscalculia and low numeracy" (accessibility poster, 2022)
- UK Government — "Navigating dyscalculia: Designing with empathy in mind" (accessibility.blog.gov.uk, 2025)
- Geri Reid — "Making numbers more accessible" (gerireid.com/dyscalculia.html)
- Accessible Numbers — "Designing services for people who need help with numbers" (accessiblenumbers.com)
- TPGi — "Making Numbers in Web Content Accessible" (tpgi.com)
- W3C Cognitive Accessibility Guidance (w3.org/WAI/cognitive/)
- WCAG 2.1 SC 1.3.1 Info and Relationships, SC 1.4.12 Text Spacing
- British Dyslexia Association — Dyscalculia resources (bdadyslexia.org.uk/dyscalculia)
- Cleveland Clinic — "Dyscalculia: What It Is, Causes, Symptoms & Treatment"
- NHS Service Manual — Number formatting guidance
