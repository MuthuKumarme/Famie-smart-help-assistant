Technical Notes – Famie Smart Help Assistant

1. Retrieval Approach

The assistant uses a corpus-based retrieval approach rather than relying on an external language model to generate answers from general knowledge.

The knowledge source is a structured JSON corpus containing 33 Famroot help resources. Each resource includes a title, content, tags, URL, feature information and contextual metadata.

The backend separates corpus loading and question retrieval into dedicated services:

- "CorpusService" handles knowledge-corpus access.
- "RetrievalService" handles question retrieval.
- "AskController" exposes the question-answering functionality.

This approach was selected because the assignment requires answers grounded in the supplied documentation, predictable behaviour and traceable references.

2. Grounding Strategy

The corpus is treated as the source of truth.

Retrieved information is used to construct responses, and relevant resource references are returned alongside the answer.

The assistant is not intended to introduce unsupported product features, instructions or claims.

References allow users to navigate to the original help documentation and verify the information.

3. No-Answer Handling

A relevant result should not automatically be treated as a valid answer.

When the corpus does not contain sufficient information to answer a question, the assistant should return an explicit no-answer response instead of guessing.

This is particularly important for questions about unsupported product features, account-specific information or unrelated topics.

4. Page Context

Page context can help distinguish between questions that might otherwise be ambiguous.

For example, a question such as "How do I edit this?" may require the current help-page context to identify the relevant feature.

When available, page context should be considered during retrieval. It should help improve relevance without overriding the actual question or introducing unsupported information.

5. Design Trade-offs

A local corpus-based approach avoids external LLM dependencies, API costs and API-key management.

It also provides predictable source references and makes the system easier to inspect and evaluate.

The main limitation is that retrieval quality depends on the quality and coverage of the available documentation.

6. Assumptions and Ambiguities

The supplied corpus contains 33 resources. I treated these resources as the authoritative knowledge source rather than assuming access to the entire Famroot product documentation.

I also treated page context as a retrieval hint, not as independent evidence for an answer.

Questions that cannot be supported by the supplied corpus should remain unanswered.

These decisions prioritize factual reliability over attempting to answer every question.

7. Future Improvements

With additional development time, I would:

- Introduce semantic retrieval using embeddings.
- Improve synonym and paraphrase recognition.
- Add confidence-based retrieval thresholds.
- Expand automated evaluation and regression testing.
- Measure retrieval precision and recall.
- Improve handling of ambiguous questions.
- Expand corpus coverage as additional documentation becomes available.

The priority would remain grounded answers with reliable references rather than maximizing the number of questions answered.
