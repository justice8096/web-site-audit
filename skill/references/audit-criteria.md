# Audit Scoring Criteria

Full rubric for the eight-dimension web site audit. Each dimension is scored 1-5.

---

## 1. Dyslexia-Friendly Design (15% weight)

| Score | Criteria |
|-------|----------|
| 5 | Sans-serif font ≥ 18px, line-height ≥ 1.6, letter-spacing ≥ 0.12em, 45-65 char lines, left-aligned, off-white background, offers reading mode toggle, plain language throughout |
| 4 | Meets most typography criteria, minor gaps (e.g., line length slightly over 65ch), no reading mode toggle but good defaults |
| 3 | Acceptable font and size, but line-height < 1.5 or justified text or lines > 75 chars; some readability issues |
| 2 | Small body text (< 16px), poor spacing, difficult-to-read font, justified text, all-caps blocks |
| 1 | Decorative/serif body font, tiny text, no spacing consideration, text over images, fundamentally unreadable for dyslexic users |

**Critical issues (automatic score cap at 2):**
- Body font < 14px
- Justified body text
- Text over busy background with no overlay
- Pure #000 on #FFF with no alternative theme

---

## 2. Dyscalculia-Friendly Design (10% weight)

| Score | Criteria |
|-------|----------|
| 5 | Numbers always in context with plain-language explanation; generous spacing around numeric values; tables have text summaries, zebra striping, and row hover; no mental math required; flexible input formats accepted; currency/percentages simplified; no time-pressure mechanics; data visualizations annotated with text alternatives |
| 4 | Most numbers have context; tables are well-formatted with good padding; forms pre-fill known data; minor gaps (e.g., some percentages without ratio alternatives, a timer without extension option) |
| 3 | Numbers are generally readable but some lack context; tables exist without text summaries; forms accept limited number formats; some unnecessary decimals or raw percentages |
| 2 | Dense numeric tables without summaries or row tracking; users required to perform calculations; number fields reject valid formats; numbers displayed without context or explanation; unnecessary precision throughout |
| 1 | Numbers are core to the interface but no accommodations made; cramped tables with no hover/stripe; CAPTCHA or verification requires math; time-pressure countdowns with no alternative; raw data dumps with no explanation |

**Critical issues (automatic score cap at 2):**
- Math-based CAPTCHA or verification ("what is 7 + 3?")
- Users required to calculate totals or differences manually
- Currency displayed as £10.00 alongside £5 (inconsistent decimal usage that makes amounts look like larger numbers)
- Dense data tables with no text summary and no row tracking aid

**Key evaluation areas (see [references/dyscalculia-guide.md](references/dyscalculia-guide.md)):**
- Number formatting and presentation
- Data table design and alternatives
- Form input flexibility and validation
- Currency and money display
- Time, dates, and countdowns
- Charts and data visualization

---

## 3. WCAG 2.1 AA Accessibility (20% weight)

Evaluate against the four POUR principles:

### Perceivable
- All images have meaningful alt text (or empty alt for decorative)
- Video has captions; audio has transcripts
- Content structure conveyed through semantic HTML, not just visuals
- Color contrast meets 4.5:1 (normal text) and 3:1 (large text, UI components)
- Text spacing can be overridden without breaking layout (1.4.12)

### Operable
- All functionality available via keyboard
- No keyboard traps
- Focus order is logical
- Focus indicators are visible (not just browser default with `outline: none`)
- Skip-to-content link present
- Touch targets ≥ 44×44px
- No content that flashes more than 3 times per second

### Understandable
- Page language declared (`lang` attribute)
- Labels on all form inputs
- Error messages identify the field and describe the error
- Consistent navigation across pages
- No unexpected context changes on focus or input

### Robust
- Valid HTML (no broken nesting, duplicate IDs)
- ARIA used correctly (roles, states, properties)
- Works with screen readers (test with VoiceOver/NVDA)
- Custom components have proper name, role, value

| Score | Criteria |
|-------|----------|
| 5 | Passes all WCAG 2.1 AA criteria; ARIA correctly implemented; works with screen readers |
| 4 | Minor issues (1-3 AA violations, no critical ones) |
| 3 | Several AA violations but core content accessible; missing some ARIA |
| 2 | Major barriers: missing alt text, no keyboard access to key functions, poor contrast |
| 1 | Fundamentally inaccessible: no semantic structure, keyboard traps, no alt text, broken ARIA |

---

## 4. UX / Usability (13% weight)

| Score | Criteria |
|-------|----------|
| 5 | Clear information architecture, intuitive navigation, excellent mobile experience, helpful error handling, logical user flows, fast task completion |
| 4 | Good usability with minor friction points; responsive design works well |
| 3 | Usable but some confusing navigation, inconsistent patterns, or mobile issues |
| 2 | Confusing navigation, broken mobile layout, unclear CTAs, frustrating forms |
| 1 | Users cannot complete core tasks; navigation is broken; no mobile consideration |

**Key signals:**
- Can a new user find what they need in < 3 clicks?
- Are error states helpful and recoverable?
- Does the mobile experience feel intentional (not just desktop shrunk)?
- Is the search function effective (if present)?
- Are loading states and feedback provided for async actions?

