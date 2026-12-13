---
name: docs-diagram
# Internal to this repository: the skills CLI (skills.sh) hides it from users.
metadata:
  internal: true
description: Draw or revise a diagram for this repository's documentation site, following its show-don't-tell rules, and check it in dark mode, light mode and at phone width. Use when a docs page explains something with a shape (stages, a flow, layers, a system, two axes), when asked to add, fix or review a diagram, or when prose is struggling to explain structure.
---

# Draw a docs diagram

The rules live in `site/src/content/docs/contributing/diagrams.md`. Read that page first; this skill is the procedure, the page is the reasoning.

## 1. Decide whether to draw

Find the shape in the content: stages, a flow with branches or loops, layers, parts and what calls what, or items on two axes. If the content is a plain list, a short sequence or values to compare, do not draw. Use a list or a table, and say why in one line.

## 2. Write a brief before any SVG

Write these down in your working notes, not in the page:

- **The point**, as one sentence. This becomes the `aria-label`.
- **The reader** and what they should understand afterwards.
- **The shape**, and how layout will show it: what is grouped, what is aligned, what is emphasized, which way the flow runs.
- **Colour meanings**, using only the site's set: accent for the focus, plain borders for context, a dashed accent line for a threshold, grey arrows for flow, red with a label or cross for a violation.

Then reread the brief as a sceptical reader. Would an expert in this topic draw it this way? Is there one emphasized thing or several? Fix the brief before drawing; a finished picture is harder to rethink.

## 3. Draw

Write inline SVG in the `.md` page, near the text it explains:

- `role="img"`, an `aria-label` with the point, `viewBox="0 0 760 H"`, `style="width:100%;height:auto;font-family:inherit"`.
- Theme variables only (the table on the diagrams page). Fixed colours fail the build.
- Text at least 12; names 14 and bold. Count characters per line: about one per 6.5 units at size 12. SVG never wraps.
- Equal gaps between boxes, aligned to a grid. Lines and arrows never cross labels.
- Say the same point in the text next to the diagram.

## 4. Check

```sh
npm run bundle          # also checks role, aria-label and colours
npm test
node scripts/screenshot-page.mjs /path/of/page/
```

Open every screenshot the script prints, in dark, light and phone views. Check each item:

- [ ] Labels fit inside their boxes; nothing is cut off at the edges.
- [ ] No line or arrow crosses a label.
- [ ] Gaps and alignment are even.
- [ ] Only the focus is emphasized.
- [ ] Readable in both themes.
- [ ] Legible at phone width, or a narrow-screen layout is needed (say so).
- [ ] The point lands without the surrounding text.

Fix what fails and look again. Never report that you checked a picture you did not open.

## 5. Report

Say what the diagram shows, which checks passed, and anything left, such as a phone layout still needed.
