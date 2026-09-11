# Resume

ATS-first one-page resume.

| File | Role |
|------|------|
| `../src/data/resume.ts` | Structured content source of truth |
| `resume.tex` | Editable LaTeX source (compile with `pdflatex` when available) |
| `../scripts/generate_resume_pdf.py` | Generates `../public/resume.pdf` via ReportLab |
| `../public/resume.pdf` | Submission PDF |

Regenerate PDF after content edits:

```bash
python scripts/generate_resume_pdf.py
```

Keep `resume.ts`, `resume.tex`, and the Python generator in sync.
