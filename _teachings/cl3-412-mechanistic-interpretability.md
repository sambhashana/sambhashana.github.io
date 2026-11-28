---
layout: course
title: Mechanistic Interpretability of Language Models
description: >
  A half-semester elective on probing, vocabulary lenses, causal interventions,
  sparse autoencoders, and circuit discovery, with an emphasis on Indian and multilingual language models.
instructor: Hrishikesh Terdalkar
year: 2026
term: Monsoon (H2)
institution: IIIT Hyderabad
course_id: CL3.412
location: H-101, IIIT Hyderabad
time: "Tue/Fri 17:10–18:40"
---

[Course Portal](https://courses.iiit.ac.in/course/view.php?id=5941){: .btn .btn-sm .btn-outline-primary target="_blank"}

**Course:** CL3.412 · 2 credits · Monsoon 2026–27 (H2, 25 September–30 November 2026)  
**Teaching Assistants:** Avani Sood and Ayush Gupta  
**Tutorials:** Monday, 17:30–18:30, H-201

Course materials and announcements are shared through the IIIT Hyderabad course portal.

## Scope and Objectives

Mechanistic interpretability asks which components of a trained language model are responsible for a behaviour and tests those explanations experimentally. This course connects observations of model activations to hypotheses about learned computations, distinguishing behavioural, representational, attribution-based, and mechanistic analyses.

The course covers probing classifiers, vocabulary lenses, activation and path patching, sparse autoencoders, and automated circuit discovery. Experiments use small models such as GPT-2 Small and Pythia-160M, alongside multilingual models. Indian-language and multilingual analysis runs throughout the course and is required in every mini-project.

## Learning Outcomes

Upon successful completion of the course, students should be able to:

- Distinguish behavioural, representational, and mechanistic approaches, and inspect activations, attention patterns, and residual-stream states using interpretability tools
- Design probing experiments for linguistic properties, apply control tasks, and explain the limits of probing accuracy
- Apply activation, attribution, and path patching to investigate causal pathways, and distinguish lens-based observations from intervention-based evidence
- Use pre-trained sparse autoencoders to explore candidate features, test their behavioural effects, and evaluate feature labels and reconstructions in the presence of superposition
- Discover and validate attention circuits, assess faithfulness and completeness, and evaluate the limits of findings from small models
- Investigate hallucination localisation, chain-of-thought faithfulness, and model debugging in Indian-language and multilingual settings, while critically comparing newer activation- and weight-reading methods

## Topics

- **Foundations and toolbox:** levels of model analysis, transformer internals, residual-stream computations, and experiments using TransformerLens; introduction to NNsight
- **Probing classifiers:** linear and structural probes, control tasks, selectivity, and linguistic properties in multilingual and Indian-language models
- **Lens-based analysis:** logit lens, tuned lens, Jacobian lens, direct logit attribution, and the limits of attribution
- **Causal interventions:** activation patching, causal tracing, attribution patching, path patching, and experimental controls
- **Sparse autoencoders and feature interpretation:** superposition, polysemanticity, sparse dictionary learning, feature labelling, and causal tests of candidate features
- **Attention analysis and circuit discovery:** attention-head roles, ACDC, edge attribution patching, circuit evaluation, and replication
- **Applications and open problems:** hallucination localisation, chain-of-thought faithfulness, newer readout methods, and mini-project demonstrations

## Course Format and Assessment

The course combines lectures, practical experiments, paper discussions, and weekly tutorials. Assessment includes two short quizzes, two programming assignments, a paper presentation and discussion, and a mini-project. Programming assignments are assessed on both implementation and written interpretation.

Mini-projects are carried out individually or in pairs and must include an Indian-language or multilingual-model component. Suggested directions include circuit replication, probing linguistic structure, SAE feature analysis across languages, hallucination localisation, and comparing newer readout methods against established approaches. Each project includes a proposal, progress check-in, demonstration, report, and code.

There is no end-semester examination; the final-week mini-project demonstration serves that role. Assessment dates and course announcements should be checked on the course portal.

## Resources

There is no established textbook for the field. The course uses a developing open-source text, an interactive curriculum, research papers, and in-class notebooks.

- **T1:** Iván Arcuschin and contributors. [Learn Mechanistic Interpretability](https://learnmechinterp.com).
- **R1:** [ARENA Chapter 1: Transformer Interpretability](https://arena-chapter1-transformer-interp.streamlit.app) — exercises and notebooks.
- **R2:** Elhage et al. (2021). [A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework).
- **R3:** Ferrando et al. (2024). [A Primer on the Inner Workings of Transformer-based Language Models](https://arxiv.org/abs/2405.00208).
- **R5:** [Transformer Circuits Thread](https://transformer-circuits.pub).

Lecture slides, in-class notebooks, and assigned papers supplement these resources. Optional reading includes Bereska and Gavves' review of mechanistic interpretability for AI safety (R4), and Jurafsky and Martin's *Speech and Language Processing* for prerequisite background (R6).

## Prerequisites

- Introduction to NLP
- Familiarity with transformer architecture, including attention, the residual stream, and OV/QK weight structure
- Backpropagation and sufficient PyTorch experience to write and run training loops

Advanced NLP, undergraduate linear algebra, and probability are helpful preparation.
