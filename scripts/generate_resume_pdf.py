#!/usr/bin/env python3
"""
Generate an ATS-friendly single-column one-page resume PDF.
Content mirrors src/data/resume.ts — keep both in sync when editing.
"""

from pathlib import Path

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor, black
from reportlab.platypus import SimpleDocTemplate, Paragraph, HRFlowable, KeepTogether
from reportlab.lib.enums import TA_CENTER, TA_LEFT

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "resume.pdf"

NAME = "Dara Seshasai"
TITLE = "AI / ML Engineer"
TITLE_FOCUS = "Machine Learning | LLMs | AI Systems"
LOCATION = "Hyderabad, Telangana, India"
EMAIL = "dsai57414@gmail.com"
PHONE = "+91 77801 49284"
GITHUB = "github.com/seshasai2"
LINKEDIN = "linkedin.com/in/seshasai-dara"

SUMMARY = (
    "AI / ML engineer building machine learning systems and LLM infrastructure in Python "
    "and PyTorch. Designs FastAPI backends for RAG evaluation, AI agent governance, and "
    "inference benchmarking, and runs reproducible deep learning experiments with committed "
    "evaluation artifacts."
)

EDUCATION = {
    "degree": "Bachelor of Technology (B.Tech.) - Artificial Intelligence & Machine Learning",
    "school": "CMR College of Engineering & Technology - Hyderabad, Telangana",
}

SKILLS = [
    ("Languages", "Python, SQL, TypeScript"),
    (
        "Machine Learning",
        "PyTorch, Hugging Face, Sentence Transformers, scikit-learn, XGBoost",
    ),
    (
        "AI / LLM Systems",
        "RAG, LLM evaluation, AI agents, prompt security, inference benchmarking, model evaluation",
    ),
    (
        "Backend / Systems",
        "FastAPI, REST APIs, Celery, PostgreSQL, Redis, Docker, Linux",
    ),
    ("Frontend", "React, Next.js, TypeScript, Expo"),
    (
        "Tools / Engineering",
        "Git, GitHub Actions, Pytest, Prometheus, Grafana, OpenTelemetry",
    ),
]

PROJECTS = [
    (
        "RAGInspector",
        "Python, FastAPI, Celery, PostgreSQL, Redis, Sentence Transformers, Next.js",
        [
            "Built a RAG evaluation platform that scores sentence-level grounding with a local NLI cross-encoder (cross-encoder/nli-deberta-v3-small), targeting unsupported claims in generated answers.",
            "Implemented Celery/Redis async pipelines for retrieval analysis, faithfulness/recall metrics, and grounding failure classification with REST job submission APIs.",
            "Structured backend services and a Next.js dashboard so evaluation results are inspectable; repository includes a >=95% coverage gate on core services/workers.",
        ],
    ),
    (
        "AgentAudit",
        "Python, FastAPI, PostgreSQL, Redis, Docker",
        [
            "Engineered an AI governance backend that evaluates proposed agent actions through permission, prompt-injection/secret detection, and policy gates before execution.",
            "Implemented deterministic detection and policy paths so governance does not depend on model availability; repository load tests report ~0.143 ms average hot-path evaluation (p95 ~0.311 ms).",
            "Exposed REST APIs for assessments, audit execution, and readiness reporting for pre-deployment review of agent behavior.",
        ],
    ),
    (
        "InferenceForge",
        "Python, FastAPI, Celery, PostgreSQL, Redis, Docker, Prometheus, Grafana",
        [
            "Built an LLM inference optimization platform with FastAPI and Celery so long-running benchmark jobs do not block API requests.",
            "Implemented model registration, benchmark orchestration, MinIO artifact storage, and Prometheus/Grafana/OpenTelemetry observability.",
            "Recorded reproducible performance artifacts, including API health latency (~3.29 ms p50) and GTX 1650 FP16 throughput (111.88 tok/s on a controlled test model).",
        ],
    ),
    (
        "Capability OS",
        "TypeScript, Expo, FastAPI, MongoDB",
        [
            "Designed and shipped a live cross-platform capability system tracking 22 dimensions with rule-based adaptive mission selection across 47 API endpoints.",
            "Implemented offline-first mission caching and optional LLM coaching with graceful degradation when model credentials are unavailable; backend tests recorded 51/51 passing.",
        ],
    ),
]

RESEARCH = [
    (
        "TinyLM Lab - Research Project",
        "Python, PyTorch",
        [
            "Designed equal-token scaling experiments for small decoder-only language models under CPU-scale constraints using PyTorch.",
            "Trained and evaluated models S/M/XL across multiple seeds with sealed holdout splits; committed aggregates for a 499,712-token budget (e.g., model S mean val loss 5.0117, n=4 seeds).",
            "Documented limitations explicitly: literary corpus, short context, WordLevel UNK; no equal-compute or scaling-law fits claimed.",
        ],
    ),
    (
        "ResearchBench - Research Project - In Progress",
        "Evaluation architecture",
        [
            "Designing an architecture to evaluate whether AI agents can conduct reproducible machine-learning research with integrity checks and evidence ledgers.",
            "No completed experiment ledger or published findings claimed at this time.",
        ],
    ),
]

