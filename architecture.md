# Architecture & Design

## Design Movement
Playful productivity dashboard: a soft-glass UI with lavender gradients, rounded editorial cards, and small motion moments that make task completion feel rewarding.

## Core Principles
- Calm focus: generous space and a quiet paper-like canvas keep the list readable.
- Progress is visible: the completion ring and summary card make momentum tangible.
- Motion has meaning: cards enter gently, checkboxes pop, and completed items soften rather than disappear.
- Friendly by default: Hindi-first copy and approachable microcopy reduce friction.

## Color Philosophy
Deep ink-purple provides structure, while lavender, sky blue, and warm peach accents make the product feel optimistic without becoming childish. The signature gradient moves from blue-violet to lilac and anchors the primary action.

## Layout Paradigm
A two-column asymmetric workspace: a compact progress rail on the left and the task stream on the right, collapsing into a single scrollable flow on mobile.

## Signature Elements
- An orbiting dot around the completion ring.
- Frosted cards with a faint inner border and soft colored shadows.
- Rounded task rows with a color-coded category dot and animated completion state.

## Interaction Philosophy
Every action confirms itself in place. Add is a focused primary action, filters are lightweight pills, deletion is explicit but low-noise, and completed tasks remain visible so progress feels earned.

## Animation
Use short 180–420ms ease-out transitions. Stagger task-row entry, use a spring-like checkbox pop, and animate the progress ring with a stroke dashoffset. Respect reduced-motion preferences.

## Typography System
Use a system-friendly sans stack with strong weight contrast: 700–800 for headlines, 600 for task titles, and 400–500 for supporting copy. Hindi and Latin text should share the same readable stack.

## Brand Essence
TaskGlow is a cheerful focus companion for people who want a less intimidating way to keep up with everyday work. Personality: warm, clear, energizing.

## Brand Voice
Headlines are confident and compact. CTAs are direct and encouraging. Examples: “Aaj ka focus” and “Bas ek kaam aur.”

## Wordmark & Logo
A small four-point spark mark beside the TaskGlow name, suggesting a completed task emitting momentum.

## Signature Brand Color
Glow violet `#7766F5`.

## Technical Architecture
React + TypeScript + Vite in the initialized Webdev starter. The current feature is intentionally client-side: task state is persisted under `taskglow.tasks.v1` in localStorage, avoiding an account/database requirement while keeping the app useful immediately.
