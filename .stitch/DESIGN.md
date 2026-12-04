# Design System Specification: ZCGIS Central Asia B2B Platform

## 1. Visual Theme & Atmosphere
- **Aesthetic**: Enterprise Geospatial Tech — inspired by Esri, Trimble, and Hexagon. Clean, authoritative, engineering-grade, non-governmental.
- **Brand Identity**: ZCGIS (中策资讯 / Чжунцэ Информационные Технологии), founded in 1999 (25+ years GIS & surveying heritage, Triple Class-A qualifications, Xi'an Silk Road Hub serving Central Asia).
- **Atmosphere**: High-contrast precision. Deep authoritative Navy (`#0F294A`) for hero, navigation accents, and dark data visualizations; crisp Light sections alternating `#FFFFFF` and `#F4F7FA` for high-readability technical content; vibrant Geospatial Cyan (`#00A8E8`) for primary actions, active states, and telemetry highlights.

## 2. Color Palette & Roles
- **Primary Navy (`#0F294A`)**: Hero background, dark header/footer surfaces, primary brand wordmark, authoritative data headers.
- **Accent Cyan (`#00A8E8`)**: Primary CTA buttons (`Запросить расчет`, `Открыть 3D-демо`), active navigation indicators, geospatial highlight accents.
- **Hover Blue (`#2563EB`)**: Interactive hover state for primary actions and links.
- **Telegram Accent (`#26A5E4`)**: Dedicated Telegram conversion buttons (floating widget & mobile sticky bottom bar).
- **Surface Pure White (`#FFFFFF`)**: Primary light section background and elevated cards.
- **Surface Mist (`#F4F7FA`)**: Alternating light section background, table headers, subtle containers.
- **Text Primary (`#1E293B`)**: High-contrast slate charcoal for headings and body copy on light surfaces.
- **Text Muted (`#64748B`)**: Secondary metadata, captions, technical labels, and subtitles.
- **Borders & Dividers**: Crisp `1px` structural borders (`#E2E8F0` on light surfaces, `rgba(255,255,255,0.12)` on dark navy surfaces).

## 3. Typography Rules (Cyrillic-First)
- **Headings**: `Montserrat` (Bold 700 / SemiBold 600, full Cyrillic support). Tight tracking (`-0.02em`) on hero display titles.
- **Body & Technical Tables**: `Inter` (Regular 400 / Medium 500 / SemiBold 600, full Cyrillic support). Tabular numerals for coordinates (`WGS84`, `СК-42`, `СК-95`) and metrics.
- **Cyrillic Expansion Rule**: Russian strings are ~25% longer than English. All buttons, badges, and navigation links MUST use flexible width (`min-w-fit`, generous horizontal padding `px-6`, `whitespace-nowrap`) so Cyrillic text never wraps awkwardly or overflows containers.
- **Mobile Hero Scale**: On mobile (`390px`), Hero H1 is `26px` with tight readable line-height (`1.25`) and full-width vertically stacked CTA buttons.

## 4. Layout, Geometry & Component Principles
- **Corner Roundness**: Precision architectural `8px` (`ROUND_EIGHT`) for cards, modals, and inputs; `6px–8px` for buttons. No overly playful pill shapes on primary enterprise cards.
- **Elevation**: Clean architectural depth — subtle hairline borders (`1px solid #E2E8F0`) paired with soft ambient shadows on interactive cards rather than heavy drop shadows.
- **Section Rhythm**: Strict alternation between `#FFFFFF` and `#F4F7FA` below the Dark Navy (`#0F294A`) hero, with generous vertical whitespace (`80px–96px` desktop, `48px` mobile).
- **Responsive Breakpoints**:
  - Desktop (`1440px`): 12-column grid, 2x2 solutions grid, 4-column trust bar, side-by-side 3D WebGIS preview + inquiry form.
  - Tablet (`768px`): 2-column trust bar, 2-column solutions grid.
  - Mobile (`390px`): Static lightweight hero background (no heavy 3D/video), stacked full-width CTAs, accordion cards for technical tables (zero horizontal overflow), fixed bottom conversion bar split 40% Telegram (`#26A5E4`) + 60% Quote CTA (`#00A8E8`).