CERTS = ["AWS Academy Graduate - Machine Learning Foundations (AWS Academy)"]


def build_styles():
    base = getSampleStyleSheet()
    return {
        "name": ParagraphStyle(
            "Name", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=15, leading=17, alignment=TA_CENTER, textColor=black, spaceAfter=1,
        ),
        "title": ParagraphStyle(
            "TitleLine", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=10, leading=12, alignment=TA_CENTER, textColor=black, spaceAfter=1,
        ),
        "focus": ParagraphStyle(
            "Focus", parent=base["Normal"], fontName="Helvetica",
            fontSize=8.5, leading=10, alignment=TA_CENTER, textColor=black, spaceAfter=2,
        ),
        "contact": ParagraphStyle(
            "Contact", parent=base["Normal"], fontName="Helvetica",
            fontSize=8, leading=10, alignment=TA_CENTER, textColor=black, spaceAfter=5,
        ),
        "section": ParagraphStyle(
            "Section", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=9.5, leading=11, textColor=black, spaceBefore=5, spaceAfter=2,
        ),
        "body": ParagraphStyle(
            "Body", parent=base["Normal"], fontName="Helvetica",
            fontSize=8.5, leading=10.5, textColor=black, alignment=TA_LEFT, spaceAfter=2,
        ),
        "job": ParagraphStyle(
            "Job", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=9, leading=11, textColor=black, spaceBefore=2.5, spaceAfter=0,
        ),
        "stack": ParagraphStyle(
            "Stack", parent=base["Normal"], fontName="Helvetica-Oblique",
            fontSize=7.5, leading=9, textColor=HexColor("#333333"), spaceAfter=1,
        ),
        "bullet": ParagraphStyle(
            "Bullet", parent=base["Normal"], fontName="Helvetica",
            fontSize=7.75, leading=9.75, leftIndent=10, firstLineIndent=-8,
            textColor=black, spaceAfter=0.8,
        ),
        "edu": ParagraphStyle(
            "Edu", parent=base["Normal"], fontName="Helvetica",
            fontSize=8.5, leading=10.5, textColor=black, spaceAfter=1,
        ),
        "skill": ParagraphStyle(
            "Skill", parent=base["Normal"], fontName="Helvetica",
            fontSize=7.75, leading=9.75, textColor=black, spaceAfter=0.8,
        ),
    }


def section_rule():
    return HRFlowable(width="100%", thickness=0.5, color=black, spaceBefore=0, spaceAfter=2.5)


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=letter,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.38 * inch,
        bottomMargin=0.32 * inch,
        title=f"{NAME} - Resume",
        author=NAME,
    )
    s = build_styles()
    story = []

    story.append(Paragraph(NAME, s["name"]))
    story.append(Paragraph(TITLE, s["title"]))
    story.append(Paragraph(TITLE_FOCUS, s["focus"]))
    story.append(
        Paragraph(
            f"{LOCATION} | {EMAIL} | {PHONE}<br/>{GITHUB} | {LINKEDIN}",
            s["contact"],
        )
    )

    story.append(Paragraph("SUMMARY", s["section"]))
    story.append(section_rule())
    story.append(Paragraph(SUMMARY, s["body"]))

    story.append(Paragraph("EDUCATION", s["section"]))
    story.append(section_rule())
    story.append(
        Paragraph(f"<b>{EDUCATION['degree']}</b><br/>{EDUCATION['school']}", s["edu"])
    )

    story.append(Paragraph("TECHNICAL SKILLS", s["section"]))
    story.append(section_rule())
    for label, items in SKILLS:
        story.append(Paragraph(f"<b>{label}:</b> {items}", s["skill"]))

    story.append(Paragraph("PROJECTS", s["section"]))
    story.append(section_rule())
    for name, stack, bullets in PROJECTS:
        block = [Paragraph(name, s["job"]), Paragraph(stack, s["stack"])]
        for b in bullets:
            block.append(Paragraph(f"- {b}", s["bullet"]))
        story.append(KeepTogether(block))

    story.append(Paragraph("RESEARCH", s["section"]))
    story.append(section_rule())
    for name, stack, bullets in RESEARCH:
        block = [Paragraph(name, s["job"]), Paragraph(stack, s["stack"])]
        for b in bullets:
            block.append(Paragraph(f"- {b}", s["bullet"]))
        story.append(KeepTogether(block))

    story.append(Paragraph("CERTIFICATIONS", s["section"]))
    story.append(section_rule())
    for c in CERTS:
        story.append(Paragraph(f"- {c}", s["bullet"]))

    doc.build(story)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
