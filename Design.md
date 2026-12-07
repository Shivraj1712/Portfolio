
# Design System — Dark Aceternity Portfolio

## 1. Design Vision

Create a premium, dark-themed engineering portfolio that combines modern interface design, editorial typography, and carefully selected Aceternity UI effects.

The portfolio should feel:
- Sophisticated.
- Technical.
- Modern.
- Minimal but visually rich.
- Confident without being exaggerated.
- Animated without being distracting.

The design must communicate engineering depth through the way projects are presented.

This is not a conventional portfolio template and should not look like a SaaS dashboard.

## 2. Theme

Dark theme only.

### Color Palette

| Purpose | Color |
|---|---|
| Main background | #08090D |
| Secondary background | #0D1017 |
| Elevated surface | #121722 |
| Card background | #10141D |
| Primary text | #F5F5F5 |
| Secondary text | #A1A8B5 |
| Muted text | #737C8C |
| Border | #252B38 |
| Primary accent | #8B9CFF |
| Secondary accent | #38BDF8 |

Use these as design tokens and refine them consistently.

### Background Treatment

Use a combination of:
- Deep solid dark backgrounds.
- Very subtle radial gradients.
- Restrained accent lighting.
- Subtle grid or dot patterns.
- Selective Aceternity background effects.

Do not apply a gradient to every section.

Avoid bright neon backgrounds and excessive glow.

## 3. Typography

Use a distinctive typography system.

Suggested direction:
- Headings: Space Grotesk, Sora, or a similar geometric sans-serif.
- Body: Inter or Geist.
- Technical labels: JetBrains Mono.

Typography should create a strong hierarchy.

Use:
- Large, confident hero typography.
- Medium-sized section headings.
- Readable body text.
- Small uppercase technical labels.
- Monospace labels for metadata and technical details.

Avoid excessively small text.

## 4. Aceternity UI

Aceternity UI is the primary visual component library.

Official website:
https://ui.aceternity.com/

Choose components based on the actual layout and design requirements.

### Hero
Possible components:
- Spotlight.
- Background Beams.
- Text Generate Effect.
- Typewriter Effect.
- Lamp Effect.

Use one or two effects together at most.

### Navigation
Possible component:
- Floating Navbar.

Keep navigation compact and readable.

### Projects
Possible components:
- 3D Card Effect.
- Hover Border Gradient.
- Moving Border.
- Bento Grid.
- Wobble Card.

Project cards should prioritize project information over decorative effects.

### Engineering Sections
Possible components:
- Tracing Beam.
- Bento Grid.
- Hover Border Gradient.

### Decorative Background
Possible components:
- Grid and Dot Backgrounds.
- Background Beams.
- Spotlight.

Use subtle effects and preserve text readability.

### Important Integration Rule

Aceternity UI components are often copied into a project and may require dependencies or configuration.

Inspect official component instructions and adapt them to the current project.

Do not assume that installing a single package automatically provides every Aceternity component.

Do not force a component into a section where it does not improve the experience.

## 5. Page Layout

### Navigation

- Compact navigation.
- Dark translucent surface where appropriate.
- Subtle border.
- Clear active-section indication.
- Smooth scrolling.
- Mobile-friendly menu.

### Hero Section

The hero should immediately establish the portfolio's identity.

Suggested composition:

- Small label: BACKEND ENGINEERING / COMPUTER SCIENCE
- Main heading: Shivrajsinh Maharaul
- Positioning: Backend Engineer | Go | C++ | Computer Science
- Short introduction focused on building backend systems and understanding the engineering behind them.
- GitHub and LinkedIn links.
- Explore Projects CTA.

Visual direction:
- Large typography.
- Dark background.
- Restrained spotlight or beam effect.
- Subtle animated details.
- Strong spacing.
- No unnecessary floating technology icons.

### About Section

A concise editorial section explaining:
- Interest in backend systems.
- How projects shape engineering understanding.
- Focus on APIs, databases, authentication, and architecture.
- Computer Science foundations.

Use clean typography and avoid a wall of text.

### Featured Projects

This section should receive the greatest visual attention.

#### SpendGrid

