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
how do add a pet my family
✦
Pets are first-class members of your family in Famroot. In Edit Family, use the Add Pet node on a person to add their pet, and it appears on the tree with a Family Pet role. Pets are added and shown just like people, so the whole household is on the tree.

Learn more · 3 sources
Help
Add a pet to the family
This resource contains information relevant to your question.
Help
Add people to your family tree
This resource contains information relevant to your question.
Help
Add parents, siblings, and other relatives
This resource contains information relevant to your question.
how do add my sister in family
✦
The tree's placeholder nodes cover spouse, son, daughter, and pet directly. To add other relatives such as parents or siblings, use Quick add by name from the person's menu and set how they're related, or add the connecting person first and build outward. Relationship types the tree understands include Father, Mother, Sibling, Spouse, Child, and their adopted variants. If a relative already exists elsewhere on the tree, connect them rather than creating a duplicate. If you connect someone the wrong way, use Modify Relationship to correct it.

Learn more · 4 sources
Help
Add parents, siblings, and other relatives
This resource contains information relevant to your question.
Help
Record adopted parents, siblings, and children
This resource contains information relevant to your question.
Help
Add a second (or later) spouse
This resource contains information relevant to your question.
Video
Video: recording a second marriage
This resource contains information relevant to your question.
How do I add a pet?
✦
Pets are first-class members of your family in Famroot. In Edit Family, use the Add Pet node on a person to add their pet, and it appears on the tree with a Family Pet role. Pets are added and shown just like people, so the whole household is on the tree.

Learn more · 3 sources
Help
Add a pet to the family
This resource contains information relevant to your question.
Help
Add people to your family tree
This resource contains information relevant to your question.
Help
Add parents, siblings, and other relatives
This resource contains information relevant to your question.
How do I add my sister?
✦
The tree's placeholder nodes cover spouse, son, daughter, and pet directly. To add other relatives such as parents or siblings, use Quick add by name from the person's menu and set how they're related, or add the connecting person first and build outward. Relationship types the tree understands include Father, Mother, Sibling, Spouse, Child, and their adopted variants. If a relative already exists elsewhere on the tree, connect them rather than creating a duplicate. If you connect someone the wrong way, use Modify Relationship to correct it.

Learn more · 4 sources
Help
Add parents, siblings, and other relatives
This resource contains information relevant to your question.
Help
Record adopted parents, siblings, and children
This resource contains information relevant to your question.
Help
Add a second (or later) spouse
This resource contains information relevant to your question.
Video
Video: recording a second marriage
This resource contains information relevant to your question.
How do I add my father's second wife?
✦
A person can have more than one spouse, so re-marriages are recorded properly and no earlier spouse is removed. In Edit Family, use the Add Spouse node on the person again to add another partner. Famroot draws multiple-spouse connections so both partners show, and children can be connected under the spouse they belong to so half-siblings group correctly. Adding a second spouse never deletes the first.

Learn more · 4 sources
Discussion

How do I add my dad's second wife without losing my mum?
This resource contains information relevant to your question.

Help

Add a second (or later) spouse
This resource contains information relevant to your question.

Video

Video: recording a second marriage
This resource contains information relevant to your question.

Help

Add parents, siblings, and other relatives
This resource contains information relevant to your question.

How do I add adopted siblings? 

Famroot distinguishes biological and adopted relationships. When you add or connect a parent, sibling, or child you can mark the link as adopted, and the person then shows with an Adopted label (Adopted Parent, Adopted Sibling, or Adopted). A show-adopted toggle lets you include or hide adopted connections on the tree. Recording this correctly keeps the Path Relation Viewer describing people the way your family actually would.

Learn more · 4 sources
Help
Record adopted parents, siblings, and children
This resource contains information relevant to your question.
Help
Add parents, siblings, and other relatives
This resource contains information relevant to your question.
Blog
How to build your family tree, together with your family
This resource contains information relevant to your question.
Help
Add a second (or later) spouse
This resource contains information relevant to your question.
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
