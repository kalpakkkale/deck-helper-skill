const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const Fa = require("react-icons/fa");

// ---------- Palette: "Crimson Boardroom" ----------
const INK      = "16181D"; // near-black charcoal (dominant dark)
const PAPER    = "F7F5F2"; // warm off-white (light bg)
const CRIMSON  = "C8102E"; // sharp accent
const SLATE    = "5B6168"; // muted body on light
const MIST     = "B8BDC4"; // muted on dark
const CARD     = "FFFFFF";
const LINEHEX  = "E3DFD8";

// ---------- Icon rasterizer ----------
async function icon(IconComponent, color = "#" + CRIMSON, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + png.toString("base64");
}

const shadow = () => ({ type: "outer", color: "000000", blur: 8, offset: 3, angle: 135, opacity: 0.14 });

(async () => {
  const p = new pptxgen();
  p.layout = "LAYOUT_WIDE"; // 13.3 x 7.5
  const W = 13.3, H = 7.5;
  p.author = "Deck Helper Skill";
  p.title = "Decks That Close Themselves";

  // Pre-rasterize icons
  const icCrown   = await icon(Fa.FaCrown, "#" + INK);
  const icSkull   = await icon(Fa.FaSkull, "#" + CRIMSON);
  const icFlag    = await icon(Fa.FaFlag, "#" + PAPER);
  const icLayer   = await icon(Fa.FaLayerGroup, "#" + CRIMSON);
  const icShield  = await icon(Fa.FaShieldAlt, "#" + CRIMSON);
  const icSync    = await icon(Fa.FaSyncAlt, "#" + CRIMSON);
  const icCode    = await icon(Fa.FaCode, "#" + CRIMSON);
  const icQuote   = await icon(Fa.FaQuoteLeft, "#" + CRIMSON);
  const icBolt    = await icon(Fa.FaBolt, "#" + PAPER);
  const icArrow   = await icon(Fa.FaArrowRight, "#" + CRIMSON);
  const icUsers   = await icon(Fa.FaUsers, "#" + CRIMSON);
  const icEye     = await icon(Fa.FaRegEye, "#" + CRIMSON);
  const icInf     = await icon(Fa.FaInfinity, "#" + CRIMSON);

  // ---------- helpers ----------
  const kicker = (s, txt, x, y, color = CRIMSON) =>
    s.addText(txt.toUpperCase(), { x, y, w: 8, h: 0.3, fontFace: "Arial", fontSize: 12, bold: true, color, charSpacing: 3, margin: 0 });

  const pageNum = (s, n) =>
    s.addText(String(n).padStart(2, "0"), { x: W - 0.9, y: H - 0.55, w: 0.6, h: 0.3, fontFace: "Arial", fontSize: 10, color: MIST, align: "right", margin: 0 });

  const footer = (s, dark) =>
    s.addText("DECK HELPER SKILL", { x: 0.6, y: H - 0.55, w: 5, h: 0.3, fontFace: "Arial", fontSize: 9, bold: true, color: dark ? MIST : SLATE, charSpacing: 2, margin: 0 });

  // ===================================================================
  // SLIDE 1 — Title
  // ===================================================================
  let s = p.addSlide();
  s.background = { color: INK };
  // crimson side band
  s.addShape(p.shapes.RECTANGLE, { x: 0, y: 0, w: 0.28, h: H, fill: { color: CRIMSON } });
  kicker(s, "Strategic-Narrative Method  ·  After the Zuora Deck", 0.9, 1.15, CRIMSON);
  s.addText("Decks That\nClose Themselves", { x: 0.85, y: 1.7, w: 11, h: 2.8, fontFace: "Georgia", fontSize: 58, bold: true, color: PAPER, lineSpacingMultiple: 1.0, margin: 0 });
  s.addText("Why your slides have to win the room when you're not in it — and how to build the ones your buyer repeats.", { x: 0.9, y: 4.5, w: 9.2, h: 1.0, fontFace: "Arial", fontSize: 18, color: MIST, margin: 0 });
  // self-demo stamp
  s.addShape(p.shapes.RECTANGLE, { x: 0.9, y: 5.85, w: 5.7, h: 0.55, fill: { color: "20242B" } });
  s.addImage({ data: icBolt, x: 1.05, y: 5.96, w: 0.32, h: 0.32 });
  s.addText("This deck was built by the skill it pitches.", { x: 1.5, y: 5.85, w: 5.0, h: 0.55, fontFace: "Arial", fontSize: 13, bold: true, italic: true, color: PAPER, valign: "middle", margin: 0 });
  footer(s, true);

  // ===================================================================
  // SLIDE 2 — The shift (Element 1)
  // ===================================================================
  s = p.addSlide();
  s.background = { color: PAPER };
  kicker(s, "01 · The Change", 0.6, 0.55);
  s.addText("The deck stopped being a document.", { x: 0.6, y: 0.95, w: 12, h: 0.9, fontFace: "Georgia", fontSize: 38, bold: true, color: INK, margin: 0 });
  s.addText("It became a story you're not in the room for.", { x: 0.6, y: 1.75, w: 12, h: 0.8, fontFace: "Georgia", fontSize: 30, italic: true, color: CRIMSON, margin: 0 });
  s.addText("Buyers no longer sit through a linear pitch. Your slides get forwarded into a Slack thread and read by people you never meet. The deck has to do the persuading alone.", { x: 0.6, y: 2.75, w: 7.0, h: 1.4, fontFace: "Arial", fontSize: 17, color: SLATE, lineSpacingMultiple: 1.25, margin: 0 });

  // three stat cards on right
  const statCards = [
    { n: "6–10", l: "stakeholders decide a deal — most never meet you" },
    { n: "seconds", l: "to earn the next slide, not minutes" },
    { n: "endless", l: "credible alternatives in every category" },
  ];
  let cy = 2.7;
  statCards.forEach((c) => {
    s.addShape(p.shapes.RECTANGLE, { x: 8.0, y: cy, w: 4.7, h: 1.25, fill: { color: CARD }, line: { color: LINEHEX, width: 1 }, shadow: shadow() });
    s.addShape(p.shapes.RECTANGLE, { x: 8.0, y: cy, w: 0.09, h: 1.25, fill: { color: CRIMSON } });
    s.addText(c.n, { x: 8.3, y: cy + 0.12, w: 4.2, h: 0.6, fontFace: "Georgia", fontSize: 30, bold: true, color: INK, margin: 0 });
    s.addText(c.l, { x: 8.3, y: cy + 0.72, w: 4.2, h: 0.45, fontFace: "Arial", fontSize: 11.5, color: SLATE, margin: 0 });
    cy += 1.42;
  });
  s.addText([
    { text: "“What attracts human attention is change.”  ", options: { italic: true, color: INK } },
    { text: "— Robert McKee", options: { color: CRIMSON, bold: true } },
  ], { x: 0.6, y: 5.4, w: 7.0, h: 0.6, fontFace: "Georgia", fontSize: 16, margin: 0 });
  footer(s, false); pageNum(s, 2);

  // ===================================================================
  // SLIDE 3 — Winners & Losers (Element 2)
  // ===================================================================
  s = p.addSlide();
  s.background = { color: PAPER };
  kicker(s, "02 · Winners & Losers", 0.6, 0.55);
  s.addText("There are winners. There are losers. Standing still is losing.", { x: 0.6, y: 0.95, w: 12.1, h: 0.8, fontFace: "Georgia", fontSize: 30, bold: true, color: INK, margin: 0 });

  // LOSERS card (dark) — with charcoal header band mirroring the winners band
  s.addShape(p.shapes.RECTANGLE, { x: 0.6, y: 2.0, w: 5.9, h: 4.6, fill: { color: INK }, shadow: shadow() });
  s.addShape(p.shapes.RECTANGLE, { x: 0.6, y: 2.0, w: 5.9, h: 0.85, fill: { color: "262B33" } });
  s.addImage({ data: icSkull, x: 0.95, y: 2.18, w: 0.5, h: 0.5 });
  s.addText("The Losers", { x: 1.6, y: 2.0, w: 4.5, h: 0.85, fontFace: "Georgia", fontSize: 22, bold: true, color: PAPER, valign: "middle", margin: 0 });
  s.addText("Decks that open “About Us → Our Features → Pricing.”", { x: 0.95, y: 3.15, w: 5.2, h: 0.7, fontFace: "Arial", fontSize: 15, italic: true, color: MIST, margin: 0 });
  s.addText([
    { text: "“Let me circle back to the team”", options: { bullet: { code: "2022" }, breakLine: true, color: PAPER } },
    { text: "Endless feature bake-offs", options: { bullet: { code: "2022" }, breakLine: true, color: PAPER } },
    { text: "Lost on price — spec sheet is all that's left to compare", options: { bullet: { code: "2022" }, breakLine: true, color: PAPER } },
    { text: "Superior products beaten by better stories", options: { bullet: { code: "2022" }, color: PAPER } },
  ], { x: 1.0, y: 3.85, w: 5.2, h: 2.5, fontFace: "Arial", fontSize: 14.5, color: PAPER, paraSpaceAfter: 10, margin: 0 });

  // WINNERS card (light w/ crimson header)
  s.addShape(p.shapes.RECTANGLE, { x: 6.8, y: 2.0, w: 5.9, h: 4.6, fill: { color: CARD }, line: { color: LINEHEX, width: 1 }, shadow: shadow() });
  s.addShape(p.shapes.RECTANGLE, { x: 6.8, y: 2.0, w: 5.9, h: 0.85, fill: { color: CRIMSON } });
  s.addImage({ data: icCrown, x: 7.15, y: 2.18, w: 0.5, h: 0.5 });
  s.addText("The Winners", { x: 7.8, y: 2.0, w: 4.5, h: 0.85, fontFace: "Georgia", fontSize: 22, bold: true, color: PAPER, valign: "middle", margin: 0 });
  const winners = [
    ["Zuora", "named “the subscription economy” → rode it toward IPO"],
    ["Drift", "named “conversational marketing”"],
    ["Gong", "named “revenue intelligence”"],
    ["Snowflake", "named “the data cloud”"],
  ];
  let wy = 3.1;
  winners.forEach(([co, desc]) => {
    s.addText([
      { text: co + "  ", options: { bold: true, color: INK } },
      { text: desc, options: { color: SLATE } },
    ], { x: 7.15, y: wy, w: 5.3, h: 0.55, fontFace: "Arial", fontSize: 14.5, valign: "middle", margin: 0 });
    wy += 0.62;
  });
  s.addText("None led with features. Each defined a change — then sold the cure.", { x: 7.15, y: 5.75, w: 5.3, h: 0.7, fontFace: "Georgia", fontSize: 15, italic: true, bold: true, color: CRIMSON, margin: 0 });
  footer(s, false); pageNum(s, 3);

  // ===================================================================
  // SLIDE 4 — Promised Land (Element 3) — dark
  // ===================================================================
  s = p.addSlide();
  s.background = { color: INK };
  s.addShape(p.shapes.RECTANGLE, { x: 0, y: 0, w: 0.28, h: H, fill: { color: CRIMSON } });
  s.addImage({ data: icFlag, x: 0.85, y: 0.7, w: 0.55, h: 0.55 });
  kicker(s, "03 · The Promised Land", 1.55, 0.85, CRIMSON);
  s.addText("Every deck carries one story your buyer can repeat to their boss.", { x: 0.85, y: 1.35, w: 11.6, h: 1.5, fontFace: "Georgia", fontSize: 34, bold: true, color: PAPER, lineSpacingMultiple: 1.05, margin: 0 });
  s.addText("So they sell themselves — and you walk in as the obvious guide, not one more vendor.", { x: 0.85, y: 2.95, w: 11, h: 0.6, fontFace: "Arial", fontSize: 17, color: MIST, margin: 0 });

  const land = [
    [icEye, "Re-told in two sentences", "Your prospect repeats the pitch — accurately — and it still lands."],
    [icArrow, "The frame changes", "It's no longer your features vs. theirs. It's adapt to this change, or don't."],
    [icUsers, "The hero is the customer", "You hand over the lightsaber. The close feels like their idea."],
  ];
  let lx = 0.85;
  land.forEach(([ic, t, d]) => {
    s.addShape(p.shapes.RECTANGLE, { x: lx, y: 4.0, w: 3.75, h: 2.5, fill: { color: "20242B" } });
    s.addShape(p.shapes.OVAL, { x: lx + 0.35, y: 4.35, w: 0.7, h: 0.7, fill: { color: INK }, line: { color: CRIMSON, width: 1.5 } });
    s.addImage({ data: ic, x: lx + 0.52, y: 4.52, w: 0.36, h: 0.36 });
    s.addText(t, { x: lx + 0.35, y: 5.2, w: 3.1, h: 0.5, fontFace: "Georgia", fontSize: 17, bold: true, color: PAPER, margin: 0 });
    s.addText(d, { x: lx + 0.35, y: 5.7, w: 3.1, h: 0.75, fontFace: "Arial", fontSize: 12.5, color: MIST, lineSpacingMultiple: 1.15, margin: 0 });
    lx += 3.95;
  });
  footer(s, true); pageNum(s, 4);

  // ===================================================================
  // SLIDE 5 — Magic Gifts (Element 4)
  // ===================================================================
  s = p.addSlide();
  s.background = { color: PAPER };
  kicker(s, "04 · Magic Gifts", 0.6, 0.55);
  s.addText("Four gifts for the four obstacles on the way.", { x: 0.6, y: 0.95, w: 12, h: 0.8, fontFace: "Georgia", fontSize: 30, bold: true, color: INK, margin: 0 });
  s.addText("Each capability clears one specific thing that blocks the customer-hero — never a spec on its own.", { x: 0.6, y: 1.7, w: 12, h: 0.5, fontFace: "Arial", fontSize: 14.5, color: SLATE, margin: 0 });

  const gifts = [
    [icLayer,  "Enforced 5-element framework", "Obstacle: every instinct says open with your company.", "Forces the order — change → stakes → land → gifts → proof. You physically can't lead with “About Us.”"],
    [icShield, "Failure-mode detector", "Obstacle: teams fake the story without knowing it.", "Six checks catch a Promised Land that's secretly a screenshot, or upside with no losers."],
    [icSync,   "Build + Critique modes", "Obstacle: you already have a deck.", "Scores an existing deck 0–10 on all five elements and rewrites the weakest first. Minutes, not a rebuild."],
    [icCode,   "JSON deck structure", "Obstacle: a great narrative dies in a doc.", "Emits a machine-readable schema that pipes into PPTX / Canva generators. The story ships."],
  ];
  const gx = [0.6, 6.95], gyTop = 2.45;
  gifts.forEach((g, i) => {
    const x = gx[i % 2], y = gyTop + Math.floor(i / 2) * 2.05;
    s.addShape(p.shapes.RECTANGLE, { x, y, w: 5.75, h: 1.85, fill: { color: CARD }, line: { color: LINEHEX, width: 1 }, shadow: shadow() });
    s.addShape(p.shapes.OVAL, { x: x + 0.3, y: y + 0.32, w: 0.85, h: 0.85, fill: { color: INK } });
    s.addImage({ data: g[0], x: x + 0.5, y: y + 0.52, w: 0.45, h: 0.45 });
    s.addText(g[1], { x: x + 1.4, y: y + 0.2, w: 4.2, h: 0.45, fontFace: "Georgia", fontSize: 17, bold: true, color: INK, margin: 0 });
    s.addText(g[2], { x: x + 1.4, y: y + 0.64, w: 4.2, h: 0.4, fontFace: "Arial", fontSize: 11.5, italic: true, color: CRIMSON, margin: 0 });
    s.addText(g[3], { x: x + 1.4, y: y + 1.02, w: 4.2, h: 0.7, fontFace: "Arial", fontSize: 11.5, color: SLATE, lineSpacingMultiple: 1.12, margin: 0 });
  });
  footer(s, false); pageNum(s, 5);

  // ===================================================================
  // SLIDE 6 — Evidence (Element 5)
  // ===================================================================
  s = p.addSlide();
  s.background = { color: PAPER };
  kicker(s, "05 · Evidence", 0.6, 0.55);
  s.addText("The proof the story comes true.", { x: 0.6, y: 0.95, w: 12, h: 0.8, fontFace: "Georgia", fontSize: 30, bold: true, color: INK, margin: 0 });

  // Big Zuora quote block (dark)
  s.addShape(p.shapes.RECTANGLE, { x: 0.6, y: 2.0, w: 7.4, h: 4.55, fill: { color: INK }, shadow: shadow() });
  s.addImage({ data: icQuote, x: 0.95, y: 2.35, w: 0.6, h: 0.6 });
  s.addText("Same product. Different story. A categorically different outcome.", { x: 0.95, y: 3.15, w: 6.7, h: 1.5, fontFace: "Georgia", fontSize: 25, bold: true, color: PAPER, lineSpacingMultiple: 1.08, margin: 0 });
  s.addText("Zuora — a then-unknown billing company — walked into rooms of skeptical Fortune 500 CFOs. By opening on “the subscription economy” instead of their features, every deal became survive-the-shift-or-die. That narrative carried them toward a public offering.", { x: 0.95, y: 4.75, w: 6.7, h: 1.6, fontFace: "Arial", fontSize: 13.5, color: MIST, lineSpacingMultiple: 1.3, margin: 0 });

  // Right column: proof points
  const proofs = [
    ["Most-cited teardown", "Andy Raskin's breakdown of this method is the most-shared sales-deck analysis on the internet."],
    ["The pattern repeats", "Drift, Gong, Snowflake — the observed shape of how categories get won, not a theory."],
    ["Self-demonstrating", "The deck you're reading was generated by the skill, about the skill, from a one-line request."],
  ];
  let py2 = 2.0;
  proofs.forEach(([t, d]) => {
    s.addShape(p.shapes.RECTANGLE, { x: 8.3, y: py2, w: 4.4, h: 1.42, fill: { color: CARD }, line: { color: LINEHEX, width: 1 }, shadow: shadow() });
    s.addShape(p.shapes.RECTANGLE, { x: 8.3, y: py2, w: 0.09, h: 1.42, fill: { color: CRIMSON } });
    s.addText(t, { x: 8.6, y: py2 + 0.14, w: 3.9, h: 0.4, fontFace: "Georgia", fontSize: 16, bold: true, color: INK, margin: 0 });
    s.addText(d, { x: 8.6, y: py2 + 0.56, w: 3.95, h: 0.8, fontFace: "Arial", fontSize: 11.5, color: SLATE, lineSpacingMultiple: 1.15, margin: 0 });
    py2 += 1.57;
  });
  footer(s, false); pageNum(s, 6);

  // ===================================================================
  // SLIDE 7 — The Ask (dark close)
  // ===================================================================
  s = p.addSlide();
  s.background = { color: INK };
  s.addShape(p.shapes.RECTANGLE, { x: 0, y: 0, w: W, h: 0.28, fill: { color: CRIMSON } });
  kicker(s, "The Ask", 0.85, 1.0, CRIMSON);
  s.addText("Build the deck they repeat.", { x: 0.85, y: 1.4, w: 11.6, h: 1.0, fontFace: "Georgia", fontSize: 46, bold: true, color: PAPER, margin: 0 });
  s.addText("Your buyers are already reading your slides without you in the room. The only question is whether those slides tell a story they can repeat — or a feature list they'll forget.", { x: 0.85, y: 2.65, w: 10.5, h: 1.1, fontFace: "Arial", fontSize: 17, color: MIST, lineSpacingMultiple: 1.3, margin: 0 });

  // command block
  s.addShape(p.shapes.RECTANGLE, { x: 0.85, y: 4.1, w: 11.6, h: 1.7, fill: { color: "0E1014" }, line: { color: CRIMSON, width: 1 } });
  s.addText("GET STARTED", { x: 1.15, y: 4.3, w: 5, h: 0.3, fontFace: "Arial", fontSize: 11, bold: true, color: CRIMSON, charSpacing: 3, margin: 0 });
  s.addText([
    { text: "$ cp -R .claude/skills/deck-helper ~/.claude/skills/", options: { breakLine: true, color: PAPER } },
    { text: "$ # then ask Claude: \"build a deck for [your product]\"", options: { color: "7BD88F" } },
  ], { x: 1.15, y: 4.7, w: 11, h: 0.95, fontFace: "Consolas", fontSize: 16, lineSpacingMultiple: 1.35, margin: 0 });

  s.addText([
    { text: "The change is already here.  ", options: { color: MIST } },
    { text: "Don't bring a feature list to a story fight.", options: { bold: true, italic: true, color: PAPER } },
  ], { x: 0.85, y: 6.15, w: 11.6, h: 0.5, fontFace: "Georgia", fontSize: 18, margin: 0 });
  footer(s, true); pageNum(s, 7);

  await p.writeFile({ fileName: "Deck-Helper-Skill.pptx" });
  console.log("WROTE Deck-Helper-Skill.pptx");
})();
