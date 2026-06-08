---
name: deck-helper
description: Use when the user wants to build, structure, critique, or rewrite a sales/pitch/strategy presentation deck using the strategic-narrative method from Andy Raskin's "The Greatest Sales Deck I've Ever Seen" (the Zuora deck). Triggers include "build a deck", "sales deck", "pitch deck", "presentation", "slide deck", "promised land", "strategic narrative", "fix my deck", "deck review", or any request to make a presentation more persuasive.
allowed-tools:
  - Read
  - Write
  - Edit
  - AskUserQuestion
  - WebFetch
---

# Deck Helper: Strategic-Narrative Deck Builder

Build persuasive sales, pitch, and strategy decks using the 5-element narrative
framework from Andy Raskin's analysis of Zuora's sales deck — the structure that
turns a feature list into a story prospects can't ignore.

Source article: https://medium.com/the-mission/the-greatest-sales-deck-ive-ever-seen-4f4ef3391ba0

## When to Use

Trigger on any request to **create**, **structure**, **critique**, or **rewrite** a
deck where the goal is to persuade (sell a product, raise funding, win internal
buy-in, pitch a strategy). The differentiator of this method: you do **not** open
with your company or product — you open with a shift in the world.

## The Core Principle

> "What attracts human attention is change." — Robert McKee

Most decks lose because they lead with "here's us, here's our features." This method
leads with an undeniable change in the world, raises the stakes, paints a desirable
future (the Promised Land), then positions your product's features as the **magic
gifts** that get the customer there. The product is never the hero — the customer is.
You are the guide who hands them the lightsaber.

## The 5 Elements (in order)

1. **Name a big, relevant change in the world.** Don't assert the prospect has a
   problem — that triggers defensiveness. Open with an undeniable shift that creates
   urgency and stakes. (Zuora coined "the subscription economy.")

2. **Show there will be winners and losers.** Use loss aversion. Prove that adapting
   to the change leads to success and that ignoring it leads to unacceptable failure.
   Name real winners and real losers. (Zuora: Fortune 500 "mass extinction" vs.
   subscription winners.)

3. **Tease the Promised Land.** Before any product detail, paint a desirable future
   state that is **hard to reach without help**. CRITICAL: the Promised Land is what
   life looks like *thanks to* your solution — NOT the features themselves. It should
   be so clear the prospect can sell it to their own colleagues.

4. **Introduce features as "magic gifts" for overcoming obstacles.** Position each
   capability as the tool that helps the customer-hero reach the Promised Land —
   Luke's lightsaber, Frodo's wizardry, Cinderella's spell. Each feature must map to
   a specific obstacle on the journey, not stand alone as a spec.

5. **Present evidence you can make the story come true.** The journey sounds hard, so
   prospects will doubt you. Best proof: success stories of similar customers who
   reached the Promised Land. Secondary: demos — but always framed in Promised-Land
   context, never as a feature tour.

**Alignment note:** This narrative only delivers "sales nirvana" when the whole
company (CEO, marketing, sales) tells the same story. Flag this to the user if they're
building for an organization.

## Workflow

When invoked, follow these steps.

### Step 1 — Gather the inputs

If the user hasn't already provided them, use `AskUserQuestion` (or a short numbered
list) to collect:

- **Product/company** and what it actually does.
- **Audience** for the deck (prospect persona, investor, internal exec) and the
  **goal** (close a sale, raise a round, get buy-in).
- **The change** they believe is happening in their market (if they don't know, help
  them find it — this is the hardest and most important part).
- **Customers / proof points** they can cite.
- **Format** they want out: filled markdown outline (default), JSON data structure,
  or a slide-by-slide speaker script.

Don't over-interview. Two or three sharp questions beat a questionnaire.

### Step 2 — Draft the narrative spine

Before writing slides, write ONE sentence for each of the 5 elements. Get the spine
right first — a weak "change" or a Promised Land that's just a feature in disguise
will sink the whole deck. Pressure-test against the failure modes below.

### Step 3 — Build the deck

Expand the spine into a slide-by-slide deck. Use `assets/deck-template.md` as the
fillable structure and `references/zuora-example.md` as the worked reference. A
typical deck maps to ~10–15 slides:

| Slides | Element | Content |
|--------|---------|---------|
| 1–2 | Element 1 | The change. Big, undeniable, named. |
| 3–4 | Element 2 | Winners vs. losers. Real names, real stakes. |
| 5–6 | Element 3 | The Promised Land. Desirable + hard to reach alone. |
| 7–11 | Element 4 | Features as magic gifts, each tied to an obstacle. |
| 12–14 | Element 5 | Proof: customer stories, then contextual demo. |

### Step 4 — Output the data structure

When the user wants automation or integration, emit the deck as the JSON structure
defined in `assets/deck-structure.schema.json`. This is the machine-readable form of
the narrative — one object per element, slides nested inside — so the deck can be
piped into slide generators (Canva/PPTX MCPs), reviewed programmatically, or stored.

### Step 5 — Critique mode

If the user hands you an EXISTING deck, don't rebuild blindly. Score it against the
5 elements (0–10 each), name what's missing, and rewrite the weakest element first.
Most broken decks fail because they skip elements 1–3 and open straight on product.

## Failure Modes to Catch

Actively check the user's deck against these — they are the common ways the method
gets faked:

- **Promised Land = product.** If the future state only happens because they bought
  your tool ("you'll have our dashboard"), it's wrong. It must be a life/business
  outcome ("you'll know which accounts will churn before they do").
- **Leading with the company.** Slide 1 is about the world, not "About Us."
- **Features with no obstacle.** A magic gift with no journey-obstacle attached is
  just a spec. Tie every feature to something it overcomes.
- **No losers.** Only showing upside kills loss aversion. Name who gets left behind.
- **Change is too small / self-serving.** "Companies need better analytics" is a
  problem statement, not a world-changing shift. Go bigger and external.
- **Evidence before story.** Logos and demos shown before the Promised Land land as
  bragging. They only work as proof of a story already told.

## Files

- `assets/deck-template.md` — fillable slide-by-slide markdown template.
- `assets/deck-structure.schema.json` — JSON Schema for the deck data structure
  (the machine-readable narrative, for automation/integration).
- `assets/deck-structure.example.json` — a filled example conforming to the schema.
- `references/methodology.md` — full breakdown of all 5 elements with reasoning.
- `references/zuora-example.md` — the original Zuora deck as a worked example.
