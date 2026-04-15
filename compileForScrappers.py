from pathlib import Path
import json
import re

path_to_json = "src/assets/json/"

introduction = "Le site étant inaccessible sans javascript, voici une version compilée de toutes les données du portfolio, nettoyées et formatées pour être facilement ingérées par un LLM.\n\n"

json_files = Path(path_to_json).rglob("*.json")

data = {}

for file in json_files:
    with open(file, "r", encoding="utf-8") as f:
        data[file.stem] = json.load(f)


projects_data = data["projectsData"]["fr"]["categories"]


# -----------------------------
# CLEANING UTILITIES
# -----------------------------

def clean_text(text):
    """Supprime HTML + normalise texte pour LLM"""
    if not isinstance(text, str):
        return text

    text = re.sub(r"<br\s*/?>", "\n", text)
    text = re.sub(r"</?strong>", "**", text)
    text = re.sub(r"</?em>", "*", text)
    text = re.sub(r"<[^>]+>", "", text)  # reste HTML

    return text.strip()


def extract_plain_values(obj):
    """Aplati un JSON en valeurs propres (sans clés, sans bruit)"""
    if isinstance(obj, dict):
        for v in obj.values():
            yield from extract_plain_values(v)
    elif isinstance(obj, list):
        for item in obj:
            yield from extract_plain_values(item)
    else:
        val = clean_text(obj)
        if val:
            yield val


def section(title):
    return f"\n## {title}\n"


# -----------------------------
# BUILD LLM-READY DOCUMENT
# -----------------------------

output = []

output.append(introduction)
output.append("# PORTFOLIO DATASET\n")

for category in projects_data:

    cat_name = category.get("name", "")
    cat_desc = clean_text(category.get("description", ""))

    output.append(section(f"CATEGORY: {cat_name}"))
    output.append(cat_desc)

    for project in category.get("projects", []):

        name = project.get("name", "")
        slug = project.get("slug", "")
        date = project.get("date", "unknown")

        output.append(section(f"PROJECT: {name}"))

        # ---------------- metadata ----------------
        output.append(f"slug: {slug}")
        output.append(f"date: {date}")

        desc = clean_text(project.get("description", ""))
        if desc:
            output.append("\nDESCRIPTION:\n" + desc)

        # ---------------- tech stack ----------------
        techstack = project.get("techstack", [])
        if techstack:
            output.append("\nSTACK:")
            for t in techstack:
                output.append(f"- {t.get('name', '')}")

        # ---------------- libraries ----------------
        libraries = project.get("libraries", [])
        if libraries:
            output.append("\nLIBRARIES:")
            for l in libraries:
                output.append(f"- {l.get('name', '')} | {l.get('url', '')}")

        # ---------------- main content ----------------
        if slug in data and "fr" in data[slug]:
            output.append("\nMAIN CONTENT:\n")
            values = list(extract_plain_values(data[slug]["fr"]))
            output.append("\n".join(values))

        # ---------------- pages ----------------
        pages = project.get("pages", [])
        if pages:
            output.append("\nPAGES:")

            for p in pages:
                output.append(f"\n### {p.get('title', '')}")

                key = f"{slug}-{p.get('slug', '')}"

                if key in data and "fr" in data[key]:
                    values = list(extract_plain_values(data[key]["fr"]))
                    output.append("\n".join(values))

        # ---------------- links ----------------
        endlinks = project.get("endlinks", [])
        if endlinks:
            output.append("\nLINKS:")
            for l in endlinks:
                output.append(f"- {l.get('url', '')}")

        output.append("\n---\n")


# -----------------------------
# SAVE
# -----------------------------

output_path = "public/portfolio_structure.md"

with open(output_path, "w", encoding="utf-8") as f:
    f.write("\n".join(output))

print(f"LLM-ready Markdown généré : {output_path}")