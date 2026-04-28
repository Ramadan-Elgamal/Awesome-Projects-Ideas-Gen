# Design Direction: "Ignite" (AI Project Idea Generator)

## 1. Core Personality & Concept

**The Problem:** Developers are stuck in "tutorial hell." They want to build something real for their portfolio or weekend hackathon, but they lack the initial spark of a well-scoped, unique idea. 
**The Feeling:** Clarity, inspiration, and momentum. The app should feel less like a tool and more like an ignition switch. It needs to instantly cut through the noise and give developers a structured, actionable path forward.

**Brand Attributes:**
- **Pragmatic, not magical:** It’s an AI tool, but it shouldn't hide behind sparkly "AI magic." It should feel like a sharp, reliable developer utility.
- **Focus-driven:** Zero clutter. The generated idea is the hero.
- **Dark-first:** Tailored to developer environments (IDEs, terminals).

---

## 2. Visual Language

The visual system borrows from modern IDEs and CLI tools—highly structured, typography-led, and rich in contrast.

**Color Palette**
- **Backgrounds:** Deep canvas (`#0D0D12`). Surface cards slightly elevated (`#1A1A24`). Dark mode by default.
- **Accents:** A vibrant, electric accent color (e.g., Cyan `#00F0FF` or Neon Purple `#B026FF`) used strictly for the "Generate" actions and AI-driven insights. 
- **Text:** High-contrast off-white (`#EDEDED`) for primary text, muted slate (`#8A8A93`) for secondary metadata.

**Typography**
- **UI & Reading:** `Inter` or `Geist Sans` for clean, legible interfaces.
- **Data & Tech:** A monospace font (`JetBrains Mono` or `Fira Code`) for tech stack tags, difficulty metrics, and code-related outputs. This grounds the app in a developer context.

**Shape & Space**
- Crisp edges with very subtle rounding (e.g., `4px` or `6px` border radius). No overly friendly, bubbly UI.
- Use of subtle 1px borders (`border-white/10`) to separate sections rather than heavy drop shadows.

---

## 3. Interaction Patterns

How the app behaves is just as important as how it looks. It should feel snappy and responsive.

**The "Generate" Loop (The Core Hook)**
- Generating an idea should feel substantial. When the user clicks "Generate," the button should morph into a subtle glowing or pulsing state.
- The result shouldn't just pop in. Use a rapid staggered fade-in or a brief typing effect for the title to build a micro-second of anticipation.

**Progressive Disclosure**
- When an idea is generated, show the **Title**, **Description**, and **Tech Stack** first.
- Keep the heavy details (Milestones, Time Estimates) tucked in an expandable "View Blueprint" accordion or secondary tab. Don't overwhelm the user immediately.

**Tactile Feedback**
- Tags (like "Next.js" or "Beginner") should have slight hover elevations.
- The "Regenerate" button should be highly accessible, perhaps with an icon that physically spins `180deg` on click to reinforce the feeling of "rolling the dice."

---

## 4. Tone of Voice

The app speaks developer. It is direct, encouraging, and devoid of marketing fluff or corporate jargon.

- **Empty States:** Instead of "You have no saved ideas," use "Your library is empty. Let's generate something to build."
- **Input Placeholders:** "e.g., React, Python, Web3..." or "What are you trying to learn?"
- **Error States:** "The LLM timed out. Let's try pinging it again." or "Oops, that prompt was a bit too vague."
- **Microcopy:** Use terms like "Export Blueprint," "Regenerate," and "Save to Local." 

---

## 5. Use Cases in Motion

**Scenario A: The Weekend Hacker**
1. User lands on the minimal homepage. They select "Intermediate" and type "Typescript, AI" into the stack input.
2. They hit **Generate**. The UI pulses for 1.5 seconds.
3. The card reveals: *"Auto-Documentation CLI tool."* 
4. They don't love it. They hit **Regenerate**. The card seamlessly swipes left, and a new one slides in: *"Personal AI terminal assistant."*
5. They smile, hit the "Bookmark" icon (which fills with the accent color), and click **Export to Markdown** to start their repo.

**Scenario B: The Project Planner (Future Milestone)**
1. User clicks into a saved idea from their Library.
2. They open the **Milestones** view. It presents a clean, Markdown-styled checklist.
3. As they drag a milestone from "Todo" to "In Progress", the card snaps into place with a satisfying, subtle haptic-style visual click. 
4. The sticky "AI Mentor" chat bubble pulses softly in the corner, offering a tip: *"Need help setting up the TypeScript config for this step?"*
