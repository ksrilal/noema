# Illustrated cover pilot

Ten original, text-free artworks created with ChatGPT's built-in image generation tool, resized to 480 × 720 WebP. No runtime image generation, paid image API, external asset service, or change to the Google Sheets catalogue.

The shared component is `src/components/illustrated-book-cover.tsx`. It matches immutable catalogue Book IDs to local assets in `public/covers/` and overlays the catalogue title and author as live HTML. A missing author is not invented. Each asset is reused on collection tiles, the side detail panel, and the virtual rack's open-book detail. Existing non-pilot covers are unchanged apart from uniform tile cover sizing.

## Pilot and art brief

Shared prompt: Original editorial book-cover artwork, painterly texture, sophisticated composition, 2:3 portrait, quiet dark upper 30% and lower 15% for live typography, full bleed, no mockup, letters, numbers, logos or watermarks. Not a reproduction of a published cover. Themes below are interpreted from catalogue metadata and known subject, not a claim to reproduce the book's physical cover.

| Book ID | Catalogue title | Artwork theme |
| --- | --- | --- |
| BK-100 | වන්දනා | Lotus offerings, oil lamp, stupa and Bodhi leaves; plum and ivory |
| BK-155 | මඩොල් දූව | Two boys canoeing toward a tropical island; teal and leafy green |
| BK-162 | විරාගය | Solitary figure at a window in a quiet Sri Lankan house; sepia and olive |
| BK-180 | Thinking in Bets | Dice and branching paths; navy and orange |
| BK-400 | ඇට මැස්සා — The Gadfly | Revolutionary silhouette, letter and scarf in a nineteenth-century Italian town; oxblood and charcoal |
| BK-689 | Harry Potter and the Philosopher's Stone | Distant castle, glowing stone and sparks; midnight blue and gold |
| BK-001 | අභිධර්ම මාර්ගය | Ascending forest path and Bodhi tree; forest green and antique gold |
| BK-006 | චතුරාර්ය සත්‍යය | Four lotus blooms by a river at sunrise; saffron, cream and burgundy |
| BK-007 | චත්තාළීසාකාර මහා විපස්සනා භාවනාව | Meditating monk, changing mist, leaves and rippling water; blue-green and copper |
| BK-010 | පටිච්ච සමුප්පාද විවරණය | Circular chain of twelve linked segments and branching roots; indigo and gold |

## Add a cover

1. Create original text-free portrait art relevant to the work.
2. Optimize to WebP, 480 × 720, and save as `public/covers/bk-xxx.webp`.
3. Add the exact Book ID and asset path to `COVER_ART` in the shared component.
4. Verify the tile, sidebar and rack dialog render the same artwork and exact catalogue text.

No new spreadsheet columns or edits are required.
