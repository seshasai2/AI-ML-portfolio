# ATS Keyword Audit (internal)

Source of truth: `src/data/resume.ts`, `src/data/stack.ts`, flagship project metadata.
Generated for content optimization — not published as resume body.

Status meanings:

- **PRESENT** — appears naturally in the current AI/ML resume PDF
- **SUPPORTED BUT OMITTED** — evidenced elsewhere but de-emphasized for length/focus
- **UNSUPPORTED** — not evidenced; must not be forced into the resume

| Keyword | Status | Notes |
|---------|--------|-------|
| AI Engineer | PRESENT | Title: AI / ML Engineer |
| ML Engineer | PRESENT | Title + summary |
| Machine Learning | PRESENT | Title focus, skills, summary |
| Deep Learning | PRESENT | Summary (TinyLM / PyTorch experiments) |
| PyTorch | PRESENT | Skills + TinyLM Lab |
| LLMs | PRESENT | Title focus + summary |
| RAG | PRESENT | Skills + RAGInspector |
| AI Agents | PRESENT | Skills + AgentAudit |
| Model Evaluation | PRESENT | Skills + RAG / TinyLM / InferenceForge |
| Inference | PRESENT | Skills + InferenceForge |
| Python | PRESENT | Languages + all major projects |
| FastAPI | PRESENT | Skills + four systems projects |
| Docker | PRESENT | Skills + projects |
| SQL | PRESENT | Languages |
| PostgreSQL | PRESENT | Skills + projects |
| REST APIs | PRESENT | Skills + projects |
| TypeScript | PRESENT | Languages / Frontend |
| React | PRESENT | Frontend |
| Next.js | PRESENT | Frontend + project stacks |
| Celery | PRESENT | Backend skills + projects |
| Redis | PRESENT | Backend skills + projects |
| Pytest | PRESENT | Tools / Engineering |
| GitHub Actions | PRESENT | Tools / Engineering |
| Sentence Transformers | PRESENT | ML skills + RAGInspector |
| Hugging Face | PRESENT | ML skills |
| Prompt security / injection | PRESENT | Skills + AgentAudit |
| scikit-learn | PRESENT | ML skills (applied ML / resume) |
| XGBoost | PRESENT | ML skills (applied ML / resume) |
| MongoDB | SUPPORTED BUT OMITTED | In Capability OS stack line; not in top skills list to keep skills focused |
| Expo | PRESENT | Frontend skills + Capability OS |
| OpenTelemetry | PRESENT | Tools |
| Prometheus / Grafana | PRESENT | Tools + InferenceForge |
| C++ | UNSUPPORTED | Do not add |
| Go | UNSUPPORTED | Do not add |
| TensorFlow | UNSUPPORTED | Not evidenced on resume/flagships |
| Kubernetes | SUPPORTED BUT OMITTED | Audit mentions in some repos; not resume skill; omit |
| Kaggle medals / ranking | UNSUPPORTED | Profile exists; no verified ranking on source resume |

## Human 10-second scan checklist

- [x] AI/ML focus in title
- [x] Technical stack block
- [x] Strongest projects (RAG / governance / inference / live system)
- [x] Education prominent
- [x] Research direction (TinyLM + ResearchBench in progress)
- [x] GitHub URL in header
