---
name: e-usta mobile
description: A craftsman's ledger for finding a master or a job — honest prices, plain facts, one warm light.
colors:
  workshop-lamp: "#F4A93B"
  workshop-lamp-pressed: "#F8BA5E"
  workshop-lamp-text: "#F5B04D"
  workshop-lamp-soft: "rgba(244,169,59,0.12)"
  on-lamp: "#1A1206"
  night-slate: "#17212B"
  night-slate-deep: "#141D26"
  slate-surface-1: "#1E2A36"
  slate-surface-2: "#232E3C"
  slate-surface-3: "#2B3846"
  slate-line: "rgba(112,132,153,0.16)"
  slate-line-strong: "rgba(112,132,153,0.28)"
  chalk: "#F5F5F5"
  chalk-muted: "#AEBBC8"
  chalk-faint: "#8799AC"
  sage-ok: "#6DBE94"
  wheat-warn: "#EFC35A"
  clay-bad: "#E88676"
  workshop-lamp-light: "#F2A13A"
  workshop-lamp-text-light: "#A15D07"
  paper: "#F4F4F1"
  paper-deep: "#ECECE8"
  paper-surface-1: "#FFFFFF"
  paper-surface-2: "#F8F8F6"
  paper-surface-3: "#EDEDE9"
  ink: "#0B0D12"
  ink-muted: "#525866"
  ink-faint: "#686D76"
  sage-ok-light: "#247A50"
  wheat-warn-light: "#7F6300"
  clay-bad-light: "#B4402F"
typography:
  large-title:
    fontFamily: "Onest"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: "40px"
    letterSpacing: "-1.3px"
  h1:
    fontFamily: "Onest"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "34px"
    letterSpacing: "-1px"
  h2:
    fontFamily: "Onest"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.6px"
  h3:
    fontFamily: "Onest"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: "24px"
    letterSpacing: "-0.3px"
  headline:
    fontFamily: "Onest"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: "22px"
  title:
    fontFamily: "Onest"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "21px"
  body-large:
    fontFamily: "Onest"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body:
    fontFamily: "Onest"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "22px"
  callout:
    fontFamily: "Onest"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "Onest"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "18px"
  footnote:
    fontFamily: "Onest"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
  caption:
    fontFamily: "Onest"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
  micro:
    fontFamily: "Onest"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "14px"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  xxl: "14px"
  sheet: "20px"
  pill: "999px"
spacing:
  "0.5": "2px"
  "1": "4px"
  "1.5": "6px"
  "2": "8px"
  "2.5": "10px"
  "3": "12px"
  "3.5": "14px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "7": "28px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
components:
  button-primary:
    backgroundColor: "{colors.workshop-lamp}"
    textColor: "{colors.on-lamp}"
    typography: "{typography.body-large}"
    rounded: "{rounded.xxl}"
    padding: "0 20px"
    height: "50px"
  button-primary-pressed:
    backgroundColor: "{colors.workshop-lamp-pressed}"
  button-secondary:
    backgroundColor: "{colors.slate-surface-1}"
    textColor: "{colors.chalk}"
    typography: "{typography.body-large}"
    rounded: "{rounded.xxl}"
    height: "50px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    typography: "{typography.body-large}"
    height: "50px"
  button-destructive:
    backgroundColor: "rgba(232,134,118,0.12)"
    textColor: "{colors.clay-bad}"
    rounded: "{rounded.xxl}"
    height: "50px"
  button-compact:
    typography: "{typography.callout}"
    rounded: "{rounded.lg}"
    padding: "0 14px"
    height: "36px"
  chip:
    backgroundColor: "{colors.slate-surface-1}"
    textColor: "{colors.chalk}"
    typography: "{typography.footnote}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "34px"
  chip-selected:
    backgroundColor: "{colors.workshop-lamp-soft}"
    textColor: "{colors.workshop-lamp-text}"
  badge:
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
    height: "22px"
  card:
    backgroundColor: "{colors.slate-surface-1}"
    rounded: "{rounded.xxl}"
    padding: "14px"
  input:
    backgroundColor: "{colors.slate-surface-1}"
    textColor: "{colors.chalk}"
    typography: "{typography.body-large}"
    rounded: "{rounded.xl}"
    padding: "0 14px"
    height: "48px"
  list-row:
    backgroundColor: "{colors.slate-surface-1}"
    typography: "{typography.body-large}"
    padding: "8px 14px"
    height: "48px"
  tab-bar:
    backgroundColor: "{colors.slate-surface-1}"
    rounded: "24px"
    height: "62px"
  toast:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.night-slate}"
    typography: "{typography.callout}"
    rounded: "{rounded.xxl}"
    padding: "12px 16px"
  sheet:
    backgroundColor: "{colors.slate-surface-1}"
    rounded: "{rounded.sheet}"
