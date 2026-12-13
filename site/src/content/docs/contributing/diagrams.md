---
title: Show, don't tell
description: When a picture explains better than prose, and how to draw one that works for people, screen readers and agents.
sidebar:
  order: 2
---

Some ideas have a shape: stages along a path, layers that may only call downward, a check that runs at three moments. Told in sentences, the reader has to rebuild that shape in their head. Drawn, they see it at a glance.

The home page diagram is the model. It shows five stages of working with agents, a dashed line where line-by-line review stops scaling, and the two stages where a harness matters most. Three paragraphs could say the same thing; the picture says it faster.

## When to draw

Draw when the content has a shape that prose hides:

| Shape | Example on this site |
| --- | --- |
| Stages or a progression | From autocomplete to a software factory |
| A flow with branches or loops | A failed check goes back to the agent |
| Layers or boundaries | Which crate may depend on which |
| Parts of a system and what calls what | Collectors, policies and runners |
| Items placed on two axes | Checks by cost and by what they catch |

Do not draw:

- A plain list or a short sequence. A numbered list is easier to read and edit.
- Values to compare by attribute. Use a table.
- Decoration. A picture that makes no point costs attention and gives nothing back.

## One point per picture

Before drawing, write the one sentence the picture should prove, such as "line-by-line review stops scaling after the pair-agent stage." Everything in the picture serves that sentence. Anything that does not, leave out.

Say the point in the text next to the picture too. A reader who skims the picture and a reader who skips it should both leave with the same idea.

## Use space, not words

People read layout before they read labels. These principles, from Gestalt psychology, decide what the layout says:

- **Proximity.** Things close together read as a group. Put related boxes near each other and leave clear space between groups.
- **Similarity.** Things that look alike read as the same kind. Give every box of one kind the same shape, size and style.
- **Alignment.** Things on one line read as a sequence or a set. Align boxes to a grid; a box out of line looks like an error.
- **Enclosure.** A shared border or background reads as one unit, such as a layer or a team.
- **Continuity.** The eye follows lines and arrows. Use them for order and flow, and keep them off labels.
- **Contrast.** One emphasized element stands out; five do not. Highlight only what the point is about.

## Colour carries meaning

A reader will ask what each colour means, so give each one a meaning and keep it across the site:

| Style | Meaning |
| --- | --- |
| Accent fill and border | Where the harness acts, or the focus of the point |
| Plain border, no fill | Context: everything else |
| Dashed accent line | A threshold or boundary |
| Grey arrow | Order, time or flow |
| Red, with a label or a cross | A violation or a failing check |

Never use colour alone. Pair it with position, a label or a line style, so the picture still works for colour-blind readers and in greyscale.

## Dark and light mode

The site defaults to dark mode and offers light. Use the theme's CSS variables, never fixed colours, so a diagram works in both:

| Use | Variable |
| --- | --- |
| Main text | `var(--sl-color-white)` |
| Quiet text | `var(--sl-color-gray-2)` |
| Borders | `var(--sl-color-gray-4)` |
| Arrows | `var(--sl-color-gray-3)` |
| Accent border, threshold line | `var(--sl-color-accent)` |
| Accent fill | `var(--sl-color-accent-low)` |
| Accent text | `var(--sl-color-accent-high)` |
| Violation line or mark | `var(--sl-color-red)` |
| Violation text | `var(--sl-color-red-high)` |

Despite its name, `--sl-color-white` is dark in light mode. Hex values and `rgb()` fail the build.

## Text alternatives

Screen readers and agents both depend on the text alternative. Agents that can see images still read the text first, and the copies bundled into skills keep only the text.

- Put `role="img"` on the `<svg>`.
- Put the picture's point in `aria-label`, as a full sentence. Not "Diagram of stages", but "Five stages of working with coding agents. As autonomy grows, line-by-line review stops scaling and a harness matters most."
- When the picture holds more than one sentence can carry, describe it in the text around it, for example as a short list.

The build fails on an `<svg>` without `role="img"` and an `aria-label`. When a page is bundled into a skill, each diagram becomes its `aria-label`.

## Drawing the SVG

Write the SVG inline in the Markdown page. It stays in one file with its text, and it keeps the page as `.md`, which skills can bundle.

- **Frame:** `viewBox="0 0 760 H"` and `style="width:100%;height:auto"`. The content column is about 720 pixels wide on a laptop.
- **Text size:** at least 12 at a width of 760. Names 14 and bold; other text 12 to 13.
- **Line length:** SVG does not wrap. At size 12, a line holds about one character per 6.5 units of width. Count before you commit, and break long lines yourself.
- **Shapes:** rounded corners (`rx="8"`), borders 1 to 1.5 wide, at least 10 units between boxes.
- **Fonts:** `font-family:inherit`, so labels use the site's font.

## Check it

You write SVG without seeing it, so look before merging. Run the screenshot script on the page:

```sh
node scripts/screenshot-page.mjs /concepts/architecture/
```

It saves the page in dark mode, light mode and at phone width. Check:

- Every label fits inside its box, and nothing is cut off at the edges.
- Arrows and lines do not cross labels.
- It reads in both themes.
- It is still legible on a phone. Wide diagrams with many boxes may need a vertical layout for narrow screens.
- A stranger would get the point without the surrounding text.
