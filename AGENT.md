# AGENT.md

Instructions for working on the **Polygamy / Monogamy** flip website.
Project context (book, concept, interviewees, pages): see the handoff doc,
https://claude.ai/artifact/7RKEcrVDJpF1gDa8rtwVVJ

## Who decides the design

- The design comes from me. Your job is to build what I ask for, not to design it.
- Don't add anything I didn't ask for: no extra fonts, font sizes, colours, spacing values, effects, sections, or components.
- If something I asked for needs a design decision I haven't made, use a neutral placeholder (see below) and keep going. Don't invent a style.
- Don't change or remove anything I've already written or styled unless I ask.
- After each task, list what you changed and every placeholder you added.

## No generated text

- Never write content: no headlines, body copy, quotes, captions, button labels, or alt text that could be mistaken for mine.
- Use only text I give you, exactly as given.
- If text is missing, use an obvious placeholder in square brackets and caps, for example:
  `[PLACEHOLDER: HEADLINE]`, `[PLACEHOLDER: AIDEN QUOTE]`, `[PLACEHOLDER: BUTTON LABEL]`
- Never use lorem ipsum or realistic-looking filler.

## Placeholders for undecided design

- Undecided sizes, colours, or spacing get named placeholder tokens, e.g. `--size-[TBD]`, `--space-[TBD]`.
- Visual placeholders must look obviously unfinished (e.g. a thin outlined box labelled `[PLACEHOLDER: ELEMENT]`), never like a design choice.

## Design system

**Typeface:** Gramercy (ABC Dinamo) only. No other fonts, including fallbacks for display, without asking.

**Font sizes:** three sizes for now, all TBD. I may add more later; don't add any yourself. Use tokens:
`--size-small: [TBD]` · `--size-body: [TBD]` · `--size-display: [TBD]`
I'll set the values after seeing them on screen.

**Monogamy side**
- Gramercy Book and Gramercy Book Italic only.
- Black and white only. No greys, tints, or opacity changes unless I ask.

**Polygamy side**
- Any Gramercy styles may be used.
- Four colours only: the four I've already given you, plus black for text. No other colours, tints, or gradients.

**Imagery:** none. No photos, illustrations, icons, or icon libraries. The only graphic elements are ones I construct from type.

## Site behaviour

- Works on mobile and desktop.
- The whole site flips 180° between the monogamy and polygamy versions of every page (phone turned upside down, or scroll/click/drag on desktop). Ask before deciding the exact flip mechanics.
- Motion is part of the site as interactive elements, not a separate video. Only add motion I ask for.

## Tech

- The stack isn't decided. Ask before choosing a framework, library, or build tool, and don't add dependencies without asking.

## Content rules

- Interviewees are first names only (Aiden, Louis, Coraline, Anja). No other identifying details.