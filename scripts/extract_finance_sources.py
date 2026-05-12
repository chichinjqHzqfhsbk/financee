from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

from openpyxl import load_workbook
from pypdf import PdfReader


DOWNLOADS = Path(r"C:\Users\charl\Downloads")
OUTPUT = Path(r"C:\Users\charl\Documents\New project\data\source_extracts.json")


def normalize(value: str) -> str:
    text = unicodedata.normalize("NFKD", value.lower())
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    return text


def clean_text(text: str) -> str:
    text = text.replace("\x00", " ")
    text = text.replace("\uf0a7", "- ")
    text = text.replace("\u2019", "'")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def find_files(patterns: list[str], suffix: str) -> list[Path]:
    matches: list[Path] = []
    for path in DOWNLOADS.glob(f"*.{suffix}"):
        name = normalize(path.name)
        if any(pattern in name for pattern in patterns):
            matches.append(path)
    return sorted(matches)


def extract_pdf(path: Path) -> dict:
    reader = PdfReader(str(path))
    text = "\n".join((page.extract_text() or "") for page in reader.pages)
    return {
        "type": "pdf",
        "file": path.name,
        "pages": len(reader.pages),
        "excerpt": clean_text(text)[:20000],
    }


def extract_workbook(path: Path) -> dict:
    wb = load_workbook(path, data_only=False)
    sheets = []
    for ws in wb.worksheets[:3]:
        rows = []
        for row in ws.iter_rows(
            min_row=1,
            max_row=min(35, ws.max_row),
            min_col=1,
            max_col=min(10, ws.max_column),
            values_only=True,
        ):
            cleaned = ["" if cell is None else str(cell) for cell in row]
            if any(cell.strip() for cell in cleaned):
                rows.append(cleaned)
        sheets.append(
            {
                "name": ws.title,
                "max_row": ws.max_row,
                "max_col": ws.max_column,
                "sample_rows": rows[:20],
            }
        )
    return {
        "type": "xlsx",
        "file": path.name,
        "sheets": sheets,
    }


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    pdf_patterns = [f"finance pour managers seance {idx}" for idx in range(1, 5)]
    xlsx_patterns = [
        "rce investissement immobilier",
        "hermes enonce rce",
        "hermes enonce ce",
        "externalisation rce enonce",
        "cas pour entrainement_enonce",
        "calcul bfe",
        "arbitrage delai_prix enonce",
    ]

    extracts = {
        "pdfs": [extract_pdf(path) for path in find_files(pdf_patterns, "pdf")],
        "workbooks": [extract_workbook(path) for path in find_files(xlsx_patterns, "xlsx")],
    }

    OUTPUT.write_text(
        json.dumps(extracts, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
