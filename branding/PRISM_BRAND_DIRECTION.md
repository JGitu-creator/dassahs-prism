# Dassah’s Prism Engine — Brand Direction

## Diagnosis

The current product is functional and visually rich, but the visual language is competing with itself. The interface has many gradients, controls, modes, labels, cards, and animated effects. That creates energy, but not always a single recognisable signature.

The missing layer is a consistent **Prism motion language**: one mark, one interaction rhythm, and one hierarchy that tells the user what is primary before the decoration begins.

## Proposed signature: Prism Arc

The Prism Arc mark combines:

- A compact **D** for Dassah.
- An open spectral arc for refraction and movement from overload to clarity.
- Two orbit points representing the user’s question and the next action.
- A midnight base so the cyan, violet, pink, and emerald light remains legible at small sizes.

The mark is intentionally simpler than the current large photographic extension logo. At 16–48 px, a browser icon needs a strong silhouette, not tiny internal detail.

Source asset:

- `branding/prism-arc/prism-arc.svg`

## UI cleanup direction

This should be implemented as a focused visual pass, not a rewrite:

1. **One hero interaction:** make the refraction surface the visual centre of Focus; reduce competing top-bar emphasis.
2. **Prism Arc response:** when the pointer moves over the main surface, use one restrained spectral ring that follows with a soft delay. Avoid multiple independent glows.
3. **Hover language:** buttons should reveal a short verb or outcome, such as “Ask,” “Refract,” “Define,” or “Continue,” rather than only changing colour.
4. **Card hierarchy:** primary action cards use the strongest border/light; secondary controls use quieter glass; utility controls stay compact.
5. **Motion budget:** one entrance, one hover response, and one completion response per surface. No constant movement behind dense text.
6. **Colour roles:** cyan means inspect/ask, violet means transform/refract, emerald means progress/complete, amber means attention—not decoration everywhere.
7. **Mobile first:** the ring becomes a short touch pulse; hover-only effects must have a tap/focus equivalent.
8. **Accessibility:** preserve reduced-motion behavior and keep text contrast independent of glow effects.

## What not to add yet

- Another workspace or product name.
- More AI provider controls in the main interface.
- More dashboards or settings.
- Full-page parallax or continuously moving backgrounds.

The product should feel more distinctive by becoming more coherent, not by adding more activity.

## Review status

This is a proposal branch. The live favicon, extension manifest, and production UI are unchanged until the mark and motion direction are approved.
