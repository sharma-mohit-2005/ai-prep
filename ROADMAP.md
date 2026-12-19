# Job-Ready AI Engineer Roadmap (Dec 2026 → May 2027)

> The live site re-anchors all dates to the start date set in Settings (default: Week 1 starts 19 Dec 2026, build phase ends 20 Feb 2027). Week-wise dates below are from the first draft; use the site for current dates.

Goal: crack a good AI Engineer / GenAI Engineer / AI-intern role in April–May 2027.
Plan shape: **9 weeks build (Dec 14 → Feb 14)** → **6 weeks polish + apply (Feb 15 → Mar 31)** → **interview season (Apr–May)**.
Assumption: 4–5 focused hours/day, you can already code (Android/Python), no AI-engineering experience yet.
The old `ai-tracker` roadmap is untouched; this one is a separate, shorter, JD-driven plan.

---

## 1. What the market actually asks for (research summary)

From 2026 job-posting analyses and ~30 sampled AI/GenAI Engineer JDs (India + global):

| Skill | How often / how hard | Source signal |
|---|---|---|
| Python + LLM APIs (OpenAI / Anthropic / Gemini) | Core in nearly every JD (Python ~71%, LLM ~66%) | [InterviewStack analysis](https://dev.to/gnana_6392e836fd500a957dc/ai-engineer-skills-companies-want-in-2026-3449-posting-analysis-5f9l) |
| RAG + vector DB + embeddings + reranking | Most common concrete requirement (Pinecone/Weaviate/FAISS/Chroma/Qdrant) | [Gen AI JDs](https://www.dice.com/job-detail/6674001e-8338-4de1-b64a-60044acece38), Indian JDs on [Hirist](https://www.hirist.tech/j/ai-engineer-llm-rag-1650697?jobPos=9) |
| Agents / tool calling / LangGraph | Second tier, fastest growing (agentic AI postings +500% YoY per Dice) | [Dice](https://www.dice.com/career-advice/ai-related-jobs-top-linkedins-fastest-growing-roles-list-for-2026) |
| Evals (LLM-as-judge, RAG metrics) | ~56% of postings; treated as a first-class skill ("evals for ship/no-ship") | [KDnuggets](https://www.kdnuggets.com/the-ai-skills-that-actually-show-up-in-job-postings-right-now) |
| Production: FastAPI, Docker, guardrails, cost/latency, tracing | Expected on top of everything | [India GenAI JD guide](https://www.masaischool.com/blog/genai-engineer-jobs-in-india/) |
| Fine-tuning (LoRA/QLoRA/PEFT) | Appears in a decent share, usually "preferred" | Gen AI JDs above |
| Quantization / serving / GPU | Occasional, mostly senior or infra-flavoured roles | same |
| Cloud (AWS/Azure/GCP), K8s, CI/CD | Common but secondary | same |

Interview structure for freshers/juniors (from [Penn career services guide](https://careerservices.upenn.edu/blog/2026/06/25/45-ai-engineer-interview-questions-answers-2026-guide/), [DataCamp](https://www.datacamp.com/blog/ai-engineer-interview-questions), [Exponent](https://www.tryexponent.com/blog/ai-engineer-interview-questions)):
coding fundamentals, LLM/RAG concepts, **"build a tiny RAG pipeline in 45–60 min"**, AI system design ("design enterprise doc Q&A", "design an agent"), project deep-dive, behavioural.

**Honest caveat:** entry-level is a small slice of AI postings (~6% by one analysis), most roles want 1+ years. So you win with **projects that look like real work + visible proof (GitHub, deployed demos, a write-up)**, plus applying through internships, startups, and referrals, not just job boards.

**Implications for this plan**
1. Depth on: Python/FastAPI, LLM APIs, RAG, agents, evals, production basics. These are ~85% of what's asked.
2. Breadth (interview-answerable, one small demo each): fine-tuning, quantization, serving, multimodal, safety.
3. Skip: context-engineering deep dives, managed-cloud platforms in depth, GraphRAG/exotic RAG variants, DevOps rabbit holes, MLOps tooling.

---

## 2. Weekly plan (Dec 14 → Feb 14)

Rule for every week: **build something and push it to GitHub with a README**. Watching without building doesn't count.

### Week 1 (Dec 14–20): Python for AI + LLM fundamentals
- Refresh: typing, Pydantic, async/await, pytest, `uv`, HTTPX. Then FastAPI basics.
- Concepts (interview concepts #1, #2): next-token prediction, tokens/BPE, embeddings, self-attention, multi-head, positional encoding, why transformers beat RNNs, sampling params, context window.
- **Build:** a CLI/FastAPI app that calls an LLM API with streaming and conversation state.
- Resources:
  - [Karpathy: Intro to LLMs](https://www.youtube.com/watch?v=zjkBMFhNj_g) → [Let's build the GPT Tokenizer](https://www.youtube.com/watch?v=zduSFxRajkE) → [Let's build GPT](https://www.youtube.com/watch?v=kCc8FmEb1nY) (code along if time allows)
  - [3Blue1Brown: Neural Networks (transformers chapters)](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi), [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/), [Tiktokenizer](https://tiktokenizer.vercel.app/)
  - [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/), [Pydantic](https://docs.pydantic.dev/latest/), [Gemini API free tier](https://ai.google.dev/gemini-api/docs), [Groq free tier](https://console.groq.com/docs/overview)

### Week 2 (Dec 21–27): LLM APIs, prompting, structured output, tool calling
- Concepts (#3, #6): system prompts, few-shot, chain-of-thought, structured outputs (JSON schema), function calling loop, retries/timeouts/fallbacks, prompt caching, MCP basics.
- **Build:** streaming assistant with 3 real tools (e.g. weather, web search, your own DB), Pydantic-validated outputs, retries, per-request token/latency/cost logging.
- Resources:
  - [Anthropic prompt engineering guide](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview), [interactive tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial)
  - [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs), [function calling](https://platform.openai.com/docs/guides/function-calling), [Claude tool use](https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview), [Instructor](https://python.useinstructor.com/)
  - [Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents), [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
  - [MCP docs](https://modelcontextprotocol.io/), [FastMCP](https://gofastmcp.com/) (build a tiny MCP server)
  - [LangChain docs](https://docs.langchain.com/oss/python/langchain/overview) (use after raw SDK so you know what it hides)

### Weeks 3–4 (Dec 28 → Jan 10): RAG, the main event
- Concepts (#2, #4, #5): chunking strategies, embeddings, cosine similarity, vector DB, HNSW vs IVF, BM25, hybrid search with RRF, reranking (cross-encoders), query rewriting/HyDE, grounding/citations/abstention, RAG vs fine-tuning for fresh data.
- Week 3: baseline RAG **from scratch** (no framework), then pgvector or Qdrant, measure recall@k.
- Week 4: add hybrid search + reranker + query rewriting + citations, compare numbers baseline vs improved.
- **Project 1 (resume-grade): Document Q&A app**, deployed, over a real corpus (e.g. company policies, Android docs, research papers). Must show: ingestion, hybrid retrieval, rerank, citations, "I don't know" handling, a small eval table.
- Resources:
  - [RAG From Scratch (Lance Martin)](https://github.com/langchain-ai/rag-from-scratch), [LLM Zoomcamp (free, end-to-end)](https://github.com/DataTalksClub/llm-zoomcamp)
  - [Contextual Retrieval (Anthropic), must read](https://www.anthropic.com/news/contextual-retrieval), [5 Levels of Text Splitting](https://github.com/FullStackRetrieval-com/RetrievalTutorials/blob/main/tutorials/LevelsOfTextSplitting/5_Levels_Of_Text_Splitting.ipynb), [Chroma: evaluating chunking](https://research.trychroma.com/evaluating-chunking)
  - [Sentence Transformers](https://sbert.net/), [MTEB leaderboard](https://huggingface.co/spaces/mteb/leaderboard), [pgvector](https://github.com/pgvector/pgvector), [Qdrant docs](https://qdrant.tech/documentation/), [Qdrant hybrid + RRF](https://qdrant.tech/documentation/concepts/hybrid-queries/), [bm25s](https://github.com/xhluca/bm25s)
  - [Pinecone: vector search / HNSW series](https://www.pinecone.io/learn/series/faiss/), [rerankers library](https://github.com/AnswerDotAI/rerankers), [HyDE paper](https://arxiv.org/abs/2212.10496)
  - [PyMuPDF4LLM](https://pymupdf.readthedocs.io/en/latest/pymupdf4llm/), [Docling](https://github.com/docling-project/docling)

### Weeks 5–6 (Jan 11–24): Agents, memory, multi-agent, evals
- Concepts (#7, #8, #14): plan-act-observe loop, ReAct, workflows vs agents, LangGraph state graphs, short-term vs long-term memory, when multi-agent helps (and when it doesn't), agent failure modes; eval datasets, RAG triad, LLM-as-judge and its biases, hallucination detection, agent evals.
- Week 5: build an agent from scratch (loop + tools), then rebuild in LangGraph with state, retries, human-in-the-loop.
- Week 6: add evals + tracing to **both** Project 1 and Project 2.
- **Project 2 (resume-grade): a tool-using agent** for a real task (e.g. research assistant, Play Store review triager using your Android angle, GitHub issue helper). Must show: LangGraph graph, tool use, memory, tracing in Langfuse, an eval suite with pass-rate numbers, cost per run.
- Resources:
  - [Hugging Face Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction), [LangChain Academy: Intro to LangGraph](https://academy.langchain.com/courses/intro-to-langgraph), [LangGraph docs](https://docs.langchain.com/oss/python/langgraph/overview)
  - [ReAct paper](https://arxiv.org/abs/2210.03629), [mini-swe-agent (read the ~100-line source)](https://github.com/SWE-agent/mini-swe-agent), [12-Factor Agents](https://github.com/humanlayer/12-factor-agents)
  - [Anthropic multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) vs [Cognition: Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) (know both sides for interviews), [mem0](https://github.com/mem0ai/mem0), [MemGPT paper](https://arxiv.org/abs/2310.08560)
  - Evals: [Hamel Husain: Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/), [Evals FAQ](https://hamel.dev/blog/posts/evals-faq/), [Eugene Yan: LLM-evaluators](https://eugeneyan.com/writing/llm-evaluators/), [Anthropic: demystifying agent evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), [Ragas](https://docs.ragas.io/), [DeepEval](https://deepeval.com/docs/getting-started), [promptfoo](https://www.promptfoo.dev/docs/intro/), [Langfuse](https://langfuse.com/docs)

### Week 7 (Jan 25–31): Production + safety
- Concepts (#15): guardrails, prompt injection (direct/indirect), the "lethal trifecta", PII redaction, rate limiting, caching (prompt + semantic), cost optimization, observability/tracing, CI for prompts/evals, Docker, deploy.
- **Do:** Dockerize Projects 1 and 2, deploy with public URLs, add input/output guardrails, add Langfuse tracing, GitHub Actions running your eval suite on every PR.
- Resources:
  - [OWASP Top 10 for LLM apps](https://genai.owasp.org/llm-top-10/), [Simon Willison: lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), [Gandalf](https://gandalf.lakera.ai/), [Presidio](https://microsoft.github.io/presidio/), [Guardrails AI](https://www.guardrailsai.com/docs)
  - [Docker get started](https://docs.docker.com/get-started/), [FastAPI in containers](https://fastapi.tiangolo.com/deployment/docker/), [Render](https://render.com/docs/deploy-fastapi), [GitHub Actions](https://docs.github.com/en/actions)
  - [Chip Huyen: Building a GenAI Platform](https://huyenchip.com/2024/07/25/genai-platform.html), [Eugene Yan: LLM patterns](https://eugeneyan.com/writing/llm-patterns/)

### Week 8 (Feb 1–7): Model-side concepts (breadth with one demo each)
- Concepts (#9, #10, #11, #12): full FT vs LoRA vs QLoRA vs PEFT; fine-tune vs prompt vs RAG decision; RLHF vs DPO; knowledge distillation; INT8/INT4 quantization, pruning, quality-speed-cost tradeoff; prefill vs decode, KV cache, continuous batching, speculative decoding, vLLM, model routing.
- **Project 3 (small): fine-tune a small model with QLoRA** on a narrow task (free Colab + Unsloth), then quantize and run it with llama.cpp/Ollama. Write a short comparison: base vs tuned vs quantized (quality, speed, memory).
- Resources:
  - [Unsloth (free Colab notebooks)](https://docs.unsloth.ai/), [PEFT](https://huggingface.co/docs/peft/index), [TRL (SFT/DPO)](https://huggingface.co/docs/trl/index), [Raschka: LoRA tips](https://magazine.sebastianraschka.com/p/practical-tips-for-finetuning-llms), [Labonne LLM course](https://github.com/mlabonne/llm-course)
  - [Illustrating RLHF](https://huggingface.co/blog/rlhf), [Chip Huyen: RLHF](https://huyenchip.com/2023/05/02/rlhf.html)
  - [Databricks: LLM inference performance (prefill/decode/KV cache)](https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices), [vLLM docs](https://docs.vllm.ai/), [llama.cpp](https://github.com/ggml-org/llama.cpp), [Ollama](https://ollama.com/)
  - Android edge (your differentiator): [MediaPipe LLM Inference on Android](https://ai.google.dev/edge/mediapipe/solutions/genai/llm_inference/android), [ML Kit GenAI](https://developers.google.com/ml-kit/genai)

### Week 9 (Feb 8–14): Multimodal + consolidation
- Concepts (#13): vision-language models, image/audio/video inputs, OCR vs VLM for documents, ColPali, speech-to-text/TTS pipeline.
- **Do:** add image/PDF-page understanding to Project 1 (or a small voice demo with Whisper). Then 2 days to polish READMEs, architecture diagrams, demo videos.
- Resources: [OpenAI vision](https://platform.openai.com/docs/guides/images-vision), [Gemini image understanding](https://ai.google.dev/gemini-api/docs/image-understanding), [ColPali](https://huggingface.co/blog/manu/colpali), [Whisper](https://github.com/openai/whisper), [CLIP](https://github.com/openai/CLIP)

---

## 3. Phase B: polish + apply (Feb 15 → Mar 31)

**Applications start earlier than you think.** From Week 4 onward, send 5–10 tailored applications a week (internships, startups, YC/seed companies, referrals). Interviews are practice even when you're not ready, and many postings take weeks to respond.

Checklist:
- [ ] Resume: 1 page, 3 projects with numbers (recall@k, eval pass rate, latency, cost), Android + AI angle at the top
- [ ] GitHub: pinned repos with clear README, architecture diagram, demo GIF, live link
- [ ] One technical write-up (LinkedIn/blog) per project: what broke, how you measured, what you changed
- [ ] LinkedIn headline + 3 posts. Reach out to engineers and recruiters at target companies with a specific note
- [ ] Open-source: 1–2 small merged PRs (docs/bugs) in LangChain, LlamaIndex, Langfuse, etc. ([first-contributions](https://github.com/firstcontributions/first-contributions), [goodfirstissue.dev](https://goodfirstissue.dev/))
- [ ] Optional 4th project to fill your biggest gap, or go deeper on your best project

## 4. Phase C: interview prep (start Feb 15, intensify in March, interview Apr–May)

Do these continuously, 1 hour/day:
1. **Concept drilling, out loud, 60–90 seconds each, for all 15 topics.** Use [Amit Shekhar's AI Engineering interview Q&A](https://github.com/amitshekhariitbhu/ai-engineering-interview-questions), [DataCamp RAG questions](https://www.datacamp.com/blog/rag-interview-questions), [Analytics Vidhya 40 RAG questions](https://www.analyticsvidhya.com/?p=250742), [Interview playbook (dev.to)](https://dev.to/truongpx396/the-ai-engineer-interview-playbook-45pb), [RAG interview clusters](https://dev.to/rishi_kora/the-ai-engineer-interview-decoded-the-5-question-clusters-and-how-to-answer-design-a-rag-system-49ph).
2. **Live-coding drill:** weekly, rebuild a tiny RAG pipeline and a tool-calling loop from a blank file in 45 minutes. This is a very common round.
3. **System design:** practice "design enterprise doc Q&A", "design a customer-support agent", "design a coding assistant" using [AI system design questions](https://levelup.gitconnected.com/ai-system-design-interview-questions-with-examples-1da61fa425e8) and [Chip Huyen's AI Engineering book](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) (chapters on RAG, agents, evals, inference).
4. **Project deep-dive:** for each project, prepare: why this design, what failed, how you measured it, what you'd change at 100× scale, cost per request.
5. **DSA/coding basics:** 3–4 easy/medium problems a week (arrays, hash maps, strings, basic graphs). Fresher loops still include a coding round.
6. **Mock interviews:** 1 per week from March (friends, [Pramp](https://www.pramp.com/), or ask Claude to run a mock).

## 5. Daily/weekly rhythm
- Mon–Fri: 2h learn, 2–3h build, 30 min revise notes/flashcards
- Saturday: finish the week's project milestone, push to GitHub
- Sunday: weekly review + plan, plus 5 applications (from Week 4)

## 6. What "ready" looks like by Feb 14
- [ ] 2 deployed, evaluated projects + 1 small fine-tune/quantization demo
- [ ] Can explain all 15 concepts clearly in under 2 minutes each
- [ ] Can write a basic RAG pipeline and agent loop without looking anything up
- [ ] Resume and GitHub ready, applications already going out

## 7. Notes
- Use free tiers (Gemini, Groq, OpenRouter) to keep costs near zero.
- Job postings change fast. Re-check 5 fresh JDs from your target companies each month and adjust. If the MapleCare AI JD (linked from your binary.so listing) is a target, tell me and I'll tune the plan to it.
- Stats above come from third-party blog/vendor analyses with different methods, so treat percentages as directional, not exact.
