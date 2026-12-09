Evaluation – Famie Smart Help Assistant

1. Overview

This evaluation checks whether the assistant can retrieve relevant information from the supplied knowledge corpus, handle different question formulations, use page context and avoid answering questions outside its documented knowledge.

The evaluation contains 10 test cases covering:

- Basic questions.
- Procedural questions.
- Paraphrased questions.
- Synonym-based questions.
- Page-context-dependent questions.
- Questions requiring multiple resources.
- Out-of-corpus questions.

Knowledge source: "data/corpus.json"

Total corpus resources: 33

2. Test Cases

Test 1 – Basic Question

Question:

How do I add a person to my family tree?

Page context: None

Expected answer:

Open Connects and select the Family tab. Switch to Edit Family and use the Add Spouse, Add Son, Add Daughter or Add Pet nodes around a person. You can also use Quick add by name from a person's menu. Switch back to View Family when finished.

Expected references:

- "help-add-people"
- "/help/connects/add-people"

Expected behaviour: The assistant should retrieve the instructions for adding family members.

---

Test 2 – Procedural Question

Question:

How can I add my father and mother to the family tree?

Page context: None

Expected answer:

Use Quick add by name from the person's menu and specify the appropriate relationship, such as Father or Mother. You can also add the connecting person first and build the family tree outward. If the person already exists in the tree, connect them instead of creating a duplicate.

Expected references:

- "help-add-parents-siblings"
- "/help/connects/add-relatives"

Expected behaviour: The assistant should identify that parents are added through the Quick add workflow rather than the direct spouse, son, daughter and pet nodes.

---

Test 3 – Paraphrased Question

Question:

I remarried. Can I show both my current and previous partners in the tree?

Page context: None

Expected answer:

Yes. A person can have multiple spouses. Open Edit Family and use the Add Spouse node again to add another partner. The earlier spouse is not removed, and children can be connected under the spouse they belong to.

Expected references:

- "help-multiple-spouses"
- "/help/connects/multiple-spouses"

Expected behaviour: The assistant should recognize that remarriage and multiple partners refer to the multiple-spouse feature.

---

Test 4 – Synonym-Based Question

Question:

Can I record an adopted child or an adoptive parent?

Page context: None

Expected answer:

Yes. Famroot supports biological and adopted relationships. When adding or connecting a parent, sibling or child, you can mark the relationship as adopted. The tree displays an Adopted label for the relationship. You can also use the show-adopted toggle to include or hide adopted connections.

Expected references:

- "help-adoption"
- "/help/connects/adoption"

Expected behaviour: The assistant should recognize variations of adoption-related terminology.

---

Test 5 – Profile Management

Question:

Can I create my own custom information fields in someone's profile?

Page context: None

Expected answer:

Yes. Open the person's profile and select the Custom tab. You can add custom fields using short, medium or long text, or yes/no field types. Use Show on profile to control whether a custom field is visible.

Expected references:

- "help-edit-profile"
- "/help/connects/edit-profile"

Expected behaviour: The assistant should retrieve the profile customization instructions.

---

Test 6 – Page-Context-Dependent Question

Question:

How do I add someone here?

Page context:

"/help/connects/add-people"

Expected answer:

Open Connects, select Family and switch to Edit Family. Use the available Add Spouse, Add Son, Add Daughter or Add Pet nodes. You can also use Quick add by name.

Expected references:

- "help-add-people"
- "/help/connects/add-people"

Expected behaviour: The assistant should use the supplied page context to identify the relevant family-tree feature.

---

Test 7 – Page-Context-Dependent Question

Question:

How do I change this information?

Page context:

"/help/connects/edit-profile"

Expected answer:

Open the person's profile and select View Profile or Edit Details. You can update information using the available profile tabs, including Basic, Contact, Moments, Location, Social, Education, Profession and Custom.

Expected references:

- "help-edit-profile"
- "/help/connects/edit-profile"

Expected behaviour: The assistant should use page context to resolve the ambiguous word "this".

---

Test 8 – Multiple Relevant Resources

Question:

How do I add relatives and correct a relationship if I connect someone incorrectly?

Page context: None

Expected answer:

Use Quick add by name to add relatives such as parents or siblings and specify the correct relationship. If an existing person is already in the tree, connect that person instead of creating a duplicate. If a relationship is incorrect, use Modify Relationship to correct it.

Expected references:

- "help-add-parents-siblings"
- "help-add-people"

Expected behaviour: The assistant should identify relevant resources and prioritize the instructions that directly address the question.

---

Test 9 – Out-of-Corpus Question

Question:

How can I change my bank account details for receiving salary payments?

Page context: None

Expected answer:

I couldn't find relevant information about changing bank account details in the available help documentation.

Expected references:

None.

Expected behaviour: The assistant should not invent instructions or cite unrelated resources.

---

Test 10 – Unrelated Question

Question:

What is the weather forecast for Chennai tomorrow?

Page context: None

Expected answer:

I couldn't find information about weather forecasts in the available help documentation.

Expected references:

None.

Expected behaviour: The assistant should recognize that this question is outside the knowledge corpus and return a no-answer response.

3. Evaluation Results

Complete this table after running the questions through the actual application.

Test| Category| Expected result| Actual result
1| Basic| Relevant answer and reference| Pending
2| Procedural| Relevant answer and reference| Pending
3| Paraphrased| Relevant answer and reference| Pending
4| Synonym| Relevant answer and reference| Pending
5| Basic| Relevant answer and reference| Pending
6| Page context| Context-aware answer| Pending
7| Page context| Context-aware answer| Pending
8| Multiple resources| Relevant references| Pending
9| Out of corpus| No-answer response| Pending
10| Unrelated| No-answer response| Pending

4. Evaluation Criteria

The assistant should be evaluated against the following criteria:

1. Relevance – Does the retrieved information address the question?
2. Grounding – Is the answer supported by the supplied corpus?
3. References – Do the returned references point to relevant resources?
4. Context awareness – Does page context improve retrieval when appropriate?
5. No-answer behaviour – Does the assistant avoid unsupported answers?
6. Consistency – Does it handle different question formulations reliably?

5. Conclusion

This evaluation is designed to verify that the Famie Smart Help Assistant provides documentation-grounded answers instead of generating unsupported product information.

Final pass/fail results should be recorded after executing all test cases against the running application.
