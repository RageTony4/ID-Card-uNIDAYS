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
  2. **Portrait Photo**: Crisp, well-proportioned headshot (`76px–92px` wide × `88px–112px` tall) with a clean frame or double-border (`p-[2px] bg-white`) and `object-cover object-top`.
  3. **Cardholder Name**: High-contrast, prominent `SingleLineText` (`fontSize={13}` to `16`, `minFontSize={8.5}` to `11`).
  4. **Student ID & Program/Course**: Clear, legible monospace ID (`fontSize={10}` to `11.5`, `tabular-nums`) and course/program (`fontSize={9}` to `10`).
  5. **Validity (`VALID THRU`) & Scannable Barcode/QR**: Synchronized expiry date via `parseMatchingExpiryDate` (`MM/DD/YYYY` or `MM/YYYY`, `fontSize={10}` to `11.5`) and a crisp `ScannableBarcode` or `ScannableQRCode`.

## 2. Typography, Auto-Fitting & Descender Clearance
- **Always Use `SingleLineText` for Dynamic Strings**: Wrap dynamic school names, student names, student IDs, and courses in `<SingleLineText>` so long names automatically scale down smoothly instead of wrapping awkwardly or colliding with adjacent columns.
- **Protect Descenders (`g`, `j`, `p`, `q`, `y`)**:
  - `SingleLineText` uses `overflow-x-clip overflow-y-visible` so vertical descenders are never clipped at the bottom edge.
  - Use `leading-snug` or `leading-tight` (never `leading-none` on mixed-case names inside tight strips) so lowercase descenders have full vertical breathing room.
- **Minimum Readable Font Sizes (CR80 Canvas)**:
  - **School Title**: `fontSize={13}`–`18` (`minFontSize={8.5}`)
  - **Student Name**: `fontSize={13}`–`16` (`minFontSize={9}`)
  - **Student ID**: `fontSize={10}`–`12` (`minFontSize={8}`)
  - **Program / Course**: `fontSize={9}`–`10.5` (`minFontSize={7.5}`)
  - **Valid Thru Date**: `10px`–`11.5px` bold `tabular-nums`
  - **Micro-Labels (`STUDENT NAME`, `STUDENT ID`, `PROGRAM`, `VALID THRU`)**: `5.5px`–`6.2px` bold uppercase with `tracking-[0.1em]`–`tracking-[0.16em]`. Never use `5px` or smaller for actual data values.

## 3. Container & Flexbox Discipline (Preventing Overlap)
- **Root Card Container (`id-card-container`)**:
  - `.id-card-container` defaults to `display: flex; flex-direction: row; width: 3.375in; height: 2.125in;` in global CSS.
  - When a template stacks a header, body, and footer vertically, always include `!flex-col` on the root `id-card-container` class list so the global `flex-direction: row` rule never overrides it.
- **Prevent Text & Photo Collisions**:
  - Every flex column or text wrapper next to a portrait or crest must include `min-w-0` (and `overflow-hidden` on bounded banners) so long school titles or names shrink via `SingleLineText` instead of pushing into the avatar photo column.
  - Always mark portrait columns, crests, and barcodes with `flex-shrink-0`.

## 4. One-Click Avatar Left/Right Switcher (`avatarSide`)
- Support `const isAvatarLeft = avatarSide === 'left' || studentInfo.avatarSide === 'left';` on templates with side-by-side portrait and detail columns.
- Use `flex-row` / `flex-row-reverse` on the body container (and mirror any asymmetric side accent strips) so the portrait and student details swap cleanly with a single click.

## 5. Cohesive Front & Back Synchronization
- Always compute expiry dates with `parseMatchingExpiryDate(studentInfo.validUntil, studentInfo.issueDate, studentInfo.academicYear, ...)` so the front `VALID THRU` date and the back side expiry date always match.
- Design the back side with the same color palette, crest watermark, property/return notice, cardholder signature line, and scannable Code 128 barcode as the front side.