---

# Design System: e-usta mobile

## Overview

**Creative North Star: "Usta daftari" (The Craftsman's Ledger)**

A good master keeps a small notebook: the job, the address, the price, a phone number. Nothing in it is decorative, everything in it is trusted, and you can find any line in seconds. The app is that notebook made public. Prices are written the way a ledger writes them, as a service name, a dotted leader and a figure (`Pol kafeli ········ 80 000 so'm/m²`), so the eye runs straight from what to how much.

The world is a workshop after dark. A deep navy slate is the default ground (the app opens dark unless the system asks for light), and a single warm amber, the workshop lamp, marks the one thing you should do next: post a job, call the master, send the code. The light theme is a sheet of off-white paper with near-black ink; it keeps the same lamp, deepened so it still reads as text. Depth comes from stepping the slate (or the paper) up in tone, not from shadows.

The system rejects category clichés: no gradient heroes, no glow halos, no glassy cards, no rainbow icon tiles, no emoji standing in for icons, no hero-metric dashboards. When something needs emphasis, it gets weight, the lamp colour or position, never ornament.

**Key Characteristics:**
- One accent (workshop lamp amber) carrying every primary action; everything else is slate or paper neutrals plus three quiet status tones.
- Dark by default, light as an equal; both are hand-tuned palettes, never an inversion.
- Ledger-style information: label and value pairs, dotted price leaders, tabular numerals for every price and count.
- Tonal layering (bg → s1 → s2 → s3) for depth; shadows only on things that float.
- Native manners: system sheets and gestures, 44 pt (iOS) / 48 dp (Android) touch size, haptics on every meaningful press, Reduce Motion honoured.

## Colors

A night-slate ground lit by one warm lamp, with paper-and-ink as its daylight twin; status colours are muted earth tones (sage, wheat, clay) that inform without shouting.

### Primary
- **Workshop Lamp** (#F4A93B dark, #F2A13A light): the fill of primary buttons, the selected price pin, the active onboarding dot, the "post" slot in the tab bar, focus borders. Text placed on it is always **On-Lamp** (#1A1206), never white.
- **Lamp Text** (#F5B04D dark, #A15D07 light): the lamp when it has to be read as text or a thin stroke: category names on job cards, header tint, selected chip labels, links. The light value is deepened so it passes contrast on paper.
- **Lamp Wash** (rgba 244,169,59 at 12% dark / 242,161,58 at 14% light): selected chips, selected role cards, the tab bar's moving indicator, Android ripple, focus ring.

### Neutral
- **Night Slate** (#17212B) / **Paper** (#F4F4F1): the screen background (`bg`). Headers share it so the navigation bar disappears into the page.
- **Slate Deep** (#141D26) / **Paper Deep** (#ECECE8): `bg2`, a recessed ground.
- **Surface 1 → 3** (#1E2A36, #232E3C, #2B3846 dark; #FFFFFF, #F8F8F6, #EDEDE9 light): cards, sheets and inputs sit on s1; s2 is a raised inner panel; s3 fills thumbnails, skeletons, neutral icon tiles, segmented tracks and empty media.
- **Chalk / Ink** (#F5F5F5 / #0B0D12): primary text (`fg`).
- **Chalk Muted / Ink Muted** (#AEBBC8 / #525866): secondary text (`fg2`), body copy under headings, descriptions.
- **Chalk Faint / Ink Faint** (#8799AC / #686D76): tertiary text (`fg3`): timestamps, captions, placeholders, idle tab icons, chevrons.
- **Lines** (slate 16% / 28% dark; ink 7% / 12% light): `line` for separators and card borders, `line2` for input and chip borders and the sheet handle.

### Status
- **Sage** (#6DBE94 / #247A50): available, verified, active, switch "on".
- **Wheat** (#EFC35A / #7F6300): pending, busy.
- **Clay** (#E88676 / #B4402F): rejected, errors, destructive rows. Each status has a matching wash (`okSoft`, `warnSoft`, `badSoft`) used as badge and banner backgrounds, always paired through `toneColors()`.

### Named Rules
**The One Lamp Rule.** Exactly one amber-filled element per screen region: the next action. If two things are lit, one of them is wrong.

**The Paired Palette Rule.** Every colour comes from `useColors()`; components never pick hex values. The only raw colours in UI code are media overlays (`media.*`: scrim, veil and white on photos) and third-party brand marks (the Google logo).

**The Quiet Status Rule.** Status colour lives in small things (a 6 px dot, a badge label, a toggle track) on its own soft wash. It never fills a large area.

## Typography

**Font:** Onest (400 Regular, 500 Medium, 600 SemiBold, 700 Bold), bundled via `@expo-google-fonts/onest` and loaded before the splash hides. A contemporary grotesque with Cyrillic and Latin Uzbek coverage, wide enough to read at 12 px on a phone and tight enough for display sizes.

Text renders through `<Text variant tone>`, which applies the variant, the theme tone and a `maxFontSizeMultiplier` of 1.4. Weight is chosen per use with `weight`, not by inventing variants. Prices, counts, codes and timers set `tabular` so digits don't jitter.

### Hierarchy
- **Large Title** (Bold 700, 34/40, -1.3 tracking): onboarding slide titles only.
- **H1** (Bold 700, 28/34, -1): auth step titles.
- **H2** (SemiBold 600, 22/28, -0.6): detail screen titles (job title, master name), guest account title.
- **H3** (SemiBold 600, 19/24, -0.3): sheet titles, empty-state titles.
- **Headline** (SemiBold 600, 17/22): navigation bar titles.
- **Title** (SemiBold 600, 16/21): card titles, role options, contact-bar value.
- **Body Large** (Regular 400, 16/24): button labels, list-row titles, inputs, long-form descriptions.
- **Body** (Regular 400, 15/22): default running text, job card titles (SemiBold).
- **Callout** (Regular 400, 14/20): compact buttons, toasts, supporting copy.
- **Label** (SemiBold 600, 13/18): section headings and form labels, in `fg2`. Sentence case, never uppercase.
- **Footnote** (Regular 400, 13/18): metadata lines, chip labels, list-group titles.
- **Caption** (Regular 400, 12/16): timestamps, badges, hints, field errors.
- **Micro** (Medium 500, 11/14): tab bar labels and photo-count overlays only.

### Named Rules
**The Ledger Numerals Rule.** Any figure a user compares (price, budget, count, countdown) is `tabular`.

**The Sentence Case Rule.** No uppercase labels, no letter-spaced eyebrows above headings. A section is introduced by a Label in sentence case, or not at all.

## Layout

Single-column phone layouts on a 4 px base grid (`space` tokens, 2 px to 48 px). Screens use 16 px side padding (`size.screenPadding`), with 20 px inside auth and guest flows where content is sparse. Lists are FlashList with a 12 px separator between cards; detail screens stack sections with a 24 px gap (`space[6]`) and keep 4–8 px between a heading and its content.

The rhythm is tight inside a group and generous between groups: card internals use 4–12 px, groups of rows sit 24 px apart, and empty states take 40 px of vertical air.

Headers are native stacks with their bottom shadow turned off; catalog screens use a collapsing `SearchHeader` whose height is fed back as content inset. Fixed bottom surfaces (`BottomBar`, 74 px) reserve their height in the scroll content so nothing hides behind them. Safe areas are respected on every edge; keyboard-bearing screens use `KeyboardAvoidingView` plus `keyboardShouldPersistTaps="handled"`.

There are no tablet or landscape layouts yet; phone portrait is the only target.

## Elevation & Depth

Depth is tonal. The ground is `bg`; content sits one step lighter on `s1` (dark) or on white (light); nested fills step to `s2`/`s3`. A 1 px `cardBorder` hairline defines edges, so shadows can stay almost invisible.

**Shadow Vocabulary:**
- **Card** (dark `0 1px 2px rgba(0,0,0,0.28)`; light `0 1px 2px rgba(16,24,32,0.05), 0 4px 16px rgba(16,24,32,0.05)`): every resting surface, applied through `surface(colors)`.
- **Raised** (dark `0 12px 32px rgba(0,0,0,0.45)`; light `0 12px 32px rgba(16,24,32,0.14)`): things that float over content: the tab bar (`surface(colors, 'raised')`).
- **Control** (`0 1px 3px rgba(0,0,0,0.2)` / `0 1px 3px rgba(0,0,0,0.25)`): the selected segment and the switch knob.
- **Floating** (`0 10px 30px rgba(0,0,0,0.3)`): toasts.
- **Focus ring** (`0 0 0 3px` lamp wash): focused inputs and the active OTP cell.

Sheets use the system bottom-sheet backdrop (45% black); on iOS the contact bar uses the system chrome material blur, on Android a solid `s1`.

### Named Rules
**The Tonal First Rule.** Separate things with a tone step or a hairline before reaching for a shadow. A shadow means "this floats above the page", nothing else.

**The No Glow Rule.** No zero-offset coloured halos. Shadows always have a downward offset and a neutral colour.

## Shapes

Gently rounded, never pill-everything. Content containers (cards, list groups, sheets' inner blocks, toasts, the primary button) share one radius, 14 px (`radius.xxl`), so the whole app reads as one family of index cards. Inputs and medium controls take 12 px (`xl`), small controls and thumbnails 10 px (`lg`), badges 6 px (`sm`). Sheets open with 20 px top corners. Fully round (`pill`) is reserved for chips, dots, avatars, price pins and the switch.

Media is clipped to its container's radius with `overflow: hidden`; thumbnails sit on `s3` so a missing image still has a shape. Borders are 1 px (`line`/`line2`) or a hairline for separators inside a group, inset to align with text, not icons.

## Components

### Buttons
Calm, full-height and unmistakable. `Button` comes in **primary** (lamp fill, on-lamp text), **secondary** (s1 fill, `line2` border, fg text), **ghost** (no fill, used for skip, report and "I have an account") and **destructive** (clay wash, clay text). Regular height 50 px with 20 px side padding and 14 px radius; `compact` is 36 px tall, 14 px padding, 10 px radius, callout text. An optional leading icon sits 8 px before the label. Press: spring scale to 0.97 plus a light haptic (Android adds a lamp-wash ripple). Loading keeps the size, hides the label and centres a spinner in the label colour. Disabled: 40% opacity, still announced as disabled.

### Chips
Pills for filters, skills and picks. 34 px tall (30 px when static), 12 px side padding, footnote Medium. Idle: s1 fill with a `line2` border; selected: lamp-wash fill, lamp border, lamp-text label, plus a check icon when `checkable`. Selection fires a selection haptic.

### Badges
Small status labels: 22 px tall, 6 px radius, caption SemiBold in the tone's colour on the tone's wash, with an optional 6 px leading dot. Tones: ok, warn, bad, accent, muted.

### Cards
Index cards of the ledger. s1 surface, 1 px `cardBorder`, card shadow, 14 px radius, 14 px padding when `padded`. Pressable cards scale on press. Nested cards are not allowed: inside a card, separate parts with a hairline (see the master card's price block).

### Inputs
`TextField`: label above in Label/fg2, a 48 px field (s1 fill, `line2` border, 12 px radius, body-large text), optional prefix (the `+998` country code), hint or error below in caption. Focus turns the border lamp and adds the focus ring; error turns it clay and announces the message politely. Disabled fields drop to s2 with faint text. `CodeInput` renders six 12 px-radius cells over one invisible input that accepts SMS autofill.

### List groups and rows
Settings-style grouped lists: a footnote title, an s1 card with 14 px radius, rows at least 48 px tall with 14 px padding and 12 px gap. A row may lead with a 30 px icon tile (neutral s3/fg2 by default, lamp for the account row, clay wash for destructive rows), then title and subtitle, then a value, switch or chevron. Separators are hairlines inset past the icon.

### Navigation
**The floating ledger tab bar** is the signature component: a 62 px s1 bar with 24 px radius and the raised shadow, floating 16 px from the screen edges above the home indicator. A lamp-wash lens slides to the active slot with a stretchy spring (leading edge fast, trailing edge slow); dragging across the bar magnifies the icon under the finger with selection haptics. Idle icons are faint; active icons and labels turn lamp-text. The centre "post" slot is permanently lamp-coloured. Stack headers are flat, share the page background and tint back buttons with lamp text.

### Sheets, toasts and bars
- **Sheet:** gorhom bottom sheet with dynamic height (max 78% of the screen), s1 background, 20 px radius, a 36×5 `line2` handle, H3 title.
- **Toast:** an inverted pill (chalk on slate in dark, ink on paper in light), callout Medium, 14 px radius, floating shadow, 2.6 s, rising from the bottom.
- **BottomBar / ContactBar:** pinned to the bottom of detail screens with a hairline top border, showing a caption-over-title price summary on the left and the primary call action on the right.

### Switch and segmented control
iOS-sized switch (51×31) with an s3 track that fills sage when on; a white knob with control shadow slides in 150 ms. The segmented control is an s3 track with 2 px inset and an s1 selected segment carrying the control shadow.

### State components
- **EmptyState / ErrorState:** a 160 px line illustration on a soft s3 disc, H3 title, fg2 callout text (max 320 px wide) and up to two buttons, fading in with a 12 px rise.
- **Skeleton:** s3 blocks that pulse in opacity (1.4 s), shaped like the content they replace.
- **OfflineBanner:** a wheat-washed strip that slides down under the status bar while the connection is lost.

### Signature details
- **Ledger price rows** on master cards: service title, a dotted leader that fills the gap, then "from **80 000** so'm/m²".
- **Price pins** on the jobs map: pill labels with a 6 px tip, s1 with ink text, turning lamp-filled when selected.
- **Initial avatars:** when a master has no photo, initials sit on one of eight muted earth tones chosen deterministically from the id.
### Motion
Motion is short and physical. Durations: 150 ms (fast), 250 ms (base), 400 ms (slow), 600 ms (emphasis). Easing follows Material standard (`0.2, 0, 0, 1`) and decelerate (`0, 0, 0, 1`). Presses use a stiff spring (damping 18, stiffness 420). List items enter with a 12 px rise and fade, staggered 40 ms for the first 8 items only. Changing the theme plays a circular reveal from the touch point (420 ms). Every animation honours the system Reduce Motion setting.

## Do's and Don'ts

### Do:
- **Do** take every colour from `useColors()` and every status pair from `toneColors()`.
- **Do** build surfaces with `surface(colors)` (cards) or `surface(colors, 'raised')` (floating chrome) instead of hand-writing border and shadow.
- **Do** use `space`, `radius`, `size` and `icon` tokens for every dimension. Icon sizes come from `icon.size` (xs 14 / sm 16 / md 18 / lg 20 / xl 22 / tab 24 / xxl 28; lint rejects raw numbers) and strokes from `icon.stroke` (1.6 regular, 2.2 strong).
- **Do** use Lucide icons only, through the shared `IconProvider` defaults.
- **Do** keep one lamp-filled action per screen region and put it where the thumb is (bottom bar, sheet footer, auth footer).
- **Do** give every pressable element an accessibility role and label, and a touch area of at least `size.touch` (44 pt iOS / 48 dp Android), using `hitSlop={touchSlop(height, width)}` when the visual is smaller (chips, compact buttons, segments, switches already do).
- **Do** set `tabular` on prices, counts, codes and timers.
- **Do** design every list with its skeleton, empty and error state, using the shared components.
- **Do** check both themes; light and dark are equal citizens.

### Don't:
- **Don't** write hex or rgba values in components (media overlays and brand logos excepted).
- **Don't** use gradients, glows, glassy cards or decorative blur; the only blur is the native chrome material on iOS bottom bars.
- **Don't** colour-code icon tiles by decoration (no blue/green/purple settings tiles); tiles are neutral unless they carry the account or a destructive action.
- **Don't** add sparkles, confetti dots or emoji as decoration, in illustrations or in copy.
- **Don't** put white text on the lamp; use `onAccent` (#1A1206).
- **Don't** nest cards inside cards, or add a coloured bar down one side of a card.
- **Don't** use uppercase or letter-spaced eyebrow labels above headings.
- **Don't** add a new text variant, radius or spacing value for one screen; use the nearest token or change the system deliberately in `shared/theme`.
- **Don't** change the base palette (especially dark mode) without the product owner's sign-off.
