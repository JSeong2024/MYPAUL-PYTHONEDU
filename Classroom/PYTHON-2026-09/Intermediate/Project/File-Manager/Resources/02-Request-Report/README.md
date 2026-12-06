<p align="center"><strong>PYTHON INTERMEDIATE &nbsp;·&nbsp; 보충 학습자료 02</strong></p>
<h1 align="center">요청 집계 보고서 만들기</h1>
<p align="center"><a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager">프로젝트 안내</a> &nbsp;·&nbsp; <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager/Resources">학습자료 목록</a> &nbsp;·&nbsp; <a href="../../Assignments/01-Repeat-Report/README.md">과제 01 →</a></p>

---

[입력 준비](#input)　·　[보고서 작성](#write)　·　[인코딩](#encoding)

9주차에는 요청 이름과 건수를 딕셔너리에 모았습니다. 이번에는 마지막 줄의 `print(counts)` 자리에 파일 쓰기 코드를 넣어, 프로그램을 종료한 뒤에도 다시 열어 볼 수 있는 보고서를 만듭니다.

<a id="input"></a>

## 입력 준비

실습 폴더에 `requests.txt`를 만들고 아래 내용을 입력하세요. 셋째 줄은 비워 둡니다. VS Code에서 이 폴더를 열고 같은 폴더에서 Python 코드를 실행하세요.

```text
Print
scan

PRINT
copy
print
SCAN
```

<a id="write"></a>

## 보고서 작성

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


source = Path("requests.txt")
with source.open(encoding="utf-8-sig") as file:
    counts = count_requests(file)

output = Path("report.txt")
with output.open("w", encoding="utf-8") as report:
    for item in counts:
        report.write(f"{item}: {counts[item]}건\n")
```

`for item in counts`는 요청 이름을 처음 등장한 순서로 꺼냅니다. `counts[item]`은 해당 요청의 건수입니다. `write()`에 넘길 문자열 끝에 `\n`을 넣으면 다음 요청이 새 줄에 기록됩니다.

<details>
<summary>실행 결과와 비교하기 · report.txt</summary>

```text
print: 3건
scan: 2건
copy: 1건
```

</details>

**한 번 더 실행해 보세요.** 입력 파일 끝에 `COPY`를 한 줄 추가하세요. `"w"`는 파일을 새로 쓰므로, 다시 실행하면 보고서의 마지막 줄이 `copy: 2건`으로 바뀝니다.

<a id="encoding"></a>

## 인코딩

UTF-8 파일에는 맨 앞에 인코딩을 알려 주는 서명(BOM)이 붙기도 합니다.

<table align="center">
<thead><tr><th>이 실습에서</th><th>인코딩</th><th>동작</th></tr></thead>
<tbody><tr><td>입력 읽기</td><td><code>utf-8-sig</code></td><td>맨 앞에 BOM이 있으면 건너뛰고, 없으면 그대로 읽습니다.</td></tr>
<tr><td>보고서 쓰기</td><td><code>utf-8</code></td><td>BOM 없이 UTF-8 텍스트를 저장합니다.</td></tr></tbody>
</table>

BOM이 있는 파일을 일반 `utf-8`로 읽으면 첫 요청 앞에 보이지 않는 문자가 남습니다. `strip()`으로도 이 문자가 지워지지 않아 첫 번째 `Print`가 뒤의 `PRINT`와 따로 집계될 수 있습니다. 쓰기에 `utf-8-sig`를 지정하면 새 파일 앞에 BOM이 들어갑니다.

---

<p align="center"><a href="../../Assignments/01-Repeat-Report/README.md">다음 실습 · 반복된 요청만 기록하기 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
