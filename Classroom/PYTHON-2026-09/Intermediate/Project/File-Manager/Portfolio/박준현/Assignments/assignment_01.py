from pathlib import Path


def count_requests(lines):
    counts = {}

    for line in lines:
        item = line.strip().lower()
        if not item:
            continue
        counts[item] = counts.get(item, 0) + 1

    return counts


def write_repeat_report(counts):
    output = Path("repeat_report.txt")
    with output.open("w", encoding="utf-8") as report:
        t=True
        for k,v in counts.items():  # TODO 1. 두 번 이상 나온 요청만 한 줄씩 기록하세요.
            if v>=2:
                t=False
                report.write(f"{k}:{v}\n")
        if t:   # TODO 2. 기록한 항목이 없으면 안내 문구를 작성하세요.
            report.write('반복된 요청이 없습니다.')


BASE_DIR = Path(file).resolve().parent
source = BASE_DIR / "requests.txt"
output = BASE_DIR / "repeat_report.txt"
with source.open(encoding="utf-8-sig") as file:
    counts = count_requests(file)
write_repeat_report(counts)