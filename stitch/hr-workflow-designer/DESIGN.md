---
name: HR Workflow Designer System
colors:
  surface: '#fbf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fbf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f4'
  surface-container: '#f0edee'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e3'
  on-surface: '#1b1b1d'
  on-surface-variant: '#44474c'
  inverse-surface: '#303031'
  inverse-on-surface: '#f3f0f1'
  outline: '#75777d'
  outline-variant: '#c5c6cc'
  surface-tint: '#555f70'
  primary: '#212b3a'
  on-primary: '#ffffff'
  primary-container: '#374151'
  on-primary-container: '#a3adc0'
  inverse-primary: '#bdc7db'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#362811'
  on-tertiary: '#ffffff'
  tertiary-container: '#4e3e25'
  on-tertiary-container: '#c0a989'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e3f7'
  primary-fixed-dim: '#bdc7db'
  on-primary-fixed: '#121c2a'
  on-primary-fixed-variant: '#3d4757'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#f8dfbc'
  tertiary-fixed-dim: '#dbc3a2'
  on-tertiary-fixed: '#261905'
  on-tertiary-fixed-variant: '#55442b'
  background: '#fbf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e3'
typography:
  h1:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.015em
  h3:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-base:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  mono-ui:
    fontFamily: Space Grotesk
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: '0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  container-margin: 32px
  gutter: 16px
---

## Brand & Style

The design system is defined by a "utility-first premium" aesthetic. It balances the structural rigor of a productivity tool with the tactile softness of a modern creative suite. The goal is to make complex HR logic feel approachable and organized.

The brand personality is **composed, efficient, and transparent**. It utilizes heavy whitespace to reduce cognitive load during complex workflow mapping. High-quality typography and subtle depth effects replace loud decorative elements, ensuring the focus remains entirely on the user's data and process logic.

## Colors

This design system employs an off-white canvas (`#F9FAFB`) to reduce eye strain and provide a sophisticated backdrop for active elements. The primary palette is monochromatic, relying on `neutral-900` for text and `neutral-400` for secondary UI scaffolding.

Accent colors are reserved strictly for **functional identification** within the workflow designer:
- **Green**: Completion states, triggers, or "Start" nodes.
- **Blue**: Action steps and integrations.
- **Orange**: Conditions, branching logic, or warnings.
- **Purple**: Approvals and human-in-the-loop tasks.
- **Dark Gray**: Administrative or utility nodes.

Interactive states (hover/active) should use subtle shifts in background tint rather than aggressive color changes.

## Typography

The typography system relies on **Inter** for its exceptional readability in dense UI environments. The hierarchy is established through weight and subtle scale shifts rather than dramatic size differences.

- **Headlines**: Use semi-bold weights with negative letter-spacing to achieve the "Linear-style" premium feel.
- **Body Text**: Optimized at 14px for density. Workflow node descriptions should use `body-sm`.
- **Labels**: Uppercase labels are used sparingly for metadata or small headings within sidebars to provide contrast without increasing font size.

## Layout & Spacing

The layout utilizes a 4px baseline grid. The primary interface consists of a fixed-width left sidebar (240px-280px) for navigation and a fluid main canvas for the Workflow Designer.

Spacing should be generous around major layout sections (`xl`) but tight within functional components like nodes or property panels (`sm` to `md`). This "breathing room" at the macro level prevents the app from feeling cluttered, while density at the micro level maintains the tool's utility.

## Elevation & Depth

This design system uses **Tonal Layers** combined with **Ambient Shadows**. Instead of heavy borders, depth is communicated by stacking surfaces:

1.  **Level 0 (Background):** Off-white `#F9FAFB`.
2.  **Level 1 (Cards/Nodes):** Pure white `#FFFFFF` with a very soft, multi-layered shadow (e.g., `0 1px 3px rgba(0,0,0,0.02), 0 8px 24px rgba(0,0,0,0.04)`).
3.  **Level 2 (Popovers/Modals):** Pure white with a more pronounced shadow and a thin `1px` border in `neutral-100`.

Borders are used minimally, primarily as separators within a single surface rather than to define the surface itself.

## Shapes

The shape language is friendly yet professional, utilizing large radii to soften the technical nature of workflow diagrams.

- **Nodes & Cards**: Use a `12px` or `16px` radius to create a distinct, modern container.
- **Inputs & Buttons**: Use a slightly tighter `8px` radius to maintain a sense of precision for interactive elements.
- **Selection States**: Use a soft-rounded "focus ring" with 2px offset for accessibility.

## Components

### Buttons
Primary buttons use `neutral-900` with white text for high contrast. Secondary buttons use a transparent background with a `neutral-200` border, inspired by Notion's ghost-style interaction.

### Workflow Nodes
Nodes are the core component. They feature a white surface, a `12px` radius, and a subtle left-accent border (4px) corresponding to their functional color (Green, Blue, etc.). Node headers should use `body-sm` semi-bold.

### Inputs
Fields use a white background with a `1px` border in `neutral-200`. On focus, the border transitions to `neutral-900` or `accent-blue` with a soft glow.

### Sidebars & Property Panels
These should have a subtle background tint (`neutral-50`) to separate them visually from the infinite canvas. Use `label-caps` for section headers within these panels.

### Additional Components
- **Connection Lines**: Smooth, curved Bezier paths in `neutral-300` with animated "flow" indicators for active paths.
- **Mini-map**: A small, high-radius (`16px`) floating overlay in the bottom right corner of the canvas.