---
name: id-card-design-best-practices
description: Institutional student ID card design best practices, typography sizing, anti-clutter rules, descender clearance, layout proportions, and verification standards for CR80 (3.375in x 2.125in) ID card templates. Use whenever creating, restyling, or fixing student ID card designs.
---

# Student ID Card Design Best Practices

Follow these rules whenever creating, redesigning, or refining student ID card templates in this application.

## 1. Zero-Clutter & High-Signal Hierarchy
- **Never Display "Currently Enrolled" Under or Around the Portrait**: Avoid dumping raw `studentInfo.status` strings like `"Currently Enrolled"` in tiny text under the avatar photo. Use a clean, authoritative role classification (`STUDENT`, `UNDERGRADUATE`, `FELLOW`) only where it serves the visual hierarchy.
- **No Redundant Institutional Labels**: Never repeat the school name multiple times on the front (e.g., avoid pairing a header school title with `"Issued by {School Name}"` in the body), and do not stack duplicate `"Official Student ID Card"` + `"STUDENT"` + `"Student Pass"` badges in the same zone.
- **Prioritize the 5 Core Identity Elements**:
  1. **School Identity**: Prominent school title (`SingleLineText`) + `UniversityCrest` (or `studentInfo.logo` when uploaded).
  2. **Portrait Photo**: Crisp, generously proportioned headshot (`86px–98px` wide × `108px–124px` tall on horizontal CR80 layouts; `76px–86px` only on dense header+footer layouts) with a clean frame or hairline border and `object-cover object-top` — never a tiny thumbnail floating above empty space.
  3. **Cardholder Name**: High-contrast, prominent `SingleLineText` (`fontSize={13.5}` to `16`, `minFontSize={9}` to `11`).
  4. **Student ID & Program/Course**: Clear, legible monospace ID (`fontSize={10}` to `12`, `tabular-nums`) and course/program (`fontSize={9.8}` to `11`).
  5. **Validity (`VALID THRU` / `EXPIRES`) & Scannable Barcode/QR**: Synchronized expiry date via `parseMatchingExpiryDate` (`MM/DD/YYYY` or `MM/YYYY`, `fontSize={10.5}` to `12`) and a crisp `ScannableBarcode` (`20px–28px` tall) or `ScannableQRCode`.

## 2. Typography, Bold Readability & Descender Clearance
- **Never Let Fonts Look Too Small on the Card**:
  - Real institutional ID cards are designed to be read at arm's length. Never shrink core details (school title, `STUDENT` role, student name, course, student ID, or expiry date) down to `7px–8.5px` when vertical or horizontal space is available.
  - When a card design features a prominent masthead next to the portrait (e.g., Northwestern-style cards), split multi-word school names cleanly into 2 balanced editorial lines at `20px–23px` (`minFontSize={12.5}`) rather than squeezing the entire school name onto one tiny `12px` line.
  - Keep back-side typography scaled proportionally (`10px–11px` school title, `7px–7.5px` policy text, `8.5px–9.5px` ID/expiry, `9.5px–10.5px` signature, `20px+` barcode).
- **Always Use `SingleLineText` for Dynamic Strings**: Wrap dynamic school names, student names, student IDs, and courses in `<SingleLineText>` so long names automatically scale down smoothly instead of wrapping awkwardly or colliding with adjacent columns.
- **Protect Descenders (`g`, `j`, `p`, `q`, `y`)**:
  - `SingleLineText` uses `overflow-x-clip overflow-y-visible` so vertical descenders are never clipped at the bottom edge.
  - Use `leading-snug` or `leading-tight` (never `leading-none` on mixed-case names inside tight strips) so lowercase descenders have full vertical breathing room.
- **Target Font Sizes (CR80 `324px × 204px` Canvas)**:
  - **School Title (Single-Line Band / Masthead)**: `fontSize={15}`–`18` (`minFontSize={10}`); **Stacked 2-Line Editorial Title**: `fontSize={20}`–`23` (`minFontSize={12.5}`)
  - **Student Name**: `fontSize={13.5}`–`16` (`minFontSize={9.2}`)
  - **Role Title (`STUDENT`, `GRADUATE`, `UNDERGRADUATE`)**: `fontSize={10.5}`–`12.5` (`minFontSize={8.5}`)
  - **Student ID**: `fontSize={10}`–`12` (`minFontSize={8.2}`, `tabular-nums`)
  - **Program / Course**: `fontSize={9.8}`–`11` (`minFontSize={7.5}`)
  - **Valid Thru / Expires Date**: `10.5px`–`12px` bold `tabular-nums` (paired with `7.5px–9.5px` uppercase label)
  - **Micro-Labels (`STUDENT NAME`, `STUDENT ID`, `PROGRAM`, `VALID THRU`)**: `6px`–`7.5px` bold uppercase with `tracking-[0.08em]`–`tracking-[0.14em]`. Never use `5px`–`7px` for primary identity values.

