
# AGENTS.md — Portfolio Development Instructions

## 1. Project Objective

Build a premium, dark-themed, animated portfolio for Shivrajsinh Maharaul.

The website should communicate engineering ability through project demonstrations, architecture, implementation decisions, and technical work.

It must feel like a carefully designed personal engineering portfolio, not a generic developer template.

Read these files before implementation:
- `context.md`
- `design.md`
- `AGENTS.md`

Also inspect the existing repository, README files, package.json, and source code before making changes.

## 2. Existing Technology Stack

Preserve and work with the existing project setup:

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- GSAP
- @gsap/react
- lucide-react
- Existing Radix UI and shadcn dependencies where useful

Do not replace the existing framework or introduce unnecessary dependencies.

## 3. UI Library — Aceternity UI

Aceternity UI must be the primary UI component and visual-effects library.

Official documentation:
https://ui.aceternity.com/

Use Aceternity UI components where they meaningfully improve the design.

Explore and select suitable components for:
- Hero sections
- Animated backgrounds
- Spotlight effects
- Text animations
- Project cards
- Card hover interactions
- Navigation
- Timeline
- Visual transitions

Potential components to evaluate:
- Spotlight
- Background Beams
- Background Beams With Collision
- Text Generate Effect
- Typewriter Effect
- Moving Border
- Hover Border Gradient
- 3D Card Effect
- Wobble Card
- Bento Grid
- Tracing Beam
- Evervault Card
- Floating Navbar
- Lamp Effect
- Sparkles

These are suggestions, not a requirement to use every component.

Before integrating a component:
1. Read its official documentation.
2. Verify the required dependencies.
3. Check compatibility with the installed Next.js, React, and Tailwind versions.
4. Adapt its implementation to the existing project structure.
5. Keep reusable components organized.
6. Avoid copying unnecessary demo code.

Do not use Aceternity effects everywhere. Maintain a coherent visual language.

## 4. Theme Requirements

The entire website must use a dark-first visual system.

Suggested palette:

- Main background: #08090D
- Secondary background: #0D1017
- Elevated surface: #121722
- Border: #252B38
- Primary text: #F5F5F5
- Secondary text: #A1A8B5
- Muted text: #737C8C
- Accent: #8B9CFF
- Secondary accent: #38BDF8

These are starting values. Refine them into a consistent design-token system.

Requirements:
- Deep dark backgrounds.
- Clear text contrast.
- Subtle borders.
- Restrained gradients.
- Controlled accent colors.
- Soft glows only where appropriate.
- Consistent card surfaces.
- No unnecessary bright backgrounds.
- No light-theme sections mixed into the design.

The visual result should feel sophisticated, not excessively neon or cyberpunk.

## 5. Design Direction

Combine:
- Premium dark editorial design.
- Modern engineering aesthetics.
- Aceternity UI visual effects.
- Strong typography.
- Carefully structured layouts.
- Purposeful animation.

Avoid:
- Generic portfolio templates.
- Excessive glassmorphism.
- Random gradients.
- Too many glowing elements.
- Excessive rounded cards.
- Unnecessary decorative icons.
- Repetitive card grids.
- Overloaded hero sections.
- Animation that interferes with reading.

## 6. Website Sections

Implement the following sections as a cohesive experience.

### Navigation
- Clean, compact navigation.
- Name or personal identity.
- Links to major sections.
- Resume link only if an actual resume exists.
- Contact CTA.
- Responsive mobile navigation.
- Consider Aceternity's Floating Navbar if it fits the design.

### Hero
- Strong visual introduction.
- Name and professional positioning.
- Backend engineering focus.
- Go and C++ included in the technical identity.
- A concise introduction.
- Links to GitHub, LinkedIn, and projects.
- Carefully selected Aceternity background effect.
- Clear visual hierarchy.

Avoid generic claims such as "I build the future" or "I am a passionate developer."

### About
- Explain the approach to software engineering.
- Highlight Computer Science foundations.
- Discuss backend engineering interests.
- Keep the writing natural and concise.

### Featured Projects

This is the most important section.

Feature:
1. SpendGrid
2. Lattice
3. NoteItDown, if verified

