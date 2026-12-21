---
version: alpha
name: Cinema Gallery
description: Cinema-dark gallery with glass controls, warm ivory type, and champagne accents.
colors:
  primary: "#f3f1ec"
  secondary: "#9a968c"
  neutral: "#070709"
  surface: "#0b0b0e"
typography:
  headline-display:
    fontFamily: Source Serif 4
    fontSize: 64px
    fontWeight: 500
    lineHeight: 0.95
  body-md:
    fontFamily: Outfit
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label-sm:
    fontFamily: Outfit
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.08em
spacing:
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
rounded:
  none: 0px
  sm: 8px
  lg: 18px
---

## Overview

A cinema-dark gallery. Photographs carry the page. Controls are tactile glass with a warm ivory and champagne finish, English by default, and quiet enough to stay behind the work.

## Colors

- **Primary (#f3f1ec):** Warm off-white for titles and essential controls.
- **Secondary (#9a968c):** Muted silver for metadata, filters, and secondary labels.
- **Neutral (#070709):** True-black canvas.
- **Surface (#0b0b0e):** Raised panels and glass drawers.

## Typography

Display titles use Source Serif 4. Interface labels use Outfit.

## Layout

Mobile-first. Generous negative space. Full-bleed hero, then a spare gallery grid.

## Elevation & Depth

Depth comes from the photographs, a thin border, and a soft scrim. No heavy cards.

## Shapes

Mostly sharp. Device mockups use a restrained radius so the photograph stays the subject.

## Components

Filters use a sliding glass pill. Download and print actions are satin-rimmed buttons with a short press response. Detail views carry a soft glow taken from the active photograph. Gallery cards may tilt a few degrees under a pointer, with a quiet sheen and edge light.

## Do's and Don'ts

- Do keep photographs full-bleed and watermarked in every public preview.
- Do keep UI strings in `src/config/copy.ts` so the gallery is easy to customize or translate.
- Do keep motion slow and optional: honor reduced-motion settings.
- Don't let chrome compete with the photographs.
