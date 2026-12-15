import json
from pathlib import Path, PurePosixPath


FILES = ["원고/안내문.txt", "게시/안내문.txt", "이미지/포스터.jpg"]

# 파일명과 메모는 포함 여부, 확장자는 전체 일치 여부를 검사합니다.
RULES = [
    ("memo", "배포", "배포 자료"),
    ("extension", "txt", "문서"),
]


def get_category(file_path, info, rules):
    manual = info.get("manual_category", "")
    if manual:
        return manual

    path = PurePosixPath(file_path)
    fields = {
        "name": path.name.casefold(),
        "extension": path.suffix.lstrip(".").casefold(),
        "memo": info.get("memo", "").casefold(),
    }

    for field, value, category in rules:
        value = value.strip().casefold()
        if field == "extension":
            value = value.lstrip(".")
            matches = value == fields[field]
        else:
            matches = value in fields[field]

        if value and matches:
            return category

    return "미분류"


def load_metadata(path):
    try:
        with path.open(encoding="utf-8") as file:
            metadata = json.load(file)
    except FileNotFoundError:
        return {}

    if not isinstance(metadata, dict):
        raise ValueError("관리 데이터는 딕셔너리여야 합니다.")

    for info in metadata.values():
        if not isinstance(info, dict):
            raise ValueError("파일별 관리 정보는 딕셔너리여야 합니다.")
        if any(not isinstance(info.get(key, ""), str)
               for key in ("memo", "manual_category")):
            raise ValueError("메모와 수동 분류 값은 문자열이어야 합니다.")

    return metadata


def save_metadata(path, metadata):
    with path.open("w", encoding="utf-8") as file:
        json.dump(metadata, file, ensure_ascii=False, indent=2)


def main():
    data_path = Path(__file__).with_name("metadata_demo.json")

    try:
        metadata = load_metadata(data_path)
        if not data_path.exists():
            metadata["게시/안내문.txt"] = {
                "memo": "배포용 최종본",
                "manual_category": "",
            }
            save_metadata(data_path, metadata)
    except (OSError, ValueError) as error:
        print(f"관리 데이터를 읽거나 저장할 수 없습니다. {error}")
        return

    for file_path in FILES:
        info = metadata.get(file_path, {})
        category = get_category(file_path, info, RULES)
        print(f"{file_path} | {info.get('memo', '') or '(메모 없음)'} | {category}")


if __name__ == "__main__":
    main()
