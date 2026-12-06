<p align="center"><strong>PYTHON INTERMEDIATE &nbsp;·&nbsp; 과제 01</strong></p>
<h1 align="center">반복된 요청만 기록하기</h1>
<p align="center"><a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager">프로젝트 안내</a> &nbsp;·&nbsp; <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager/Assignments">과제 목록</a> &nbsp;·&nbsp; <a href="../../Resources/02-Request-Report/README.md">← 보충 학습자료 02</a></p>

---

[요구사항](#spec)　·　[시작 코드](#code)　·　[실행 점검](#check)

같은 요청이 여러 번 들어왔는지 한눈에 확인할 수 있는 보고서를 작성하세요.

<a id="spec"></a>

## 요구사항

- 9주차에 작성한 `count_requests()`로 요청을 집계하세요.
- 두 번 이상 나온 요청만 처음 등장한 순서대로 `repeat_report.txt`에 기록하세요. 한 줄의 형식은 `요청명: 횟수건`입니다.
- 해당 요청이 하나도 없으면 `반복된 요청이 없습니다.`를 한 줄 기록하세요. 빈 입력 파일에도 같은 규칙을 적용합니다.

<a id="code"></a>

## 시작 코드

보충 학습자료의 `requests.txt`와 같은 폴더에서 실행하세요. 아래 코드에서 두 개의 TODO를 구현하세요.

```python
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
        # TODO 1. 두 번 이상 나온 요청만 한 줄씩 기록하세요.
        # TODO 2. 기록한 항목이 없으면 안내 문구를 작성하세요.
        pass


source = Path("requests.txt")
with source.open(encoding="utf-8-sig") as file:
    counts = count_requests(file)

write_repeat_report(counts)
```

<details>
<summary>힌트 · 안내 문구는 언제 써야 할까요?</summary>

반복문에 들어가기 전에 기록한 항목 수를 0으로 두세요. 보고서에 요청을 쓸 때만 1을 더하면, 반복이 끝난 뒤 안내 문구가 필요한지 판단할 수 있습니다.

</details>

<a id="check"></a>

## 실행 점검

1. 보충 학습자료의 예시 입력으로 실행하세요. 보고서에는 `print: 3건`과 `scan: 2건`이 두 줄로 기록되어야 합니다.
2. 입력 파일을 `print`, `scan`, `copy` 세 줄로 바꾸고 다시 실행하세요. 보고서에는 안내 문구 한 줄만 있어야 합니다.
3. 입력 파일의 내용을 모두 지우고 저장한 뒤 실행하세요. 두 번째 실행과 같은 결과인지 확인하세요.

---

<p align="center"><a href="../../Resources/02-Request-Report/README.md">← 보충 학습자료로 돌아가기</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
