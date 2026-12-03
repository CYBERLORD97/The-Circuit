# The Circuit — separate web and mobile screen artboards

These are **14 individual, Figma-importable SVG artboards**, with desktop and mobile versions of each product screen:

| Screen | Desktop | Mobile |
|---|---|---|
| Home | `desktop-home.svg` (1440 px wide) | `mobile-home.svg` (390 px wide) |
| Discover mentors | `desktop-discover.svg` (1440 px wide) | `mobile-discover.svg` (390 px wide) |
| Requests | `desktop-requests.svg` (1440 px wide) | `mobile-requests.svg` (390 px wide) |
| Messages | `desktop-messages.svg` (1440 px wide) | `mobile-messages.svg` (390 px wide) |
| Mentor hub | `desktop-mentor.svg` (1440 px wide) | `mobile-mentor.svg` (390 px wide) |
| Mentor profile | `desktop-profile.svg` (1440 px wide) | `mobile-profile.svg` (390 px wide) |
| Student sign-up (18+ gate) | `desktop-student-signup.svg` (1440 px wide) | `mobile-student-signup.svg` (390 px wide) |

`screens-index.svg` is a visual catalogue of the screen set. Portrait images are embedded in the SVGs, so the files are self-contained.

## Import into Figma

1. Create or open a Figma Design file.
2. Drag the SVG files onto the canvas (or use **File → Place image**).
3. Repeat for the desktop/mobile artboards you need; each SVG is an independent frame-sized composition. Group imported content as desired, then organize frames into `Web` and `Mobile` sections.

The SVGs use vector shapes and text with embedded JPEG portraits, and are intended as editable visual handoff assets. The connected Figma integration available in this session can read existing files and manage comments, but it does not expose file creation or upload/import. So these assets are prepared for direct Figma import, but I cannot place them into a Figma document or return a live Figma URL from this connection.

## Regenerate

From the repository root, run `python design/figma/make_pages.py`. The script outputs all 14 screen SVGs plus the catalogue in this directory.
