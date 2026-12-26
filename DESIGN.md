---
name: NyayaPath Design System
description: Calm, editorial civic-tech design system for free legal aid navigation in India (HLT-WEB-19) — Charcoal & Coral edition.
colors:
  charcoal: "#222B30"
  coral: "#E6644B"
  coral_light: "#F2765D"
  canvas: "#222B30"
  canvas_alt: "#1A2125"
  surface: "#2B363C"
  line: "#3B4850"
  line_strong: "#E6644B"
  ink: "#F7F4F2"
  ink_muted: "#D6DCE0"
  ink_subtle: "#B5C0C7"
  accent: "#F68B75"
  accent_hover: "#E6644B"
  accent_soft: "#1A2125"
  accent_line: "#E6644B"
  on_accent: "#1A2125"
  pink: "#E6644B"
  pink_deep: "#C94E37"
  caution: "#E6644B"
  caution_ink: "#FFDAD2"
  caution_soft: "#362523"
  caution_line: "#E6644B"
  on_caution: "#1A2125"
typography:
  display: "\"Newsreader\", \"Tiro Devanagari Hindi\", Georgia, serif"
  body: "\"Plus Jakarta Sans\", \"Hind\", system-ui, -apple-system, sans-serif"
  devanagari_display: "\"Tiro Devanagari Hindi\", Georgia, serif"
  devanagari: "\"Hind\", \"Plus Jakarta Sans\", system-ui, sans-serif"
  body_size: "16px"
  line_height: 1.6
  devanagari_line_height: 1.72
radii:
  panel: "16px"
  control: "12px"
  pill: "9999px"
shadows:
  card: "0 1px 2px rgba(0, 0, 0, 0.28), 0 8px 24px -12px rgba(0, 0, 0, 0.45)"
  lift: "0 2px 6px rgba(0, 0, 0, 0.34), 0 16px 36px -14px rgba(0, 0, 0, 0.55)"
---

# NyayaPath — Editorial Civic-Tech Design System (Charcoal & Coral)

## Visual Direction
- **Palette:** Deep Charcoal canvas (`#222B30` / `#1A2125`), Slate surface (`#2B363C`), warm off-white ink (`#F7F4F2`), Soft Coral primary accent (`#F68B75` with dark `#1A2125` text on buttons for WCAG AA+ contrast), and Vibrant Coral (`#E6644B`) borders/highlights.
- **Typography:** Authoritative serif headlines (`Newsreader`, tight tracking `-0.02em`) paired with crisp sans-serif UI (`Plus Jakarta Sans`, `tabular-nums` for dates, counts, and Helpline `15100`). Auto-switches to **`Tiro Devanagari Hindi`** (editorial serif headings) + **`Hind`** (clean humanist UI/body) when `हिंदी` is active.
- **Print Safety:** Dedicated `@media print` rules override the dark screen palette back to crisp dark text on white paper for the intake summary sheet.