Show:
- Project identity.
- Finance and expense management purpose.
- Real application screenshots if available.
- Expense management functionality.
- Backend architecture.
- Authentication and database decisions.
- Live demo and source links.

Visual direction:
- Large feature card.
- Prominent project preview.
- Technical details in a secondary visual column.
- Subtle hover interaction.

#### Lattice

Show:
- Developer project showcase purpose.
- User accounts and public project publishing.
- Discovery and profiles.
- Collaboration context.
- V1 implementation.
- V2 upgrade as ongoing work.

Do not describe V2 features or technology until verified.

Visual direction:
- Distinct composition from SpendGrid.
- Strong product presentation.
- Architecture and collaboration details.
- Live demo and source links.

#### NoteItDown

Include only if its implementation and repository can be verified.

Do not allow a smaller project to distract from the two main featured projects.

### Architecture Section

Present the engineering thought process visually.

Possible conceptual request flow:

Client
  ↓
API Layer
  ↓
Application / Business Logic
  ↓
Data Access
  ↓
Database and External Integrations

This is a general mental model, not a claim that every project implements precisely the same architecture.

Use subtle diagrams, connecting lines, labels, and restrained motion.

### Technical Capabilities

Create visually organized groups rather than a large wall of logos.

Suggested categories:
- Languages: Go, C++.
- Backend: Fiber, REST APIs, middleware, authentication.
- Data: PostgreSQL, Redis, MongoDB.
- Security: JWT, bcrypt, OAuth.
- Frontend integration: React, Next.js, TypeScript.
- Tools: Git, GitHub, Docker, Postman, Linux.

No skill percentage bars.

### Journey Section

Use a clean timeline or editorial layout.

Only include verified milestones.

Avoid fabricated employment experience, dates, awards, and achievements.

### GitHub Section

Include:
- GitHub profile link.
- Contribution activity if available.
- Statistics only if external services load reliably.
- A graceful fallback for failed widgets.

Keep this section visually secondary to projects.

### Contact Section

Use a simple, memorable final section.

Include:
- Email.
- GitHub.
- LinkedIn.
- Portfolio identity.

Use a strong heading and minimal visual decoration.

## 6. Motion and Interaction

The site should feel alive but controlled.

Use:
- Smooth section reveals.
- Subtle card hover movement.
- Text reveal animations.
- Spotlight movement.
- Border transitions.
- Carefully timed entrance animations.
- Scroll-linked effects where meaningful.

Use Aceternity UI for signature effects.

Use Framer Motion for component transitions and interactions.

Use GSAP for selected advanced scroll animations or timelines.

Avoid:
- Constant background movement.
- Excessive parallax.
- Overlapping animations.
- Long loading animations.
- Scroll hijacking.
- Animations that delay access to content.

Support reduced-motion preferences.

## 7. Spacing and Composition

- Use generous section spacing.
- Maintain a consistent content width.
- Avoid overcrowding.
- Align content to a clear grid.
- Vary project layouts to create visual rhythm.
- Use borders and surface contrast to separate sections.
- Keep text line lengths comfortable.

Use a consistent spacing scale.

## 8. Cards and Surfaces

Cards should use:
- Dark elevated surfaces.
- Subtle borders.
- Restrained shadows.
- Consistent internal spacing.
- Clear typography.

Avoid making every element a rounded card.

Use different compositions for projects, technical capabilities, and timeline content.

## 9. Responsive Behavior

Mobile:
- Simplified navigation.
- Smaller hero typography.
- Single-column project layouts.
- Reduced decorative effects.
- Touch-friendly interactions.

Tablet:
- Balanced two-column layouts where appropriate.
- Proper spacing and typography.

Desktop:
- Rich project compositions.
- Wider content layouts.
- More expressive but controlled animation.

No horizontal overflow at any breakpoint.

## 10. Final Design Standard

The finished website should feel like a premium personal engineering portfolio built with intention.

It should not resemble:
- A generic developer template.
- A dashboard.
- A gaming interface.
- A neon cyberpunk landing page.
- A collection of unrelated animation demos.

Use Aceternity UI as a coherent design system, not as a checklist of effects.

The central objective:

**Show the engineering behind the projects, not just the technologies used to build them.**
