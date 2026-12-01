
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

DATA_DIR = BASE_DIR / "data"
PROMPT_DIR = BASE_DIR / "prompts"


def load_json(filename):
    file_path = DATA_DIR / filename

    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


def load_prompt():
    file_path = PROMPT_DIR / "system_prompt.txt"

    return file_path.read_text(encoding="utf-8")


portfolio_data = {
    "personal": load_json("personal.json"),
    "projects": load_json("projects.json")
}

system_prompt = load_prompt()