---

## 5. Visual Design (8% weight)

| Score | Criteria |
|-------|----------|
| 5 | Clear visual hierarchy, consistent spacing system, cohesive color palette, professional polish, intentional whitespace |
| 4 | Well-designed with minor inconsistencies in spacing or component styling |
| 3 | Functional but generic; some visual hierarchy issues; inconsistent spacing |
| 2 | Cluttered, inconsistent styling, poor hierarchy, competing visual elements |
| 1 | No discernible design system; visually chaotic; harms usability |

**Key signals:**
- Consistent component styling (buttons, cards, forms)
- Clear heading hierarchy (H1 > H2 > H3 visually distinct)
- Intentional use of whitespace (not just gaps)
- Color palette limited to 3-5 purposeful colors
- Icons/imagery consistent in style

---

## 6. Code Quality (12% weight)

| Score | Criteria |
|-------|----------|
| 5 | Semantic HTML5, valid markup, clean DOM structure, proper heading hierarchy, no inline styles, responsive images with srcset, framework best practices followed |
| 4 | Good semantics with minor issues (e.g., occasional div-soup, few validation errors) |
| 3 | Mix of semantic and non-semantic; some validation errors; works but not clean |
| 2 | Heavy div/span usage, poor semantics, many validation errors, inline styles throughout |
| 1 | Table-based layout, invalid HTML, script errors in console, no semantic structure |

**Key checks:**
- `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>` used correctly
- Heading levels don't skip (H1 → H3 with no H2)
- Lists use `<ul>/<ol>/<li>`, not styled divs
- Images use `<picture>` or `srcset` for responsive delivery
- No deprecated HTML elements or attributes
- CSS organized (no excessive `!important`, no massive inline blocks)
- JavaScript errors in console? Unhandled promise rejections?
- Framework-specific: proper component structure, no anti-patterns

---

## 7. Performance (12% weight)

Target Core Web Vitals thresholds (2026):

| Metric | Good | Needs Improvement | Poor |
|--------|------|--------------------|------|
| LCP (Largest Contentful Paint) | ≤ 2.5s | ≤ 4.0s | > 4.0s |
| INP (Interaction to Next Paint) | ≤ 200ms | ≤ 500ms | > 500ms |
| CLS (Cumulative Layout Shift) | ≤ 0.1 | ≤ 0.25 | > 0.25 |

| Score | Criteria |
|-------|----------|
| 5 | All Core Web Vitals in "Good" range; images optimized (WebP/AVIF); code split; lazy loading; fast TTFB |
| 4 | Most vitals good; minor optimization opportunities (some large images, render-blocking CSS) |
| 3 | Mixed vitals; noticeable load time; some layout shifts; unoptimized images |
| 2 | Poor LCP (> 4s) or significant CLS; large unoptimized assets; no lazy loading |
| 1 | Page takes > 8s to load; massive bundle; no optimization whatsoever |

**Key checks:**
- Image formats (WebP/AVIF preferred over PNG/JPG)
- Image dimensions specified (prevents CLS)
- Font loading strategy (`font-display: swap` or `optional`)
- Third-party script impact
- Render-blocking resources
- Bundle size (check network tab)

---

## 8. SEO & Security (10% weight)

### SEO

- Title tag present, unique, descriptive (50-60 chars)
- Meta description present (150-160 chars)
- Proper heading hierarchy (single H1, logical H2-H6)
- Canonical URL set
- Open Graph and Twitter Card meta tags
- Structured data (JSON-LD) for relevant content types
- Sitemap.xml and robots.txt present
- Mobile-friendly (viewport meta tag)

### Security

- HTTPS with valid certificate
- Security headers present:
  - `Content-Security-Policy`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options` or CSP `frame-ancestors`
  - `Strict-Transport-Security`
  - `Referrer-Policy`
  - `Permissions-Policy`
- No mixed content (HTTP resources on HTTPS page)
- Cookies have `Secure`, `HttpOnly`, and `SameSite` attributes

| Score | Criteria |
|-------|----------|
| 5 | Complete SEO meta, structured data, all security headers present, HTTPS, no mixed content |
| 4 | Good SEO basics, HTTPS, most security headers; minor gaps in structured data or meta |
| 3 | Has title/description and HTTPS; missing several security headers; no structured data |
| 2 | Minimal SEO; HTTPS but no security headers; some mixed content |
| 1 | No meta tags; HTTP only; no security headers; exposed sensitive data |

---

## Weighted Score Calculation

```
Overall = (Dyslexia × 0.15) + (Dyscalculia × 0.10) + (WCAG × 0.20) +
          (UX × 0.13) + (Visual × 0.08) + (Code × 0.12) +
          (Performance × 0.12) + (SEO/Security × 0.10)
```

## Grade Scale

| Score | Grade | Meaning |
|-------|-------|---------|
| 4.5-5.0 | A | Excellent — industry-leading |
| 3.5-4.4 | B | Good — solid with room to improve |
| 2.5-3.4 | C | Acceptable — functional but needs work |
| 1.5-2.4 | D | Poor — significant issues |
| 1.0-1.4 | F | Failing — fundamental problems |
