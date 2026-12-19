# UI design

The interface uses Material 3 with a light-only theme and a single accent colour. The same components, spacing scale, and colour roles are used on every screen.

## Colour

The theme is pure white with opaque surfaces. There is no dynamic colour and no wallpaper-based palette.

| Role | Value |
|---|---|
| Background and surface | `#FFFFFF` |
| Surface container low | `#F9F9FB` |
| Surface container | `#F4F4F7` |
| Surface container high | `#EFEFF3` |
| Surface container highest | `#E8E8EE` |
| On surface | `#0B0B0F` |
| On surface variant | `#5A5A66` |
| Outline | `#C3C3CC` |
| Outline variant | `#E6E6EC` |
| Accent | `#6366F1` |

Status colours are green `#10B981` for OK, amber `#F59E0B` for warnings, and red `#EF4444` for danger.

The theme files use `Theme.Material3.Light.NoActionBar`. `tools/GenThemeOverlays.java` generates `theme_overlays.xml`; do not edit that file by hand. `BaseActivity` applies the accent overlay.

## Cards and controls

Cards use a 1 dp outline stroke in the outline variant colour. Lists use surface container tints to separate sections. Sliders and toggles use the accent colour.

## Spacing and type

| Token | Values |
|---|---|
| Spacing | `space_4` to `space_32` |
| Text size | `text_12` to `text_20` |
| Corner radius | `radius_sm` to `radius_pill` |

The app ships the Manrope font (OFL 1.1).

## Navigation

Five bottom tabs: **Home**, **Apps**, **Toolbox**, **Modules**, **Settings**. The Toolbox tab lists every privileged feature, grouped into Performance, System, Tools, and Device, and each row names the tier it needs. A feature is registered in `FeatureRegistry`, which supplies its section, access label, and destination.

## Honest states

A screen shows the tier a feature needs and what is missing. When a value cannot be read without a tier, the screen says it requires shell or root. It does not show a placeholder value.

## Related

- [Architecture overview](overview.md)
- [Privilege model](privilege-model.md)
