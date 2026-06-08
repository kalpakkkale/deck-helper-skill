# Deck Helper Skill

A Claude Code skill that builds persuasive sales / pitch / strategy decks using the
5-element strategic-narrative method from Andy Raskin's
[*"The Greatest Sales Deck I've Ever Seen"*](https://medium.com/the-mission/the-greatest-sales-deck-ive-ever-seen-4f4ef3391ba0)
(the Zuora deck).

## What it does

Instead of "here's our company, here's our features," the skill structures a deck as a
story where the **customer is the hero** and your product is the **magic gift**:

1. **Name a big change in the world** — open on an undeniable shift, not a problem.
2. **Winners & losers** — use loss aversion; make standing still feel risky.
3. **Tease the Promised Land** — the customer's future *outcome*, not your product.
4. **Magic gifts** — each feature framed as a tool that clears a journey obstacle.
5. **Evidence** — customer success stories first, demos only in context.

It works in two directions: **build** a new deck from a short interview, or **critique
& rewrite** an existing deck scored against the 5 elements.

## Structure

```
.claude/skills/deck-helper/
├── SKILL.md                              # the skill (workflow + framework + failure modes)
├── assets/
│   ├── deck-template.md                  # fillable slide-by-slide template
│   ├── deck-structure.schema.json        # JSON Schema — the machine-readable deck data structure
│   └── deck-structure.example.json       # filled example (the Zuora deck) conforming to the schema
└── references/
    ├── methodology.md                    # full 5-element breakdown with reasoning
    └── zuora-example.md                  # the original deck as a worked reference
```

The **JSON data structure** (`deck-structure.schema.json`) is the integration point:
the skill can emit any deck as this structure so it can be piped into slide generators
(PPTX/Canva MCP tools), reviewed programmatically, or stored — the "updated data
structure for integration with Claude Code" from the originating brief.

## Installing this skill

Pick the path that matches how you want to use it. The skill is the
`.claude/skills/deck-helper/` folder — nothing else in this repo is required.

### A. Quick install (most people)

Clone the repo and copy the skill into your **personal** skills folder so it's
available in every project:

```bash
git clone https://github.com/kalpakkkale/deck-helper-skill.git
cp -R deck-helper-skill/.claude/skills/deck-helper ~/.claude/skills/
```

Works in Claude Code (CLI), the desktop app, and claude.ai.

### B. Stay in sync with updates

Symlink instead of copy, so a `git pull` updates your installed skill instantly:

```bash
git clone https://github.com/kalpakkkale/deck-helper-skill.git ~/repos/deck-helper-skill
ln -s ~/repos/deck-helper-skill/.claude/skills/deck-helper ~/.claude/skills/deck-helper
```

### C. Use it inside one project only

Commit the skill at the **project** level so everyone who clones that project gets it:

```bash
cp -R deck-helper-skill/.claude/skills/deck-helper your-project/.claude/skills/
```

## Use

In Claude Code, just ask — the skill triggers on intent:

- "Build a sales deck for [product]"
- "Help me structure a pitch deck"
- "Review my deck against the Promised Land framework"
- "Turn this into the strategic-narrative format"

Or invoke explicitly: `/deck-helper`.

## Worked example

This repo also includes a real deck built *by* the skill, *about* the skill, as a
sample of its output:

- `DECK.md` — the filled strategic-narrative outline.
- `Deck-Helper-Skill.pptx` — the generated slides.
- `build-deck.js` — the generator that produced the `.pptx`.

To regenerate the slides yourself:

```bash
npm install          # pptxgenjs, react-icons, sharp
node build-deck.js   # → Deck-Helper-Skill.pptx
```
