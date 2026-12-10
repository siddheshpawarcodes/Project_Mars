# Changing the content

Almost everything is in two files. You do not need to touch the components.

| To change… | Edit |
|---|---|
| Company name, tagline, description, menu | `app/lib/site.ts` |
| Chapter headlines and paragraphs (Ignition, Liftoff, Orbit, Landing, Mission control) | `chapters` in `app/lib/data.ts` |
| The six capability cards | `capabilities` in `app/lib/data.ts` |
| The three case studies | `projects` in `app/lib/data.ts` |
| Statistics and "What we build" list | `stats`, `services` in `app/lib/data.ts` |
| Quality gauges | `gauges` in `app/lib/data.ts` |
| Contact recipient / sender | `.env.local` (`CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) |
| Colours, fonts | top of `app/globals.css` |
| Backdrop colours per section | `app/lib/scene/palettes.ts` |
| Where Mars sits in each section | `app/lib/sections.ts` (`mars` value: x, y, size, spin, light) |

## Adding or removing a capability or project

Each item has an `id`. Its drawing is looked up by that id in `app/ui/visuals/capability-art.tsx` or
`project-art.tsx`. To add one, add the data entry, then add a matching drawing entry (or reuse an existing one).

## Reordering sections

Change the order in `app/page.tsx` and in `SECTIONS` in `app/lib/sections.ts` (the second list drives the 3D scene and the side dots).
