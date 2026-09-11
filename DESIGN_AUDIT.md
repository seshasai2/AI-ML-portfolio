# DESIGN AUDIT — Why the previous portfolio failed visually

**Audited:** 11 Sep 2026  
**Scope:** `/` homepage, work case studies, demos chrome, research, how-i-think, resume page shell  
**Verdict:** Technically correct content presentation; **not distinctive as a design experience**.

---

## 1. Visual hierarchy

**Problem.** Hierarchy exists only as type-size steps (meta → serif H1 → body). There is no compositional hierarchy: every project block occupies similar vertical mass, similar left/right split, similar link row. The eye never lands on a single dominant artifact.

**Effect.** The page reads as a long, evenly paced list — a *scrollable inventory*, not a laboratory walkthrough.

---

## 2. Composition

**Problem.** Layouts are symmetrical or near-symmetrical grids (`lg:grid-cols-12` with alternate reverse). Alternating columns is a template pattern, not editorial composition. Motifs sit in a side column like product thumbnails.

**Missing:** Asymmetry, full-bleed technical figures, interrupted rhythm (short chapter / long chapter), intentional empty regions that frame a diagram.

---

## 3. Typography

**Problem.** Source Serif 4 + Source Sans 3 is competent and “publication-like,” but used generically: every title is the same display style; every meta line is the same uppercase mono. No typographic *events* (oversized section indices, stacked title lines, instrument labels).

**Effect.** Looks like a well-typed blog theme on a black background — not a systems studio identity.

---

## 4. Spacing

**Problem.** Vertical rhythm is uniform (`py-12`, `mt-28`). Uniform spacing is calm but also monotonous. Density never changes: dense evidence and sparse intro use the same breathing room.

**Need:** Compression around evidence strips; expansion around diagrams and system map.

---

## 5. Project presentation

**Problem.** Every flagship is the same component (`ProjectBlock`): category · theme → title → problem → insight → evidence → links. Motifs are ~200px decorative SVGs, not chapter openers. Projects feel like **database records rendered as articles**.

**Need:** Chapters with distinct compositions (text-dominant / diagram-dominant / metrics-rail / research sheet).

---

## 6. Navigation / storytelling

**Problem.** Homepage still opens like a soft marketing page: large identity headline, two CTAs (`Explore Work` / `View Resume`), then a long project list. The technical trajectory is a numbered word list — not a map of systems.

**Missing:** Immediate entry into the *system of work*; coherence between Reliability / Security / Inference / Systems / Research.

---

## 7. Interaction

**Problem.** Almost no information-bearing motion. Motifs are static. No path activation, no map focus, no instrument-panel feel in demos beyond existing interactive demos.

**Risk to avoid:** Particles, glow, parallax. Motion must explain structure.

---

## 8. Information density

**Problem.** Evidence appears as thin mono lines. Diagrams are small. The visitor never sees a large technical figure that rewards inspection. Simultaneously, body copy is long — problem paragraphs compete with titles.

**Need:** Fewer words on homepage; larger figures; evidence as structured instrument readouts.

---

## 9. Visual identity

**Problem.** Dark + serif + steel accent is a known “premium AI” cluster. Without a signature structure (system map, chapter numbering, instrument demos), the site is interchangeable with many 2025–2026 AI portfolios.

**Identity should be:** laboratory documentation + systems map + evidence provenance — not “nice fonts on black.”

---

## 10. Differentiation from generic developer portfolios

| Generic pattern still present | Severity |
|---|---|
| Hero + CTA buttons | High |
| Repeated project row template | Critical |
| Decorative side illustrations | High |
| Word-list “journey” | Medium |
| Soft closing bio block | Medium |
| Card-adjacent bordered panels on secondary pages | Medium |

---

## Rebuild mandate (from this audit)

1. **Kill the marketing hero.** Split title; no primary filled CTA block.
2. **Build a System Map** connecting all seven flagships as the homepage’s central artifact.
3. **Chapter compositions** — different layout per project tier; motifs become large information graphics.
4. **Case studies** use large numbered sections (01—PROBLEM …).
5. **Demos** framed as instruments (INPUT → PROCESS → RESULT → EVIDENCE).
6. **How I Think** becomes sparse, memorable principles — not long project essays.
7. **Resume remains a separate paper product** — ATS, not portfolio-themed.

Content and evidence data stay; **weak layout decisions do not**.
