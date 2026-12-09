# Internship Home Assignment — Smart Help Assistant (AI Full-Stack)

**Track:** Web Frontend / AI full-stack · **Time budget:** ~3–5 focused days
**Company:** Famroot Private Limited

> **This is our primary internship assignment.** We are building the Famroot knowledge base
> ourselves — help articles, blogs, and how-to videos — and will **hand it to you as a ready
> corpus**. Your job is to build a smart help assistant *on top of* that knowledge base and
> **show that it works well**. (A more frontend-CRUD-leaning alternative,
> [`../help-center/README.md`](../help-center/README.md), exists if that's a better fit for you — do **one**.)

---

## The short version

Build a small **in-product help assistant** — we call it **Famie** — a chat box where a user
types a question in plain, free-flow language ("how do I add my grandfather's second wife to
the tree?") and gets back:

1. **A short, direct answer** — 2–4 sentences that actually answer the question.
2. **Up to 3–4 reference links** — the most relevant resources to go deeper: a help
   article, a blog post, a how-to video, a community discussion.

The whole point is to let a user **quickly find what they need without leaving the page
they're on**. The assistant only knows what's *inside Famroot* — our help articles, blogs,
videos, and community Q&A — and it must answer **only from that content**, never make things
up, and never expose anything it wasn't given.

You're building this **without any login / authentication** (we wire it into our identity
system later). We give you a **content corpus** to work with — you focus on retrieval,
answer quality, citations, and a clean chat experience.

> **Context:** Famroot is a private, family-first platform with a genuinely complex product
> (family tree, privacy rules, vault, imports). We're building a Community & Learn surface —
> a Help Center, a Blog, and a Q&A Discussion forum. This assistant is the layer that sits on
> top of all of it and says "here's your answer, and here's where to read more." It's a
> self-contained slice of real, near-term product work.

> **Scope for stage 1: the Family Tree module only.** The corpus we give you covers *just*
> Famroot's family-tree help (the module is called **Connects**) — adding spouses, children and
> pets, multiple marriages and adoption, changing/deleting relationships, Deduplicate and Tree
> Merge, the Kanban and avatar views, Swap Perspective, View Couple Tree, the Path Relation
> Viewer, image export (JPEG/PNG), and GEDCOM import (coming soon). The assistant should answer
> within that module and
> honestly decline anything outside it. (We'll widen it to other modules later; build so that's
> just a bigger corpus, not a rewrite.) Note too that the corpus is **user-facing how-to
> content only** — no internal algorithms or business logic — so there's nothing sensitive to
> mishandle; just answer from what you're given.

---

## What it should feel like (reference mockups)

> These are **visual references, not a pixel spec** — you own the final design. They show the
> shape we're after: the assistant docked inside the product, a short **grounded** answer, and
> a few **cited** sources. An interactive version is in
> [`mockups/help-assistant-mockup.html`](mockups/help-assistant-mockup.html)
> (open it in a browser to click through the states).

**Answered — a short answer plus up to 3–4 cited sources (help / video / discussion)**

![Assistant answering a plain-language question with a short summary and three typed, cited reference cards](mockups/assistant-answered.png)

**Empty state — invite the question, with a few examples**

![Assistant empty state greeting the user with four example questions](mockups/assistant-empty.png)

**No match — honesty over guessing (never fabricate)**

![Assistant honestly saying it could not find an answer and offering to ask the community](mockups/assistant-nomatch.png)

---

## What to build

### Tech (please follow — it mirrors our real stack)

- **Frontend: React 18 + Vite + Ant Design 5** (`antd`), `react-router` if you need routing.
- **Backend: Java 25** It exposes a small REST
  (or streaming) API the frontend calls.
- **Retrieval:** your call — keyword/TF-IDF, BM25, or embeddings/vector similarity. A simple
  **in-memory index over the provided JSON corpus is completely fine**; you do **not** need a
  production vector database.
- **LLM: optional but encouraged, and model-agnostic.** If you use one to write the summary,
  **bring your own key** (we work with Claude — a free/low tier key is fine; OpenAI is
  also fine), keep it in an **env var**, and **never commit it**. If you'd rather not use an
  LLM, an **extractive** answer built from the top retrieved snippet is acceptable — we care
  far more about *retrieval quality, grounding, and citations* than which model you call.
- **No authentication / authorization.** No login, users, roles, or IAM.

### The core behaviour (the graded scope)

**1. Ask anything (chat UI)**
- A support-assistant panel: message list (user + assistant turns), a **free-flow text
  input**, send button, and a clear **"thinking…" state** while it works.
- A helpful **empty state** with 3–4 example questions the user can click to try.
- Designed to feel like it lives *inside the product* — a side/docked panel or a support
  widget, not a full-screen app.

**2. Answer + cite**
- The assistant returns a **concise summarized answer** (a few sentences) plus **at most
  3–4 reference cards**.
- Each reference card shows its **type** (📄 help article · 📝 blog · 🎥 video · 💬 discussion),
  a **title**, a one-line **"why this is relevant"**, and a **link** (deep-link to the
  resource — a link scheme is provided with the corpus).
- **Never more than 4 references.** Rank them; show the best few, not everything that matched.

**3. Grounding & honesty (this is graded hard)**
- The answer must be **grounded only in the provided corpus** — no open-world / made-up
  answers. If you use an LLM, feed it the retrieved snippets and instruct it to answer
  **only** from them.
- If nothing relevant is found, **say so honestly** ("I couldn't find anything on that in
  Famroot's help yet") and optionally suggest asking the community — do **not** fabricate.

**4. Page-context awareness**
- Accept a **current-page / feature context** (e.g. the user is in *Edit Family* vs. viewing a
  *profile*) and **bias results toward it**. Simulate this with a simple selector
  or a `context` field in the request — you don't need a real host app.

### API shape (guide, not gospel)

```
POST /ask
  { "question": "how do I add my grandfather's second wife?",
    "pageContext": "edit-family" }     // optional

→ { "answer": "In Famroot a person can have more than one spouse. In Edit Family, use the Add Spouse node again...",
    "references": [
      { "type": "help",       "title": "Add a second (or later) spouse",
        "url": "/help/connects/multiple-spouses", "why": "How multi-spouse works, step by step" },
      { "type": "video",      "title": "Recording a second marriage", "url": "/videos/multi-spouse", "why": "..." },
      { "type": "discussion", "title": "How do I add my dad's second wife without losing my mum?", "url": "/discuss/1421", "why": "..." }
    ],
    "grounded": true }                  // false → "couldn't find" case
```

---

## How to approach it — and where it's heading in production

We want to see you build this the way it would actually ship, at a scale that fits a few
days. The shape is **RAG (retrieval-augmented generation)** — *retrieve the relevant bits of
the corpus, then answer from them* — **not** "ask an LLM and hope it knows Famroot." Concretely:

1. **Retrieve first.** Index the corpus and, for each question, find the most relevant items.
   - **Keyword / TF-IDF / BM25 over the corpus text is completely fine** for this assignment's
     small corpus — a clean, well-ranked keyword search will score well.
   - **Embeddings / vector similarity** (so "add my grandpa's new wife" matches "multiple marriages") is a
     **stretch goal**, and it's what we'd use in production — do it if you have time and tell
     us what changed.
2. **Then answer, grounded in what you retrieved.** Compose the short answer **only** from the
   retrieved snippets, and cite them. If you use an LLM, pass it the snippets and instruct it
   to answer strictly from them and to say "I don't know" when they don't cover the question.
   If you don't use an LLM, an **extractive** answer from the top snippet is acceptable.
3. **Cite and cap.** Return the 3–4 best sources with a one-line "why". Rank; don't dump.
4. **Abstain honestly.** Below a relevance threshold → the "couldn't find" response. Never
   invent an answer or a citation.

### On calling an LLM (Anthropic / OpenAI / etc.)

Using an LLM for the summary is **encouraged and realistic** — it's how the real product will
work — but a few rules make it production-grade rather than a toy:

- **Model-agnostic, behind a thin interface.** Wrap the call in one function
  (e.g. `generateAnswer(question, snippets) → { answer }`) so the provider is swappable. We
  work with **Claude** (a good, cheap default here is a small fast model like **Claude Haiku**;
  step up to **Claude Sonnet** for higher answer quality). OpenAI/Gemini are fine too — we care
  about the *approach*, not the vendor.
- **Call the model from your backend only — never from the React app.** The API key lives in
  a server-side **env var**, never in frontend code, and **never committed to git** (a leaked
  key in history is a real red flag for us — we hire for security too). The browser talks to
  *your* `/ask` endpoint; your endpoint talks to the model.
- **Ground + cite in the prompt.** Give the model the retrieved snippets *with their source
  IDs*, ask it to answer only from them and to return which sources it used. (Anthropic's API
  has a native **citations** feature that returns which source each sentence came from — a
  nice touch if you use Claude, but rolling your own "cite these IDs" instruction is perfectly
  fine.)
- **Degrade gracefully.** Provide an **offline / mock mode** (extractive answer, no LLM) so the
  app runs and can be graded even without a key. Keep temperature low for support answers.

### What we're *not* asking you to build (but that the real thing needs)

So you understand the full picture without over-building: in production this assistant will be
**gated to logged-in users and retrieve only content that user is allowed to see** (it must
never surface private family data), run on a real **vector store**, **stream** the answer,
**cache** embeddings, log **no-result questions** as a content-gap backlog, and be measured by
an **evaluation set**. You don't need any of that here — a single-process app over the provided
`corpus.json` is the assignment — but building the retrieval + grounding + citation core
cleanly means it slots straight into that production system later.

---

## Content corpus (we provide this — you don't write content)

**Two layers, don't conflate them.** The real Famroot knowledge base *is* rich, human-facing
content — linked HTML help articles and blogs, how-to **videos**, annotated **screenshots** —
served from the Help Center and Blog. That's what a person reads. But an assistant does **not**
search raw HTML at question time. In production, an **ingestion step** derives a machine-facing
**retrieval index** from that rich content: it strips the HTML to clean text, pulls in each
**video's transcript** and each **screenshot's caption / alt-text / callout labels**, chunks it,
and stores it with metadata and a link back to the rendered page. *That derived index is what
the bot retrieves over; the rich page is what it links you to.*

So we hand you that derived layer as **`corpus.json`** — you focus on retrieval + grounding +
the chat experience, not on writing content or parsing HTML. **A starter `corpus.json` is
included in this folder** (17 real Family-Tree entries). The file is
`{ "meta": {…}, "resources": [ …items… ] }` — read `meta` for how it's meant to be used, then
retrieve over `resources`. Each item looks like this (one item shown):

> **How it's used in the real product:** Famie's *primary* context is the **user's own family
> tree** ("does my tree already show a second marriage?"); this corpus is the *additional*
> how-to knowledge it falls back to when the tree itself doesn't answer the question. For the
> assignment you only have the corpus — build retrieval + grounding over it cleanly and the
> tree-context layer slots in on top later.

```jsonc
{ "id": "help-add-people",
  "type": "help" | "blog" | "video" | "discussion",
  "title": "Add people to your family tree",
  "url": "/help/connects/add-people",          // deep-link to the rendered page
  "tags": ["family-tree", "connects", "add", "spouse", "son", "daughter", "pet"],
  "feature": "family-tree",
  "contexts": ["edit-family", "profile"],      // pageContext values this suits
  "links": ["help-multiple-spouses", "help-adoption", "help-pets"],   // cross-links

  // --- what you RETRIEVE over (plain, extracted text) ---
  "text": "Open Connects, choose the Family tab, and switch to Edit Family. Use the placeholder
           nodes around a person: Add Spouse, Add Son, Add Daughter, Add Pet, or Quick add by name...",

  // --- what you DISPLAY (rich, optional per item) ---
  "bodyHtml": "<p>Open <strong>Connects &rarr; Family</strong>, switch to <strong>Edit Family</strong>...</p>",
  "media": [
    { "kind": "image", "url": "https://cdn.famroot.com/help/connects/add-nodes.png",
      "alt": "Placeholder add nodes around a person: Add Spouse, Add Son, Add Daughter, Add Pet",
      "annotations": ["Add Spouse", "Add Son / Add Daughter", "Add Pet"] }
  ]
}
```

Note the design point that matters for you: **rich media is only findable because it ships with
text** — a video's `transcript`, an image's `alt` and `annotations`. Retrieve over `text` +
transcripts + alt-text; render `bodyHtml` and `media` in the answer. For stage 1 it covers the
**Family Tree** module (called **Connects** in-app) — adding spouses/children/pets, multiple
marriages & adoption, changing/deleting relationships, **Deduplicate** & **Tree Merge**, the
Kanban & avatar views, canvas navigation, **Swap Perspective**, **View Couple Tree**, the
**Path Relation Viewer**, **Invite to Tree**, image export (JPEG/PNG), and GEDCOM import
(*coming soon*).

**Optional stretch — build the ingestion step yourself.** If you'd rather work from the raw
content, ask us for the source HTML pages + transcripts instead of the pre-built `corpus.json`,
and write the parse/extract/chunk step that produces the index. Realistic, but only take it on
if the core (retrieve → ground → cite) is already solid — note the choice in `NOTES.md`.

---

## What we're looking for (evaluation rubric)

A smaller, sharp, honest assistant beats a flashy one that makes things up.

| Area | What we look at |
|---|---|
| **Retrieval quality** | Do the right resources come back for a plain-language question? Do synonyms/paraphrases work ("add grandpa's new wife" → "multiple marriages")? |
| **Grounding & citations** | Is the answer actually supported by the cited sources? Are references correct, relevant, and capped at 3–4? Is the "couldn't find" case handled honestly? |
| **Chat UX** | Free-flow input, thinking/streaming state, empty state, error state, readable answer + reference cards, feels embedded in a product. |
| **Context-awareness** | Does `pageContext` measurably improve results? |
| **Backend & code** | Clean API, sensible retrieval design, readable code, secrets in env (never committed), clear README. |
| **Product sense** | Honesty over bluffing, good defaults where the spec is silent, and an eye on our privacy promise — the assistant must never surface anything outside the given corpus. |

### Stretch goals (genuine bonus, not required)

- **Streaming** the answer token-by-token.
- **Semantic search** with embeddings (vs. keyword) — and tell us in `NOTES.md` what changed.
- **Follow-up questions** / short conversation memory ("what about videos?").
- **Highlight which snippet** each part of the answer came from.
- **👍 / 👎 on the answer** with an optional reason — the feedback loop that tells us what to
  improve (this is real product).
- **Relevance scores**, a latency readout, **dark mode** (we ship dark mode).

### Explicitly NOT in scope (don't build these)

- Login / signup / users / roles / IAM of any kind.
- Building the actual Help Center / Blog / Discuss modules — you're given the corpus.
- Training or fine-tuning a model; a production vector DB; crawling the live site.
- Answering from outside the provided corpus (open-world chat) — that's a *fail*, not a feature.

---

## Deliverables

1. A **git repository** (frontend + backend) with a clear **README**: how to install/run
   both, and — if you used an LLM — which provider and how to set the API key (env var).
   **Do not commit any API key.**
2. A short **`NOTES.md`** (½–1 page): your retrieval approach and why, how you handled
   grounding and the "no answer" case, and what you'd do next with more time.
3. **Show that it works** — an **`EVALUATION.md`** with **~8–10 sample questions** (mix of
   easy, paraphrased/synonym, page-context-dependent, and deliberately out-of-corpus ones)
   and, for each, the assistant's answer + the references it cited. This is how we quickly
   verify the bot behaves — grounded when it should be, honest when it can't answer.
4. **Optional but appreciated:** a deployed link and/or a 2–3 min screen recording. If a
   live demo needs a key you can't share, the recording covers it.

**Submit** by replying to your assignment email with the repo link. Ambiguous somewhere?
Make a reasonable call and note it in `NOTES.md` — we treat that as a positive signal.

---

## Ground rules

- **~3–5 focused days.** Judgment about what to finish and polish beats a kitchen-sink build.
- **AI-assisted development is welcome** (we use Claude daily) — but understand and be able to
  explain every line; we'll ask.
- **Keep secrets out of the repo.** A leaked key in git history is a real red flag for us
  (we hire for security too).
- Keep it **self-contained and runnable** from the README in one or two commands.

Questions? Email **careers@famroot.com** with subject
**"Internship — Help Assistant — [Your Name]"**.