Each project should include:
- Project name.
- Purpose and user problem.
- What the application actually does.
- Important engineering decisions.
- Architecture or implementation highlights.
- Technology stack as supporting information.
- Live demo, repository, and documentation links where available.

Do not make project descriptions into technology lists.

Use visual hierarchy and distinct layouts instead of repeating identical cards.

### Engineering and Architecture
- Explain layered architecture.
- Show request flow where useful.
- Explain separation of concerns.
- Show database and infrastructure integration.
- Use diagrams only when they represent real or clearly labeled conceptual architecture.

Do not present a conceptual architecture as the exact architecture of every project.

### Technical Capabilities
Organize capabilities into meaningful groups:
- Languages.
- Backend engineering.
- Databases.
- Authentication and security.
- Frontend integration.
- Developer tools.

Avoid skill percentage bars and fabricated proficiency scores.

### Journey
- Present actual educational and project milestones.
- Do not invent employment history, dates, or achievements.
- Keep the timeline concise.

### GitHub
- Link to the GitHub profile.
- Use contribution or statistics widgets only if they load reliably.
- Provide a fallback if an external statistics service fails.

### Contact
- Clear email contact.
- GitHub and LinkedIn links.
- A concise closing statement.
- Do not add a nonfunctional contact form.

## 7. Animation Guidelines

Use:
- Aceternity UI for signature visual effects.
- Framer Motion for component-level interactions and transitions.
- GSAP for carefully selected scroll-driven or timeline animations.

Rules:
- Every animation should serve a purpose.
- Avoid multiple animation libraries controlling the same element.
- Avoid excessive scroll hijacking.
- Avoid unnecessary motion on text-heavy sections.
- Keep animations smooth and performant.
- Respect `prefers-reduced-motion`.
- Ensure content remains visible if animation fails.
- Avoid layout shifts during animation.

## 8. Technical Implementation

- Use Server Components by default.
- Add `"use client"` only where required.
- Keep components modular and reusable.
- Use strict TypeScript.
- Avoid `any` unless absolutely necessary.
- Use semantic HTML.
- Keep styles consistent through reusable design tokens.
- Optimize images and fonts.
- Avoid unnecessary client-side JavaScript.
- Keep accessibility in mind.
- Ensure keyboard navigation works.
- Provide visible focus states.
- Add meaningful alt text.

## 9. Responsive Design

The website must work properly on:
- Mobile phones.
- Tablets.
- Laptops.
- Large desktop screens.

Do not simply shrink desktop layouts.

Review:
- Navigation behavior.
- Hero spacing.
- Typography.
- Project presentation.
- Grid layouts.
- Animation performance.
- Overflow and horizontal scrolling.

## 10. Accuracy and Content

Use `context.md` as the source of truth.

Inspect the actual repositories before adding detailed claims.

SpendGrid:
https://github.com/Shivraj1712/SpendGrid

Lattice:
https://github.com/Shivraj1712/Lattice

Profile:
https://github.com/Shivraj1712/Shivraj1712

Important:
- Clearly distinguish Lattice V1 from V2.
- Inspect the current Lattice implementation before documenting V2.
- Never invent features or technology stacks.
- Do not fabricate statistics or performance metrics.
- Do not claim experience that is not documented.
- Do not invent screenshots or pretend illustrative mockups are real product screenshots.

## 11. Quality Assurance

After implementation:

1. Run the production build.
2. Run lint checks.
3. Run TypeScript checks.
4. Fix errors and warnings introduced by the implementation.
5. Review every section.
6. Test responsive layouts.
7. Test all navigation and project links.
8. Test animations and reduced-motion behavior.
9. Check browser console errors.
10. Check accessibility and contrast.
11. Verify Aceternity UI components work with the existing setup.

Do not claim completion if the build fails.

## 12. Working Rules

- Inspect before modifying.
- Reuse existing project structure where appropriate.
- Avoid unnecessary rewrites.
- Do not remove existing useful functionality without reason.
- Do not add fake data.
- Do not add placeholder sections that appear finished.
- Do not commit or deploy without explicit permission.

The final result should demonstrate not only what Shivrajsinh has built, but also how he approaches software engineering.