## 3. Zero Huge Unused Spaces & Full CR80 Space Budgeting (`324px × 204px`)
- **Eliminate Dead Gaps Between Elements**:
  - Explicitly budget the full `324px × 204px` card area so details fill the card cleanly and proportionately — never leave huge unused voids between the school name and the `STUDENT`/role section, or between the bottom of the avatar photo and the student name / expiry bar.
  - **Avoid Blind `justify-between` Over Sparse Columns**: Putting `justify-between` on a full-height text column with small fonts creates an awkward, empty chasm between the top school name and the middle/lower details. Instead, enlarge typography and portraits to occupy the vertical space naturally, keeping tight, intentional spacing (`4px–12px`) between stacked groups.
  - **Anchor Portraits & Bars to Match Real Proportions**: Make the portrait tall enough (`110px–124px` on a `204px` card) that its bottom edge sits cleanly near the bottom nameplate or expiry/barcode zone (`10px–16px` separation max), rather than leaving a giant blank band below the photo.
  - **Minimize Excessive Outer Padding**: Use tight, realistic card margins (`10px–15px`, or full-bleed edge-anchored headers, ribbons, and bottom bars) so content uses the card edge-to-edge like real printed CR80 badges.
  - **Match Reference Density**: When reproducing or adapting a reference card, inspect the relative pixel ratios of portrait height, masthead height, ribbon widths, and bottom bar height against the `324px × 204px` canvas so the finished card has the same visual weight and density.

## 4. Container & Flexbox Discipline (Preventing Overlap)
- **Root Card Container (`id-card-container`)**:
  - `.id-card-container` defaults to `display: flex; flex-direction: row; width: 3.375in; height: 2.125in;` in global CSS.
  - When a template stacks a header, body, and footer vertically, always include `!flex-col` on the root `id-card-container` class list so the global `flex-direction: row` rule never overrides it.
- **Prevent Text & Photo Collisions**:
  - Every flex column or text wrapper next to a portrait or crest must include `min-w-0` (and `overflow-hidden` on bounded banners) so long school titles or names shrink via `SingleLineText` instead of pushing into the avatar photo column.
  - Always mark portrait columns, crests, and barcodes with `flex-shrink-0`.

## 5. One-Click Avatar Left/Right Switcher (`avatarSide`)
- Support `const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';` on templates with side-by-side portrait and detail columns.
- Use `flex-row` / `flex-row-reverse` on the body container (and mirror any asymmetric side accent strips, diagonal corner cuts, slanted clip-paths, and watermarks) so the portrait and student details swap cleanly with a single click.

## 6. Seamless `VALID THRU` Integration & Front/Back Synchronization
- **Always Blend `VALID THRU` / `EXPIRES` Naturally Into the Card Design**:
  - Never slap a generic pill, loud sticker, or mismatched floating box over photography or busy backgrounds to display the expiry date.
  - Style the `VALID THRU` / `EXPIRES` lockup using the card's own native typography (matching serif/sans/mono family), brand ink colors, and structural grammar—for example, printed directly in matching heritage ink on a clean solid border/margin zone (like Tem6's bottom periwinkle band or Tem4's silver-gray lower-left footer), or set inside the template's native crisp rectangular date field (like Tem5's sharp white `EXPIRES` box).
  - Keep it **clearly visible and legible** (`10px–12px` bold `tabular-nums` paired with a crisp `6.2px–9.5px` uppercase label) on a high-contrast, uncluttered surface while leaving scenic campus backgrounds, portraits, and crests unobstructed.
- **Strict Front & Back Date Synchronization**:
  - Always compute expiry dates with `parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, ...)` so the front `VALID THRU` / `EXPIRES` date and the back side expiry date always match.
- **Cohesive Back-Side Identity**:
  - Design the back side with the same color palette, crest watermark, property/return notice, cardholder signature line, and scannable Code 128 barcode as the front side.
